import type { CategorySeed } from "./types";

export const categories: CategorySeed[] = [
  {
    slug: "vehicle-excise",
    name: { en: "Vehicle & Excise", ur: "گاڑی و ایکسائز" },
    description: {
      en: "Vehicle transfer, registration, token tax, number plates",
      ur: "گاڑی کی منتقلی، رجسٹریشن، ٹوکن ٹیکس، نمبر پلیٹ",
    },
    icon: "car",
  },
  {
    slug: "nadra-identity",
    name: { en: "NADRA & Identity", ur: "نادرا و شناخت" },
    description: {
      en: "CNIC, B-Form, Family Registration Certificate, NICOP",
      ur: "شناختی کارڈ، ب فارم، فیملی رجسٹریشن سرٹیفکیٹ، نائیکوپ",
    },
    icon: "id-card",
  },
  {
    slug: "passport-travel",
    name: { en: "Passport & Travel", ur: "پاسپورٹ و سفر" },
    description: {
      en: "New passport, renewal, urgent passport, lost passport",
      ur: "نیا پاسپورٹ، تجدید، ارجنٹ پاسپورٹ، گمشدہ پاسپورٹ",
    },
    icon: "passport",
  },
  {
    slug: "police-legal",
    name: { en: "Police & Legal", ur: "پولیس و قانونی" },
    description: {
      en: "Character certificate, police verification, FIR copy, driving licence",
      ur: "کریکٹر سرٹیفکیٹ، پولیس ویریفکیشن، ایف آئی آر کی نقل، ڈرائیونگ لائسنس",
    },
    icon: "shield",
  },
  {
    slug: "property-land",
    name: { en: "Property & Land", ur: "جائیداد و زمین" },
    description: {
      en: "Fard, registry, intiqal (mutation), domicile, PRC",
      ur: "فرد، رجسٹری، انتقال، ڈومیسائل، پی آر سی",
    },
    icon: "home",
  },
  {
    slug: "education",
    name: { en: "Education (HEC / IBCC)", ur: "تعلیم (ایچ ای سی / آئی بی سی سی)" },
    description: {
      en: "Degree attestation, equivalence, board verification",
      ur: "ڈگری کی تصدیق، مساوی سند، بورڈ ویریفکیشن",
    },
    icon: "graduation",
  },
  {
    slug: "tax-business",
    name: { en: "Tax & Business (FBR / SECP)", ur: "ٹیکس و کاروبار (ایف بی آر / ایس ای سی پی)" },
    description: {
      en: "NTN, tax filer status, company registration",
      ur: "این ٹی این، ٹیکس فائلر اسٹیٹس، کمپنی رجسٹریشن",
    },
    icon: "briefcase",
  },
  {
    slug: "civil-registration",
    name: { en: "Birth, Marriage & Death", ur: "پیدائش، نکاح و وفات" },
    description: {
      en: "Union Council certificates, succession / inheritance",
      ur: "یونین کونسل سرٹیفکیٹ، وراثت / جانشینی",
    },
    icon: "users",
  },
  {
    slug: "overseas-employment",
    name: { en: "Overseas & Jobs Abroad", ur: "بیرون ملک ملازمت" },
    description: {
      en: "Protector stamp, document attestation (MOFA), NICOP",
      ur: "پروٹیکٹر، دستاویزات کی تصدیق (وزارت خارجہ)، نائیکوپ",
    },
    icon: "plane",
  },
  {
    slug: "social-welfare",
    name: { en: "Welfare & Support", ur: "فلاح و امداد" },
    description: {
      en: "BISP, health card, pension and government support",
      ur: "بی آئی ایس پی، صحت کارڈ، پنشن اور سرکاری امداد",
    },
    icon: "heart",
  },
  {
    slug: "telecom-mobile",
    name: { en: "Mobile, SIM & PTA", ur: "موبائل، سم و پی ٹی اے" },
    description: {
      en: "SIMs on your CNIC, phone registration, complaints",
      ur: "آپ کے شناختی کارڈ پر سمیں، فون رجسٹریشن، شکایات",
    },
    icon: "phone",
  },
  {
    slug: "utilities",
    name: { en: "Electricity, Gas & Water", ur: "بجلی، گیس و پانی" },
    description: {
      en: "New connections, bill correction, complaints",
      ur: "نئے کنکشن، بل کی درستگی، شکایات",
    },
    icon: "bolt",
  },
];
