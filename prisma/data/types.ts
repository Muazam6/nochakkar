import type { FeeKind, GuideScope, Province } from "@prisma/client";

export type Bilingual = { en: string; ur: string };

export interface CitySeed {
  slug: string;
  name: Bilingual;
  province: Province;
  isCapital?: boolean;
}

export interface CategorySeed {
  slug: string;
  name: Bilingual;
  description: Bilingual;
  icon: string;
}

export interface OfficeSeed {
  slug: string;
  citySlug: string | null;
  name: Bilingual;
  address: Bilingual;
  mapsUrl?: string;
  timings?: Bilingual;
  phone?: string;
  website?: string;
}

export interface GuideSeed {
  slug: string;
  scope: GuideScope;
  /** "national" or a city slug: becomes /guide/[scopeKey]/[slug] */
  scopeKey: string;
  province?: Province;
  citySlug?: string;
  categorySlug: string;
  officeSlug?: string;

  title: Bilingual;
  summary: Bilingual;
  estimatedTime: Bilingual;
  processingDaysMin?: number;
  processingDaysMax?: number;

  officialFeeHeadline: number;
  agentFeeMin?: number;
  agentFeeMax?: number;
  feeNote?: Bilingual;
  paymentMethods: string[];
  eligibility?: Bilingual;

  /** ISO date the fees/steps were last checked against `sourceUrls`. */
  lastVerifiedAt: string;
  sourceUrls: string[];
  editorNote?: string;
  keywords: string[];

  fees: Array<{
    kind?: FeeKind;
    label: Bilingual;
    amount: number;
    payAt?: Bilingual;
    isHeadline?: boolean;
  }>;
  documents: Array<{
    label: Bilingual;
    note?: Bilingual;
    quantity?: number;
    isOriginal?: boolean;
    isOptional?: boolean;
  }>;
  steps: Array<{
    title: Bilingual;
    body: Bilingual;
    counter?: Bilingual;
    tip?: Bilingual;
  }>;
  tips: Array<{ text: Bilingual; isWarning?: boolean }>;
  faqs: Array<{ question: Bilingual; answer: Bilingual }>;
}

/** Google Maps search link: robust even when we don't have a place id. */
export const mapsSearch = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/** Shorthand for a bilingual pair: b("Passport", "پاسپورٹ") */
export const b = (en: string, ur: string): Bilingual => ({ en, ur });
