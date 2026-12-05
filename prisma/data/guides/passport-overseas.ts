import { b, type GuideSeed } from "../types";

const VERIFIED = "2026-12-05";

/** First passport: same DGIP fee table as renewal (36pp 5yr Rs 9,000 normal). */
export const firstPassport: GuideSeed = {
  slug: "new-passport-first-time",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "passport-travel",
  officeSlug: "dgip-regional-passport-offices",
  title: b("First-Time Passport (New Machine Readable / E-Passport)", "پہلی بار پاسپورٹ بنوانا"),
  summary: b(
    "Apply for your first Pakistani passport at any Regional Passport Office or NADRA passport counter. Bring only your CNIC (or B-Form for children). Photo and fingerprints are taken at the office.",
    "اپنا پہلا پاکستانی پاسپورٹ کسی بھی ریجنل پاسپورٹ آفس یا نادرا پاسپورٹ کاؤنٹر پر بنوائیں۔ صرف شناختی کارڈ (بچوں کے لیے ب فارم) لائیں۔ تصویر اور انگلیوں کے نشانات دفتر میں لیے جاتے ہیں۔",
  ),
  estimatedTime: b("2–4 hours at the office. Normal ~21 working days, urgent ~5 working days.", "دفتر میں ۲ سے ۴ گھنٹے۔ نارمل تقریباً ۲۱ ورکنگ دن، ارجنٹ تقریباً ۵ ورکنگ دن۔"),
  processingDaysMin: 5,
  processingDaysMax: 21,
  officialFeeHeadline: 9000,
  agentFeeMin: 5000,
  agentFeeMax: 15000,
  feeNote: b(
    "Headline: 36 pages, 5-year validity, normal. Pay the bank challan before visiting (or at the bank booth in the office). Agent figures are community estimates.",
    "نمایاں فیس: ۳۶ صفحات، ۵ سالہ میعاد، نارمل۔ دفتر جانے سے پہلے بینک چالان جمع کروائیں (یا دفتر میں بینک بوتھ پر)۔ ایجنٹ کی رقم عوامی اندازہ ہے۔",
  ),
  paymentMethods: ["Bank challan (NBP and designated banks)", "1-Link / mobile banking (PSID)"],
  eligibility: b("Pakistani citizens with a valid CNIC. Children under 18 apply with a B-Form and a parent present.", "درست شناختی کارڈ رکھنے والے پاکستانی شہری۔ ۱۸ سال سے کم بچے ب فارم اور والدین کی موجودگی میں۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://dgip.gov.pk/fee-schedule", "https://dgip.gov.pk"],
  keywords: ["new passport", "first passport", "passport fee", "e-passport", "پاسپورٹ", "نیا پاسپورٹ", "passport kaise banaye"],
  fees: [
    { label: b("36 pages · 5 years · Normal", "۳۶ صفحات · ۵ سال · نارمل"), amount: 9000, isHeadline: true, payAt: b("Bank (challan / PSID)", "بینک (چالان / پی ایس آئی ڈی)") },
    { label: b("36 pages · 5 years · Urgent", "۳۶ صفحات · ۵ سال · ارجنٹ"), amount: 15000 },
    { label: b("36 pages · 10 years · Normal", "۳۶ صفحات · ۱۰ سال · نارمل"), amount: 13500 },
    { label: b("36 pages · 10 years · Urgent", "۳۶ صفحات · ۱۰ سال · ارجنٹ"), amount: 22500 },
    { label: b("72 pages · 5 years · Normal", "۷۲ صفحات · ۵ سال · نارمل"), amount: 16500 },
    { label: b("72 pages · 5 years · Urgent", "۷۲ صفحات · ۵ سال · ارجنٹ"), amount: 27000 },
    { label: b("72 pages · 10 years · Normal", "۷۲ صفحات · ۱۰ سال · نارمل"), amount: 24750 },
    { label: b("72 pages · 10 years · Urgent", "۷۲ صفحات · ۱۰ سال · ارجنٹ"), amount: 40500 },
  ],
  documents: [
    { label: b("Original valid CNIC (adults)", "اصل درست شناختی کارڈ (بالغ)"), isOriginal: true },
    { label: b("B-Form / CRC (children)", "ب فارم / سی آر سی (بچے)"), isOriginal: true, isOptional: true },
    { label: b("Parent's original CNIC (for children)", "والد یا والدہ کا اصل شناختی کارڈ (بچوں کے لیے)"), isOriginal: true, isOptional: true },
    { label: b("Paid fee challan / receipt", "ادا شدہ فیس چالان / رسید") },
    { label: b("Government servants: NOC from department", "سرکاری ملازمین: محکمے کا این او سی"), isOptional: true },
  ],
  steps: [
    { title: b("Pay the fee", "فیس ادا کریں"), body: b("Generate a PSID / challan for your passport type and pay at the bank or via mobile banking.", "پاسپورٹ کی قسم کے مطابق پی ایس آئی ڈی / چالان بنا کر بینک یا موبائل بینکنگ سے فیس ادا کریں۔"), tip: b("The 10-year passport costs only 50% more than 5 years: better value for adults.", "۱۰ سالہ پاسپورٹ ۵ سالہ سے صرف ۵۰ فیصد مہنگا ہے: بالغوں کے لیے بہتر۔") },
    { title: b("Go to the passport office early", "پاسپورٹ آفس جلدی جائیں"), body: b("Any RPO or NADRA passport counter in Pakistan. Bring your original CNIC and challan.", "پاکستان کا کوئی بھی آر پی او یا نادرا پاسپورٹ کاؤنٹر۔ اصل شناختی کارڈ اور چالان ساتھ لائیں۔"), counter: b("Token counter", "ٹوکن کاؤنٹر") },
    { title: b("Photo, fingerprints and data entry", "تصویر، انگلیوں کے نشانات اور ڈیٹا انٹری"), body: b("Your photo is taken (wear normal clothes, no white). Fingerprints and signature follow, then data entry.", "آپ کی تصویر لی جاتی ہے (عام لباس، سفید نہیں)۔ پھر انگلیوں کے نشانات، دستخط اور ڈیٹا انٹری۔"), counter: b("Photo & biometrics", "تصویر اور بائیومیٹرک") },
    { title: b("Review the printed form", "پرنٹ شدہ فارم چیک کریں"), body: b("Check name, father's name, date and place of birth. Sign only when everything is correct.", "نام، والد کا نام، تاریخ اور جائے پیدائش چیک کریں۔ سب درست ہو تو دستخط کریں۔"), counter: b("Data verification", "ڈیٹا تصدیق") },
    { title: b("Track and collect", "اسٹیٹس دیکھیں اور وصول کریں"), body: b("Track on dgip.gov.pk with your tracking ID. Collect from the same office when SMS arrives.", "ٹریکنگ آئی ڈی سے dgip.gov.pk پر اسٹیٹس دیکھیں۔ ایس ایم ایس آنے پر اسی دفتر سے وصول کریں۔") },
  ],
  tips: [
    { text: b("You don't need an agent: the office takes your photo and fills the form for you.", "ایجنٹ کی ضرورت نہیں: دفتر خود تصویر لیتا ہے اور فارم بھرتا ہے۔"), isWarning: true },
    { text: b("Make sure your CNIC is valid and your NADRA data is correct first; the passport copies it.", "پہلے یقینی بنائیں کہ شناختی کارڈ درست ہے اور نادرا ڈیٹا صحیح ہے؛ پاسپورٹ اسی سے بنتا ہے۔") },
  ],
  faqs: [
    { question: b("How much is a new passport in 2026?", "۲۰۲۶ میں نئے پاسپورٹ کی فیس کتنی ہے؟"), answer: b("Rs. 9,000 for 36 pages / 5 years normal; Rs. 13,500 for 10 years. Urgent costs more.", "۳۶ صفحات / ۵ سال نارمل ۹,۰۰۰ روپے؛ ۱۰ سال ۱۳,۵۰۰ روپے۔ ارجنٹ زیادہ ہے۔") },
    { question: b("Do I need photographs?", "کیا تصاویر لانی ہوں گی؟"), answer: b("No. The photo is taken at the passport office.", "نہیں۔ تصویر پاسپورٹ آفس میں لی جاتی ہے۔") },
  ],
};

/** Protector of Emigrants, direct employment: Rs 9,200 total (Pak Observer, 2026). */
export const protectorEmigrants: GuideSeed = {
  slug: "protector-of-emigrants-registration",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "overseas-employment",
  officeSlug: "protector-of-emigrants",
  title: b("Protector Stamp / Emigrant Registration (Going Abroad for Work)", "پروٹیکٹر / بیرون ملک ملازمت کے لیے رجسٹریشن"),
  summary: b(
    "Anyone going abroad on a work visa must register with the Bureau of Emigration (the 'protector'). It includes life insurance and OPF welfare membership.",
    "ورک ویزا پر بیرون ملک جانے والے ہر شخص کو بیورو آف امیگریشن ('پروٹیکٹر') میں رجسٹریشن کروانی ہوتی ہے۔ اس میں لائف انشورنس اور او پی ایف ویلفیئر رکنیت شامل ہے۔",
  ),
  estimatedTime: b("Usually the same day once documents are complete.", "دستاویزات مکمل ہوں تو عموماً اسی دن۔"),
  officialFeeHeadline: 9200,
  agentFeeMin: 15000,
  agentFeeMax: 40000,
  feeNote: b(
    "Total for direct employment (visa you arranged yourself): OPF welfare fund Rs. 4,000 + State Life insurance Rs. 2,500 + registration Rs. 2,500 + OEC fee Rs. 200. Payment is digital; the Bureau has banned cash. Through a licensed promoter, extra promoter charges apply.",
    "براہ راست ملازمت (خود حاصل کردہ ویزا) کا کل خرچ: او پی ایف ویلفیئر ۴,۰۰۰ + اسٹیٹ لائف انشورنس ۲,۵۰۰ + رجسٹریشن ۲,۵۰۰ + او ای سی فیس ۲۰۰ روپے۔ ادائیگی ڈیجیٹل ہے؛ بیورو نے نقد وصولی پر پابندی لگا رکھی ہے۔ لائسنس یافتہ پروموٹر کے ذریعے جانے پر پروموٹر کے اضافی چارجز ہیں۔",
  ),
  paymentMethods: ["Online / bank (PSID)", "No cash"],
  eligibility: b("Pakistanis going abroad on a work or employment visa.", "ورک یا ایمپلائمنٹ ویزا پر بیرون ملک جانے والے پاکستانی۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://pakobserver.net/bureau-of-emigration-bans-cash-collection/", "https://beoe.gov.pk"],
  keywords: ["protector", "protector stamp", "emigration", "beoe", "work visa", "پروٹیکٹر", "بیرون ملک ملازمت", "saudi visa protector"],
  fees: [
    { label: b("OPF welfare fund", "او پی ایف ویلفیئر فنڈ"), amount: 4000 },
    { label: b("State Life insurance", "اسٹیٹ لائف انشورنس"), amount: 2500 },
    { label: b("Emigrant registration", "امیگرنٹ رجسٹریشن"), amount: 2500 },
    { label: b("OEC fee", "او ای سی فیس"), amount: 200 },
    { label: b("Total (direct employment)", "کل (براہ راست ملازمت)"), amount: 9200, isHeadline: true, payAt: b("Online / bank, no cash", "آن لائن / بینک، نقد نہیں") },
  ],
  documents: [
    { label: b("Valid passport (at least 6 months)", "درست پاسپورٹ (کم از کم ۶ ماہ)"), isOriginal: true },
    { label: b("Original CNIC", "اصل شناختی کارڈ"), isOriginal: true },
    { label: b("Work visa and employment contract", "ورک ویزا اور ملازمت کا معاہدہ") },
    { label: b("Medical fitness certificate (GAMCA for Gulf countries)", "میڈیکل فٹنس سرٹیفکیٹ (خلیجی ممالک کے لیے گیمکا)") },
    { label: b("Nominee details (for insurance)", "نامزد شخص کی تفصیل (انشورنس کے لیے)") },
  ],
  steps: [
    { title: b("Register on the Bureau's e-system", "بیورو کے ای سسٹم پر رجسٹر ہوں"), body: b("Start your registration online on beoe.gov.pk and upload visa and contract.", "beoe.gov.pk پر آن لائن رجسٹریشن شروع کر کے ویزا اور معاہدہ اپ لوڈ کریں۔") },
    { title: b("Pay the fees digitally", "فیس ڈیجیٹل ادا کریں"), body: b("Pay via the generated PSID at a bank or mobile app. Keep the receipts.", "بنائے گئے پی ایس آئی ڈی سے بینک یا موبائل ایپ میں ادا کریں۔ رسیدیں رکھیں۔") },
    { title: b("Visit the Protector office", "پروٹیکٹر آفس جائیں"), body: b("Give biometrics and attend the short briefing. Your registration/protector is issued.", "بائیومیٹرک دیں اور مختصر بریفنگ میں شرکت کریں۔ رجسٹریشن / پروٹیکٹر جاری ہوتا ہے۔"), counter: b("Protector of Emigrants", "پروٹیکٹر آف امیگرنٹس") },
  ],
  tips: [
    { text: b("Never pay a 'protector' fee in cash to anyone: the Bureau takes digital payment only.", "کسی کو 'پروٹیکٹر' کی فیس نقد نہ دیں: بیورو صرف ڈیجیٹل ادائیگی لیتا ہے۔"), isWarning: true },
    { text: b("Check that your recruiting agent is licensed on beoe.gov.pk. Report fake agents to FIA.", "beoe.gov.pk پر تصدیق کریں کہ آپ کا ریکروٹنگ ایجنٹ لائسنس یافتہ ہے۔ جعلی ایجنٹس کی شکایت ایف آئی اے کو کریں۔"), isWarning: true },
  ],
  faqs: [
    { question: b("How much is the protector fee?", "پروٹیکٹر کی فیس کتنی ہے؟"), answer: b("Rs. 9,200 in total for direct employment.", "براہ راست ملازمت کے لیے کل ۹,۲۰۰ روپے۔") },
  ],
};

/** MOFA attestation: Rs 3,000 personal/educational; online since Oct 2026. */
export const mofaAttestation: GuideSeed = {
  slug: "mofa-document-attestation",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "overseas-employment",
  officeSlug: "mofa-attestation",
  title: b("MOFA Attestation of Documents (Degrees, Nikah Nama, Certificates)", "وزارت خارجہ سے دستاویزات کی تصدیق"),
  summary: b(
    "Documents used abroad (degrees, birth/marriage certificates, FRC, police certificates) usually need attestation by the Ministry of Foreign Affairs. Apply online and get an e-certificate by email.",
    "بیرون ملک استعمال ہونے والی دستاویزات (ڈگریاں، پیدائش / نکاح سرٹیفکیٹ، ایف آر سی، پولیس سرٹیفکیٹ) کی عموماً وزارت خارجہ سے تصدیق ضروری ہوتی ہے۔ آن لائن درخواست دیں اور ای میل پر ای سرٹیفکیٹ حاصل کریں۔",
  ),
  estimatedTime: b("A few working days online. Camp office visits are usually same-day.", "آن لائن چند ورکنگ دن۔ کیمپ آفس میں عموماً اسی دن۔"),
  processingDaysMin: 1,
  processingDaysMax: 7,
  officialFeeHeadline: 3000,
  agentFeeMin: 5000,
  agentFeeMax: 12000,
  feeNote: b("Per document: personal or educational Rs. 3,000; legal Rs. 4,500; commercial Rs. 12,000.", "فی دستاویز: ذاتی یا تعلیمی ۳,۰۰۰ روپے؛ قانونی ۴,۵۰۰ روپے؛ کمرشل ۱۲,۰۰۰ روپے۔"),
  paymentMethods: ["Online (1-Link / card)", "Bank"],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://mofa.gov.pk/attestation", "https://dailytimes.com.pk/mofa-launches-online-attestation-system/"],
  keywords: ["mofa attestation", "foreign office attestation", "apostille", "degree attestation for abroad", "وزارت خارجہ تصدیق", "اٹیسٹیشن"],
  fees: [
    { label: b("Personal / educational document", "ذاتی / تعلیمی دستاویز"), amount: 3000, isHeadline: true, payAt: b("Online or bank", "آن لائن یا بینک") },
    { label: b("Legal document", "قانونی دستاویز"), amount: 4500 },
    { label: b("Commercial document", "کمرشل دستاویز"), amount: 12000 },
  ],
  documents: [
    { label: b("The original document", "اصل دستاویز"), isOriginal: true },
    { label: b("Prior attestation: HEC (degrees) or IBCC (Matric/Inter)", "پیشگی تصدیق: ایچ ای سی (ڈگری) یا آئی بی سی سی (میٹرک / انٹر)"),
      note: b("MOFA attests only after the issuing body or HEC/IBCC has verified it.", "وزارت خارجہ تب ہی تصدیق کرتی ہے جب جاری کنندہ ادارہ یا ایچ ای سی / آئی بی سی سی تصدیق کر چکا ہو۔") },
    { label: b("Copy of CNIC / passport", "شناختی کارڈ / پاسپورٹ کی کاپی") },
  ],
  steps: [
    { title: b("Get the first-level attestation", "پہلے مرحلے کی تصدیق کروائیں"), body: b("Degrees: HEC. Matric/Inter: IBCC. Nikah Nama / birth certificates: the issuing authority (Union Council, NADRA).", "ڈگریاں: ایچ ای سی۔ میٹرک / انٹر: آئی بی سی سی۔ نکاح نامہ / پیدائش سرٹیفکیٹ: جاری کنندہ ادارہ (یونین کونسل، نادرا)۔") },
    { title: b("Apply on MOFA's online system", "وزارت خارجہ کے آن لائن نظام پر درخواست دیں"), body: b("Create an account on the MOFA attestation portal, upload documents, and choose the category.", "وزارت خارجہ کے اٹیسٹیشن پورٹل پر اکاؤنٹ بنائیں، دستاویزات اپ لوڈ کریں اور کیٹیگری منتخب کریں۔") },
    { title: b("Pay and receive the e-certificate", "فیس دیں اور ای سرٹیفکیٹ وصول کریں"), body: b("Pay online. The attestation e-certificate is emailed to you and can be verified by the embassy.", "آن لائن ادائیگی کریں۔ تصدیقی ای سرٹیفکیٹ آپ کو ای میل ہو جاتا ہے جسے سفارتخانہ تصدیق کر سکتا ہے۔") },
  ],
  tips: [
    { text: b("Many embassies (UAE, Saudi Arabia, Qatar) need their own embassy attestation after MOFA.", "کئی سفارتخانے (یو اے ای، سعودی عرب، قطر) وزارت خارجہ کے بعد اپنی سفارتخانہ تصدیق بھی مانگتے ہیں۔") },
    { text: b("Pakistan is in the Apostille Convention: many countries accept a MOFA apostille instead.", "پاکستان اپوسٹل کنونشن کا رکن ہے: کئی ممالک وزارت خارجہ کا اپوسٹل قبول کرتے ہیں۔") },
  ],
  faqs: [
    { question: b("What does MOFA attestation cost?", "وزارت خارجہ تصدیق کی فیس؟"), answer: b("Rs. 3,000 per personal or educational document.", "فی ذاتی یا تعلیمی دستاویز ۳,۰۰۰ روپے۔") },
  ],
};

export const passportOverseasGuides = [firstPassport, protectorEmigrants, mofaAttestation];
