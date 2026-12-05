import type { GuideSeed } from "../types";

/**
 * Procedure: Commissioner Karachi "Easy steps to obtain a Domicile/PRC";
 * Rs. 600 total charges per commissionerkarachi.gos.pk (checked 2026-12-05). Sindh PRC Rules 1971:
 * 3 years' permanent residence in Sindh. E-Domicile & PRC Portal launched 17 Nov 2026.
 */
export const karachiDomicilePrc: GuideSeed = {
  slug: "domicile-prc-certificate",
  scope: "CITY",
  scopeKey: "karachi",
  province: "SINDH",
  citySlug: "karachi",
  categorySlug: "property-land",
  officeSlug: "dc-office-karachi-domicile",

  title: {
    en: "Domicile & PRC Certificate (DC Office, Karachi)",
    ur: "ڈومیسائل اور پی آر سی سرٹیفکیٹ (ڈی سی آفس، کراچی)",
  },
  summary: {
    en: "Domicile and Permanent Residence Certificate (PRC) for jobs, university admissions and the Sindh quota. Apply at the DC Office of the Karachi district you live in, or online through Sindh's new E-Domicile & PRC Portal.",
    ur: "ملازمت، یونیورسٹی داخلے اور سندھ کوٹے کے لیے ڈومیسائل اور مستقل رہائشی سرٹیفکیٹ (پی آر سی)۔ کراچی کے جس ضلع میں آپ رہتے ہیں اس کے ڈی سی آفس میں، یا سندھ حکومت کے نئے ای ڈومیسائل اینڈ پی آر سی پورٹل پر آن لائن درخواست دیں۔",
  },
  estimatedTime: {
    en: "Half a day for the visit. Certificate usually ready in 3 working days, sometimes up to 15.",
    ur: "دفتر میں آدھا دن۔ سرٹیفکیٹ عموماً ۳ ورکنگ دن میں، کبھی ۱۵ دن تک۔",
  },
  processingDaysMin: 3,
  processingDaysMax: 15,

  officialFeeHeadline: 600,
  agentFeeMin: 3000,
  agentFeeMax: 8000,
  feeNote: {
    en: "The Commissioner Karachi website states the total charges for a domicile certificate are Rs. 600; ask for an itemized receipt. The online portal also accepts the fee online or by bank challan. Agent figures are community estimates; agents at DC offices have been reported demanding far more than the official fee.",
    ur: "کمشنر کراچی کی ویب سائٹ کے مطابق ڈومیسائل سرٹیفکیٹ کے کل اخراجات ۶۰۰ روپے ہیں؛ تفصیلی رسید ضرور لیں۔ آن لائن پورٹل پر بھی فیس آن لائن یا بینک چالان سے ادا ہوتی ہے۔ ایجنٹ کی رقم عوامی اندازہ ہے؛ ڈی سی دفاتر پر ایجنٹوں کی جانب سے سرکاری فیس سے کئی گنا زیادہ رقم مانگنے کی اطلاعات ہیں۔",
  },
  paymentMethods: ["NBP (DC Office branch) challan", "E-Domicile & PRC Portal"],
  eligibility: {
    en: "PRC requires at least 3 years' permanent residence in Sindh (Sindh PRC Rules, 1971). Apply in the district where you actually live; bring proof of that address.",
    ur: "پی آر سی کے لیے سندھ میں کم از کم ۳ سال مستقل رہائش ضروری ہے (سندھ پی آر سی رولز ۱۹۷۱)۔ اسی ضلع میں درخواست دیں جہاں آپ واقعی رہتے ہیں اور اس پتے کا ثبوت ساتھ لائیں۔",
  },

  lastVerifiedAt: "2026-12-05",
  sourceUrls: [
    "https://commissionerkarachi.gos.pk/index.php/our-services/domicile",
    "https://www.app.com.pk/?p=1310466",
  ],
  editorNote:
    "Fee updated to Rs. 600 per commissionerkarachi.gos.pk (checked 2026-12-05). E-Domicile portal launched 17 Nov 2026; add its official URL once confirmed.",
  keywords: [
    "domicile", "prc", "permanent residence certificate", "domicile karachi", "sindh domicile",
    "dc office", "e-domicile", "ڈومیسائل", "پی آر سی", "ڈومیسائل کراچی",
  ],

  fees: [
    { label: { en: "Domicile certificate: total charges", ur: "ڈومیسائل سرٹیفکیٹ: کل اخراجات" }, amount: 600, isHeadline: true,
      payAt: { en: "DC Office / E-Domicile portal", ur: "ڈی سی آفس / ای ڈومیسائل پورٹل" } },
  ],

  documents: [
    { label: { en: "Original CNIC + attested copy", ur: "اصل شناختی کارڈ + تصدیق شدہ کاپی" }, isOriginal: true },
    { label: { en: "Father's CNIC (copy)", ur: "والد کا شناختی کارڈ (کاپی)" } },
    { label: { en: "Passport-size photographs (unattested)", ur: "پاسپورٹ سائز تصاویر (غیر تصدیق شدہ)" }, quantity: 5,
      note: { en: "Some districts ask for 3; carry 5.", ur: "کچھ اضلاع ۳ مانگتے ہیں؛ ۵ ساتھ رکھیں۔" } },
    { label: { en: "Matric certificate or school leaving certificate (original + copy)", ur: "میٹرک سرٹیفکیٹ یا اسکول لیونگ سرٹیفکیٹ (اصل + کاپی)" }, isOriginal: true },
    { label: { en: "Proof of residence in the district (utility bill, property papers or rent agreement)", ur: "ضلع میں رہائش کا ثبوت (یوٹیلیٹی بل، جائیداد کے کاغذات یا کرایہ نامہ)" }, isOriginal: true },
    { label: { en: "Affidavit on stamp paper, attested by an Oath Commissioner", ur: "اسٹامپ پیپر پر حلف نامہ، اوتھ کمشنر سے تصدیق شدہ" } },
    { label: { en: "Father's or sibling's domicile (copy)", ur: "والد یا بہن بھائی کا ڈومیسائل (کاپی)" }, isOptional: true,
      note: { en: "Helps if available.", ur: "اگر موجود ہو تو مددگار ہے۔" } },
    { label: { en: "Under 18: B-Form / birth certificate (attested copy)", ur: "۱۸ سال سے کم: ب فارم / پیدائش سرٹیفکیٹ (تصدیق شدہ کاپی)" }, isOptional: true },
    { label: { en: "Married applicants with children: children's B-Forms (attested copies)", ur: "شادی شدہ درخواست گزار جن کے بچے ہوں: بچوں کے ب فارم (تصدیق شدہ کاپیاں)" }, isOptional: true },
  ],

  steps: [
    {
      title: { en: "Check the online portal first", ur: "پہلے آن لائن پورٹل دیکھیں" },
      body: {
        en: "Since November 2026, Karachi residents can apply through the Sindh E-Domicile & PRC Portal from home. If it works for your district, you may skip the in-person steps below.",
        ur: "نومبر ۲۰۲۶ سے کراچی کے رہائشی سندھ ای ڈومیسائل اینڈ پی آر سی پورٹل کے ذریعے گھر بیٹھے درخواست دے سکتے ہیں۔ اگر آپ کے ضلع کے لیے یہ چل رہا ہے تو نیچے دیے گئے دفتری مراحل کی ضرورت نہیں۔",
      },
    },
    {
      title: { en: "Prepare copies and stamps", ur: "کاپیاں اور ٹکٹ تیار کریں" },
      body: {
        en: "Make photocopies of every document, get them attested, and paste a Rs. 1 stamp on each copy.",
        ur: "ہر دستاویز کی فوٹو کاپی بنوائیں، تصدیق کروائیں اور ہر کاپی پر ایک روپے کا ٹکٹ لگائیں۔",
      },
    },
    {
      title: { en: "Pay the fee (Rs. 600 total)", ur: "فیس ادا کریں (کل ۶۰۰ روپے)" },
      body: {
        en: "Pay at the DC Office (or online on the E-Domicile portal) and keep the itemized receipt.",
        ur: "ڈی سی آفس میں (یا ای ڈومیسائل پورٹل پر آن لائن) فیس ادا کریں اور تفصیلی رسید سنبھال کر رکھیں۔",
      },
      counter: { en: "NBP, DC Office branch", ur: "نیشنل بینک، ڈی سی آفس برانچ" },
    },
    {
      title: { en: "Get the form and attest it", ur: "فارم لیں اور تصدیق کروائیں" },
      body: {
        en: "Collect the domicile application form from the domicile desk, fill it in, and get it attested by an Oath Commissioner together with your affidavit.",
        ur: "ڈومیسائل ڈیسک سے درخواست فارم لیں، پُر کریں اور حلف نامے کے ساتھ اوتھ کمشنر سے تصدیق کروائیں۔",
      },
      counter: { en: "Domicile desk / Oath Commissioner", ur: "ڈومیسائل ڈیسک / اوتھ کمشنر" },
    },
    {
      title: { en: "Submit and get scanned", ur: "جمع کروائیں اور اسکین کروائیں" },
      body: {
        en: "Submit the form, paid challan and documents at the domicile desk. Your original documents are scanned and returned. Answer any questions about your residence.",
        ur: "فارم، ادا شدہ چالان اور کاغذات ڈومیسائل ڈیسک پر جمع کروائیں۔ اصل کاغذات اسکین کر کے واپس کر دیے جاتے ہیں۔ رہائش سے متعلق سوالات کا جواب دیں۔",
      },
      counter: { en: "Domicile desk", ur: "ڈومیسائل ڈیسک" },
      tip: { en: "The desk usually takes applications in the morning. Arrive early.", ur: "ڈیسک عموماً صبح کے وقت درخواستیں لیتا ہے۔ جلدی پہنچیں۔" },
    },
    {
      title: { en: "Collect your domicile and PRC", ur: "ڈومیسائل اور پی آر سی وصول کریں" },
      body: {
        en: "Keep the receipt. Collect the certificates from the same office on the given date, usually within 3 working days.",
        ur: "رسید سنبھال کر رکھیں۔ دی گئی تاریخ پر اسی دفتر سے سرٹیفکیٹ وصول کریں، عموماً ۳ ورکنگ دن میں۔",
      },
      counter: { en: "Collection counter", ur: "وصولی کاؤنٹر" },
    },
  ],

  tips: [
    { text: { en: "The total official charge is Rs. 600. Anyone outside the DC Office asking for thousands to 'get it done fast' is a tout.", ur: "کل سرکاری اخراجات ۶۰۰ روپے ہیں۔ ڈی سی آفس کے باہر 'جلدی کام' کے لیے ہزاروں مانگنے والا ایجنٹ ہے۔" }, isWarning: true },
    { text: { en: "Apply only in the district where you really live. If you recently moved between Karachi's new districts, carry old and new address proofs.", ur: "صرف اسی ضلع میں درخواست دیں جہاں آپ واقعی رہتے ہیں۔ اگر حال ہی میں کراچی کے نئے اضلاع میں منتقل ہوئے ہیں تو پرانے اور نئے پتے دونوں کے ثبوت ساتھ رکھیں۔" } },
    { text: { en: "Carry originals with a full set of photocopies. Missing one copy can mean a second trip.", ur: "اصل کاغذات کے ساتھ فوٹو کاپیوں کا مکمل سیٹ رکھیں۔ ایک کاپی کم ہونے پر دوسرا چکر لگ سکتا ہے۔" } },
  ],

  faqs: [
    {
      question: { en: "What is the fee for domicile in Karachi?", ur: "کراچی میں ڈومیسائل کی فیس کتنی ہے؟" },
      answer: { en: "Rs. 600 in total, according to the Commissioner Karachi website. Ask for an itemized receipt.", ur: "کمشنر کراچی کی ویب سائٹ کے مطابق کل ۶۰۰ روپے۔ تفصیلی رسید ضرور لیں۔" },
    },
    {
      question: { en: "Who is eligible for a PRC in Sindh?", ur: "سندھ میں پی آر سی کا اہل کون ہے؟" },
      answer: { en: "Someone with at least 3 years' permanent residence in Sindh, under the Sindh PRC Rules 1971.", ur: "سندھ پی آر سی رولز ۱۹۷۱ کے تحت وہ شخص جس کی سندھ میں کم از کم ۳ سال مستقل رہائش ہو۔" },
    },
    {
      question: { en: "Can I apply online?", ur: "کیا آن لائن درخواست دی جا سکتی ہے؟" },
      answer: { en: "Yes. The Sindh government launched the E-Domicile & PRC Portal for Karachi in November 2026.", ur: "جی ہاں۔ سندھ حکومت نے نومبر ۲۰۲۶ میں کراچی کے لیے ای ڈومیسائل اینڈ پی آر سی پورٹل شروع کیا ہے۔" },
    },
  ],
};
