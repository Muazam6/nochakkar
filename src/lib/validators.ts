import { z } from "zod";
import { REPORT_TYPES } from "@/lib/constants";
import { CITIES } from "@/lib/reference";

const citySlugs = CITIES.map((c) => c.slug) as [string, ...string[]];

/** Strip control characters (keeps newlines/tabs) and trim. */
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

const text = (min: number, max: number) =>
  z
    .string()
    .transform(clean)
    .pipe(z.string().min(min).max(max));

export const localeSchema = z.enum(["en", "ur"]).default("en");
export const cityKeySchema = z.union([z.literal("all"), z.enum(citySlugs)]).default("all");

export const missingSearchSchema = z.object({
  q: text(2, 120),
  city: cityKeySchema,
  locale: localeSchema,
});
export type MissingSearchInput = z.infer<typeof missingSearchSchema>;

export const guideRequestSchema = z
  .object({
    citySlug: z.enum(citySlugs).optional(),
    cityName: text(2, 60).optional(),
    officeName: text(2, 120),
    processName: text(3, 160),
    details: text(0, 1000).optional(),
    locale: localeSchema,
    /** Honeypot: real users never see or fill this. */
    website: z.string().max(0).optional(),
  })
  .refine((v) => v.citySlug || v.cityName, { message: "city required", path: ["citySlug"] });
export type GuideRequestInput = z.infer<typeof guideRequestSchema>;

// ── Guide page: citizen actions ─────────────────────────────────────────────

const idSchema = z.string().min(10).max(40).regex(/^[a-z0-9]+$/i);

export const verifySchema = z.object({ guideId: idSchema });


export const reportSchema = z.object({
  guideId: idSchema,
  type: z.enum(REPORT_TYPES),
  message: text(5, 1500),
  reportedFee: z.number().int().min(0).max(10_000_000).optional(),
  /** yyyy-mm-dd, not in the future, not older than 2 years */
  visitedOn: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .refine((d) => {
      const t = Date.parse(`${d}T00:00:00+05:00`);
      return Number.isFinite(t) && t <= Date.now() + 86_400_000 && t >= Date.now() - 2 * 365 * 86_400_000;
    })
    .optional(),
  contact: text(0, 120).optional(),
  locale: localeSchema,
  website: z.string().max(0).optional(),
});
export type ReportInput = z.infer<typeof reportSchema>;
