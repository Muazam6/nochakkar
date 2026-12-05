import type { GuideSeed } from "../types";

/**
 * Fees: ICT Chief Commissioner notification of 11 Apr 2025 (effective 14 Apr 2025),
 * as reported by Express Tribune / Profit. Procedure: ICT Administration "Vehicle Transfer".
 * The one-month motorcycle fee waiver (April 2026) has ended.
 */
export const islamabadVehicleTransfer: GuideSeed = {
  slug: "vehicle-ownership-transfer",
  scope: "CITY",
  scopeKey: "islamabad",
  province: "ICT",
  citySlug: "islamabad",
  categorySlug: "vehicle-excise",
  officeSlug: "excise-taxation-office-islamabad-h9",

  title: {
    en: "Vehicle Ownership Transfer (Islamabad Excise, H-9)",
    ur: "گاڑی کی ملکیت کی منتقلی (اسلام آباد ایکسائز، ایچ نائن)",
  },
  summary: {
    en: "Transfer a car or motorcycle registered in Islamabad into the buyer's name. Buyer and seller go together, clear the token tax, pay the fixed transfer fee at the designated window, and get the documents checked by the Excise Inspector.",
    ur: "اسلام آباد میں رجسٹرڈ گاڑی یا موٹر سائیکل خریدار کے نام منتقل کروائیں۔ خریدار اور فروخت کنندہ ساتھ جائیں، ٹوکن ٹیکس ادا کریں، مقررہ کھڑکی پر ٹرانسفر فیس جمع کروائیں اور ایکسائز انسپکٹر سے کاغذات کی تصدیق کروائیں۔",
  },
  estimatedTime: {
    en: "2–3 hours at the office if all papers are complete. New registration card follows later.",
    ur: "کاغذات مکمل ہوں تو دفتر میں ۲ سے ۳ گھنٹے۔ نیا رجسٹریشن کارڈ بعد میں ملتا ہے۔",
  },

  officialFeeHeadline: 5500,
  agentFeeMin: 10000,
  agentFeeMax: 25000,
  feeNote: {
    en: "Headline: car 1001–1800cc. Any unpaid token tax must be cleared first. Advance tax under FBR section 231B may also apply depending on engine size and filer status, and is paid separately. Agent figures are community estimates.",
    ur: "نمایاں فیس: ۱۰۰۱ تا ۱۸۰۰ سی سی گاڑی۔ واجب الادا ٹوکن ٹیکس پہلے ادا کرنا ہوگا۔ انجن کی گنجائش اور فائلر اسٹیٹس کے مطابق ایف بی آر سیکشن 231B کا ایڈوانس ٹیکس بھی لگ سکتا ہے، جو الگ ادا ہوتا ہے۔ ایجنٹ کی رقم عوامی اندازہ ہے۔",
  },
  paymentMethods: ["Designated bank window at Excise office"],
  eligibility: {
    en: "Vehicles already registered with Excise & Taxation, Islamabad. Vehicles registered in another province follow that province's transfer process.",
    ur: "وہ گاڑیاں جو پہلے سے ایکسائز اینڈ ٹیکسیشن اسلام آباد میں رجسٹرڈ ہوں۔ دوسرے صوبے کی رجسٹرڈ گاڑی کے لیے اسی صوبے کا طریقہ کار لاگو ہوگا۔",
  },

  lastVerifiedAt: "2026-12-05",
  sourceUrls: [
    "https://ictadministration.gov.pk/?p=51",
    "https://tribune.com.pk/story/2539837/islamabad-increases-vehicle-transfer-fees",
  ],
  editorNote:
    "Confirm the exact plot/street of the H-9 Excise office and whether the ETB online transfer portal (announced Jun 2026) is live before marking as citizen-verified.",
  keywords: [
    "car transfer", "vehicle transfer", "bike transfer", "motorcycle transfer", "excise",
    "gari transfer", "transfer fee islamabad", "ownership transfer", "گاڑی ٹرانسفر", "ایکسائز",
  ],

  fees: [
    { label: { en: "Car up to 1000cc", ur: "گاڑی ۱۰۰۰ سی سی تک" }, amount: 2750,
      payAt: { en: "Designated window, Excise office", ur: "ایکسائز آفس کی مقررہ کھڑکی" } },
    { label: { en: "Car 1001–1800cc", ur: "گاڑی ۱۰۰۱ تا ۱۸۰۰ سی سی" }, amount: 5500, isHeadline: true },
    { label: { en: "Car above 1800cc", ur: "گاڑی ۱۸۰۰ سی سی سے زائد" }, amount: 11000 },
    { label: { en: "Electric vehicle up to 50 kW", ur: "الیکٹرک گاڑی ۵۰ کلوواٹ تک" }, amount: 2500 },
    { label: { en: "Electric vehicle 50–100 kW", ur: "الیکٹرک گاڑی ۵۰ تا ۱۰۰ کلوواٹ" }, amount: 5500 },
    { label: { en: "Electric vehicle above 100 kW", ur: "الیکٹرک گاڑی ۱۰۰ کلوواٹ سے زائد" }, amount: 10000 },
    { label: { en: "Motorcycle up to 200cc", ur: "موٹر سائیکل ۲۰۰ سی سی تک" }, amount: 550 },
    { label: { en: "Motorcycle 200–400cc", ur: "موٹر سائیکل ۲۰۰ تا ۴۰۰ سی سی" }, amount: 1000 },
    { label: { en: "Motorcycle above 400cc", ur: "موٹر سائیکل ۴۰۰ سی سی سے زائد" }, amount: 1500 },
  ],

  documents: [
    { label: { en: "Application for transfer of ownership, addressed to the MRA / ETO Islamabad", ur: "ملکیت کی منتقلی کی درخواست، بنام ایم آر اے / ای ٹی او اسلام آباد" } },
    { label: { en: "Buyer's original CNIC + photocopy", ur: "خریدار کا اصل شناختی کارڈ + فوٹو کاپی" }, isOriginal: true },
    { label: { en: "Seller's original CNIC + photocopy", ur: "فروخت کنندہ کا اصل شناختی کارڈ + فوٹو کاپی" }, isOriginal: true },
    { label: { en: "Original registration book / smart card + photocopy", ur: "اصل رجسٹریشن بک / اسمارٹ کارڈ + فوٹو کاپی" }, isOriginal: true },
    { label: { en: "Complete vehicle registration file + photocopy", ur: "گاڑی کی مکمل رجسٹریشن فائل + فوٹو کاپی" }, isOriginal: true,
      note: { en: "Includes all earlier transfer letters.", ur: "اس میں پچھلے تمام ٹرانسفر لیٹر شامل ہوں۔" } },
    { label: { en: "Transfer / sale letter signed by the seller", ur: "فروخت کنندہ کا دستخط شدہ ٹرانسفر / سیل لیٹر" }, isOriginal: true },
    { label: { en: "Token tax paid up to date (receipt or online status)", ur: "ٹوکن ٹیکس تازہ ترین ادا شدہ (رسید یا آن لائن اسٹیٹس)" } },
    { label: { en: "Bank / leasing company NOC or transfer letter", ur: "بینک / لیزنگ کمپنی کا این او سی یا ٹرانسفر لیٹر" }, isOptional: true,
      note: { en: "Only if the vehicle was leased.", ur: "صرف اگر گاڑی لیز پر تھی۔" } },
    { label: { en: "Company authority letter on letterhead", ur: "کمپنی لیٹر ہیڈ پر اتھارٹی لیٹر" }, isOptional: true,
      note: { en: "Only if the seller or buyer is a company.", ur: "صرف اگر خریدار یا فروخت کنندہ کمپنی ہو۔" } },
  ],

  steps: [
    {
      title: { en: "Check token tax and vehicle status online", ur: "ٹوکن ٹیکس اور گاڑی کا اسٹیٹس آن لائن دیکھیں" },
      body: {
        en: "On the Islamabad Excise website, check the vehicle's registration details and any pending token tax. Make sure the chassis and engine numbers match the registration book.",
        ur: "اسلام آباد ایکسائز کی ویب سائٹ پر گاڑی کی رجسٹریشن اور واجب الادا ٹوکن ٹیکس چیک کریں۔ یقینی بنائیں کہ چیسس اور انجن نمبر رجسٹریشن بک سے ملتے ہوں۔",
      },
      tip: { en: "If the details don't match, stop the deal until the seller fixes it.", ur: "اگر تفصیلات نہ ملیں تو فروخت کنندہ کے درست کروانے تک سودا روک دیں۔" },
    },
    {
      title: { en: "Go together to the Excise office", ur: "دونوں ساتھ ایکسائز آفس جائیں" },
      body: {
        en: "Buyer and seller should both come with their original CNICs, because both identities are verified at the office.",
        ur: "خریدار اور فروخت کنندہ دونوں اصل شناختی کارڈ کے ساتھ آئیں، کیونکہ دفتر میں دونوں کی شناخت کی تصدیق ہوتی ہے۔",
      },
      counter: { en: "Reception / transfer section", ur: "استقبالیہ / ٹرانسفر سیکشن" },
    },
    {
      title: { en: "Pay the fee at the designated window", ur: "مقررہ کھڑکی پر فیس جمع کروائیں" },
      body: {
        en: "Pay the transfer fee for your vehicle category, plus any pending token tax and applicable advance tax. Keep every receipt.",
        ur: "اپنی گاڑی کی کیٹیگری کی ٹرانسفر فیس، واجب الادا ٹوکن ٹیکس اور لاگو ایڈوانس ٹیکس جمع کروائیں۔ ہر رسید سنبھال کر رکھیں۔",
      },
      counter: { en: "Designated bank window", ur: "مقررہ بینک کھڑکی" },
    },
    {
      title: { en: "Document verification by the Excise Inspector", ur: "ایکسائز انسپکٹر سے کاغذات کی تصدیق" },
      body: {
        en: "Hand the complete file to the designated Excise Inspector. They check the papers and may ask to see the vehicle's chassis and engine numbers.",
        ur: "مکمل فائل مقررہ ایکسائز انسپکٹر کو دیں۔ وہ کاغذات چیک کرتا ہے اور گاڑی کا چیسس اور انجن نمبر دیکھنے کا کہہ سکتا ہے۔",
      },
      counter: { en: "Excise Inspector", ur: "ایکسائز انسپکٹر" },
      tip: { en: "Bring the vehicle to the office in case physical verification is asked for.", ur: "اگر گاڑی کا معائنہ مانگا جائے تو اس کے لیے گاڑی ساتھ لے آئیں۔" },
    },
    {
      title: { en: "Get the receipt from the Data Entry Operator", ur: "ڈیٹا انٹری آپریٹر سے رسید لیں" },
      body: {
        en: "The Data Entry Operator records the transfer and gives you a receipt. Keep it until the new registration card is in your hands.",
        ur: "ڈیٹا انٹری آپریٹر منتقلی درج کر کے رسید دیتا ہے۔ نیا رجسٹریشن کارڈ ملنے تک یہ رسید سنبھال کر رکھیں۔",
      },
      counter: { en: "Data entry counter", ur: "ڈیٹا انٹری کاؤنٹر" },
    },
  ],

  tips: [
    { text: { en: "Never buy or sell on an 'open letter' (signed transfer letter with no buyer named). The seller stays legally liable for the car until the transfer is done.", ur: "کبھی 'اوپن لیٹر' (بغیر خریدار کے نام کا دستخط شدہ ٹرانسفر لیٹر) پر خرید و فروخت نہ کریں۔ منتقلی تک فروخت کنندہ قانونی طور پر گاڑی کا ذمہ دار رہتا ہے۔" }, isWarning: true },
    { text: { en: "The transfer fee is fixed by notification. Pay only at the official window and get a receipt.", ur: "ٹرانسفر فیس نوٹیفکیشن سے مقرر ہے۔ صرف سرکاری کھڑکی پر ادا کریں اور رسید لیں۔" }, isWarning: true },
    { text: { en: "Islamabad Excise has announced an online transfer facility on its ETB portal. Check whether it's available before you visit.", ur: "اسلام آباد ایکسائز نے ای ٹی بی پورٹل پر آن لائن ٹرانسفر کی سہولت کا اعلان کیا ہے۔ جانے سے پہلے دیکھ لیں کہ یہ دستیاب ہے یا نہیں۔" } },
    { text: { en: "Go early in the week, in the morning. Month-end is busy because of token tax deadlines.", ur: "ہفتے کے شروع میں صبح کے وقت جائیں۔ مہینے کے آخر میں ٹوکن ٹیکس کی وجہ سے رش ہوتا ہے۔" } },
  ],

  faqs: [
    {
      question: { en: "What is the car transfer fee in Islamabad?", ur: "اسلام آباد میں گاڑی کی ٹرانسفر فیس کتنی ہے؟" },
      answer: { en: "Rs. 2,750 up to 1000cc, Rs. 5,500 for 1001–1800cc, and Rs. 11,000 above 1800cc, plus any pending token tax and applicable advance tax.", ur: "۱۰۰۰ سی سی تک ۲,۷۵۰ روپے، ۱۰۰۱ تا ۱۸۰۰ سی سی ۵,۵۰۰ روپے اور ۱۸۰۰ سی سی سے زائد ۱۱,۰۰۰ روپے، اس کے علاوہ واجب الادا ٹوکن ٹیکس اور لاگو ایڈوانس ٹیکس۔" },
    },
    {
      question: { en: "Does the seller have to come?", ur: "کیا فروخت کنندہ کا آنا ضروری ہے؟" },
      answer: { en: "Yes, plan for both buyer and seller to be present with original CNICs so both identities can be verified.", ur: "جی ہاں، خریدار اور فروخت کنندہ دونوں اصل شناختی کارڈ کے ساتھ موجود ہوں تاکہ دونوں کی شناخت کی تصدیق ہو سکے۔" },
    },
  ],
};
