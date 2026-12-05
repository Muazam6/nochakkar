/**
 * Compact search-index entry. Short keys keep the JSON small: the whole index
 * is one request that a phone on 3G downloads once and then searches locally,
 * including offline.
 */
export interface IndexEntry {
  /** URL path, e.g. /guide/lahore/police-character-certificate */
  u: string;
  /** Titles */
  en: string;
  ur: string;
  /** Scope: N = national, P = provincial, C = city */
  sc: "N" | "P" | "C";
  /** City slug (city guides) */
  c: string | null;
  /** Province key (provincial & city guides) */
  p: string | null;
  /** Category slug */
  k: string;
  /** Headline official fee, Rs. */
  f: number;
  /** Normalised search text */
  s: string;
}

export interface SearchIndex {
  v: 1;
  generatedAt: string;
  guides: IndexEntry[];
}
