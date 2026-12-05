import { b, type GuideSeed } from "../types";

const VERIFIED = "2026-12-05";

/** HEC degree attestation: Rs 3,000/document, fully online since May 2026. */
export const hecAttestation: GuideSeed = {
  slug: "hec-degree-attestation",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "education",
  officeSlug: "hec-eservices",
  title: b("HEC Degree Attestation (Online)", "ایچ ای سی ڈگری تصدیق (آن لائن)"),
  summary: b(
    "Attest your university degree and transcript with the Higher Education Commission. The process is fully online and paperless: no courier, no office visit.",
    "اپنی یونیورسٹی ڈگری اور ٹرانسکرپٹ کی ہائر ایجوکیشن کمیشن سے تصدیق کروائیں۔ پورا عمل آن لائن اور کاغذ کے بغیر ہے: نہ کوریئر، نہ دفتر جانا۔",
  ),
  estimatedTime: b("Usually 1–3 weeks, depending on university verification.", "عموماً ۱ سے ۳ ہفتے، یونیورسٹی کی تصدیق پر منحصر۔"),
  processingDaysMin: 7,
  processingDaysMax: 21,
  officialFeeHeadline: 3000,
  agentFeeMin: 5000,
  agentFeeMax: 15000,
  feeNote: b("Rs. 3,000 per document (degree, transcript, provisional certificate or equivalence). Paid through 1-Link 1-Bill.", "فی دستاویز ۳,۰۰۰ روپے (ڈگری، ٹرانسکرپٹ، عارضی سرٹیفکیٹ یا ایکویویلنس)۔ ون لنک ون بل سے ادائیگی۔"),
  paymentMethods: ["1-Link 1-Bill (any bank app / ATM)"],
  eligibility: b("Graduates of HEC-recognized universities and degree-awarding institutes.", "ایچ ای سی سے منظور شدہ یونیورسٹیوں اور اداروں کے فارغ التحصیل۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://www.hec.gov.pk/english/news/news/Pages/Paperless-Degree-Attestation.aspx", "https://eservices.hec.gov.pk"],
  keywords: ["hec attestation", "degree attestation", "degree verification", "ایچ ای سی", "ڈگری تصدیق", "hec fee"],
  fees: [
    { label: b("Per document", "فی دستاویز"), amount: 3000, isHeadline: true, payAt: b("1-Link 1-Bill", "ون لنک ون بل") },
  ],
  documents: [
    { label: b("Scanned degree and transcript (colour)", "ڈگری اور ٹرانسکرپٹ کی رنگین اسکین") },
    { label: b("CNIC / NICOP", "شناختی کارڈ / نائیکوپ") },
    { label: b("Matric and Intermediate certificates (scans)", "میٹرک اور انٹرمیڈیٹ سرٹیفکیٹ (اسکین)") },
  ],
  steps: [
    { title: b("Create an account on HEC eServices", "ایچ ای سی ای سروسز پر اکاؤنٹ بنائیں"), body: b("Register on eservices.hec.gov.pk with your CNIC and complete your education profile.", "eservices.hec.gov.pk پر شناختی کارڈ سے رجسٹر ہو کر تعلیمی پروفائل مکمل کریں۔") },
    { title: b("Apply for attestation", "تصدیق کی درخواست دیں"), body: b("Select the degree/transcript and upload scans. HEC verifies directly with your university.", "ڈگری / ٹرانسکرپٹ منتخب کر کے اسکین اپ لوڈ کریں۔ ایچ ای سی براہ راست یونیورسٹی سے تصدیق کرتا ہے۔") },
    { title: b("Pay via 1-Bill", "ون بل سے ادائیگی"), body: b("Pay the generated 1-Bill voucher from any bank app, JazzCash, Easypaisa or ATM.", "بنے ہوئے ون بل واؤچر کی ادائیگی کسی بھی بینک ایپ، جاز کیش، ایزی پیسہ یا اے ٹی ایم سے کریں۔") },
    { title: b("Download the e-Attestation Certificate", "ای اٹیسٹیشن سرٹیفکیٹ ڈاؤن لوڈ کریں"), body: b("When approved, download the certificate with its QR code. Anyone can verify it online.", "منظوری کے بعد کیو آر کوڈ والا سرٹیفکیٹ ڈاؤن لوڈ کریں۔ کوئی بھی اسے آن لائن تصدیق کر سکتا ہے۔") },
  ],
  tips: [
    { text: b("You no longer need to visit HEC or send originals by courier. Ignore anyone selling 'HEC appointments'.", "اب ایچ ای سی جانے یا اصل دستاویزات کوریئر کرنے کی ضرورت نہیں۔ 'ایچ ای سی اپوائنٹمنٹ' بیچنے والوں سے بچیں۔"), isWarning: true },
  ],
  faqs: [
    { question: b("What is the HEC attestation fee?", "ایچ ای سی تصدیق کی فیس؟"), answer: b("Rs. 3,000 per document.", "فی دستاویز ۳,۰۰۰ روپے۔") },
  ],
};

/** Punjab driving licence (DLIMS): learner Rs 500; car total Rs 1,980; motorcycle Rs 980. */
export const punjabDrivingLicence: GuideSeed = {
  slug: "driving-licence",
  scope: "PROVINCIAL",
  scopeKey: "punjab",
  province: "PUNJAB",
  categorySlug: "police-legal",
  officeSlug: "punjab-dlims",
  title: b("Driving Licence in Punjab (Learner + Permanent)", "پنجاب میں ڈرائیونگ لائسنس (لرنر + مستقل)"),
  summary: b(
    "Get a learner permit online, practise for 42 days, then pass the test at a Punjab traffic police licensing centre. The licence is couriered home and also available as an e-licence.",
    "آن لائن لرنر پرمٹ لیں، ۴۲ دن مشق کریں، پھر پنجاب ٹریفک پولیس لائسنسنگ سینٹر میں ٹیسٹ پاس کریں۔ لائسنس گھر کوریئر ہوتا ہے اور ای لائسنس بھی دستیاب ہے۔",
  ),
  estimatedTime: b("Learner: online in minutes. Test day: 2–4 hours. Licence by courier in about 2 weeks.", "لرنر: آن لائن چند منٹ۔ ٹیسٹ کا دن: ۲ سے ۴ گھنٹے۔ لائسنس تقریباً ۲ ہفتے میں کوریئر۔"),
  processingDaysMin: 42,
  processingDaysMax: 60,
  officialFeeHeadline: 1980,
  agentFeeMin: 5000,
  agentFeeMax: 15000,
  feeNote: b(
    "Headline: car licence total (test Rs. 150 + licence Rs. 1,350 + courier Rs. 480). Learner permit is extra: Rs. 500 per category. Motorcycle total is Rs. 980.",
    "نمایاں فیس: کار لائسنس کل (ٹیسٹ ۱۵۰ + لائسنس ۱,۳۵۰ + کوریئر ۴۸۰ روپے)۔ لرنر پرمٹ الگ: فی کیٹیگری ۵۰۰ روپے۔ موٹر سائیکل کل ۹۸۰ روپے۔",
  ),
  paymentMethods: ["e-Pay Punjab", "Bank"],
  eligibility: b("Age 18+ for car and motorcycle. Valid CNIC. Must hold a learner permit for at least 42 days.", "کار اور موٹر سائیکل کے لیے ۱۸ سال یا زائد عمر۔ درست شناختی کارڈ۔ کم از کم ۴۲ دن پرانا لرنر پرمٹ۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://dlims.punjab.gov.pk", "https://www.punjabpolice.gov.pk"],
  keywords: ["driving licence punjab", "learner licence", "dlims", "license fee lahore", "ڈرائیونگ لائسنس", "لرنر", "car license", "motorcycle license"],
  fees: [
    { label: b("Learner permit (per category)", "لرنر پرمٹ (فی کیٹیگری)"), amount: 500 },
    { label: b("Car licence: test + licence + courier", "کار لائسنس: ٹیسٹ + لائسنس + کوریئر"), amount: 1980, isHeadline: true, payAt: b("e-Pay Punjab", "ای پے پنجاب") },
    { label: b("Motorcycle licence: test + licence + courier", "موٹر سائیکل لائسنس: ٹیسٹ + لائسنس + کوریئر"), amount: 980 },
  ],
  documents: [
    { label: b("Original CNIC", "اصل شناختی کارڈ"), isOriginal: true },
    { label: b("Learner permit (at least 42 days old)", "لرنر پرمٹ (کم از کم ۴۲ دن پرانا)") },
    { label: b("Medical certificate (if asked)", "میڈیکل سرٹیفکیٹ (اگر مانگا جائے)"), isOptional: true },
  ],
  steps: [
    { title: b("Apply for a learner permit online", "آن لائن لرنر پرمٹ کی درخواست"), body: b("Use dlims.punjab.gov.pk or the Punjab Police app. Pay Rs. 500 per category via e-Pay and download the permit.", "dlims.punjab.gov.pk یا پنجاب پولیس ایپ استعمال کریں۔ ای پے سے فی کیٹیگری ۵۰۰ روپے ادا کر کے پرمٹ ڈاؤن لوڈ کریں۔") },
    { title: b("Practise for 42 days", "۴۲ دن مشق کریں"), body: b("Drive only with a licensed driver beside you and an 'L' sign.", "صرف لائسنس یافتہ ڈرائیور کو ساتھ بٹھا کر اور 'L' نشان لگا کر گاڑی چلائیں۔") },
    { title: b("Take the test at a licensing centre", "لائسنسنگ سینٹر پر ٹیسٹ دیں"), body: b("Computer sign test first, then the driving test (parking and road).", "پہلے کمپیوٹر پر سائن ٹیسٹ، پھر ڈرائیونگ ٹیسٹ (پارکنگ اور سڑک)۔"), counter: b("Testing area", "ٹیسٹنگ ایریا") },
    { title: b("Pay and receive by courier", "فیس دیں اور کوریئر سے وصول کریں"), body: b("After passing, pay the licence and courier fee. The card arrives at your address; the e-licence appears on DLIMS.", "پاس ہونے کے بعد لائسنس اور کوریئر فیس ادا کریں۔ کارڈ گھر آ جاتا ہے؛ ای لائسنس ڈی ایل آئی ایم ایس پر دستیاب ہوتا ہے۔") },
  ],
  tips: [
    { text: b("A licence 'without test' from an agent is illegal and can be cancelled.", "ایجنٹ سے 'بغیر ٹیسٹ' لائسنس غیر قانونی ہے اور منسوخ ہو سکتا ہے۔"), isWarning: true },
    { text: b("Prepare for the sign test using the Punjab Police app's practice section.", "سائن ٹیسٹ کی تیاری پنجاب پولیس ایپ کے پریکٹس سیکشن سے کریں۔") },
  ],
  faqs: [
    { question: b("How much is a car licence in Punjab?", "پنجاب میں کار لائسنس کی فیس؟"), answer: b("Rs. 1,980 total (plus Rs. 500 for the learner permit).", "کل ۱,۹۸۰ روپے (لرنر پرمٹ کے ۵۰۰ روپے الگ)۔") },
    { question: b("How long must I wait after the learner permit?", "لرنر کے بعد کتنا انتظار؟"), answer: b("At least 42 days.", "کم از کم ۴۲ دن۔") },
  ],
};

/** Sindh driving licence: learner Rs 50/100/150; permanent car+motorcycle Rs 1,410 (3 yrs). */
export const sindhDrivingLicence: GuideSeed = {
  slug: "driving-licence",
  scope: "PROVINCIAL",
  scopeKey: "sindh",
  province: "SINDH",
  categorySlug: "police-legal",
  officeSlug: "sindh-dl-branch",
  title: b("Driving Licence in Sindh (Learner + Permanent)", "سندھ میں ڈرائیونگ لائسنس (لرنر + مستقل)"),
  summary: b(
    "Get a learner licence, then the permanent licence after a medical check and driving test at a Sindh licence branch. Book a pre-appointment online to skip the queue.",
    "لرنر لائسنس لیں، پھر سندھ لائسنس برانچ میں میڈیکل چیک اور ڈرائیونگ ٹیسٹ کے بعد مستقل لائسنس حاصل کریں۔ قطار سے بچنے کے لیے آن لائن پیشگی اپوائنٹمنٹ لیں۔",
  ),
  estimatedTime: b("Learner same day. Permanent: test day 2–4 hours, card in about 2–3 weeks.", "لرنر اسی دن۔ مستقل: ٹیسٹ کا دن ۲ سے ۴ گھنٹے، کارڈ تقریباً ۲ سے ۳ ہفتے۔"),
  processingDaysMin: 14,
  processingDaysMax: 21,
  officialFeeHeadline: 1410,
  agentFeeMin: 5000,
  agentFeeMax: 15000,
  feeNote: b(
    "Headline: permanent car + motorcycle licence for 3 years. Extra charges at the branch: lamination Rs. 250, NADRA verification Rs. 65, medical Rs. 100, courier (TCS) Rs. 38 in Karachi or Rs. 55 elsewhere.",
    "نمایاں فیس: کار + موٹر سائیکل مستقل لائسنس ۳ سال کے لیے۔ برانچ میں اضافی چارجز: لیمینیشن ۲۵۰، نادرا تصدیق ۶۵، میڈیکل ۱۰۰، کوریئر (ٹی سی ایس) کراچی ۳۸ یا دیگر شہر ۵۵ روپے۔",
  ),
  paymentMethods: ["Bank / counter at licence branch"],
  eligibility: b("Age 18+ with valid CNIC. Learner licence must be held for the required period before the test.", "۱۸ سال یا زائد عمر اور درست شناختی کارڈ۔ ٹیسٹ سے پہلے مقررہ مدت تک لرنر لائسنس ہونا ضروری ہے۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://dls.gos.pk", "https://www.sindhpolice.gov.pk"],
  keywords: ["driving licence sindh", "karachi license", "learner license karachi", "ڈرائیونگ لائسنس کراچی", "سندھ لائسنس", "dls sindh"],
  fees: [
    { label: b("Learner: motorcycle", "لرنر: موٹر سائیکل"), amount: 50 },
    { label: b("Learner: car", "لرنر: کار"), amount: 100 },
    { label: b("Learner: car + motorcycle", "لرنر: کار + موٹر سائیکل"), amount: 150 },
    { label: b("Permanent car + motorcycle · 3 years", "مستقل کار + موٹر سائیکل · ۳ سال"), amount: 1410, isHeadline: true, payAt: b("Licence branch", "لائسنس برانچ") },
    { label: b("Permanent car + motorcycle · 5 years", "مستقل کار + موٹر سائیکل · ۵ سال"), amount: 1860 },
    { kind: "INCIDENTAL", label: b("Lamination", "لیمینیشن"), amount: 250 },
    { kind: "INCIDENTAL", label: b("NADRA verification", "نادرا تصدیق"), amount: 65 },
    { kind: "INCIDENTAL", label: b("Medical", "میڈیکل"), amount: 100 },
  ],
  documents: [
    { label: b("Original CNIC + copy", "اصل شناختی کارڈ + کاپی"), isOriginal: true },
    { label: b("Learner licence (for permanent)", "لرنر لائسنس (مستقل کے لیے)") },
  ],
  steps: [
    { title: b("Book a pre-appointment", "پیشگی اپوائنٹمنٹ لیں"), body: b("Book online on dls.gos.pk for your nearest licence branch.", "dls.gos.pk پر قریبی لائسنس برانچ کے لیے آن لائن وقت لیں۔") },
    { title: b("Get the learner licence", "لرنر لائسنس لیں"), body: b("At the branch, pay the learner fee and pass the sign test. The learner is valid for one year.", "برانچ میں لرنر فیس ادا کر کے سائن ٹیسٹ پاس کریں۔ لرنر ایک سال کے لیے کارآمد ہے۔"), counter: b("Learner counter", "لرنر کاؤنٹر") },
    { title: b("Medical and driving test", "میڈیکل اور ڈرائیونگ ٹیسٹ"), body: b("Return for the permanent licence: medical check, then the driving test.", "مستقل لائسنس کے لیے دوبارہ آئیں: میڈیکل چیک، پھر ڈرائیونگ ٹیسٹ۔"), counter: b("Medical / test track", "میڈیکل / ٹیسٹ ٹریک") },
    { title: b("Pay and collect", "فیس دیں اور وصول کریں"), body: b("Pay the licence fee and extras. The card is delivered by TCS.", "لائسنس فیس اور اضافی چارجز ادا کریں۔ کارڈ ٹی سی ایس سے پہنچایا جاتا ہے۔") },
  ],
  tips: [
    { text: b("Fees in Sindh are far lower than most agents claim: total permanent cost is under Rs. 2,000.", "سندھ میں فیس ایجنٹس کے بتائے سے کہیں کم ہے: مستقل لائسنس کا کل خرچ ۲,۰۰۰ روپے سے کم ہے۔"), isWarning: true },
  ],
  faqs: [
    { question: b("What is the learner fee in Karachi?", "کراچی میں لرنر فیس؟"), answer: b("Rs. 50 motorcycle, Rs. 100 car, Rs. 150 both.", "موٹر سائیکل ۵۰، کار ۱۰۰، دونوں ۱۵۰ روپے۔") },
  ],
};

export const educationDrivingGuides = [hecAttestation, punjabDrivingLicence, sindhDrivingLicence];
