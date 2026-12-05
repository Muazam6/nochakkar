/**
 * Search normalisation shared by the seed, the admin guide editor, the search
 * API and the missing-search logger, so every place agrees on what a
 * "query" looks like.
 */

/** Urdu/Arabic diacritics (zabar, zer, pesh, tashdeed, etc.) and tatweel. */
const URDU_MARKS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;

/** Map Urdu-Arabic letter variants to one form so "ی/ي" and "ک/ك" match. */
const LETTER_VARIANTS: Record<string, string> = {
  "ي": "ی",
  "ى": "ی",
  "ك": "ک",
  "ة": "ہ",
  "ه": "ہ",
  "أ": "ا",
  "إ": "ا",
  "آ": "ا",
};

/** Eastern Arabic-Indic and Urdu digits → ASCII. */
const DIGITS: Record<string, string> = {
  "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

/** Normalises any text for matching (no length cap). */
export function normalizeText(input: string): string {
  return input
    .normalize("NFKC")
    .toLowerCase()
    .replace(URDU_MARKS, "")
    .replace(/[يىكةهأإآ]/g, (c) => LETTER_VARIANTS[c] ?? c)
    .replace(/[۰-۹٠-٩]/g, (d) => DIGITS[d] ?? d)
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Normalises a user's search query: same rules, capped at 120 chars. */
export function normalizeQuery(input: string): string {
  return normalizeText(input).slice(0, 120).trim();
}

export interface SearchTextParts {
  titleEn: string;
  titleUr: string;
  summaryEn?: string;
  keywords?: string[];
  cityEn?: string | null;
  cityUr?: string | null;
  officeEn?: string | null;
  categoryEn?: string | null;
}

/** Builds Guide.searchText. Call on every create/update of a guide. */
export function buildSearchText(p: SearchTextParts): string {
  return normalizeText(
    [
      p.titleEn,
      p.titleUr,
      p.summaryEn ?? "",
      ...(p.keywords ?? []),
      p.cityEn ?? "national all pakistan",
      p.cityUr ?? "پاکستان",
      p.officeEn ?? "",
      p.categoryEn ?? "",
    ].join(" "),
  ).slice(0, 4000);
}
