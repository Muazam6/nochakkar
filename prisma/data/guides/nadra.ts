import { b, type GuideSeed } from "../types";

const NADRA_OFFICE = "nadra-registration-centres";
const VERIFIED = "2026-12-05";

/** Smart CNIC: NADRA fee schedule as reported Sept 2026 (ARY, Tribune). First CNIC free in normal category. */
export const nadraCnic: GuideSeed = {
  slug: "cnic-smart-card-new-renewal",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "nadra-identity",
  officeSlug: NADRA_OFFICE,
  title: b("CNIC / Smart ID Card: New, Renewal & Modification (NADRA)", "شناختی کارڈ / اسمارٹ کارڈ: نیا، تجدید اور ترمیم (نادرا)"),
  summary: b(
    "Get your first ID card at 18 (free in the normal category), renew an expiring card, or change your address, name or marital status. Apply at any NADRA centre or from home on the Pak-ID app.",
    "۱۸ سال کی عمر میں پہلا شناختی کارڈ (نارمل کیٹیگری میں مفت) بنوائیں، میعاد ختم ہونے والے کارڈ کی تجدید کروائیں یا پتہ، نام یا ازدواجی حیثیت تبدیل کروائیں۔ کسی بھی نادرا سینٹر پر یا گھر بیٹھے پاک آئی ڈی ایپ سے درخواست دیں۔",
  ),
  estimatedTime: b("About 1 hour at the centre. Delivery: normal ~31 days, urgent ~15–23 days, executive ~7–9 days.", "سینٹر میں تقریباً ایک گھنٹہ۔ وصولی: نارمل تقریباً ۳۱ دن، ارجنٹ ۱۵ تا ۲۳ دن، ایگزیکٹو ۷ تا ۹ دن۔"),
  processingDaysMin: 7,
  processingDaysMax: 31,
  officialFeeHeadline: 750,
  agentFeeMin: 2000,
  agentFeeMax: 5000,
  feeNote: b(
    "Headline: Smart ID card, normal category (new, renewal, modification or duplicate). Your first-ever CNIC is free in the normal category. The fee is paid at the NADRA counter or in the Pak-ID app. Agent figures are community estimates.",
    "نمایاں فیس: اسمارٹ شناختی کارڈ، نارمل کیٹیگری (نیا، تجدید، ترمیم یا ڈپلیکیٹ)۔ زندگی کا پہلا شناختی کارڈ نارمل کیٹیگری میں مفت ہے۔ فیس نادرا کاؤنٹر یا پاک آئی ڈی ایپ میں ادا ہوتی ہے۔ ایجنٹ کی رقم عوامی اندازہ ہے۔",
  ),
  paymentMethods: ["NADRA counter", "Pak-ID app (card / bank)"],
  eligibility: b(
    "Pakistani citizens aged 18 and over. For a first card, bring your B-Form or birth certificate and a parent's CNIC. A blood relative with a CNIC must come with you if your parents are not available.",
    "۱۸ سال یا اس سے زائد عمر کے پاکستانی شہری۔ پہلے کارڈ کے لیے ب فارم یا پیدائش سرٹیفکیٹ اور والدین میں سے کسی کا شناختی کارڈ لائیں۔ والدین موجود نہ ہوں تو کسی خونی رشتہ دار کا شناختی کارڈ کے ساتھ آنا ضروری ہے۔",
  ),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://arynews.tv/nadra-announces-new-fee-structure-for-its-services", "https://www.nadra.gov.pk"],
  keywords: ["cnic", "id card", "smart card", "nadra", "shanakhti card", "cnic renewal", "cnic modification", "شناختی کارڈ", "نادرا", "id card fee"],
  fees: [
    { label: b("Smart ID card · Normal", "اسمارٹ کارڈ · نارمل"), amount: 750, isHeadline: true, payAt: b("NADRA counter or Pak-ID app", "نادرا کاؤنٹر یا پاک آئی ڈی ایپ") },
    { label: b("Smart ID card · Urgent", "اسمارٹ کارڈ · ارجنٹ"), amount: 1500 },
    { label: b("Smart ID card · Executive", "اسمارٹ کارڈ · ایگزیکٹو"), amount: 2500 },
    { label: b("First-ever CNIC · Normal", "پہلا شناختی کارڈ · نارمل"), amount: 0 },
    { label: b("First-ever CNIC · Urgent", "پہلا شناختی کارڈ · ارجنٹ"), amount: 1150 },
    { label: b("First-ever CNIC · Executive", "پہلا شناختی کارڈ · ایگزیکٹو"), amount: 2150 },
  ],
  documents: [
    { label: b("Old CNIC (for renewal or modification)", "پرانا شناختی کارڈ (تجدید یا ترمیم کے لیے)"), isOriginal: true, isOptional: true },
    { label: b("B-Form or birth certificate (first card)", "ب فارم یا پیدائش سرٹیفکیٹ (پہلے کارڈ کے لیے)"), isOriginal: true, isOptional: true },
    { label: b("Father's or mother's CNIC (first card)", "والد یا والدہ کا شناختی کارڈ (پہلے کارڈ کے لیے)"), isOriginal: true, isOptional: true,
      note: b("Or a blood relative who comes with you for biometric verification.", "یا کوئی خونی رشتہ دار جو بائیومیٹرک تصدیق کے لیے ساتھ آئے۔") },
    { label: b("Nikah Nama / Union Council marriage certificate", "نکاح نامہ / یونین کونسل میرج سرٹیفکیٹ"), isOptional: true,
      note: b("Only if you are changing marital status or adding a husband's name.", "صرف ازدواجی حیثیت تبدیل کرنے یا شوہر کا نام شامل کرنے کے لیے۔") },
    { label: b("Proof of new address (utility bill or rent agreement)", "نئے پتے کا ثبوت (یوٹیلیٹی بل یا کرایہ نامہ)"), isOptional: true,
      note: b("Only if changing your address.", "صرف پتہ تبدیل کرنے کی صورت میں۔") },
  ],
  steps: [
    {
      title: b("Choose: centre or Pak-ID app", "سینٹر یا پاک آئی ڈی ایپ کا انتخاب کریں"),
      body: b(
        "Renewals and most modifications can be done on NADRA's Pak-ID app with fingerprint/face verification and home delivery. First cards and complex cases need a NADRA Registration Centre (NRC).",
        "تجدید اور زیادہ تر ترامیم نادرا کی پاک آئی ڈی ایپ پر فنگر پرنٹ / چہرے کی تصدیق اور گھر پر ترسیل کے ساتھ ہو سکتی ہیں۔ پہلا کارڈ اور پیچیدہ کیسز کے لیے نادرا رجسٹریشن سینٹر جانا ہوگا۔",
      ),
    },
    {
      title: b("Get a token at the NADRA centre", "نادرا سینٹر سے ٹوکن لیں"),
      body: b("Tell the reception what you need (new, renewal, modification). You'll get a token number.", "استقبالیہ پر بتائیں کہ کیا کام ہے (نیا، تجدید، ترمیم)۔ آپ کو ٹوکن نمبر ملے گا۔"),
      counter: b("Token desk", "ٹوکن ڈیسک"),
      tip: b("Many centres open early and tokens run out. Executive centres are less crowded.", "کئی سینٹر جلدی کھلتے ہیں اور ٹوکن ختم ہو جاتے ہیں۔ ایگزیکٹو سینٹرز میں رش کم ہوتا ہے۔"),
    },
    {
      title: b("Photo, fingerprints and signature", "تصویر، انگلیوں کے نشانات اور دستخط"),
      body: b("Your photo, fingerprints and signature are captured. No photographs are needed from you.", "آپ کی تصویر، انگلیوں کے نشانات اور دستخط لیے جاتے ہیں۔ آپ کو تصویریں لانے کی ضرورت نہیں۔"),
      counter: b("Capture counter", "کیپچر کاؤنٹر"),
    },
    {
      title: b("Check the data entry form", "ڈیٹا انٹری فارم چیک کریں"),
      body: b(
        "The operator enters your details and prints a form. Read every field (name spelling, father's name, date of birth, address) before signing.",
        "آپریٹر تفصیلات درج کر کے فارم پرنٹ کرتا ہے۔ دستخط سے پہلے ہر خانہ (نام کے ہجے، والد کا نام، تاریخ پیدائش، پتہ) پڑھیں۔",
      ),
      counter: b("Data entry", "ڈیٹا انٹری"),
      tip: b("Fixing a spelling mistake later means paying for a modification. Check now.", "بعد میں ہجے کی غلطی درست کروانے پر ترمیم کی فیس لگتی ہے۔ ابھی چیک کریں۔"),
    },
    {
      title: b("Pay the fee and keep the receipt", "فیس ادا کریں اور رسید رکھیں"),
      body: b("Pay at the counter for your chosen category. The receipt has your tracking ID.", "اپنی کیٹیگری کی فیس کاؤنٹر پر ادا کریں۔ رسید پر آپ کی ٹریکنگ آئی ڈی ہوتی ہے۔"),
      counter: b("Fee counter", "فیس کاؤنٹر"),
    },
    {
      title: b("Track and collect", "اسٹیٹس دیکھیں اور وصول کریں"),
      body: b(
        "NADRA sends an SMS when the card is ready. Collect it from the same centre with your receipt, or receive it by courier if you applied on Pak-ID.",
        "کارڈ تیار ہونے پر نادرا ایس ایم ایس بھیجتا ہے۔ رسید کے ساتھ اسی سینٹر سے وصول کریں، یا پاک آئی ڈی سے درخواست دی ہو تو کوریئر سے ملے گا۔",
      ),
    },
  ],
  tips: [
    { text: b("Your first CNIC in the normal category costs nothing. Anyone charging for it is overcharging you.", "نارمل کیٹیگری میں پہلا شناختی کارڈ مفت ہے۔ اس کے پیسے مانگنے والا زیادہ وصول کر رہا ہے۔"), isWarning: true },
    { text: b("Only use the official Pak-ID app published by NADRA. Fake 'CNIC apps' steal personal data.", "صرف نادرا کی جاری کردہ آفیشل پاک آئی ڈی ایپ استعمال کریں۔ جعلی 'شناختی کارڈ ایپس' ذاتی معلومات چوری کرتی ہیں۔"), isWarning: true },
    { text: b("Renew before expiry: SIMs on expired CNICs can be blocked by PTA.", "میعاد ختم ہونے سے پہلے تجدید کروائیں: پی ٹی اے میعاد ختم شناختی کارڈ پر رجسٹرڈ سمیں بند کر سکتا ہے۔") },
  ],
  faqs: [
    { question: b("Is the first CNIC free?", "کیا پہلا شناختی کارڈ مفت ہے؟"), answer: b("Yes, in the normal category. Urgent (Rs. 1,150) and executive (Rs. 2,150) are paid.", "جی ہاں، نارمل کیٹیگری میں۔ ارجنٹ (۱,۱۵۰ روپے) اور ایگزیکٹو (۲,۱۵۰ روپے) کی فیس ہے۔") },
    { question: b("Can I renew my CNIC online?", "کیا شناختی کارڈ کی تجدید آن لائن ہو سکتی ہے؟"), answer: b("Yes, through NADRA's Pak-ID app, with home delivery.", "جی ہاں، نادرا کی پاک آئی ڈی ایپ کے ذریعے، گھر پر ترسیل کے ساتھ۔") },
  ],
};

/** B-Form / CRC: Rs 50 normal, Rs 500 executive (NADRA, 2026). */
export const nadraBForm: GuideSeed = {
  slug: "b-form-child-registration-certificate",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "nadra-identity",
  officeSlug: NADRA_OFFICE,
  title: b("B-Form / Child Registration Certificate (CRC)", "ب فارم / چائلڈ رجسٹریشن سرٹیفکیٹ"),
  summary: b(
    "A child's first NADRA identity record, needed for a passport, school board exams and many other services. Apply at a NADRA centre or on the Pak-ID app.",
    "بچے کا نادرا میں پہلا شناختی ریکارڈ، جو پاسپورٹ، بورڈ امتحانات اور کئی دیگر خدمات کے لیے ضروری ہے۔ نادرا سینٹر یا پاک آئی ڈی ایپ پر درخواست دیں۔",
  ),
  estimatedTime: b("30–60 minutes at the centre. Normal ~7 days, executive about 1 day.", "سینٹر میں ۳۰ سے ۶۰ منٹ۔ نارمل تقریباً ۷ دن، ایگزیکٹو تقریباً ایک دن۔"),
  processingDaysMin: 1,
  processingDaysMax: 7,
  officialFeeHeadline: 50,
  agentFeeMin: 1000,
  agentFeeMax: 3000,
  feeNote: b("Normal Rs. 50, executive Rs. 500. There is no urgent category. Agent figures are community estimates.", "نارمل ۵۰ روپے، ایگزیکٹو ۵۰۰ روپے۔ ارجنٹ کیٹیگری موجود نہیں۔ ایجنٹ کی رقم عوامی اندازہ ہے۔"),
  paymentMethods: ["NADRA counter", "Pak-ID app"],
  eligibility: b(
    "Children under 18 born to Pakistani parents. Children aged 10 and above must come for fingerprints and iris scan.",
    "پاکستانی والدین کے ۱۸ سال سے کم عمر بچے۔ ۱۰ سال یا اس سے بڑے بچوں کا انگلیوں کے نشانات اور آنکھوں کے اسکین کے لیے آنا ضروری ہے۔",
  ),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://arynews.tv/nadra-announces-new-fee-structure-for-its-services", "https://arynews.tv/nadra-makes-applying-for-b-forms-easier"],
  keywords: ["b form", "crc", "child registration", "bay form", "ب فارم", "بچوں کی رجسٹریشن", "nadra b form fee"],
  fees: [
    { label: b("B-Form · Normal", "ب فارم · نارمل"), amount: 50, isHeadline: true, payAt: b("NADRA counter or Pak-ID app", "نادرا کاؤنٹر یا پاک آئی ڈی ایپ") },
    { label: b("B-Form · Executive", "ب فارم · ایگزیکٹو"), amount: 500 },
  ],
  documents: [
    { label: b("Child's computerized birth certificate (Union Council)", "بچے کا کمپیوٹرائزڈ پیدائش سرٹیفکیٹ (یونین کونسل)"), isOriginal: true },
    { label: b("Father's or mother's valid CNIC / NICOP", "والد یا والدہ کا درست شناختی کارڈ / نائیکوپ"), isOriginal: true },
    { label: b("Parents' Nikah Nama or marriage certificate", "والدین کا نکاح نامہ یا میرج سرٹیفکیٹ"), isOptional: true,
      note: b("Asked if the parents' marriage isn't yet recorded with NADRA.", "اگر والدین کی شادی نادرا ریکارڈ میں درج نہ ہو تو مانگا جاتا ہے۔") },
    { label: b("The child (if 10 years or older)", "بچہ خود (اگر ۱۰ سال یا بڑا ہو)") },
  ],
  steps: [
    { title: b("Get the birth certificate first", "پہلے پیدائش سرٹیفکیٹ بنوائیں"), body: b("Register the birth at your Union Council and get the computerized birth certificate. NADRA needs it for the B-Form.", "یونین کونسل میں پیدائش درج کروا کر کمپیوٹرائزڈ پیدائش سرٹیفکیٹ لیں۔ ب فارم کے لیے نادرا کو یہ درکار ہے۔") },
    { title: b("Visit NADRA with a parent", "والد یا والدہ کے ساتھ نادرا جائیں"), body: b("One parent must come with their original CNIC. Or apply on the Pak-ID app if eligible.", "والدین میں سے ایک کا اصل شناختی کارڈ کے ساتھ آنا ضروری ہے۔ یا اہل ہوں تو پاک آئی ڈی ایپ پر درخواست دیں۔"), counter: b("Token desk", "ٹوکن ڈیسک") },
    { title: b("Data entry and biometrics", "ڈیٹا انٹری اور بائیومیٹرک"), body: b("The parent's fingerprints are verified. Children 10+ give fingerprints, photo and iris scan.", "والدین کے انگلیوں کے نشانات کی تصدیق ہوتی ہے۔ ۱۰ سال سے بڑے بچوں کی انگلیاں، تصویر اور آنکھ اسکین ہوتی ہے۔"), counter: b("Data entry", "ڈیٹا انٹری") },
    { title: b("Check the spelling, then pay", "ہجے چیک کریں، پھر فیس دیں"), body: b("The child's name on the B-Form will follow them onto their CNIC and passport. Check it carefully, then pay.", "ب فارم پر بچے کا نام آگے شناختی کارڈ اور پاسپورٹ پر بھی یہی آئے گا۔ غور سے چیک کریں، پھر فیس ادا کریں۔"), counter: b("Fee counter", "فیس کاؤنٹر"), tip: b("Match the spelling with school records to avoid problems at board exams.", "بورڈ امتحانات میں مسئلے سے بچنے کے لیے ہجے اسکول ریکارڈ سے ملائیں۔") },
  ],
  tips: [
    { text: b("Register your child within 3 months of birth, as NADRA rules require.", "نادرا قواعد کے مطابق بچے کی پیدائش کے ۳ ماہ کے اندر رجسٹریشن کروائیں۔") },
    { text: b("Board exam registration and passports need a B-Form. Don't leave it to the last week.", "بورڈ امتحان کی رجسٹریشن اور پاسپورٹ کے لیے ب فارم چاہیے۔ آخری ہفتے پر نہ چھوڑیں۔") },
  ],
  faqs: [
    { question: b("What is the B-Form fee?", "ب فارم کی فیس کتنی ہے؟"), answer: b("Rs. 50 normal and Rs. 500 executive.", "نارمل ۵۰ روپے اور ایگزیکٹو ۵۰۰ روپے۔") },
    { question: b("Does the child need to come?", "کیا بچے کا آنا ضروری ہے؟"), answer: b("Children aged 10 and above must come for biometrics.", "۱۰ سال یا اس سے بڑے بچوں کا بائیومیٹرک کے لیے آنا ضروری ہے۔") },
  ],
};

/** FRC: Rs 1,000 per category (Alpha/Beta/Gamma), Rs 2,000 combined (Sept 2026 reports). */
export const nadraFrc: GuideSeed = {
  slug: "family-registration-certificate-frc",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "nadra-identity",
  officeSlug: NADRA_OFFICE,
  title: b("Family Registration Certificate (FRC)", "فیملی رجسٹریشن سرٹیفکیٹ (ایف آر سی)"),
  summary: b(
    "An official NADRA document listing your registered family: parents and siblings, or spouse and children. Often required for visas, immigration and inheritance.",
    "نادرا کی سرکاری دستاویز جس میں آپ کا رجسٹرڈ خاندان درج ہوتا ہے: والدین اور بہن بھائی، یا شریک حیات اور بچے۔ اکثر ویزا، امیگریشن اور وراثت کے لیے درکار ہوتی ہے۔",
  ),
  estimatedTime: b("Usually issued the same day at the centre, or downloaded via Pak-ID.", "عموماً سینٹر پر اسی دن جاری، یا پاک آئی ڈی سے ڈاؤن لوڈ۔"),
  officialFeeHeadline: 1000,
  agentFeeMin: 3000,
  agentFeeMax: 6000,
  feeNote: b(
    "Rs. 1,000 per certificate type (parents & siblings, spouse & children, or adoption). A combined certificate covering all is Rs. 2,000. Only family members registered with NADRA appear on it.",
    "ہر قسم کا سرٹیفکیٹ ۱,۰۰۰ روپے (والدین و بہن بھائی، شریک حیات و بچے، یا گود لیا بچہ)۔ سب کو شامل کرنے والا مشترکہ سرٹیفکیٹ ۲,۰۰۰ روپے۔ صرف نادرا میں رجسٹرڈ افراد اس میں درج ہوتے ہیں۔",
  ),
  paymentMethods: ["NADRA counter", "Pak-ID app"],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://thepakistanconnect.com/nadra-family-registration-certificate-fee/", "https://www.nadra.gov.pk"],
  keywords: ["frc", "family registration certificate", "family tree", "nadra frc", "فیملی سرٹیفکیٹ", "ایف آر سی", "family certificate for visa"],
  fees: [
    { label: b("FRC: parents & siblings (by birth)", "ایف آر سی: والدین و بہن بھائی"), amount: 1000, isHeadline: true, payAt: b("NADRA counter or Pak-ID app", "نادرا کاؤنٹر یا پاک آئی ڈی ایپ") },
    { label: b("FRC: spouse & children (by marriage)", "ایف آر سی: شریک حیات و بچے"), amount: 1000 },
    { label: b("FRC: adopted child", "ایف آر سی: گود لیا بچہ"), amount: 1000 },
    { label: b("Combined FRC (all categories)", "مشترکہ ایف آر سی (تمام کیٹیگریز)"), amount: 2000 },
  ],
  documents: [
    { label: b("Your original CNIC / NICOP", "آپ کا اصل شناختی کارڈ / نائیکوپ"), isOriginal: true },
    { label: b("Children under 18 (with B-Forms) if they must be included", "۱۸ سال سے کم بچے (ب فارم کے ساتھ) اگر شامل کرنے ہوں"), isOptional: true },
  ],
  steps: [
    { title: b("Make sure everyone is registered", "یقینی بنائیں کہ سب رجسٹرڈ ہیں"), body: b("Family members without a NADRA ID (CNIC or B-Form) will not appear. Register them first.", "جن افراد کا نادرا آئی ڈی (شناختی کارڈ یا ب فارم) نہیں وہ درج نہیں ہوں گے۔ پہلے ان کی رجسٹریشن کروائیں۔") },
    { title: b("Apply at NADRA or on Pak-ID", "نادرا یا پاک آئی ڈی پر درخواست دیں"), body: b("Choose the FRC type you need: by birth, by marriage, adoption, or combined.", "مطلوبہ قسم منتخب کریں: پیدائش، نکاح، گود لینا یا مشترکہ۔"), counter: b("Token desk", "ٹوکن ڈیسک") },
    { title: b("Verify and pay", "تصدیق کریں اور فیس دیں"), body: b("Your fingerprints are verified. Pay the fee and collect the printed certificate.", "انگلیوں کے نشانات کی تصدیق ہوتی ہے۔ فیس ادا کر کے پرنٹ شدہ سرٹیفکیٹ وصول کریں۔"), counter: b("Fee counter", "فیس کاؤنٹر") },
  ],
  tips: [
    { text: b("Embassies often want a recent FRC. Ask how old it may be before applying.", "سفارتخانے اکثر حالیہ ایف آر سی مانگتے ہیں۔ درخواست سے پہلے پوچھ لیں کہ کتنی پرانی چل سکتی ہے۔") },
    { text: b("Some embassies also ask for MOFA attestation of the FRC.", "کچھ سفارتخانے ایف آر سی کی وزارت خارجہ سے تصدیق بھی مانگتے ہیں۔") },
  ],
  faqs: [
    { question: b("How much is an FRC?", "ایف آر سی کی فیس کتنی ہے؟"), answer: b("Rs. 1,000 per type; Rs. 2,000 for a combined certificate.", "ہر قسم ۱,۰۰۰ روپے؛ مشترکہ سرٹیفکیٹ ۲,۰۰۰ روپے۔") },
  ],
};

/** NICOP: Zone A $39/$57/$75, Zone B $20/$30/$40 (NADRA via ARY, 2026). */
export const nadraNicop: GuideSeed = {
  slug: "nicop-overseas-pakistanis",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "overseas-employment",
  officeSlug: NADRA_OFFICE,
  title: b("NICOP for Overseas Pakistanis (Smart NICOP)", "بیرون ملک پاکستانیوں کے لیے نائیکوپ"),
  summary: b(
    "The identity card for Pakistanis living or working abroad. With a NICOP, dual nationals can travel to Pakistan without a visa. Apply from anywhere on NADRA's Pak-ID app.",
    "بیرون ملک رہنے یا کام کرنے والے پاکستانیوں کا شناختی کارڈ۔ نائیکوپ کے ساتھ دوہری شہریت والے بغیر ویزا پاکستان آ سکتے ہیں۔ دنیا میں کہیں سے بھی نادرا کی پاک آئی ڈی ایپ پر درخواست دیں۔",
  ),
  estimatedTime: b("Online application in 30–60 minutes. Normal ~30 days, urgent ~12 days, executive ~7 days.", "آن لائن درخواست ۳۰ سے ۶۰ منٹ۔ نارمل تقریباً ۳۰ دن، ارجنٹ ۱۲ دن، ایگزیکٹو ۷ دن۔"),
  processingDaysMin: 7,
  processingDaysMax: 30,
  officialFeeHeadline: 5630,
  feeNote: b(
    "Fees are set in US dollars. Headline: Zone B (Middle East, Africa, most of Asia) normal = $20, about Rs. 5,630 at NADRA's published conversion. Zone A (USA, Canada, UK, Europe, Australia): $39 normal, $57 urgent, $75 executive. The rupee amount changes with the exchange rate.",
    "فیس امریکی ڈالر میں مقرر ہے۔ نمایاں فیس: زون بی (مشرق وسطیٰ، افریقہ، زیادہ تر ایشیا) نارمل = ۲۰ ڈالر، نادرا کی شرح کے مطابق تقریباً ۵,۶۳۰ روپے۔ زون اے (امریکہ، کینیڈا، برطانیہ، یورپ، آسٹریلیا): نارمل ۳۹، ارجنٹ ۵۷، ایگزیکٹو ۷۵ ڈالر۔ روپے میں رقم شرح تبادلہ کے ساتھ بدلتی ہے۔",
  ),
  paymentMethods: ["Pak-ID app (card)", "Pakistani embassy (local currency)", "NADRA centre"],
  eligibility: b("Pakistanis abroad, including dual nationals, and their eligible children.", "بیرون ملک مقیم پاکستانی، بشمول دوہری شہریت والے، اور ان کے اہل بچے۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://arynews.tv/nadra-announces-new-fee-structure-for-its-services", "https://arynews.tv/nadra-updates-nicop-fee-structure-for-overseas-pakistanis"],
  keywords: ["nicop", "overseas id card", "pak id", "dual nationality", "نائیکوپ", "اوورسیز شناختی کارڈ", "nicop fee uae", "nicop fee uk"],
  fees: [
    { label: b("Zone B · Normal ($20)", "زون بی · نارمل (۲۰ ڈالر)"), amount: 5630, isHeadline: true, payAt: b("Pak-ID app or embassy", "پاک آئی ڈی ایپ یا سفارتخانہ") },
    { label: b("Zone B · Urgent ($30)", "زون بی · ارجنٹ (۳۰ ڈالر)"), amount: 8445 },
    { label: b("Zone B · Executive ($40)", "زون بی · ایگزیکٹو (۴۰ ڈالر)"), amount: 11260 },
  ],
  documents: [
    { label: b("Your CNIC or old NICOP number", "آپ کا شناختی کارڈ یا پرانا نائیکوپ نمبر"), isOriginal: true },
    { label: b("Proof of stay abroad (visa, residence permit or foreign passport)", "بیرون ملک قیام کا ثبوت (ویزا، اقامہ یا غیر ملکی پاسپورٹ)") },
    { label: b("A smartphone with camera for fingerprint/face capture (Pak-ID)", "فنگر پرنٹ / چہرے کی تصویر کے لیے کیمرے والا اسمارٹ فون (پاک آئی ڈی)") },
  ],
  steps: [
    { title: b("Install the official Pak-ID app", "آفیشل پاک آئی ڈی ایپ انسٹال کریں"), body: b("Download Pak-ID from the Play Store / App Store (publisher: NADRA) and create an account with your email and phone number.", "پلے اسٹور / ایپ اسٹور سے پاک آئی ڈی (پبلشر: نادرا) ڈاؤن لوڈ کر کے ای میل اور فون نمبر سے اکاؤنٹ بنائیں۔") },
    { title: b("Fill in the application", "درخواست پُر کریں"), body: b("Choose new, renewal or modification. Enter your details and upload the requested documents.", "نیا، تجدید یا ترمیم منتخب کریں۔ تفصیلات درج کر کے مطلوبہ دستاویزات اپ لوڈ کریں۔") },
    { title: b("Biometrics and attestation", "بائیومیٹرک اور تصدیق"), body: b("Capture fingerprints and photo in the app. The app tells you if a CNIC holder must verify (attest) your application.", "ایپ میں انگلیوں کے نشانات اور تصویر لیں۔ ایپ بتائے گی کہ کیا کسی شناختی کارڈ ہولڈر کو آپ کی درخواست کی تصدیق کرنی ہے۔") },
    { title: b("Pay and receive by courier", "فیس دیں اور کوریئر سے وصول کریں"), body: b("Pay by card in dollars. The NICOP is couriered to your address abroad.", "کارڈ سے ڈالر میں فیس ادا کریں۔ نائیکوپ بیرون ملک آپ کے پتے پر کوریئر ہو جاتا ہے۔") },
  ],
  tips: [
    { text: b("Paying online in dollars through Pak-ID is usually simpler than queuing at the embassy.", "پاک آئی ڈی سے ڈالر میں آن لائن ادائیگی عموماً سفارتخانے کی قطار سے آسان ہوتی ہے۔") },
    { text: b("Check which zone your country is in before paying.", "ادائیگی سے پہلے دیکھ لیں کہ آپ کا ملک کس زون میں ہے۔") },
  ],
  faqs: [
    { question: b("What is the NICOP fee in the UAE / Saudi Arabia?", "یو اے ای / سعودی عرب میں نائیکوپ کی فیس کتنی ہے؟"), answer: b("These are Zone B: $20 normal, $30 urgent, $40 executive.", "یہ زون بی میں ہیں: نارمل ۲۰، ارجنٹ ۳۰، ایگزیکٹو ۴۰ ڈالر۔") },
    { question: b("What is the NICOP fee in the UK / USA / Canada?", "برطانیہ / امریکہ / کینیڈا میں نائیکوپ کی فیس؟"), answer: b("These are Zone A: $39 normal, $57 urgent, $75 executive.", "یہ زون اے میں ہیں: نارمل ۳۹، ارجنٹ ۵۷، ایگزیکٹو ۷۵ ڈالر۔") },
  ],
};

/** Succession certificate via NADRA SFUs: Rs 20,000 (assets > Rs 100,000) or Rs 10,000. */
export const nadraSuccession: GuideSeed = {
  slug: "succession-certificate-inheritance",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "civil-registration",
  officeSlug: NADRA_OFFICE,
  title: b("Succession Certificate / Letter of Administration (NADRA)", "جانشینی سرٹیفکیٹ / لیٹر آف ایڈمنسٹریشن (نادرا)"),
  summary: b(
    "Legal heirs can get a succession certificate (for bank accounts, shares, pensions) or letter of administration through NADRA's Succession Facilitation Units, without going to court.",
    "قانونی ورثاء عدالت جائے بغیر نادرا کے سکسیشن فیسیلیٹیشن یونٹس کے ذریعے جانشینی سرٹیفکیٹ (بینک اکاؤنٹ، شیئرز، پنشن کے لیے) یا لیٹر آف ایڈمنسٹریشن حاصل کر سکتے ہیں۔",
  ),
  estimatedTime: b("Application in one visit. Certificate after the public notice period (at least 14 days) if there are no objections.", "ایک وزٹ میں درخواست۔ عوامی نوٹس کی مدت (کم از کم ۱۴ دن) کے بعد، اعتراض نہ ہو تو سرٹیفکیٹ۔"),
  processingDaysMin: 14,
  processingDaysMax: 30,
  officialFeeHeadline: 20000,
  agentFeeMin: 50000,
  agentFeeMax: 150000,
  feeNote: b(
    "Rs. 20,000 when the deceased's assets are worth more than Rs. 100,000; Rs. 10,000 below that. Going through court with a lawyer usually costs far more and takes months. Agent figures are community estimates.",
    "مرحوم کے اثاثے ایک لاکھ روپے سے زائد ہوں تو ۲۰,۰۰۰ روپے؛ اس سے کم ہوں تو ۱۰,۰۰۰ روپے۔ وکیل کے ذریعے عدالت سے یہ کام عموماً کہیں مہنگا اور مہینوں کا ہوتا ہے۔ ایجنٹ کی رقم عوامی اندازہ ہے۔",
  ),
  paymentMethods: ["NADRA counter"],
  eligibility: b(
    "All legal heirs of the deceased must agree and give biometric verification. If heirs disagree, the case goes to court.",
    "مرحوم کے تمام قانونی ورثاء کا متفق ہونا اور بائیومیٹرک تصدیق ضروری ہے۔ ورثاء میں اختلاف ہو تو کیس عدالت جاتا ہے۔",
  ),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://arynews.tv/nadras-succession-certificate-services-now-available-at-all-centers-across-pakistan", "https://tribune.com.pk/story/2559788/nadra-simplifies-succession-certificate-process"],
  keywords: ["succession certificate", "inheritance", "warasat", "letter of administration", "وراثت", "جانشینی سرٹیفکیٹ", "bank account of deceased"],
  fees: [
    { label: b("Assets worth more than Rs. 100,000", "اثاثے ایک لاکھ روپے سے زائد"), amount: 20000, isHeadline: true, payAt: b("NADRA Succession Facilitation Unit", "نادرا سکسیشن فیسیلیٹیشن یونٹ") },
    { label: b("Assets worth up to Rs. 100,000", "اثاثے ایک لاکھ روپے تک"), amount: 10000 },
  ],
  documents: [
    { label: b("Death certificate of the deceased (Union Council, computerized)", "مرحوم کا کمپیوٹرائزڈ وفات سرٹیفکیٹ (یونین کونسل)"), isOriginal: true },
    { label: b("Deceased's CNIC (cancelled) or its copy", "مرحوم کا شناختی کارڈ (منسوخ شدہ) یا اس کی کاپی") },
    { label: b("CNICs of all legal heirs", "تمام قانونی ورثاء کے شناختی کارڈ"), isOriginal: true },
    { label: b("List and proof of assets (bank statement, share certificates, pension letter)", "اثاثوں کی فہرست اور ثبوت (بینک اسٹیٹمنٹ، شیئر سرٹیفکیٹ، پنشن لیٹر)") },
  ],
  steps: [
    { title: b("Get the death certificate", "وفات سرٹیفکیٹ بنوائیں"), body: b("Register the death at the Union Council and get the computerized death certificate first.", "پہلے یونین کونسل میں وفات درج کروا کر کمپیوٹرائزڈ وفات سرٹیفکیٹ لیں۔") },
    { title: b("All heirs visit any NADRA centre", "تمام ورثاء کسی بھی نادرا سینٹر جائیں"), body: b("Apply at any Succession Facilitation Unit in Pakistan, wherever the assets are. Every legal heir gives biometric verification.", "پاکستان کے کسی بھی سکسیشن فیسیلیٹیشن یونٹ میں درخواست دیں، اثاثے جہاں بھی ہوں۔ ہر قانونی وارث بائیومیٹرک تصدیق کرواتا ہے۔"), counter: b("Succession Facilitation Unit", "سکسیشن فیسیلیٹیشن یونٹ") },
    { title: b("Pay the fee", "فیس ادا کریں"), body: b("Pay according to the value of the assets and keep the receipt.", "اثاثوں کی مالیت کے مطابق فیس ادا کر کے رسید سنبھالیں۔"), counter: b("Fee counter", "فیس کاؤنٹر") },
    { title: b("Public notice and collection", "عوامی نوٹس اور وصولی"), body: b("NADRA publishes a public notice. If nobody objects within the notice period, the certificate is printed and issued.", "نادرا عوامی نوٹس شائع کرتا ہے۔ مقررہ مدت میں کوئی اعتراض نہ ہو تو سرٹیفکیٹ پرنٹ کر کے جاری کر دیا جاتا ہے۔") },
  ],
  tips: [
    { text: b("Every legal heir, including daughters and widows, must be listed. Leaving anyone out can void the certificate.", "ہر قانونی وارث، بشمول بیٹیاں اور بیوہ، کا نام شامل ہونا ضروری ہے۔ کسی کو چھوڑنے سے سرٹیفکیٹ کالعدم ہو سکتا ہے۔"), isWarning: true },
    { text: b("If heirs abroad cannot come, ask NADRA about verification through the Pakistani mission.", "اگر بیرون ملک ورثاء نہیں آ سکتے تو پاکستانی سفارتخانے کے ذریعے تصدیق کے بارے میں نادرا سے پوچھیں۔") },
  ],
  faqs: [
    { question: b("Do I need a lawyer?", "کیا وکیل کی ضرورت ہے؟"), answer: b("Not when all heirs agree: NADRA's Succession Facilitation Units handle it directly.", "جب تمام ورثاء متفق ہوں تو نہیں: نادرا کے یونٹس براہ راست یہ کام کرتے ہیں۔") },
    { question: b("Can I apply in a different city from the property?", "کیا جائیداد والے شہر کے علاوہ کہیں اور درخواست دی جا سکتی ہے؟"), answer: b("Yes. Since 2025 you can apply at any Succession Facilitation Unit in Pakistan.", "جی ہاں۔ ۲۰۲۵ سے پاکستان کے کسی بھی یونٹ میں درخواست دی جا سکتی ہے۔") },
  ],
};

export const nadraGuides = [nadraCnic, nadraBForm, nadraFrc, nadraNicop, nadraSuccession];
