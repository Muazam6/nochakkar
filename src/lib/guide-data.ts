import "server-only";
import { unstable_cache } from "next/cache";
import type { FeeKind, GuideScope, Province } from "@prisma/client";
import { jsonStringArray } from "@/lib/json";
import { prisma } from "@/lib/prisma";

/**
 * Plain, JSON-safe guide object (dates as ISO strings) so it survives the
 * Next.js data cache and can be passed to client components.
 */
export interface GuideDTO {
  id: string;
  slug: string;
  scopeKey: string;
  scope: GuideScope;
  province: Province | null;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  estimatedTimeEn: string;
  estimatedTimeUr: string;
  officialFeeHeadline: number;
  agentFeeMin: number | null;
  agentFeeMax: number | null;
  feeNoteEn: string | null;
  feeNoteUr: string | null;
  paymentMethods: string[];
  eligibilityEn: string | null;
  eligibilityUr: string | null;
  lastVerifiedAt: string | null;
  verifiedCount: number;
  verificationCycle: number;
  sourceUrls: string[];
  keywords: string[];
  updatedAt: string;
  publishedAt: string | null;
  city: { slug: string; nameEn: string; nameUr: string; province: Province } | null;
  category: { slug: string; nameEn: string; nameUr: string };
  office: {
    nameEn: string;
    nameUr: string;
    addressEn: string;
    addressUr: string;
    mapsUrl: string | null;
    timingsEn: string | null;
    timingsUr: string | null;
    phone: string | null;
    website: string | null;
  } | null;
  fees: Array<{
    id: string;
    kind: FeeKind;
    labelEn: string;
    labelUr: string;
    amount: number;
    payAtEn: string | null;
    payAtUr: string | null;
    isHeadline: boolean;
  }>;
  documents: Array<{
    id: string;
    labelEn: string;
    labelUr: string;
    noteEn: string | null;
    noteUr: string | null;
    quantity: number;
    isOriginal: boolean;
    isOptional: boolean;
  }>;
  steps: Array<{
    id: string;
    order: number;
    titleEn: string;
    titleUr: string;
    bodyEn: string;
    bodyUr: string;
    counterEn: string | null;
    counterUr: string | null;
    tipEn: string | null;
    tipUr: string | null;
  }>;
  tips: Array<{ id: string; textEn: string; textUr: string; isWarning: boolean }>;
  faqs: Array<{ id: string; questionEn: string; questionUr: string; answerEn: string; answerUr: string }>;
}

async function loadGuide(scopeKey: string, slug: string): Promise<GuideDTO | null> {
  const g = await prisma.guide.findUnique({
    where: { scopeKey_slug: { scopeKey, slug } },
    include: {
      city: { select: { slug: true, nameEn: true, nameUr: true, province: true } },
      category: { select: { slug: true, nameEn: true, nameUr: true } },
      office: {
        select: {
          nameEn: true, nameUr: true, addressEn: true, addressUr: true, mapsUrl: true,
          timingsEn: true, timingsUr: true, phone: true, website: true,
        },
      },
      fees: { orderBy: { sortOrder: "asc" } },
      documents: { orderBy: { sortOrder: "asc" } },
      steps: { orderBy: { order: "asc" } },
      tips: { orderBy: { sortOrder: "asc" } },
      faqs: { orderBy: { sortOrder: "asc" } },
    },
  });
  if (!g || g.status !== "PUBLISHED") return null;

  return {
    id: g.id,
    slug: g.slug,
    scopeKey: g.scopeKey,
    scope: g.scope,
    province: g.province,
    titleEn: g.titleEn,
    titleUr: g.titleUr,
    summaryEn: g.summaryEn,
    summaryUr: g.summaryUr,
    estimatedTimeEn: g.estimatedTimeEn,
    estimatedTimeUr: g.estimatedTimeUr,
    officialFeeHeadline: g.officialFeeHeadline,
    agentFeeMin: g.agentFeeMin,
    agentFeeMax: g.agentFeeMax,
    feeNoteEn: g.feeNoteEn,
    feeNoteUr: g.feeNoteUr,
    paymentMethods: jsonStringArray(g.paymentMethods),
    eligibilityEn: g.eligibilityEn,
    eligibilityUr: g.eligibilityUr,
    lastVerifiedAt: g.lastVerifiedAt?.toISOString() ?? null,
    verifiedCount: g.verifiedCount,
    verificationCycle: g.verificationCycle,
    sourceUrls: jsonStringArray(g.sourceUrls),
    keywords: jsonStringArray(g.keywords),
    updatedAt: g.updatedAt.toISOString(),
    publishedAt: g.publishedAt?.toISOString() ?? null,
    city: g.city,
    category: g.category,
    office: g.office,
    fees: g.fees.map(({ id, kind, labelEn, labelUr, amount, payAtEn, payAtUr, isHeadline }) => ({
      id, kind, labelEn, labelUr, amount, payAtEn, payAtUr, isHeadline,
    })),
    documents: g.documents.map(({ id, labelEn, labelUr, noteEn, noteUr, quantity, isOriginal, isOptional }) => ({
      id, labelEn, labelUr, noteEn, noteUr, quantity, isOriginal, isOptional,
    })),
    steps: g.steps.map(({ id, order, titleEn, titleUr, bodyEn, bodyUr, counterEn, counterUr, tipEn, tipUr }) => ({
      id, order, titleEn, titleUr, bodyEn, bodyUr, counterEn, counterUr, tipEn, tipUr,
    })),
    tips: g.tips.map(({ id, textEn, textUr, isWarning }) => ({ id, textEn, textUr, isWarning })),
    faqs: g.faqs.map(({ id, questionEn, questionUr, answerEn, answerUr }) => ({
      id, questionEn, questionUr, answerEn, answerUr,
    })),
  };
}

/** Cached per guide; invalidated by revalidateTag("guides") from the admin panel. */
export const getGuide = unstable_cache(loadGuide, ["guide-v1"], { revalidate: 3600, tags: ["guides"] });

/** All published guide URLs, for generateStaticParams. Empty if the DB is unreachable at build. */
export async function getGuideParams(): Promise<Array<{ scope: string; slug: string }>> {
  try {
    const rows = await prisma.guide.findMany({
      where: { status: "PUBLISHED" },
      select: { scopeKey: true, slug: true },
    });
    return rows.map((r) => ({ scope: r.scopeKey, slug: r.slug }));
  } catch (err) {
    console.error("[guide-data] generateStaticParams fallback:", err instanceof Error ? err.message : err);
    return [];
  }
}
