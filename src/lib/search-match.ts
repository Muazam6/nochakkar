import { CITIES, cityBySlug } from "@/lib/reference";
import { normalizeQuery } from "@/lib/search-text";
import type { IndexEntry } from "@/lib/search-types";

/** Words that add nothing to matching ("how to get a passport in lahore"). */
const STOP_WORDS = new Set([
  "how", "to", "get", "a", "an", "the", "in", "for", "of", "my", "make", "apply", "process", "procedure",
  "kaise", "kese", "kaisay", "banwana", "banana", "ka", "ki", "ke", "ko", "mein", "me",
  "کیسے", "کا", "کی", "کے", "کو", "میں", "بنوانا",
]);

export function tokenize(query: string): string[] {
  return normalizeQuery(query)
    .split(" ")
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

/** Words in each city's name, so "domicile quetta" splits into process + city. */
const CITY_TOKENS = CITIES.map((c) => ({
  slug: c.slug,
  tokens: new Set(tokenize(`${c.en} ${c.ur} ${c.slug}`)),
}));

/**
 * Every query token must prefix-match a word in the guide's search text.
 * Prefix matching makes results appear while the user is still typing
 * ("pass" → passport). Score favours title hits and earlier positions.
 */
function scoreEntry(entry: IndexEntry, tokens: string[], words: string[]): number {
  let score = 0;
  const title = normalizeQuery(`${entry.en} ${entry.ur}`);
  for (const tok of tokens) {
    const idx = words.findIndex((w) => w.startsWith(tok));
    if (idx === -1) return 0;
    score += 10 - Math.min(idx, 9) * 0.5;
    if (title.includes(tok)) score += 5;
  }
  return score;
}

export interface SearchResult {
  /** City actually applied: the selected one, or one named in the query. */
  cityUsed: string;
  inScope: IndexEntry[];
  /** Matches that exist, but only in other cities (shown separately). */
  elsewhere: IndexEntry[];
}

/** True if a guide applies to the selected city ("all" = everything). */
export function appliesToCity(entry: IndexEntry, city: string): boolean {
  if (city === "all") return true;
  if (entry.sc === "N") return true;
  if (entry.sc === "C") return entry.c === city;
  return entry.p === cityBySlug(city)?.province; // provincial guide
}

export function searchGuides(index: IndexEntry[], query: string, city: string, limit = 8): SearchResult {
  const tokens = tokenize(query);
  if (tokens.length === 0) return { cityUsed: city, inScope: [], elsewhere: [] };

  // If the user typed a city name, treat it as a filter, not a text token.
  let effectiveCity = city;
  let textTokens = tokens;
  const named = CITY_TOKENS.find((c) => tokens.some((t) => c.tokens.has(t)));
  if (named) {
    effectiveCity = named.slug;
    textTokens = tokens.filter((t) => !named.tokens.has(t));
  }

  const scored = index
    .map((entry) => {
      const words = entry.s.split(" ");
      const s = textTokens.length ? scoreEntry(entry, textTokens, words) : 1;
      return { entry, s };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  const inScope: IndexEntry[] = [];
  const elsewhere: IndexEntry[] = [];
  for (const { entry } of scored) {
    if (appliesToCity(entry, effectiveCity)) inScope.push(entry);
    else elsewhere.push(entry);
  }
  return { cityUsed: effectiveCity, inScope: inScope.slice(0, limit), elsewhere: elsewhere.slice(0, 4) };
}
