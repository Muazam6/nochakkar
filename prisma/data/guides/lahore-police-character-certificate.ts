import type { GuideSeed } from "../types";

/**
 * Procedure: Punjab Police Khidmat Markaz (pkm.punjab.gov.pk). PKMs run 24/7
 * (IG Punjab statement, Apr 2026). Application accepted at any PKM in Punjab.
 * Fee: PKM service page lists Rs. 300; multiple 2025–26 reports quote Rs. 500
 * charged at counters. Seeded at Rs. 500 with a note; confirm on first visit.
 */
export const lahorePoliceCharacterCertificate: GuideSeed = {
  slug: "police-character-certificate",
  scope: "CITY",
  scopeKey: "lahore",
  province: "PUNJAB",
  citySlug: "lahore",
  categorySlug: "police-legal",
  officeSlug: "police-khidmat-markaz-lahore",

  title: {
    en: "Police Character Certificate (Punjab Police Khidmat Markaz, Lahore)",
    ur: "پولیس کریکٹر سرٹیفکیٹ (پنجاب پولیس خدمت مرکز، لاہور)",
  },
  summary: {
    en: "Needed for jobs abroad, immigration and visas (including UAE work visas). Apply at any Police Khidmat Markaz in Punjab. PKMs are open 24/7, and the fee is paid at the PKM counter.",
    ur: "بیرون ملک ملازمت، امیگریشن اور ویزا (بشمول یو اے ای ورک ویزا) کے لیے درکار ہے۔ پنجاب کے کسی بھی پولیس خدمت مرکز میں درخواست دیں۔ مراکز چوبیس گھنٹے کھلے رہتے ہیں اور فیس وہیں کاؤنٹر پر جمع ہوتی ہے۔",
  },
  estimatedTime: {
    en: "About 30–60 minutes at the PKM. Certificate on the spot or by courier within about 3 working days.",
    ur: "خدمت مرکز میں تقریباً ۳۰ سے ۶۰ منٹ۔ سرٹیفکیٹ موقع پر یا تقریباً ۳ ورکنگ دن میں کوریئر سے۔",
  },
  processingDaysMin: 0,
  processingDaysMax: 3,

  officialFeeHeadline: 500,
  agentFeeMin: 2000,
  agentFeeMax: 5000,
  feeNote: {
    en: "The PKM website lists Rs. 300, but counters have been reported charging Rs. 500. Pay only at the PKM counter and ask for a receipt. Agent figures are community estimates.",
    ur: "پی کے ایم کی ویب سائٹ پر ۳۰۰ روپے درج ہیں، لیکن کاؤنٹرز پر ۵۰۰ روپے وصول کیے جانے کی اطلاعات ہیں۔ صرف خدمت مرکز کے کاؤنٹر پر ادائیگی کریں اور رسید لیں۔ ایجنٹ کی رقم عوامی اندازہ ہے۔",
  },
  paymentMethods: ["PKM counter"],
  eligibility: {
    en: "Any Pakistani with a CNIC (or B-Form if under 18). You do not need to visit the district on your CNIC: any PKM in Punjab accepts the application. If you are abroad, a blood relative can apply with your authority letter.",
    ur: "ہر پاکستانی جس کے پاس شناختی کارڈ (یا ۱۸ سال سے کم کے لیے ب فارم) ہو۔ شناختی کارڈ والے ضلع جانا ضروری نہیں: پنجاب کا کوئی بھی خدمت مرکز درخواست لیتا ہے۔ اگر آپ بیرون ملک ہیں تو خونی رشتہ دار آپ کے اتھارٹی لیٹر کے ساتھ درخواست دے سکتا ہے۔",
  },

  lastVerifiedAt: "2026-12-05",
  sourceUrls: ["https://pkm.punjab.gov.pk/public/home/services?id=a", "https://punjabpolice.gov.pk/node/27333"],
  editorNote: "Fee discrepancy: PKM page says Rs. 300, reports say Rs. 500. Confirm at a Lahore PKM and update.",
  keywords: [
    "character certificate", "police certificate", "pcc", "police clearance", "khidmat markaz",
    "pkm", "uae visa police certificate", "کریکٹر سرٹیفکیٹ", "پولیس سرٹیفکیٹ", "خدمت مرکز",
  ],

  fees: [
    { label: { en: "Character certificate processing fee", ur: "کریکٹر سرٹیفکیٹ پروسیسنگ فیس" }, amount: 500, isHeadline: true,
      payAt: { en: "PKM counter", ur: "خدمت مرکز کاؤنٹر" } },
    { kind: "INCIDENTAL", label: { en: "Photocopies of CNIC and passport (approx.)", ur: "شناختی کارڈ اور پاسپورٹ کی فوٹو کاپیاں (تقریباً)" }, amount: 20 },
  ],

  documents: [
    { label: { en: "Original CNIC (or B-Form if under 18) + photocopy", ur: "اصل شناختی کارڈ (یا ۱۸ سال سے کم کے لیے ب فارم) + فوٹو کاپی" }, isOriginal: true },
    { label: { en: "Original passport + photocopy", ur: "اصل پاسپورٹ + فوٹو کاپی" }, isOriginal: true,
      note: { en: "Needed when the certificate is for travel or work abroad.", ur: "جب سرٹیفکیٹ بیرون ملک سفر یا ملازمت کے لیے ہو۔" } },
    { label: { en: "Affidavit (format available at the PKM)", ur: "حلف نامہ (فارمیٹ خدمت مرکز سے دستیاب)" } },
    { label: { en: "Authority letter + relative's original CNIC", ur: "اتھارٹی لیٹر + رشتہ دار کا اصل شناختی کارڈ" }, isOptional: true,
      note: { en: "Only if the applicant is abroad and a blood relative is applying.", ur: "صرف اگر درخواست گزار بیرون ملک ہو اور خونی رشتہ دار درخواست دے رہا ہو۔" } },
  ],

  steps: [
    {
      title: { en: "Go to any Police Khidmat Markaz", ur: "کسی بھی پولیس خدمت مرکز جائیں" },
      body: {
        en: "Pick the PKM nearest to you. Any PKM in Punjab accepts the application, whatever district is on your CNIC.",
        ur: "اپنے قریب ترین خدمت مرکز کا انتخاب کریں۔ شناختی کارڈ پر جو بھی ضلع ہو، پنجاب کا کوئی بھی مرکز درخواست لیتا ہے۔",
      },
      tip: { en: "PKMs are open 24/7. Late evening is usually much quieter than the morning rush.", ur: "خدمت مراکز چوبیس گھنٹے کھلے ہیں۔ شام دیر کو عموماً صبح کے مقابلے میں بہت کم رش ہوتا ہے۔" },
    },
    {
      title: { en: "Take a token at reception", ur: "استقبالیہ سے ٹوکن لیں" },
      body: {
        en: "Tell reception you need a character certificate. Get the affidavit format there if you don't have one.",
        ur: "استقبالیہ پر بتائیں کہ کریکٹر سرٹیفکیٹ چاہیے۔ اگر حلف نامہ نہیں ہے تو اس کا فارمیٹ وہیں سے لیں۔",
      },
      counter: { en: "Reception", ur: "استقبالیہ" },
    },
    {
      title: { en: "Submit documents and biometrics", ur: "کاغذات جمع کروائیں اور بائیومیٹرک کروائیں" },
      body: {
        en: "At the service counter, hand over your CNIC, passport, copies and affidavit. Your photo and fingerprints are taken and your record is checked.",
        ur: "سروس کاؤنٹر پر شناختی کارڈ، پاسپورٹ، فوٹو کاپیاں اور حلف نامہ دیں۔ آپ کی تصویر اور انگلیوں کے نشانات لیے جاتے ہیں اور ریکارڈ چیک ہوتا ہے۔",
      },
      counter: { en: "Character certificate counter", ur: "کریکٹر سرٹیفکیٹ کاؤنٹر" },
      tip: { en: "Check that the name and passport number on screen exactly match your passport. Embassies reject mismatches.", ur: "اسکرین پر نام اور پاسپورٹ نمبر پاسپورٹ سے بالکل ملائیں۔ سفارتخانے فرق والے سرٹیفکیٹ مسترد کر دیتے ہیں۔" },
    },
    {
      title: { en: "Pay the fee at the PKM counter", ur: "خدمت مرکز کاؤنٹر پر فیس جمع کروائیں" },
      body: {
        en: "Pay the processing fee at the PKM counter and keep the receipt.",
        ur: "پروسیسنگ فیس خدمت مرکز کے کاؤنٹر پر جمع کروائیں اور رسید سنبھال کر رکھیں۔",
      },
      counter: { en: "Fee counter", ur: "فیس کاؤنٹر" },
    },
    {
      title: { en: "Receive the certificate", ur: "سرٹیفکیٹ وصول کریں" },
      body: {
        en: "Depending on the case, the certificate is issued on the spot or sent by courier, usually within about 3 working days.",
        ur: "کیس کے مطابق سرٹیفکیٹ موقع پر جاری ہوتا ہے یا کوریئر سے بھیجا جاتا ہے، عموماً تقریباً ۳ ورکنگ دن میں۔",
      },
      counter: { en: "Delivery / dispatch", ur: "ڈیلیوری / ترسیل" },
    },
  ],

  tips: [
    { text: { en: "No 'police station verification fee' is part of this process. Anyone asking for one outside the PKM is a tout.", ur: "اس عمل میں کوئی 'تھانہ ویریفکیشن فیس' شامل نہیں۔ خدمت مرکز کے باہر ایسی رقم مانگنے والا ایجنٹ ہے۔" }, isWarning: true },
    { text: { en: "Check your destination country's validity rules. Many accept a character certificate only if it is less than 3–6 months old.", ur: "منزل والے ملک کی شرائط دیکھ لیں۔ کئی ممالک صرف ۳ سے ۶ ماہ سے کم پرانا سرٹیفکیٹ قبول کرتے ہیں۔" } },
    { text: { en: "Some embassies also need the certificate attested by the Ministry of Foreign Affairs. Ask your employer or visa agent before you go.", ur: "کچھ سفارتخانوں کو وزارت خارجہ سے تصدیق شدہ سرٹیفکیٹ بھی چاہیے ہوتا ہے۔ جانے سے پہلے اپنے آجر سے پوچھ لیں۔" } },
  ],

  faqs: [
    {
      question: { en: "Do I have to go to my home district for a character certificate?", ur: "کیا کریکٹر سرٹیفکیٹ کے لیے اپنے آبائی ضلع جانا ضروری ہے؟" },
      answer: { en: "No. Any Police Khidmat Markaz in Punjab accepts the application.", ur: "نہیں۔ پنجاب کا کوئی بھی پولیس خدمت مرکز درخواست قبول کرتا ہے۔" },
    },
    {
      question: { en: "Can someone apply for me if I am abroad?", ur: "اگر میں بیرون ملک ہوں تو کیا کوئی اور میرے لیے درخواست دے سکتا ہے؟" },
      answer: { en: "Yes. A blood relative can apply with your authority letter and the required documents.", ur: "جی ہاں۔ خونی رشتہ دار آپ کے اتھارٹی لیٹر اور ضروری کاغذات کے ساتھ درخواست دے سکتا ہے۔" },
    },
  ],
};
