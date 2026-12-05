import type { Province } from "@prisma/client";
import { b, type GuideSeed } from "../types";

type P = [string, string];
const PROV: Record<string, Province> = { punjab: "PUNJAB", sindh: "SINDH", kpk: "KPK", balochistan: "BALOCHISTAN", ict: "ICT", ajk: "AJK", gb: "GB" };

export interface Quick {
  slug: string;
  /** "national", a province key (punjab, sindh, kpk, balochistan, ict, ajk, gb) or "city:<slug>" */
  where: string;
  cat: string;
  office?: string;
  t: P; s: P; time: P;
  fee: number;
  /** [en, ur, amount, isHeadline?] (if omitted, one headline "Government fee" row is created) */
  fees?: Array<[string, string, number, boolean?]>;
  agent?: [number, number];
  note?: P;
  pay?: string[];
  elig?: P;
  days?: [number, number];
  src: string[];
  kw: string[];
  docs: Array<[string, string, boolean?]>;
  steps: Array<[string, string, string, string]>;
  tips?: Array<[string, string, boolean?]>;
  faqs?: Array<[string, string, string, string]>;
}

export function quick(q: Quick): GuideSeed {
  const city = q.where.startsWith("city:") ? q.where.slice(5) : undefined;
  const prov = PROV[q.where];
  const scope = city ? "CITY" : prov ? "PROVINCIAL" : "NATIONAL";
  return {
    slug: q.slug,
    scope,
    scopeKey: city ?? (prov ? q.where : "national"),
    province: prov,
    citySlug: city,
    categorySlug: q.cat,
    officeSlug: q.office,
    title: b(...q.t), summary: b(...q.s), estimatedTime: b(...q.time),
    processingDaysMin: q.days?.[0], processingDaysMax: q.days?.[1],
    officialFeeHeadline: q.fee,
    agentFeeMin: q.agent?.[0], agentFeeMax: q.agent?.[1],
    feeNote: q.note ? b(...q.note) : q.fee === 0 ? b("Free. Nobody may charge you for this service.", "مفت۔ اس سروس کے پیسے کوئی نہیں لے سکتا۔") : undefined,
    paymentMethods: q.pay ?? [],
    eligibility: q.elig ? b(...q.elig) : undefined,
    lastVerifiedAt: "2026-12-05",
    sourceUrls: q.src,
    keywords: q.kw,
    fees: q.fees
      ? q.fees.map(([en, ur, amount, h]) => ({ label: b(en, ur), amount, isHeadline: !!h }))
      : [{ label: b("Government fee", "سرکاری فیس"), amount: q.fee, isHeadline: true }],
    documents: q.docs.map(([en, ur, opt]) => ({ label: b(en, ur), isOptional: !!opt })),
    steps: q.steps.map(([te, tu, be, bu]) => ({ title: b(te, tu), body: b(be, bu) })),
    tips: (q.tips ?? []).map(([en, ur, w]) => ({ text: b(en, ur), isWarning: !!w })),
    faqs: (q.faqs ?? []).map(([qe, qu, ae, au]) => ({ question: b(qe, qu), answer: b(ae, au) })),
  };
}
