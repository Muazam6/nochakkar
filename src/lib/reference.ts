/**
 * Reference data (cities, provinces, categories) shared by server and client.
 * It's small and changes rarely, so it ships with the code instead of being
 * fetched from the database. The same files seed the database, so the two
 * never drift apart.
 */
import { categories as categorySeeds } from "@data/categories";
import { cities as citySeeds, provinceNames } from "@data/cities";

export type ProvinceKey = keyof typeof provinceNames;

export interface CityRef {
  slug: string;
  en: string;
  ur: string;
  province: ProvinceKey;
}

export interface CategoryRef {
  slug: string;
  en: string;
  ur: string;
  descEn: string;
  descUr: string;
  icon: string;
}

export const CITIES: CityRef[] = citySeeds.map((c) => ({
  slug: c.slug,
  en: c.name.en,
  ur: c.name.ur,
  province: c.province as ProvinceKey,
}));

export const CATEGORIES: CategoryRef[] = categorySeeds.map((c) => ({
  slug: c.slug,
  en: c.name.en,
  ur: c.name.ur,
  descEn: c.description.en,
  descUr: c.description.ur,
  icon: c.icon,
}));

export const PROVINCES = provinceNames;
export const PROVINCE_ORDER: ProvinceKey[] = ["ICT", "PUNJAB", "SINDH", "KPK", "BALOCHISTAN", "AJK", "GB"];

const cityMap = new Map(CITIES.map((c) => [c.slug, c]));
export const cityBySlug = (slug: string | null | undefined) => (slug ? cityMap.get(slug) : undefined);

const categoryMap = new Map(CATEGORIES.map((c) => [c.slug, c]));
export const categoryBySlug = (slug: string) => categoryMap.get(slug);

/** "Rs. 5,500". Western digits in both languages so amounts are unambiguous. */
export function formatPKR(amount: number): string {
  return `Rs. ${new Intl.NumberFormat("en-PK").format(amount)}`;
}

/** Fee label in both languages: "Free" for zero, else "Rs. 1,234". */
export function feeLabel(amount: number): { en: string; ur: string } {
  if (amount === 0) return { en: "Free", ur: "مفت" };
  const v = formatPKR(amount);
  return { en: v, ur: v };
}
