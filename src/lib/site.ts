export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://nochakkar.com").replace(/\/$/, "");

export const SITE = {
  name: "NoChakkar.com",
  titleEn: "NoChakkar.com: Pakistan government paperwork guides, without agents",
  descriptionEn:
    "Step-by-step guides for passports, vehicle transfer, domicile, character certificates and more across Pakistan. Official fees, exact documents and counter-by-counter steps, in English and Urdu.",
  descriptionUr:
    "پاکستان بھر میں پاسپورٹ، گاڑی ٹرانسفر، ڈومیسائل، کریکٹر سرٹیفکیٹ اور دیگر کاموں کے لیے مرحلہ وار رہنما۔ سرکاری فیس، درست کاغذات اور کاؤنٹر بہ کاؤنٹر معلومات۔",
} as const;

/** Revalidation windows (seconds) for ISR. Admin edits also trigger on-demand revalidation. */
export const REVALIDATE = {
  home: 300,
  searchIndex: 300,
  guide: 3600,
} as const;
