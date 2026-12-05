import type { Lang } from "@/i18n/strings";

const TZ = "Asia/Karachi";

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === "ur" ? "ur-PK" : "en-PK", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).format(new Date(iso));
}

/** Days between an ISO date and now (rounded down). */
export function daysSince(iso: string, now = Date.now()): number {
  return Math.floor((now - new Date(iso).getTime()) / 86_400_000);
}

export const STALE_AFTER_DAYS = 180;
