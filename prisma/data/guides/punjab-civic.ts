import { b, type GuideSeed } from "../types";

const VERIFIED = "2026-12-05";

/** Punjab domicile: Rs 550 total (Rs 200 + e-affidavit Rs 300 + PITB Rs 50), e-Pay only. */
export const punjabDomicile: GuideSeed = {
  slug: "domicile-certificate",
  scope: "PROVINCIAL",
  scopeKey: "punjab",
  province: "PUNJAB",
  categorySlug: "property-land",
  title: b("Domicile Certificate in Punjab (Online)", "پنجاب میں ڈومیسائل سرٹیفکیٹ (آن لائن)"),
  summary: b(
    "Apply for your Punjab domicile online, at an e-Khidmat Markaz or through Maryam Ki Dastak home service. The certificate is delivered to your home by courier.",
    "پنجاب ڈومیسائل کے لیے آن لائن، ای خدمت مرکز پر یا مریم کی دستک ہوم سروس کے ذریعے درخواست دیں۔ سرٹیفکیٹ کوریئر سے گھر پہنچایا جاتا ہے۔",
  ),
  estimatedTime: b("Applying takes about 20 minutes. Delivery usually within 1–2 weeks.", "درخواست تقریباً ۲۰ منٹ۔ ترسیل عموماً ۱ سے ۲ ہفتے میں۔"),
  processingDaysMin: 7,
  processingDaysMax: 14,
  officialFeeHeadline: 550,
  agentFeeMin: 3000,
  agentFeeMax: 8000,
  feeNote: b("Rs. 550 total: domicile fee Rs. 200 + e-affidavit Rs. 300 + PITB service charge Rs. 50. Paid only through e-Pay Punjab.", "کل ۵۵۰ روپے: ڈومیسائل فیس ۲۰۰ + ای حلف نامہ ۳۰۰ + پی آئی ٹی بی سروس چارج ۵۰ روپے۔ ادائیگی صرف ای پے پنجاب سے۔"),
  paymentMethods: ["e-Pay Punjab (bank app, JazzCash, Easypaisa)"],
  eligibility: b("Residents who have lived in the district for the required period (usually 3+ years) or were born there.", "وہ رہائشی جو ضلع میں مقررہ مدت (عموماً ۳ سال سے زائد) سے مقیم ہوں یا وہیں پیدا ہوئے ہوں۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://epay.punjab.gov.pk", "https://www.punjab.gov.pk"],
  keywords: ["domicile punjab", "domicile lahore", "domicile online", "ڈومیسائل", "maryam ki dastak", "e-khidmat"],
  fees: [
    { label: b("Domicile fee", "ڈومیسائل فیس"), amount: 200 },
    { label: b("e-Affidavit", "ای حلف نامہ"), amount: 300 },
    { label: b("PITB service charge", "پی آئی ٹی بی سروس چارج"), amount: 50 },
    { label: b("Total", "کل"), amount: 550, isHeadline: true, payAt: b("e-Pay Punjab", "ای پے پنجاب") },
  ],
  documents: [
    { label: b("CNIC (or B-Form for under 18)", "شناختی کارڈ (۱۸ سال سے کم کے لیے ب فارم)") },
    { label: b("Father's / husband's CNIC", "والد / شوہر کا شناختی کارڈ") },
    { label: b("Proof of residence (utility bill, property papers or rent deed)", "رہائش کا ثبوت (یوٹیلیٹی بل، جائیداد کے کاغذات یا کرایہ نامہ)") },
    { label: b("Recent photograph", "حالیہ تصویر") },
    { label: b("Father's domicile (if available)", "والد کا ڈومیسائل (اگر ہو)"), isOptional: true },
  ],
  steps: [
    { title: b("Apply online or at e-Khidmat", "آن لائن یا ای خدمت مرکز پر درخواست"), body: b("Use the Punjab government online domicile service, visit an e-Khidmat Markaz, or book Maryam Ki Dastak to come to your home.", "پنجاب حکومت کی آن لائن ڈومیسائل سروس استعمال کریں، ای خدمت مرکز جائیں، یا مریم کی دستک کو گھر بلائیں۔") },
    { title: b("Fill the form and e-affidavit", "فارم اور ای حلف نامہ پُر کریں"), body: b("Enter your details and upload documents. The affidavit is generated electronically: no stamp paper needed.", "تفصیلات درج کر کے دستاویزات اپ لوڈ کریں۔ حلف نامہ الیکٹرانک بنتا ہے: اسٹامپ پیپر کی ضرورت نہیں۔") },
    { title: b("Pay Rs. 550 on e-Pay Punjab", "ای پے پنجاب پر ۵۵۰ روپے ادا کریں"), body: b("Pay the PSID from your bank app or wallet.", "بینک ایپ یا والٹ سے پی ایس آئی ڈی ادا کریں۔") },
    { title: b("Receive by courier", "کوریئر سے وصول کریں"), body: b("After verification, the domicile is delivered to your address. Track status online.", "تصدیق کے بعد ڈومیسائل آپ کے پتے پر پہنچا دیا جاتا ہے۔ اسٹیٹس آن لائن دیکھیں۔") },
  ],
  tips: [
    { text: b("The full official cost is Rs. 550. No stamp paper or 'oath commissioner' fee is required anymore.", "مکمل سرکاری خرچ ۵۵۰ روپے ہے۔ اب اسٹامپ پیپر یا 'اوتھ کمشنر' فیس کی ضرورت نہیں۔"), isWarning: true },
  ],
  faqs: [
    { question: b("What is the domicile fee in Punjab?", "پنجاب میں ڈومیسائل کی فیس؟"), answer: b("Rs. 550 in total, paid through e-Pay Punjab.", "کل ۵۵۰ روپے، ای پے پنجاب سے۔") },
  ],
};

/** PLRA FY2026-27: ordinary fard Rs 900; express Rs 4,000. */
export const punjabFard: GuideSeed = {
  slug: "fard-land-record",
  scope: "PROVINCIAL",
  scopeKey: "punjab",
  province: "PUNJAB",
  categorySlug: "property-land",
  officeSlug: "plra-service-centre",
  title: b("Fard (Land Ownership Record) in Punjab", "پنجاب میں فرد (زمین کی ملکیت کا ریکارڈ)"),
  summary: b(
    "Get a fard (record of rights) for agricultural or rural land from a PLRA Arazi Record Centre. You need it to sell, transfer, mortgage or prove ownership of land.",
    "زرعی یا دیہی زمین کی فرد (ریکارڈ آف رائٹس) پی ایل آر اے اراضی ریکارڈ سینٹر سے حاصل کریں۔ زمین بیچنے، منتقل کرنے، رہن رکھنے یا ملکیت ثابت کرنے کے لیے یہ ضروری ہے۔",
  ),
  estimatedTime: b("Usually the same visit (about 1 hour). Express is faster when there's a queue.", "عموماً اسی وزٹ میں (تقریباً ایک گھنٹہ)۔ رش ہو تو ایکسپریس تیز ہے۔"),
  officialFeeHeadline: 900,
  agentFeeMin: 2000,
  agentFeeMax: 10000,
  feeNote: b(
    "PLRA FY2026-27 rates: ordinary copy Rs. 900; express Rs. 4,000 (fard, mutation copy or girdawari). Overseas Pakistanis: extra $50 surcharge.",
    "پی ایل آر اے مالی سال ۲۰۲۶-۲۷: عام کاپی ۹۰۰ روپے؛ ایکسپریس ۴,۰۰۰ روپے (فرد، انتقال کی کاپی یا گرداوری)۔ اوورسیز پاکستانی: ۵۰ ڈالر اضافی۔",
  ),
  paymentMethods: ["Counter at Arazi Record Centre", "e-Pay Punjab"],
  eligibility: b("Landowners or anyone with the khewat/khatooni details. Your biometric is verified for ownership documents.", "زمین کے مالک یا کھیوٹ / کھتونی کی تفصیل رکھنے والا کوئی بھی شخص۔ ملکیتی دستاویزات کے لیے بائیومیٹرک تصدیق ہوتی ہے۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://punjab-zameen.gov.pk", "https://www.plra.punjab.gov.pk"],
  keywords: ["fard", "fard malkiat", "land record", "plra", "arazi record", "فرد", "فرد ملکیت", "انتقال", "mutation", "girdawari"],
  fees: [
    { label: b("Fard · ordinary", "فرد · عام"), amount: 900, isHeadline: true, payAt: b("Arazi Record Centre", "اراضی ریکارڈ سینٹر") },
    { label: b("Fard · express", "فرد · ایکسپریس"), amount: 4000 },
  ],
  documents: [
    { label: b("Original CNIC", "اصل شناختی کارڈ"), isOriginal: true },
    { label: b("Land details: mauza, khewat / khatooni number", "زمین کی تفصیل: موضع، کھیوٹ / کھتونی نمبر") },
  ],
  steps: [
    { title: b("Check your record online first", "پہلے آن لائن ریکارڈ دیکھیں"), body: b("Search your land on punjab-zameen.gov.pk to confirm your name and khewat number.", "punjab-zameen.gov.pk پر اپنی زمین تلاش کر کے نام اور کھیوٹ نمبر کی تصدیق کریں۔") },
    { title: b("Visit the tehsil Arazi Record Centre", "تحصیل اراضی ریکارڈ سینٹر جائیں"), body: b("Take a token and tell the counter you need a fard.", "ٹوکن لیں اور کاؤنٹر پر بتائیں کہ فرد چاہیے۔"), counter: b("Token / reception", "ٹوکن / استقبالیہ") },
    { title: b("Biometric verification and fee", "بائیومیٹرک تصدیق اور فیس"), body: b("Your thumbprint is verified with NADRA, then pay the ordinary or express fee.", "نادرا سے انگوٹھے کے نشان کی تصدیق ہوتی ہے، پھر عام یا ایکسپریس فیس ادا کریں۔"), counter: b("Service counter", "سروس کاؤنٹر") },
    { title: b("Receive the printed fard", "پرنٹ شدہ فرد وصول کریں"), body: b("Check names, shares and khasra numbers before leaving.", "جانے سے پہلے نام، حصے اور خسرہ نمبر چیک کریں۔") },
  ],
  tips: [
    { text: b("Never pay a patwari for a fard: since computerization, it is issued only at the Arazi Record Centre.", "فرد کے لیے پٹواری کو پیسے نہ دیں: کمپیوٹرائزیشن کے بعد یہ صرف اراضی ریکارڈ سینٹر سے جاری ہوتی ہے۔"), isWarning: true },
    { text: b("Complaints: use the Pakistan Citizen Portal app or PLRA's website.", "شکایات: پاکستان سٹیزن پورٹل ایپ یا پی ایل آر اے کی ویب سائٹ استعمال کریں۔") },
  ],
  faqs: [
    { question: b("What is the fard fee in 2026?", "۲۰۲۶ میں فرد کی فیس؟"), answer: b("Rs. 900 ordinary, Rs. 4,000 express.", "عام ۹۰۰، ایکسپریس ۴,۰۰۰ روپے۔") },
  ],
};

/** Punjab birth certificate: free up to 7 years at UC; Rs 200 + ad after 7 years. */
export const punjabBirthCertificate: GuideSeed = {
  slug: "birth-certificate",
  scope: "PROVINCIAL",
  scopeKey: "punjab",
  province: "PUNJAB",
  categorySlug: "civil-registration",
  officeSlug: "union-council",
  title: b("Birth Certificate in Punjab (Union Council)", "پنجاب میں پیدائش سرٹیفکیٹ (یونین کونسل)"),
  summary: b(
    "Register a birth at your Union Council and get the computerized (NADRA-linked) birth certificate. Registration is free; the NADRA computerized certificate costs Rs. 100.",
    "یونین کونسل میں پیدائش درج کروا کر کمپیوٹرائزڈ (نادرا سے منسلک) پیدائش سرٹیفکیٹ حاصل کریں۔ اندراج مفت ہے؛ نادرا کا کمپیوٹرائزڈ سرٹیفکیٹ ۱۰۰ روپے کا ہے۔",
  ),
  estimatedTime: b("Usually the same day or within a few days.", "عموماً اسی دن یا چند دن میں۔"),
  processingDaysMin: 1,
  processingDaysMax: 7,
  officialFeeHeadline: 100,
  agentFeeMin: 1000,
  agentFeeMax: 5000,
  feeNote: b(
    "Registering the birth is free; the NADRA computerized birth certificate is Rs. 100, paid to the UC Secretary (per a Punjab district government page). Registration up to 7 years (UC Secretary up to 1 year; Assistant Director Local Government for 1–7 years). After 7 years: Rs. 200 plus a newspaper advertisement. Correction Rs. 500; duplicate copy Rs. 200.",
    "پیدائش کا اندراج مفت ہے؛ نادرا کمپیوٹرائزڈ پیدائش سرٹیفکیٹ ۱۰۰ روپے کا ہے جو یونین کونسل سیکرٹری کو ادا ہوتا ہے (پنجاب کے ضلعی حکومت کے پیج کے مطابق)۔ ۷ سال تک اندراج (ایک سال تک یونین کونسل سیکرٹری؛ ۱ سے ۷ سال اسسٹنٹ ڈائریکٹر لوکل گورنمنٹ)۔ ۷ سال کے بعد: ۲۰۰ روپے اور اخبار اشتہار۔ درستگی ۵۰۰ روپے؛ ڈپلیکیٹ کاپی ۲۰۰ روپے۔",
  ),
  paymentMethods: ["Union Council counter"],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://muzaffargarh.punjab.gov.pk/node/104", "https://lgcd.punjab.gov.pk", "https://www.nadra.gov.pk/civil-registration-management-system"],
  keywords: ["birth certificate", "union council", "paidaish certificate", "پیدائش سرٹیفکیٹ", "یونین کونسل", "nadra birth certificate"],
  fees: [
    { label: b("Computerized birth certificate (NADRA)", "کمپیوٹرائزڈ پیدائش سرٹیفکیٹ (نادرا)"), amount: 100, isHeadline: true, payAt: b("UC Secretary", "یونین کونسل سیکرٹری") },
    { label: b("Registering the birth (up to 7 years)", "پیدائش کا اندراج (۷ سال تک)"), amount: 0 },
    { label: b("Late registration (after 7 years)", "تاخیری اندراج (۷ سال کے بعد)"), amount: 200 },
    { label: b("Correction in certificate", "سرٹیفکیٹ میں درستگی"), amount: 500 },
    { label: b("Duplicate copy", "ڈپلیکیٹ کاپی"), amount: 200 },
  ],
  documents: [
    { label: b("Hospital birth slip / discharge (if born in hospital)", "ہسپتال کی پیدائش پرچی / ڈسچارج (اگر ہسپتال میں پیدائش ہوئی)"), isOptional: true },
    { label: b("Father's and mother's CNIC", "والد اور والدہ کا شناختی کارڈ") },
    { label: b("Applicant's CNIC (if not a parent)", "درخواست گزار کا شناختی کارڈ (اگر والدین نہیں)"), isOptional: true },
    { label: b("Parents' Nikah Nama copy", "والدین کے نکاح نامے کی کاپی"), isOptional: true },
  ],
  steps: [
    { title: b("Go to your Union Council", "اپنی یونین کونسل جائیں"), body: b("Visit the UC where the child lives or was born, and ask for the birth registration form.", "جس یونین کونسل میں بچہ رہتا یا پیدا ہوا وہاں جا کر پیدائش اندراج فارم لیں۔") },
    { title: b("Submit the form with CNICs", "شناختی کارڈز کے ساتھ فارم جمع کروائیں"), body: b("The secretary enters the data into NADRA's CRMS system.", "سیکرٹری ڈیٹا نادرا کے سی آر ایم ایس سسٹم میں درج کرتا ہے۔"), counter: b("UC Secretary", "یونین کونسل سیکرٹری") },
    { title: b("Collect the computerized certificate", "کمپیوٹرائزڈ سرٹیفکیٹ وصول کریں"), body: b("Check spellings. Use this certificate for the child's B-Form at NADRA.", "ہجے چیک کریں۔ نادرا میں بچے کے ب فارم کے لیے یہی سرٹیفکیٹ استعمال کریں۔") },
  ],
  tips: [
    { text: b("Register within 60 days: normal registration takes about 3 working days; late cases take longer.", "۶۰ دن کے اندر اندراج کروائیں: عام اندراج تقریباً ۳ ورکنگ دن لیتا ہے؛ تاخیری کیسز میں زیادہ وقت لگتا ہے۔") },
    { text: b("Hand-written certificates are no longer accepted by NADRA or passport offices. Ask for the computerized one.", "ہاتھ سے لکھے سرٹیفکیٹ اب نادرا یا پاسپورٹ آفس قبول نہیں کرتے۔ کمپیوٹرائزڈ سرٹیفکیٹ مانگیں۔"), isWarning: true },
  ],
  faqs: [
    { question: b("Is the birth certificate free?", "کیا پیدائش سرٹیفکیٹ مفت ہے؟"), answer: b("Registering the birth is free; the computerized certificate costs Rs. 100.", "پیدائش کا اندراج مفت ہے؛ کمپیوٹرائزڈ سرٹیفکیٹ ۱۰۰ روپے کا ہے۔") },
  ],
};

export const punjabCivicGuides = [punjabDomicile, punjabFard, punjabBirthCertificate];
