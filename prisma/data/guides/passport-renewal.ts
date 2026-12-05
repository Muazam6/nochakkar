import type { GuideSeed } from "../types";

/**
 * Fees: DGIP Ordinary e-Passport schedule (dgip.gov.pk, checked Dec 2026).
 * Processing: DGIP FAQ: normal 21 working days, urgent 5 working days.
 */
export const passportRenewal: GuideSeed = {
  slug: "passport-renewal",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "passport-travel",
  officeSlug: "dgip-regional-passport-offices",

  title: {
    en: "Passport Renewal: Normal & Urgent (e-Passport / MRP)",
    ur: "پاسپورٹ کی تجدید: نارمل اور ارجنٹ (ای پاسپورٹ / ایم آر پی)",
  },
  summary: {
    en: "Renew your Pakistani passport yourself at any Regional Passport Office. No form to buy, no photos to bring, and no agent needed. The fee is paid at the bank counter inside the office.",
    ur: "اپنا پاکستانی پاسپورٹ کسی بھی ریجنل پاسپورٹ آفس سے خود تجدید کروائیں۔ نہ فارم خریدنا ہے، نہ تصویریں لانی ہیں، نہ ایجنٹ کی ضرورت ہے۔ فیس دفتر کے اندر بینک کاؤنٹر پر جمع ہوتی ہے۔",
  },
  estimatedTime: {
    en: "2–4 hours at the office. Delivery: normal 21 working days, urgent 5 working days.",
    ur: "دفتر میں ۲ سے ۴ گھنٹے۔ وصولی: نارمل ۲۱ ورکنگ دن، ارجنٹ ۵ ورکنگ دن۔",
  },
  processingDaysMin: 5,
  processingDaysMax: 21,

  officialFeeHeadline: 9000,
  agentFeeMin: 13000,
  agentFeeMax: 20000,
  feeNote: {
    en: "Headline: 36 pages, 5-year validity, normal processing. Agent figures are community estimates of the total demanded for the same passport. Applying online through the DGIP portal adds service charges.",
    ur: "نمایاں فیس: ۳۶ صفحات، ۵ سالہ مدت، نارمل۔ ایجنٹ کی رقم اسی پاسپورٹ کے لیے مانگی جانے والی کل رقم کا عوامی اندازہ ہے۔ ڈی جی آئی پی پورٹل سے آن لائن درخواست پر سروس چارجز الگ ہیں۔",
  },
  paymentMethods: ["Bank counter inside the passport office", "DGIP online passport portal (card)"],
  eligibility: {
    en: "Any Pakistani citizen with a valid CNIC/NICOP whose passport is expiring, expired, or full. You can apply at any passport office in Pakistan, not only the one that issued your old passport.",
    ur: "ہر وہ پاکستانی شہری جس کے پاس درست شناختی کارڈ / نائیکوپ ہو اور پاسپورٹ ختم ہو رہا ہو، ختم ہو چکا ہو یا صفحات بھر گئے ہوں۔ آپ پاکستان کے کسی بھی پاسپورٹ آفس میں درخواست دے سکتے ہیں۔",
  },

  lastVerifiedAt: "2026-12-05",
  sourceUrls: ["https://dgip.gov.pk/passport/ordinary-passport.php", "https://dgip.gov.pk/faq/faq.php"],
  keywords: [
    "passport", "passport renewal", "urgent passport", "e-passport", "mrp", "dgip",
    "passport fee", "passport tajdeed", "پاسپورٹ", "پاسپورٹ تجدید", "ارجنٹ پاسپورٹ",
  ],

  fees: [
    { label: { en: "36 pages · 5 years · Normal", ur: "۳۶ صفحات · ۵ سال · نارمل" }, amount: 9000, isHeadline: true,
      payAt: { en: "Bank counter at the passport office", ur: "پاسپورٹ آفس کا بینک کاؤنٹر" } },
    { label: { en: "36 pages · 5 years · Urgent", ur: "۳۶ صفحات · ۵ سال · ارجنٹ" }, amount: 15000 },
    { label: { en: "36 pages · 10 years · Normal", ur: "۳۶ صفحات · ۱۰ سال · نارمل" }, amount: 13500 },
    { label: { en: "36 pages · 10 years · Urgent", ur: "۳۶ صفحات · ۱۰ سال · ارجنٹ" }, amount: 22500 },
    { label: { en: "72 pages · 5 years · Normal", ur: "۷۲ صفحات · ۵ سال · نارمل" }, amount: 16500 },
    { label: { en: "72 pages · 5 years · Urgent", ur: "۷۲ صفحات · ۵ سال · ارجنٹ" }, amount: 27000 },
    { label: { en: "72 pages · 10 years · Normal", ur: "۷۲ صفحات · ۱۰ سال · نارمل" }, amount: 24750 },
    { label: { en: "72 pages · 10 years · Urgent", ur: "۷۲ صفحات · ۱۰ سال · ارجنٹ" }, amount: 40500 },
  ],

  documents: [
    { label: { en: "Original CNIC / NICOP (valid, not expired)", ur: "اصل شناختی کارڈ / نائیکوپ (درست، میعاد ختم نہ ہو)" }, isOriginal: true },
    { label: { en: "Old passport (original)", ur: "پرانا پاسپورٹ (اصل)" }, isOriginal: true,
      note: { en: "It will be cancelled and usually returned to you.", ur: "اسے منسوخ کر کے عموماً واپس کر دیا جاتا ہے۔" } },
    { label: { en: "Photocopy of old passport's data page", ur: "پرانے پاسپورٹ کے ڈیٹا صفحے کی فوٹو کاپی" }, isOptional: true,
      note: { en: "Some offices ask for it; carry one to be safe.", ur: "کچھ دفاتر مانگتے ہیں؛ احتیاطاً ایک ساتھ رکھیں۔" } },
    { label: { en: "Under 18: original B-Form + both parents' CNICs", ur: "۱۸ سال سے کم: اصل ب فارم + والدین دونوں کے شناختی کارڈ" }, isOptional: true, isOriginal: true,
      note: { en: "A parent must come with the child.", ur: "بچے کے ساتھ والد یا والدہ کا آنا ضروری ہے۔" } },
    { label: { en: "Fee amount in cash (exact if possible)", ur: "فیس کی رقم نقد (ہو سکے تو پوری پوری)" } },
  ],

  steps: [
    {
      title: { en: "Pick normal or urgent before you leave home", ur: "گھر سے نکلنے سے پہلے نارمل یا ارجنٹ طے کریں" },
      body: {
        en: "Normal takes 21 working days and urgent takes 5. Choose pages (36 or 72) and validity (5 or 10 years) from the fee table so you carry the right amount.",
        ur: "نارمل میں ۲۱ اور ارجنٹ میں ۵ ورکنگ دن لگتے ہیں۔ فیس ٹیبل سے صفحات (۳۶ یا ۷۲) اور مدت (۵ یا ۱۰ سال) چن لیں تاکہ صحیح رقم ساتھ لے جائیں۔",
      },
    },
    {
      title: { en: "Get a token at the gate", ur: "گیٹ پر ٹوکن لیں" },
      body: {
        en: "Show your original CNIC at the entrance. Staff check your documents and give a token number. Wait for your number on the screen.",
        ur: "داخلے پر اصل شناختی کارڈ دکھائیں۔ عملہ کاغذات دیکھ کر ٹوکن نمبر دیتا ہے۔ اسکرین پر اپنے نمبر کا انتظار کریں۔",
      },
      counter: { en: "Reception / token desk", ur: "استقبالیہ / ٹوکن ڈیسک" },
      tip: { en: "Reach before opening time. Tokens can run out by midday at busy offices.", ur: "دفتر کھلنے سے پہلے پہنچیں۔ مصروف دفاتر میں دوپہر تک ٹوکن ختم ہو سکتے ہیں۔" },
    },
    {
      title: { en: "Pay the fee at the bank counter", ur: "بینک کاؤنٹر پر فیس جمع کروائیں" },
      body: {
        en: "Pay the exact category fee at the bank counter inside the office and keep the receipt. This receipt is your only proof of payment.",
        ur: "دفتر کے اندر بینک کاؤنٹر پر اپنی کیٹیگری کی فیس جمع کروائیں اور رسید سنبھال کر رکھیں۔ یہی رسید ادائیگی کا واحد ثبوت ہے۔",
      },
      counter: { en: "Bank counter", ur: "بینک کاؤنٹر" },
    },
    {
      title: { en: "Photo, fingerprints and signature", ur: "تصویر، انگلیوں کے نشانات اور دستخط" },
      body: {
        en: "Your photo is taken on the spot, and your fingerprints and digital signature are recorded. You do not need to bring photographs.",
        ur: "تصویر وہیں کھینچی جاتی ہے اور انگلیوں کے نشانات و ڈیجیٹل دستخط لیے جاتے ہیں۔ تصویریں ساتھ لانے کی ضرورت نہیں۔",
      },
      counter: { en: "Photo & biometric counter", ur: "فوٹو اور بائیومیٹرک کاؤنٹر" },
      tip: { en: "Avoid wearing white or very light clothes; the background is light.", ur: "سفید یا بہت ہلکے رنگ کے کپڑے نہ پہنیں؛ پس منظر ہلکا ہوتا ہے۔" },
    },
    {
      title: { en: "Data entry: check every letter", ur: "ڈیٹا انٹری: ہر حرف چیک کریں" },
      body: {
        en: "The operator enters your details and shows them on screen. Check the spelling of your name and father's name, your date and place of birth, and your address before you confirm.",
        ur: "آپریٹر آپ کی تفصیلات درج کر کے اسکرین پر دکھاتا ہے۔ تصدیق سے پہلے اپنے اور والد کے نام کے ہجے، تاریخ و جائے پیدائش اور پتہ لازمی چیک کریں۔",
      },
      counter: { en: "Data entry counter", ur: "ڈیٹا انٹری کاؤنٹر" },
      tip: { en: "A spelling mistake fixed later costs a new fee. Take 30 seconds now.", ur: "بعد میں غلطی درست کروانے پر نئی فیس لگتی ہے۔ ابھی ۳۰ سیکنڈ لگا لیں۔" },
    },
    {
      title: { en: "Verification and receipt", ur: "تصدیق اور رسید" },
      body: {
        en: "A supervisor approves the application. You get a receipt with your tracking number and the expected delivery date.",
        ur: "سپروائزر درخواست کی منظوری دیتا ہے۔ آپ کو ٹریکنگ نمبر اور متوقع وصولی کی تاریخ والی رسید ملتی ہے۔",
      },
      counter: { en: "Supervisor desk", ur: "سپروائزر ڈیسک" },
    },
    {
      title: { en: "Track and collect", ur: "اسٹیٹس دیکھیں اور وصول کریں" },
      body: {
        en: "Track the status on dgip.gov.pk with your tracking number. When it is ready, collect it from the same office with your receipt and original CNIC.",
        ur: "ٹریکنگ نمبر سے dgip.gov.pk پر اسٹیٹس دیکھیں۔ تیار ہونے پر اسی دفتر سے رسید اور اصل شناختی کارڈ کے ساتھ وصول کریں۔",
      },
      counter: { en: "Delivery counter", ur: "ڈیلیوری کاؤنٹر" },
    },
  ],

  tips: [
    { text: { en: "There is no form to buy. Anyone selling a 'passport form' outside the gate is a tout.", ur: "کوئی فارم خریدنا نہیں ہوتا۔ گیٹ کے باہر 'پاسپورٹ فارم' بیچنے والا ایجنٹ ہے۔" }, isWarning: true },
    { text: { en: "Urgent is officially 5 working days. Paying extra to someone outside does not make it faster.", ur: "ارجنٹ سرکاری طور پر ۵ ورکنگ دن ہے۔ باہر کسی کو اضافی پیسے دینے سے یہ جلدی نہیں بنتا۔" }, isWarning: true },
    { text: { en: "Mondays and the day after a holiday are the busiest. Mid-week mornings are quietest.", ur: "پیر اور چھٹی کے بعد والا دن سب سے زیادہ رش والا ہوتا ہے۔ ہفتے کے درمیان صبح کم رش ہوتا ہے۔" } },
    { text: { en: "Renew 6+ months before expiry. Many countries refuse entry with less than 6 months' validity.", ur: "میعاد ختم ہونے سے ۶ ماہ پہلے تجدید کروائیں۔ کئی ممالک ۶ ماہ سے کم مدت والے پاسپورٹ پر داخلہ نہیں دیتے۔" } },
  ],

  faqs: [
    {
      question: { en: "How long does a normal passport renewal take?", ur: "نارمل پاسپورٹ کی تجدید میں کتنا وقت لگتا ہے؟" },
      answer: { en: "21 working days for normal and 5 working days for urgent, according to DGIP.", ur: "ڈی جی آئی پی کے مطابق نارمل میں ۲۱ ورکنگ دن اور ارجنٹ میں ۵ ورکنگ دن۔" },
    },
    {
      question: { en: "Can I renew from a different city than where my passport was made?", ur: "کیا جس شہر میں پاسپورٹ بنا تھا اس کے علاوہ کسی اور شہر سے تجدید ہو سکتی ہے؟" },
      answer: { en: "Yes. You can apply at any Regional Passport Office in Pakistan with your CNIC.", ur: "جی ہاں۔ آپ شناختی کارڈ کے ساتھ پاکستان کے کسی بھی ریجنل پاسپورٹ آفس میں درخواست دے سکتے ہیں۔" },
    },
    {
      question: { en: "Do I need an agent?", ur: "کیا ایجنٹ کی ضرورت ہے؟" },
      answer: { en: "No. Every step happens inside the office, and the only payment is the official fee at the bank counter.", ur: "نہیں۔ تمام مراحل دفتر کے اندر ہوتے ہیں اور واحد ادائیگی بینک کاؤنٹر پر سرکاری فیس ہے۔" },
    },
  ],
};
