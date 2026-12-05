import type { CitySeed } from "./types";

/** Major cities across all seven regions, in display order within each region. */
export const cities: CitySeed[] = [
  // ── Islamabad Capital Territory ─────────────────────────────────────
  { slug: "islamabad", name: { en: "Islamabad", ur: "اسلام آباد" }, province: "ICT", isCapital: true },

  // ── Punjab ──────────────────────────────────────────────────────────
  { slug: "lahore", name: { en: "Lahore", ur: "لاہور" }, province: "PUNJAB", isCapital: true },
  { slug: "rawalpindi", name: { en: "Rawalpindi", ur: "راولپنڈی" }, province: "PUNJAB" },
  { slug: "faisalabad", name: { en: "Faisalabad", ur: "فیصل آباد" }, province: "PUNJAB" },
  { slug: "multan", name: { en: "Multan", ur: "ملتان" }, province: "PUNJAB" },
  { slug: "gujranwala", name: { en: "Gujranwala", ur: "گوجرانوالہ" }, province: "PUNJAB" },
  { slug: "sialkot", name: { en: "Sialkot", ur: "سیالکوٹ" }, province: "PUNJAB" },
  { slug: "bahawalpur", name: { en: "Bahawalpur", ur: "بہاولپور" }, province: "PUNJAB" },
  { slug: "sargodha", name: { en: "Sargodha", ur: "سرگودھا" }, province: "PUNJAB" },
  { slug: "sheikhupura", name: { en: "Sheikhupura", ur: "شیخوپورہ" }, province: "PUNJAB" },
  { slug: "rahim-yar-khan", name: { en: "Rahim Yar Khan", ur: "رحیم یار خان" }, province: "PUNJAB" },
  { slug: "jhang", name: { en: "Jhang", ur: "جھنگ" }, province: "PUNJAB" },
  { slug: "dera-ghazi-khan", name: { en: "Dera Ghazi Khan", ur: "ڈیرہ غازی خان" }, province: "PUNJAB" },
  { slug: "sahiwal", name: { en: "Sahiwal", ur: "ساہیوال" }, province: "PUNJAB" },
  { slug: "gujrat", name: { en: "Gujrat", ur: "گجرات" }, province: "PUNJAB" },
  { slug: "okara", name: { en: "Okara", ur: "اوکاڑہ" }, province: "PUNJAB" },
  { slug: "kasur", name: { en: "Kasur", ur: "قصور" }, province: "PUNJAB" },
  { slug: "jhelum", name: { en: "Jhelum", ur: "جہلم" }, province: "PUNJAB" },

  // ── Sindh ───────────────────────────────────────────────────────────
  { slug: "karachi", name: { en: "Karachi", ur: "کراچی" }, province: "SINDH", isCapital: true },
  { slug: "hyderabad", name: { en: "Hyderabad", ur: "حیدرآباد" }, province: "SINDH" },
  { slug: "sukkur", name: { en: "Sukkur", ur: "سکھر" }, province: "SINDH" },
  { slug: "larkana", name: { en: "Larkana", ur: "لاڑکانہ" }, province: "SINDH" },
  { slug: "nawabshah", name: { en: "Nawabshah (Shaheed Benazirabad)", ur: "نواب شاہ (شہید بینظیر آباد)" }, province: "SINDH" },
  { slug: "mirpur-khas", name: { en: "Mirpur Khas", ur: "میرپور خاص" }, province: "SINDH" },
  { slug: "jacobabad", name: { en: "Jacobabad", ur: "جیکب آباد" }, province: "SINDH" },

  // ── Khyber Pakhtunkhwa ──────────────────────────────────────────────
  { slug: "peshawar", name: { en: "Peshawar", ur: "پشاور" }, province: "KPK", isCapital: true },
  { slug: "abbottabad", name: { en: "Abbottabad", ur: "ایبٹ آباد" }, province: "KPK" },
  { slug: "mardan", name: { en: "Mardan", ur: "مردان" }, province: "KPK" },
  { slug: "swat", name: { en: "Swat (Mingora)", ur: "سوات (مینگورہ)" }, province: "KPK" },
  { slug: "dera-ismail-khan", name: { en: "Dera Ismail Khan", ur: "ڈیرہ اسماعیل خان" }, province: "KPK" },
  { slug: "kohat", name: { en: "Kohat", ur: "کوہاٹ" }, province: "KPK" },
  { slug: "bannu", name: { en: "Bannu", ur: "بنوں" }, province: "KPK" },
  { slug: "mansehra", name: { en: "Mansehra", ur: "مانسہرہ" }, province: "KPK" },

  // ── Balochistan ─────────────────────────────────────────────────────
  { slug: "quetta", name: { en: "Quetta", ur: "کوئٹہ" }, province: "BALOCHISTAN", isCapital: true },
  { slug: "gwadar", name: { en: "Gwadar", ur: "گوادر" }, province: "BALOCHISTAN" },
  { slug: "turbat", name: { en: "Turbat", ur: "تربت" }, province: "BALOCHISTAN" },
  { slug: "khuzdar", name: { en: "Khuzdar", ur: "خضدار" }, province: "BALOCHISTAN" },
  { slug: "sibi", name: { en: "Sibi", ur: "سبی" }, province: "BALOCHISTAN" },

  // ── Azad Jammu & Kashmir ────────────────────────────────────────────
  { slug: "muzaffarabad", name: { en: "Muzaffarabad", ur: "مظفرآباد" }, province: "AJK", isCapital: true },
  { slug: "mirpur", name: { en: "Mirpur", ur: "میرپور" }, province: "AJK" },
  { slug: "rawalakot", name: { en: "Rawalakot", ur: "راولاکوٹ" }, province: "AJK" },
  { slug: "kotli", name: { en: "Kotli", ur: "کوٹلی" }, province: "AJK" },

  // ── Gilgit-Baltistan ────────────────────────────────────────────────
  { slug: "gilgit", name: { en: "Gilgit", ur: "گلگت" }, province: "GB", isCapital: true },
  { slug: "skardu", name: { en: "Skardu", ur: "سکردو" }, province: "GB" },
  { slug: "hunza", name: { en: "Hunza (Aliabad)", ur: "ہنزہ (علی آباد)" }, province: "GB" },
];

/** Bilingual province labels, used by the seed log and later by the UI. */
export const provinceNames = {
  ICT: { en: "Islamabad Capital Territory", ur: "اسلام آباد کیپیٹل ٹیریٹری" },
  PUNJAB: { en: "Punjab", ur: "پنجاب" },
  SINDH: { en: "Sindh", ur: "سندھ" },
  KPK: { en: "Khyber Pakhtunkhwa", ur: "خیبر پختونخوا" },
  BALOCHISTAN: { en: "Balochistan", ur: "بلوچستان" },
  AJK: { en: "Azad Jammu & Kashmir", ur: "آزاد جموں و کشمیر" },
  GB: { en: "Gilgit-Baltistan", ur: "گلگت بلتستان" },
} as const;
