import Link from "next/link";
import { notFound } from "next/navigation";
import { markVerifiedToday, setGuideStatus } from "@/app/admin/actions";
import { GuideForm } from "@/components/admin/GuideForm";
import type { GuideInput } from "@/lib/admin-schemas";
import { jsonStringArray } from "@/lib/json";
import { prisma } from "@/lib/prisma";

export const metadata = { title: "Edit guide" };

export default async function EditGuidePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-z0-9]{10,40}$/i.test(id)) notFound();

  const [g, offices] = await Promise.all([
    prisma.guide.findUnique({
      where: { id },
      include: {
        city: { select: { slug: true } },
        category: { select: { slug: true } },
        fees: { orderBy: { sortOrder: "asc" } },
        documents: { orderBy: { sortOrder: "asc" } },
        steps: { orderBy: { order: "asc" } },
        tips: { orderBy: { sortOrder: "asc" } },
        faqs: { orderBy: { sortOrder: "asc" } },
      },
    }),
    prisma.office.findMany({ select: { id: true, nameEn: true }, orderBy: { nameEn: "asc" } }),
  ]);
  if (!g) notFound();

  const initial: GuideInput = {
    id: g.id,
    slug: g.slug,
    scope: g.scope,
    citySlug: g.city?.slug ?? null,
    province: g.province,
    categorySlug: g.category.slug,
    officeId: g.officeId,
    status: g.status,
    titleEn: g.titleEn,
    titleUr: g.titleUr,
    summaryEn: g.summaryEn,
    summaryUr: g.summaryUr,
    estimatedTimeEn: g.estimatedTimeEn,
    estimatedTimeUr: g.estimatedTimeUr,
    processingDaysMin: g.processingDaysMin,
    processingDaysMax: g.processingDaysMax,
    agentFeeMin: g.agentFeeMin,
    agentFeeMax: g.agentFeeMax,
    feeNoteEn: g.feeNoteEn ?? "",
    feeNoteUr: g.feeNoteUr ?? "",
    paymentMethods: jsonStringArray(g.paymentMethods),
    eligibilityEn: g.eligibilityEn ?? "",
    eligibilityUr: g.eligibilityUr ?? "",
    sourceUrls: jsonStringArray(g.sourceUrls),
    editorNote: g.editorNote ?? "",
    keywords: jsonStringArray(g.keywords),
    fees: g.fees.map((f) => ({
      kind: f.kind,
      labelEn: f.labelEn,
      labelUr: f.labelUr,
      amount: f.amount,
      payAtEn: f.payAtEn ?? "",
      payAtUr: f.payAtUr ?? "",
      isHeadline: f.isHeadline,
    })),
    documents: g.documents.map((d) => ({
      labelEn: d.labelEn,
      labelUr: d.labelUr,
      noteEn: d.noteEn ?? "",
      noteUr: d.noteUr ?? "",
      quantity: d.quantity,
      isOriginal: d.isOriginal,
      isOptional: d.isOptional,
    })),
    steps: g.steps.map((s) => ({
      titleEn: s.titleEn,
      titleUr: s.titleUr,
      bodyEn: s.bodyEn,
      bodyUr: s.bodyUr,
      counterEn: s.counterEn ?? "",
      counterUr: s.counterUr ?? "",
      tipEn: s.tipEn ?? "",
      tipUr: s.tipUr ?? "",
    })),
    tips: g.tips.map((t) => ({ textEn: t.textEn, textUr: t.textUr, isWarning: t.isWarning })),
    faqs: g.faqs.map((f) => ({ questionEn: f.questionEn, questionUr: f.questionUr, answerEn: f.answerEn, answerUr: f.answerUr })),
  };

  const url = `/guide/${g.scopeKey}/${g.slug}`;

  return (
    <div className="space-y-4">
      <Link href="/admin/guides" className="text-sm font-medium text-muted hover:text-ink">
        ← All guides
      </Link>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">{g.titleEn}</h1>
          <p className="text-sm text-muted">
            <span className="font-mono text-xs">{url}</span> · last verified{" "}
            <strong>{g.lastVerifiedAt ? g.lastVerifiedAt.toISOString().slice(0, 10) : "never"}</strong> · {g.verifiedCount} citizen
            votes this cycle
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <form action={markVerifiedToday}>
            <input type="hidden" name="id" value={g.id} />
            <button type="submit" className="btn btn-primary">
              Mark verified today
            </button>
          </form>
          {g.status === "PUBLISHED" && (
            <>
              <a href={url} target="_blank" rel="noopener" className="btn btn-secondary">
                View live
              </a>
              <form action={setGuideStatus}>
                <input type="hidden" name="id" value={g.id} />
                <input type="hidden" name="status" value="ARCHIVED" />
                <button type="submit" className="btn btn-secondary">
                  Archive
                </button>
              </form>
            </>
          )}
        </div>
      </div>
      <p className="text-xs text-muted">
        “Mark verified today” sets today’s date and restarts the citizen verification count for the new cycle.
      </p>
      <GuideForm initial={initial} offices={offices} />
    </div>
  );
}
