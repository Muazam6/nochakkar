import type { GuideInput } from "@/lib/admin-schemas";

export type FeeRow = GuideInput["fees"][number];
export type DocRow = GuideInput["documents"][number];
export type StepRow = GuideInput["steps"][number];
export type TipRow = GuideInput["tips"][number];
export type FaqRow = GuideInput["faqs"][number];

export const emptyFee = (): FeeRow => ({
  kind: "OFFICIAL",
  labelEn: "",
  labelUr: "",
  amount: 0,
  payAtEn: "",
  payAtUr: "",
  isHeadline: false,
});
export const emptyDoc = (): DocRow => ({
  labelEn: "",
  labelUr: "",
  noteEn: "",
  noteUr: "",
  quantity: 1,
  isOriginal: false,
  isOptional: false,
});
export const emptyStep = (): StepRow => ({
  titleEn: "",
  titleUr: "",
  bodyEn: "",
  bodyUr: "",
  counterEn: "",
  counterUr: "",
  tipEn: "",
  tipUr: "",
});
export const emptyTip = (): TipRow => ({ textEn: "", textUr: "", isWarning: false });
export const emptyFaq = (): FaqRow => ({ questionEn: "", questionUr: "", answerEn: "", answerUr: "" });

export function emptyGuide(): GuideInput {
  return {
    slug: "",
    scope: "NATIONAL",
    citySlug: null,
    province: null,
    categorySlug: "passport-travel",
    officeId: null,
    status: "DRAFT",
    titleEn: "",
    titleUr: "",
    summaryEn: "",
    summaryUr: "",
    estimatedTimeEn: "",
    estimatedTimeUr: "",
    processingDaysMin: null,
    processingDaysMax: null,
    agentFeeMin: null,
    agentFeeMax: null,
    feeNoteEn: "",
    feeNoteUr: "",
    paymentMethods: [],
    eligibilityEn: "",
    eligibilityUr: "",
    sourceUrls: [],
    editorNote: "",
    keywords: [],
    fees: [{ ...emptyFee(), isHeadline: true }],
    documents: [emptyDoc()],
    steps: [emptyStep()],
    tips: [],
    faqs: [],
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}
