import { mapsSearch, type OfficeSeed } from "./types";

export const offices: OfficeSeed[] = [
  {
    slug: "dgip-regional-passport-offices",
    citySlug: null,
    name: {
      en: "Regional Passport Office (any RPO in Pakistan)",
      ur: "ریجنل پاسپورٹ آفس (پاکستان کا کوئی بھی آر پی او)",
    },
    address: {
      en: "Directorate General of Immigration & Passports (DGIP). Use the office finder on dgip.gov.pk for your nearest RPO.",
      ur: "ڈائریکٹوریٹ جنرل امیگریشن اینڈ پاسپورٹس۔ قریبی دفتر کے لیے dgip.gov.pk پر آفس فائنڈر دیکھیں۔",
    },
    mapsUrl: mapsSearch("Regional Passport Office near me"),
    website: "https://dgip.gov.pk",
  },
  {
    slug: "excise-taxation-office-islamabad-h9",
    citySlug: "islamabad",
    name: {
      en: "Excise & Taxation Office, Islamabad (H-9)",
      ur: "ایکسائز اینڈ ٹیکسیشن آفس، اسلام آباد (ایچ نائن)",
    },
    address: {
      en: "Excise & Taxation Department, ICT Administration, Sector H-9, Islamabad",
      ur: "محکمہ ایکسائز اینڈ ٹیکسیشن، آئی سی ٹی ایڈمنسٹریشن، سیکٹر ایچ نائن، اسلام آباد",
    },
    mapsUrl: mapsSearch("Excise and Taxation Office H-9 Islamabad"),
    timings: { en: "Mon–Fri, office hours", ur: "پیر تا جمعہ، دفتری اوقات" },
    website: "https://ictadministration.gov.pk",
  },
  {
    slug: "police-khidmat-markaz-lahore",
    citySlug: "lahore",
    name: {
      en: "Police Khidmat Markaz (any PKM in Lahore / Punjab)",
      ur: "پولیس خدمت مرکز (لاہور / پنجاب کا کوئی بھی مرکز)",
    },
    address: {
      en: "Any Punjab Police Khidmat Markaz. Lahore has several, e.g. Liberty Market (Gulberg) and Qurban Lines. Full list on pkm.punjab.gov.pk.",
      ur: "پنجاب پولیس کا کوئی بھی خدمت مرکز۔ لاہور میں کئی مراکز ہیں، مثلاً لبرٹی مارکیٹ (گلبرگ) اور قربان لائنز۔ مکمل فہرست pkm.punjab.gov.pk پر۔",
    },
    mapsUrl: mapsSearch("Police Khidmat Markaz Lahore"),
    timings: { en: "Open 24/7", ur: "چوبیس گھنٹے، ساتوں دن کھلا" },
    website: "https://pkm.punjab.gov.pk",
  },
  {
    slug: "dc-office-karachi-domicile",
    citySlug: "karachi",
    name: {
      en: "Deputy Commissioner Office, Domicile Branch (your district, Karachi)",
      ur: "ڈپٹی کمشنر آفس، ڈومیسائل برانچ (آپ کا ضلع، کراچی)",
    },
    address: {
      en: "Apply at the DC Office of the Karachi district where you live: South, East, West, Central, Korangi, Malir or Keamari.",
      ur: "کراچی کے جس ضلع میں آپ رہتے ہیں اسی کے ڈی سی آفس میں درخواست دیں: جنوبی، شرقی، غربی، وسطی، کورنگی، ملیر یا کیماڑی۔",
    },
    mapsUrl: mapsSearch("Deputy Commissioner Office Karachi domicile"),
    timings: {
      en: "Mon–Fri; domicile desk usually takes applications in the morning",
      ur: "پیر تا جمعہ؛ ڈومیسائل ڈیسک عموماً صبح کے وقت درخواستیں لیتا ہے",
    },
    website: "https://commissionerkarachi.gos.pk",
  },
];

const national = (slug: string, en: string, ur: string, addrEn: string, addrUr: string, q: string, website?: string, phone?: string): OfficeSeed => ({
  slug, citySlug: null, name: { en, ur }, address: { en: addrEn, ur: addrUr }, mapsUrl: mapsSearch(q), website, phone,
});

export const extraOffices: OfficeSeed[] = [
  national("nadra-registration-centres", "NADRA Registration Centre (any NRC)", "نادرا رجسٹریشن سینٹر (کوئی بھی)",
    "Over 700 centres nationwide. Find the nearest one on nadra.gov.pk or in the Pak-ID app.", "ملک بھر میں ۷۰۰ سے زائد سینٹر۔ قریبی سینٹر nadra.gov.pk یا پاک آئی ڈی ایپ میں دیکھیں۔",
    "NADRA registration centre near me", "https://www.nadra.gov.pk", "1777"),
  national("hec-eservices", "HEC Degree Attestation (online)", "ایچ ای سی ڈگری تصدیق (آن لائن)",
    "Higher Education Commission. Fully online at eservices.hec.gov.pk; no office visit.", "ہائر ایجوکیشن کمیشن۔ مکمل آن لائن eservices.hec.gov.pk پر؛ دفتر جانے کی ضرورت نہیں۔",
    "Higher Education Commission H-9 Islamabad", "https://eservices.hec.gov.pk"),
  national("mofa-attestation", "MOFA Attestation (Ministry of Foreign Affairs)", "وزارت خارجہ تصدیق",
    "Online system plus camp offices in Islamabad, Lahore, Karachi, Peshawar, Quetta and other cities.", "آن لائن نظام اور اسلام آباد، لاہور، کراچی، پشاور، کوئٹہ و دیگر شہروں میں کیمپ آفس۔",
    "MOFA attestation office", "https://mofa.gov.pk"),
  national("protector-of-emigrants", "Protector of Emigrants (Bureau of Emigration)", "پروٹیکٹر آف امیگرنٹس (بیورو آف امیگریشن)",
    "Offices in Islamabad, Rawalpindi, Lahore, Karachi, Peshawar, Multan, Sialkot, Malakand, D.G. Khan, Quetta and others.", "اسلام آباد، راولپنڈی، لاہور، کراچی، پشاور، ملتان، سیالکوٹ، ملاکنڈ، ڈی جی خان، کوئٹہ وغیرہ میں دفاتر۔",
    "Protector of Emigrants office", "https://beoe.gov.pk"),
  national("fbr-iris", "FBR IRIS portal (online)", "ایف بی آر ایرس پورٹل (آن لائن)",
    "Federal Board of Revenue. Online at iris.fbr.gov.pk; help at any Regional Tax Office facilitation centre.", "فیڈرل بورڈ آف ریونیو۔ آن لائن iris.fbr.gov.pk؛ مدد کے لیے کسی بھی ریجنل ٹیکس آفس۔",
    "Regional Tax Office FBR", "https://iris.fbr.gov.pk", "051-111-772-772"),
  national("union-council", "Union Council / Local Government office", "یونین کونسل / مقامی حکومت دفتر",
    "Your local Union Council secretary handles births, deaths, marriages and divorces.", "آپ کی یونین کونسل کا سیکرٹری پیدائش، وفات، نکاح اور طلاق کا اندراج کرتا ہے۔",
    "Union Council office near me"),
  national("bisp-tehsil-office", "BISP Tehsil Office", "بی آئی ایس پی تحصیل آفس",
    "Benazir Income Support Programme offices in every tehsil.", "ہر تحصیل میں بینظیر انکم سپورٹ پروگرام کا دفتر۔",
    "BISP tehsil office near me", "https://bisp.gov.pk", "0800-26477"),
  national("police-station", "Your local police station", "مقامی تھانہ",
    "The police station whose area the incident happened in.", "وہ تھانہ جس کی حدود میں واقعہ پیش آیا۔",
    "police station near me"),
  national("punjab-dlims", "Punjab Driving Licence Centre (DLIMS)", "پنجاب ڈرائیونگ لائسنس سینٹر",
    "Traffic police licensing centres across Punjab; online at dlims.punjab.gov.pk.", "پنجاب بھر میں ٹریفک پولیس لائسنسنگ سینٹرز؛ آن لائن dlims.punjab.gov.pk۔",
    "driving licence centre Punjab", "https://dlims.punjab.gov.pk"),
  national("sindh-dl-branch", "Sindh Driving Licence Branch", "سندھ ڈرائیونگ لائسنس برانچ",
    "DIGP Licence branches in Karachi and district offices across Sindh.", "کراچی میں ڈی آئی جی لائسنس برانچ اور سندھ کے ضلعی دفاتر۔",
    "Driving licence branch Karachi", "https://dls.gos.pk"),
  national("plra-service-centre", "PLRA Arazi Record Centre", "پی ایل آر اے اراضی ریکارڈ سینٹر",
    "Punjab Land Records Authority service centres in every tehsil.", "ہر تحصیل میں پنجاب لینڈ ریکارڈ اتھارٹی کے سروس سینٹر۔",
    "Arazi Record Centre near me", "https://punjab-zameen.gov.pk"),
];
