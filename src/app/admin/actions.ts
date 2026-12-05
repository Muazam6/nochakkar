"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath, revalidateTag } from "next/cache";
import { guideInputSchema, requestStatusSchema, reviewReportSchema, scopeKeyFor, type GuideInput } from "@/lib/admin-schemas";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { categoryBySlug, cityBySlug } from "@/lib/reference";
import { buildSearchText } from "@/lib/search-text";

async function audit(actorId: string, action: string, entity: string, entityId: string, meta?: Prisma.InputJsonValue) {
  await prisma.auditLog.create({ data: { actorId, action, entity, entityId, meta } }).catch((e) => {
    console.error("[audit]", e instanceof Error ? e.message : e);
  });
}

/** Refresh every public surface that shows guide data. */
function revalidatePublic(paths: string[] = []) {
  revalidateTag("guides");
  revalidatePath("/");
  revalidatePath("/search-index.json");
  revalidatePath("/sitemap.xml");
  for (const p of paths) revalidatePath(p);
}

export type SaveGuideResult = { ok: true; id: string } | { ok: false; error: string; fieldErrors?: Record<string, string> };

export async function saveGuide(input: GuideInput): Promise<SaveGuideResult> {
  const admin = await requireAdmin();

  const parsed = guideInputSchema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { ok: false, error: "Please fix the highlighted fields.", fieldErrors };
  }
  const g = parsed.data;

  const scopeKey = scopeKeyFor(g);
  const headline = g.fees.find((f) => f.isHeadline)!;

  const [city, office] = await Promise.all([
    g.scope === "CITY" && g.citySlug ? prisma.city.findUnique({ where: { slug: g.citySlug } }) : null,
    g.officeId ? prisma.office.findUnique({ where: { id: g.officeId } }) : null,
  ]);
  const category = await prisma.category.findUnique({ where: { slug: g.categorySlug } });
  if (!category) return { ok: false, error: "Unknown category." };
  if (g.scope === "CITY" && !city) return { ok: false, error: "Unknown city. Run the seed to create cities." };

  const existing = g.id
    ? await prisma.guide.findUnique({ where: { id: g.id }, select: { id: true, status: true, publishedAt: true, scopeKey: true, slug: true } })
    : null;
  if (g.id && !existing) return { ok: false, error: "This guide no longer exists." };

  const cityRef = cityBySlug(g.citySlug ?? null);
  const data = {
    slug: g.slug,
    scope: g.scope,
    scopeKey,
    province: g.scope === "NATIONAL" ? null : ((g.scope === "CITY" ? cityRef?.province : g.province) ?? null) as Prisma.GuideCreateInput["province"],
    city: city ? { connect: { id: city.id } } : existing ? { disconnect: true } : undefined,
    category: { connect: { id: category.id } },
    office: office ? { connect: { id: office.id } } : existing ? { disconnect: true } : undefined,
    status: g.status,
    titleEn: g.titleEn,
    titleUr: g.titleUr,
    summaryEn: g.summaryEn,
    summaryUr: g.summaryUr,
    estimatedTimeEn: g.estimatedTimeEn,
    estimatedTimeUr: g.estimatedTimeUr,
    processingDaysMin: g.processingDaysMin ?? null,
    processingDaysMax: g.processingDaysMax ?? null,
    officialFeeHeadline: headline.amount,
    agentFeeMin: g.agentFeeMin ?? null,
    agentFeeMax: g.agentFeeMax ?? null,
    feeNoteEn: g.feeNoteEn ?? null,
    feeNoteUr: g.feeNoteUr ?? null,
    paymentMethods: g.paymentMethods,
    eligibilityEn: g.eligibilityEn ?? null,
    eligibilityUr: g.eligibilityUr ?? null,
    sourceUrls: g.sourceUrls,
    editorNote: g.editorNote ?? null,
    keywords: g.keywords,
    searchText: buildSearchText({
      titleEn: g.titleEn,
      titleUr: g.titleUr,
      summaryEn: g.summaryEn,
      keywords: g.keywords,
      cityEn: city?.nameEn ?? null,
      cityUr: city?.nameUr ?? null,
      officeEn: office?.nameEn ?? null,
      categoryEn: categoryBySlug(g.categorySlug)?.en ?? null,
    }),
    publishedAt: g.status === "PUBLISHED" ? (existing?.publishedAt ?? new Date()) : (existing?.publishedAt ?? null),
  } satisfies Prisma.GuideUpdateInput;

  let id: string;
  try {
    id = await prisma.$transaction(async (tx) => {
      const guide = existing
        ? await tx.guide.update({ where: { id: existing.id }, data, select: { id: true } })
        : await tx.guide.create({ data: { ...data, city: city ? { connect: { id: city.id } } : undefined, office: office ? { connect: { id: office.id } } : undefined }, select: { id: true } });

      await Promise.all([
        tx.guideFee.deleteMany({ where: { guideId: guide.id } }),
        tx.guideDocument.deleteMany({ where: { guideId: guide.id } }),
        tx.guideStep.deleteMany({ where: { guideId: guide.id } }),
        tx.guideTip.deleteMany({ where: { guideId: guide.id } }),
        tx.guideFaq.deleteMany({ where: { guideId: guide.id } }),
      ]);

      await tx.guideFee.createMany({
        data: g.fees.map((f, i) => ({ guideId: guide.id, ...f, payAtEn: f.payAtEn ?? null, payAtUr: f.payAtUr ?? null, sortOrder: i })),
      });
      await tx.guideDocument.createMany({
        data: g.documents.map((d, i) => ({ guideId: guide.id, ...d, noteEn: d.noteEn ?? null, noteUr: d.noteUr ?? null, sortOrder: i })),
      });
      await tx.guideStep.createMany({
        data: g.steps.map((st, i) => ({
          guideId: guide.id,
          order: i + 1,
          ...st,
          counterEn: st.counterEn ?? null,
          counterUr: st.counterUr ?? null,
          tipEn: st.tipEn ?? null,
          tipUr: st.tipUr ?? null,
        })),
      });
      if (g.tips.length) await tx.guideTip.createMany({ data: g.tips.map((t, i) => ({ guideId: guide.id, ...t, sortOrder: i })) });
      if (g.faqs.length) await tx.guideFaq.createMany({ data: g.faqs.map((f, i) => ({ guideId: guide.id, ...f, sortOrder: i })) });

      return guide.id;
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { ok: false, error: `A guide already exists at /guide/${scopeKey}/${g.slug}.`, fieldErrors: { slug: "Already used in this scope" } };
    }
    console.error("[saveGuide]", err);
    return { ok: false, error: "Could not save. Please try again." };
  }

  await audit(admin.id, existing ? "guide.update" : "guide.create", "Guide", id, { status: g.status, url: `/guide/${scopeKey}/${g.slug}` });

  const paths = [`/guide/${scopeKey}/${g.slug}`];
  if (existing && (existing.scopeKey !== scopeKey || existing.slug !== g.slug)) paths.push(`/guide/${existing.scopeKey}/${existing.slug}`);
  revalidatePublic(paths);
  revalidatePath("/admin/guides");

  return { ok: true, id };
}

export async function markVerifiedToday(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const guide = await prisma.guide.update({
    where: { id },
    data: { lastVerifiedAt: new Date(), verificationCycle: { increment: 1 }, verifiedCount: 0 },
    select: { scopeKey: true, slug: true },
  });
  await audit(admin.id, "guide.verify", "Guide", id);
  revalidatePublic([`/guide/${guide.scopeKey}/${guide.slug}`]);
  revalidatePath("/admin/guides");
  revalidatePath(`/admin/guides/${id}`);
}

export async function setGuideStatus(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)) return;
  const current = await prisma.guide.findUnique({ where: { id }, select: { publishedAt: true } });
  if (!current) return;
  const guide = await prisma.guide.update({
    where: { id },
    data: {
      status: status as "DRAFT" | "PUBLISHED" | "ARCHIVED",
      ...(status === "PUBLISHED" && !current.publishedAt ? { publishedAt: new Date() } : {}),
    },
    select: { scopeKey: true, slug: true },
  });
  await audit(admin.id, `guide.status.${status.toLowerCase()}`, "Guide", id);
  revalidatePublic([`/guide/${guide.scopeKey}/${guide.slug}`]);
  revalidatePath("/admin/guides");
}

export async function reviewReport(formData: FormData) {
  const admin = await requireAdmin();
  const parsed = reviewReportSchema.safeParse({
    id: formData.get("id"),
    decision: formData.get("decision"),
    adminNote: formData.get("adminNote") ?? "",
  });
  if (!parsed.success) return;
  const { id, decision, adminNote } = parsed.data;
  await prisma.communityReport.update({
    where: { id },
    data: { status: decision, adminNote: adminNote ?? null, reviewedAt: new Date(), reviewedBy: admin.id },
  });
  await audit(admin.id, `report.${decision.toLowerCase()}`, "CommunityReport", id);
  revalidatePath("/admin/reports");
  revalidatePath("/admin");
}

export async function dismissMissingSearch(formData: FormData) {
  const admin = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.missingSearch.update({ where: { id }, data: { isDismissed: true } });
  await audit(admin.id, "missingSearch.dismiss", "MissingSearch", id);
  revalidatePath("/admin/demand");
}

export async function setRequestStatus(formData: FormData) {
  const admin = await requireAdmin();
  // A row in the Demand tracker can stand for several identical requests: update them all.
  const ids = formData.getAll("id").map(String).slice(0, 200);
  const parsed = ids.map((id) => requestStatusSchema.safeParse({ id, status: formData.get("status") }));
  if (ids.length === 0 || parsed.some((p) => !p.success)) return;
  const status = parsed[0]!.data!.status;
  await prisma.guideRequest.updateMany({ where: { id: { in: ids } }, data: { status } });
  await audit(admin.id, `request.${status.toLowerCase()}`, "GuideRequest", ids.join(","));
  revalidatePath("/admin/demand");
}
