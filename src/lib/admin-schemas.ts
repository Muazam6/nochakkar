import { z } from "zod";
import { CATEGORIES, CITIES, PROVINCE_ORDER } from "@/lib/reference";

const s = (min: number, max: number) =>
  z
    .string()
    .transform((v) => v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim())
    .pipe(z.string().min(min).max(max));
const opt = (max: number) =>
  z
    .string()
    .transform((v) => v.trim())
    .pipe(z.string().max(max))
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional();
const money = z.number().int().min(0).max(10_000_000);

const citySlugs = CITIES.map((c) => c.slug) as [string, ...string[]];
const categorySlugs = CATEGORIES.map((c) => c.slug) as [string, ...string[]];

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const guideInputSchema = z
  .object({
    id: z.string().max(40).optional(),
    slug: z.string().min(3).max(80).regex(slugPattern, "lowercase letters, numbers and dashes only"),
    scope: z.enum(["NATIONAL", "PROVINCIAL", "CITY"]),
    citySlug: z.enum(citySlugs).nullable().optional(),
    province: z.enum(PROVINCE_ORDER as [string, ...string[]]).nullable().optional(),
    categorySlug: z.enum(categorySlugs),
    officeId: z.string().max(40).nullable().optional(),
    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),

    titleEn: s(3, 160),
    titleUr: s(3, 200),
    summaryEn: s(10, 600),
    summaryUr: s(10, 800),
    estimatedTimeEn: s(2, 200),
    estimatedTimeUr: s(2, 250),
    processingDaysMin: z.number().int().min(0).max(365).nullable().optional(),
    processingDaysMax: z.number().int().min(0).max(365).nullable().optional(),

    agentFeeMin: money.nullable().optional(),
    agentFeeMax: money.nullable().optional(),
    feeNoteEn: opt(600),
    feeNoteUr: opt(800),
    paymentMethods: z.array(s(1, 60)).max(8),
    eligibilityEn: opt(800),
    eligibilityUr: opt(1000),
    sourceUrls: z.array(z.url({ protocol: /^https?$/ }).max(500)).max(8),
    editorNote: opt(1000),
    keywords: z.array(s(1, 40)).max(30),

    fees: z
      .array(
        z.object({
          kind: z.enum(["OFFICIAL", "INCIDENTAL"]),
          labelEn: s(1, 120),
          labelUr: s(1, 160),
          amount: money,
          payAtEn: opt(160),
          payAtUr: opt(200),
          isHeadline: z.boolean(),
        }),
      )
      .min(1)
      .max(30),
    documents: z
      .array(
        z.object({
          labelEn: s(2, 200),
          labelUr: s(2, 260),
          noteEn: opt(300),
          noteUr: opt(400),
          quantity: z.number().int().min(1).max(20),
          isOriginal: z.boolean(),
          isOptional: z.boolean(),
        }),
      )
      .min(1)
      .max(40),
    steps: z
      .array(
        z.object({
          titleEn: s(2, 160),
          titleUr: s(2, 200),
          bodyEn: s(5, 1200),
          bodyUr: s(5, 1500),
          counterEn: opt(120),
          counterUr: opt(160),
          tipEn: opt(400),
          tipUr: opt(500),
        }),
      )
      .min(1)
      .max(30),
    tips: z
      .array(z.object({ textEn: s(3, 400), textUr: s(3, 500), isWarning: z.boolean() }))
      .max(20),
    faqs: z
      .array(
        z.object({
          questionEn: s(3, 200),
          questionUr: s(3, 260),
          answerEn: s(3, 1000),
          answerUr: s(3, 1200),
        }),
      )
      .max(20),
  })
  .superRefine((g, ctx) => {
    if (g.scope === "CITY" && !g.citySlug) ctx.addIssue({ code: "custom", path: ["citySlug"], message: "Pick a city" });
    if (g.scope === "PROVINCIAL" && !g.province)
      ctx.addIssue({ code: "custom", path: ["province"], message: "Pick a province" });
    const headlines = g.fees.filter((f) => f.isHeadline);
    if (headlines.length !== 1)
      ctx.addIssue({ code: "custom", path: ["fees"], message: "Mark exactly one fee as the headline" });
    if (headlines[0] && headlines[0].kind !== "OFFICIAL")
      ctx.addIssue({ code: "custom", path: ["fees"], message: "The headline fee must be an official fee" });
    if (g.agentFeeMin != null && g.agentFeeMax != null && g.agentFeeMin > g.agentFeeMax)
      ctx.addIssue({ code: "custom", path: ["agentFeeMax"], message: "Max must be ≥ min" });
    if (g.processingDaysMin != null && g.processingDaysMax != null && g.processingDaysMin > g.processingDaysMax)
      ctx.addIssue({ code: "custom", path: ["processingDaysMax"], message: "Max must be ≥ min" });
  });

/** Raw form shape (before Zod transforms). */
export type GuideInput = z.input<typeof guideInputSchema>;
export type GuideInputParsed = z.output<typeof guideInputSchema>;

export function scopeKeyFor(g: Pick<GuideInputParsed, "scope" | "citySlug" | "province">): string {
  if (g.scope === "NATIONAL") return "national";
  if (g.scope === "PROVINCIAL") return (g.province ?? "").toLowerCase();
  return g.citySlug ?? "";
}

export const reviewReportSchema = z.object({
  id: z.string().min(10).max(40),
  decision: z.enum(["APPROVED", "DISMISSED"]),
  adminNote: opt(1000),
});

export const requestStatusSchema = z.object({
  id: z.string().min(10).max(40),
  status: z.enum(["OPEN", "PLANNED", "PUBLISHED", "DISMISSED"]),
});

// ── Offices Manager ─────────────────────────────────────────────────────────

const mapsUrlSchema = z
  .string()
  .trim()
  .max(600)
  .refine((v) => {
    if (v === "") return true;
    try {
      const u = new URL(v);
      return u.protocol === "https:" && /(^|\.)(google\.[a-z.]+|goo\.gl|maps\.app\.goo\.gl)$/i.test(u.hostname);
    } catch {
      return false;
    }
  }, "Must be an https Google Maps link")
  .transform((v) => (v === "" ? null : v));

export const officeInputSchema = z.object({
  citySlug: z.enum(citySlugs).nullable(),
  nameEn: s(3, 200),
  nameUr: s(2, 260),
  addressEn: s(3, 500),
  addressUr: s(2, 650),
  mapsUrl: mapsUrlSchema.nullable().optional(),
  timingsEn: opt(200),
  timingsUr: opt(260),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[0-9+()\-\s]*$/, "Digits, spaces, + ( ) - only")
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional(),
  website: z
    .union([z.literal(""), z.url({ protocol: /^https?$/ }).max(300)])
    .transform((v) => (v === "" ? null : v))
    .nullable()
    .optional(),
});
export type OfficeInput = z.input<typeof officeInputSchema>;
