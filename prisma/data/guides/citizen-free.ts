import { b, type GuideSeed } from "../types";

const VERIFIED = "2026-12-05";
const FREE = (payAt: { en: string; ur: string }) => ({ label: b("Government fee", "سرکاری فیس"), amount: 0, isHeadline: true, payAt });

export const firRegistration: GuideSeed = {
  slug: "how-to-register-fir",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "police-legal",
  officeSlug: "police-station",
  title: b("How to Register an FIR (and What to Do if Police Refuse)", "ایف آئی آر کیسے درج کروائیں (اور پولیس انکار کرے تو کیا کریں)"),
  summary: b(
    "Registering an FIR is free and the police are legally bound to register it for a cognizable offence. Here's how, plus your options if the station refuses.",
    "ایف آئی آر درج کروانا مفت ہے اور قابل دست اندازی جرم میں پولیس اسے درج کرنے کی قانوناً پابند ہے۔ طریقہ کار، اور تھانہ انکار کرے تو آپ کے اختیارات۔",
  ),
  estimatedTime: b("1–3 hours at the police station.", "تھانے میں ۱ سے ۳ گھنٹے۔"),
  officialFeeHeadline: 0,
  feeNote: b("Free. No police officer may ask for money to register an FIR.", "مفت۔ کوئی پولیس اہلکار ایف آئی آر درج کرنے کے پیسے نہیں مانگ سکتا۔"),
  paymentMethods: [],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://www.pakistancode.gov.pk", "https://www.punjabpolice.gov.pk"],
  keywords: ["fir", "first information report", "police complaint", "section 154", "22-a", "justice of peace", "ایف آئی آر", "پرچہ", "تھانہ", "police refuse fir"],
  fees: [FREE(b("Free at the police station", "تھانے میں مفت"))],
  documents: [
    { label: b("Your CNIC", "آپ کا شناختی کارڈ"), isOriginal: true },
    { label: b("Written complaint (date, time, place, what happened, suspects, witnesses)", "تحریری درخواست (تاریخ، وقت، جگہ، واقعہ، ملزمان، گواہ)") },
    { label: b("Evidence if available (photos, medical report, receipts)", "ثبوت اگر ہوں (تصاویر، میڈیکل رپورٹ، رسیدیں)"), isOptional: true },
  ],
  steps: [
    { title: b("Call 15 in an emergency", "ہنگامی صورت میں ۱۵ پر کال کریں"), body: b("If someone is in danger, call 15 first. A police unit will come and the incident is logged.", "اگر کسی کی جان خطرے میں ہو تو پہلے ۱۵ پر کال کریں۔ پولیس آئے گی اور واقعہ درج ہوگا۔") },
    { title: b("Go to the police station of the area", "متعلقہ علاقے کے تھانے جائیں"), body: b("Go to the station where the incident happened and give your written complaint to the duty officer (moharrar).", "جہاں واقعہ ہوا اس تھانے میں جا کر تحریری درخواست ڈیوٹی افسر (محرر) کو دیں۔"), counter: b("Duty officer / moharrar", "ڈیوٹی افسر / محرر") },
    { title: b("Get the FIR read and a free copy", "ایف آئی آر سنیں اور مفت کاپی لیں"), body: b("Under Section 154 CrPC, the officer must write down your statement, read it back to you, and give you a free copy.", "دفعہ ۱۵۴ ضابطہ فوجداری کے تحت افسر آپ کا بیان لکھ کر پڑھ کر سنانے اور مفت کاپی دینے کا پابند ہے۔"), tip: b("Note the FIR number, date and the sections applied.", "ایف آئی آر نمبر، تاریخ اور لگائی گئی دفعات نوٹ کریں۔") },
    { title: b("If refused: go to the SP / DPO", "انکار ہو تو: ایس پی / ڈی پی او کے پاس جائیں"), body: b("Submit your complaint in writing to the district SP or DPO, or the police complaint cell / 8787 in Punjab.", "اپنی درخواست تحریری طور پر ضلعی ایس پی یا ڈی پی او، یا پنجاب میں پولیس شکایت سیل / ۸۷۸۷ پر جمع کروائیں۔") },
    { title: b("Still refused: petition the Justice of Peace", "پھر بھی انکار: جسٹس آف پیس کو درخواست"), body: b("File a petition under Section 22-A CrPC before the Sessions Judge (Justice of Peace), who can order the police to register the FIR.", "دفعہ ۲۲-اے ضابطہ فوجداری کے تحت سیشن جج (جسٹس آف پیس) کے پاس درخواست دیں، جو پولیس کو ایف آئی آر درج کرنے کا حکم دے سکتا ہے۔") },
  ],
  tips: [
    { text: b("Never sign a blank paper or a statement you haven't read.", "کبھی خالی کاغذ یا بغیر پڑھا بیان پر دستخط نہ کریں۔"), isWarning: true },
    { text: b("Cybercrime (online fraud, harassment) goes to the FIA / NCCIA, not the local station.", "سائبر کرائم (آن لائن فراڈ، ہراسانی) کی شکایت ایف آئی اے / این سی سی آئی اے کو کریں، مقامی تھانے کو نہیں۔") },
  ],
  faqs: [
    { question: b("Does an FIR cost money?", "کیا ایف آئی آر کے پیسے لگتے ہیں؟"), answer: b("No. It is completely free.", "نہیں۔ یہ بالکل مفت ہے۔") },
    { question: b("Can the police refuse to register my FIR?", "کیا پولیس ایف آئی آر سے انکار کر سکتی ہے؟"), answer: b("Not for a cognizable offence. If they do, go to the SP/DPO or file under Section 22-A CrPC.", "قابل دست اندازی جرم میں نہیں۔ اگر کریں تو ایس پی / ڈی پی او کے پاس جائیں یا دفعہ ۲۲-اے کے تحت درخواست دیں۔") },
  ],
};

export const simCheck: GuideSeed = {
  slug: "check-sims-registered-on-cnic",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "telecom-mobile",
  title: b("Check How Many SIMs Are Registered on Your CNIC", "اپنے شناختی کارڈ پر رجسٹرڈ سمیں چیک کریں"),
  summary: b(
    "Find out which mobile numbers are registered on your CNIC, for free, by SMS or online, and block any SIM you don't recognize.",
    "مفت ایس ایم ایس یا آن لائن سے معلوم کریں کہ آپ کے شناختی کارڈ پر کون سے نمبر رجسٹرڈ ہیں، اور نامعلوم سم بند کروائیں۔",
  ),
  estimatedTime: b("1 minute to check. Blocking a SIM takes one visit to the operator's franchise.", "چیک کرنے میں ایک منٹ۔ سم بند کروانے کے لیے آپریٹر کی فرنچائز کا ایک چکر۔"),
  officialFeeHeadline: 0,
  feeNote: b("Free. The 668 SMS service costs nothing.", "مفت۔ ۶۶۸ ایس ایم ایس سروس بلا معاوضہ ہے۔"),
  paymentMethods: [],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://www.pta.gov.pk/en/sims-information-system", "https://cnic.sims.pk"],
  keywords: ["sim check", "668", "sims on cnic", "pta sim", "سم چیک", "شناختی کارڈ پر سمیں", "block sim"],
  fees: [FREE(b("SMS 668 / cnic.sims.pk", "ایس ایم ایس ۶۶۸ / cnic.sims.pk"))],
  documents: [
    { label: b("Your CNIC number (13 digits)", "آپ کا شناختی کارڈ نمبر (۱۳ ہندسے)") },
    { label: b("Original CNIC (to block a SIM at the franchise)", "اصل شناختی کارڈ (فرنچائز پر سم بند کروانے کے لیے)"), isOptional: true },
  ],
  steps: [
    { title: b("Send your CNIC number to 668", "اپنا شناختی کارڈ نمبر ۶۶۸ پر بھیجیں"), body: b("Type your 13-digit CNIC without dashes and SMS it to 668 from any network. Or enter it on cnic.sims.pk.", "۱۳ ہندسوں کا شناختی کارڈ نمبر بغیر ڈیش کے لکھ کر کسی بھی نیٹ ورک سے ۶۶۸ پر ایس ایم ایس کریں۔ یا cnic.sims.pk پر درج کریں۔") },
    { title: b("Read the reply", "جواب پڑھیں"), body: b("You get the count of SIMs per operator registered on your CNIC.", "ہر آپریٹر کی آپ کے شناختی کارڈ پر رجسٹرڈ سموں کی تعداد ملے گی۔") },
    { title: b("Block unknown SIMs", "نامعلوم سمیں بند کروائیں"), body: b("Visit that operator's franchise with your CNIC, verify biometrically, and ask them to list and block numbers you don't use.", "اس آپریٹر کی فرنچائز پر شناختی کارڈ کے ساتھ جائیں، بائیومیٹرک تصدیق کریں اور غیر استعمال شدہ نمبر بند کروائیں۔"), counter: b("Operator franchise", "آپریٹر فرنچائز") },
  ],
  tips: [
    { text: b("A SIM on your CNIC used in a crime can lead to you. Block unknown SIMs right away.", "آپ کے شناختی کارڈ پر رجسٹرڈ سم جرم میں استعمال ہو تو معاملہ آپ تک آ سکتا ہے۔ نامعلوم سمیں فوراً بند کروائیں۔"), isWarning: true },
    { text: b("SIMs on expired CNICs can be blocked. Keep your CNIC renewed.", "میعاد ختم شناختی کارڈ پر سمیں بند ہو سکتی ہیں۔ شناختی کارڈ کی تجدید کرواتے رہیں۔") },
  ],
  faqs: [
    { question: b("Is the 668 service free?", "کیا ۶۶۸ سروس مفت ہے؟"), answer: b("Yes.", "جی ہاں۔") },
  ],
};

export const bispCheck: GuideSeed = {
  slug: "bisp-8171-eligibility-check",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "social-welfare",
  officeSlug: "bisp-tehsil-office",
  title: b("BISP / Benazir Kafaalat: Check Eligibility via 8171", "بی آئی ایس پی / بینظیر کفالت: ۸۱۷۱ سے اہلیت چیک کریں"),
  summary: b(
    "Check whether your household is eligible for Benazir Income Support Programme payments, for free, and what to do if you're not registered yet.",
    "مفت معلوم کریں کہ آپ کا گھرانہ بینظیر انکم سپورٹ پروگرام کی ادائیگیوں کا اہل ہے یا نہیں، اور رجسٹرڈ نہ ہوں تو کیا کریں۔",
  ),
  estimatedTime: b("Instant check. Survey registration: one visit to the tehsil office.", "فوری چیک۔ سروے رجسٹریشن: تحصیل آفس کا ایک چکر۔"),
  officialFeeHeadline: 0,
  feeNote: b("Completely free. BISP never charges a fee for registration or payment.", "مکمل مفت۔ بی آئی ایس پی رجسٹریشن یا ادائیگی کی کوئی فیس نہیں لیتا۔"),
  paymentMethods: [],
  eligibility: b("Low-income households assessed through the NSER (dynamic survey). Payments go to the woman of the household.", "کم آمدنی والے گھرانے جن کا این ایس ای آر (ڈائنامک سروے) سے جائزہ ہو۔ ادائیگی گھر کی خاتون کو ہوتی ہے۔"),
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://8171.bisp.gov.pk", "https://bisp.gov.pk"],
  keywords: ["bisp", "8171", "benazir income support", "kafaalat", "احساس", "بینظیر", "۸۱۷۱", "bisp check cnic"],
  fees: [FREE(b("SMS 8171 / 8171.bisp.gov.pk", "ایس ایم ایس ۸۱۷۱ / 8171.bisp.gov.pk"))],
  documents: [
    { label: b("CNIC of the woman of the household", "گھر کی خاتون کا شناختی کارڈ"), isOriginal: true },
    { label: b("B-Forms of children (for survey)", "بچوں کے ب فارم (سروے کے لیے)"), isOptional: true },
  ],
  steps: [
    { title: b("SMS your CNIC to 8171", "شناختی کارڈ نمبر ۸۱۷۱ پر بھیجیں"), body: b("Send the 13-digit CNIC from a SIM registered in your own name, or check on 8171.bisp.gov.pk.", "اپنے نام پر رجسٹرڈ سم سے ۱۳ ہندسوں کا شناختی کارڈ نمبر بھیجیں، یا 8171.bisp.gov.pk پر چیک کریں۔") },
    { title: b("If eligible: collect payment", "اہل ہوں تو: ادائیگی وصول کریں"), body: b("Go to the designated bank / payment campsite with your original CNIC. Biometric verification is done there.", "اصل شناختی کارڈ کے ساتھ مقررہ بینک / ادائیگی کیمپ جائیں۔ وہاں بائیومیٹرک تصدیق ہوتی ہے۔") },
    { title: b("If not registered: get surveyed", "رجسٹرڈ نہ ہوں تو: سروے کروائیں"), body: b("Visit your BISP Tehsil Office for the NSER dynamic survey with family CNICs/B-Forms.", "خاندان کے شناختی کارڈ / ب فارم کے ساتھ این ایس ای آر ڈائنامک سروے کے لیے بی آئی ایس پی تحصیل آفس جائیں۔"), counter: b("BISP Tehsil Office", "بی آئی ایس پی تحصیل آفس") },
  ],
  tips: [
    { text: b("Official BISP messages come only from 8171. Messages from other numbers asking for fees or PINs are fraud.", "بی آئی ایس پی کے سرکاری پیغامات صرف ۸۱۷۱ سے آتے ہیں۔ دوسرے نمبروں سے فیس یا پن مانگنے والے پیغامات فراڈ ہیں۔"), isWarning: true },
    { text: b("Nobody at a payment point may deduct money from your payment. Report it on 0800-26477.", "ادائیگی کے مقام پر کوئی آپ کی رقم سے کٹوتی نہیں کر سکتا۔ ۰۸۰۰-۲۶۴۷۷ پر شکایت کریں۔"), isWarning: true },
  ],
  faqs: [
    { question: b("Does BISP registration cost money?", "کیا بی آئی ایس پی رجسٹریشن کے پیسے لگتے ہیں؟"), answer: b("No, it is free.", "نہیں، یہ مفت ہے۔") },
  ],
};

export const fbrNtn: GuideSeed = {
  slug: "fbr-ntn-become-filer",
  scope: "NATIONAL",
  scopeKey: "national",
  categorySlug: "tax-business",
  officeSlug: "fbr-iris",
  title: b("Get an NTN and Become a Filer (FBR IRIS)", "این ٹی این بنوائیں اور فائلر بنیں (ایف بی آر ایرس)"),
  summary: b(
    "Register with FBR for free, file your income tax return, and appear on the Active Taxpayers List (ATL) to pay lower withholding taxes on property, vehicles, banking and more.",
    "ایف بی آر میں مفت رجسٹریشن کریں، انکم ٹیکس ریٹرن جمع کروائیں، اور ایکٹو ٹیکس پیئرز لسٹ میں آ کر جائیداد، گاڑی، بینکنگ وغیرہ پر کم ود ہولڈنگ ٹیکس ادا کریں۔",
  ),
  estimatedTime: b("Registration: about 30 minutes online. Return filing: 30–60 minutes for salaried people.", "رجسٹریشن: آن لائن تقریباً ۳۰ منٹ۔ ریٹرن: تنخواہ داروں کے لیے ۳۰ سے ۶۰ منٹ۔"),
  officialFeeHeadline: 0,
  agentFeeMin: 2000,
  agentFeeMax: 10000,
  feeNote: b("Registration and return filing are free. Late filing may attract a surcharge to get on the ATL. Tax consultant figures are community estimates.", "رجسٹریشن اور ریٹرن جمع کروانا مفت ہے۔ تاخیر سے فائلنگ پر اے ٹی ایل میں آنے کے لیے سرچارج لگ سکتا ہے۔ ٹیکس کنسلٹنٹ کی رقم عوامی اندازہ ہے۔"),
  paymentMethods: [],
  lastVerifiedAt: VERIFIED,
  sourceUrls: ["https://iris.fbr.gov.pk", "https://www.fbr.gov.pk"],
  keywords: ["ntn", "filer", "fbr", "iris", "atl", "active taxpayer", "tax return", "فائلر", "این ٹی این", "ٹیکس ریٹرن"],
  fees: [FREE(b("Free on iris.fbr.gov.pk", "iris.fbr.gov.pk پر مفت"))],
  documents: [
    { label: b("CNIC", "شناختی کارڈ") },
    { label: b("A mobile SIM and email in your own name", "اپنے نام پر موبائل سم اور ای میل") },
    { label: b("Salary certificate / bank tax deduction certificates (for return)", "تنخواہ سرٹیفکیٹ / بینک ٹیکس کٹوتی سرٹیفکیٹ (ریٹرن کے لیے)"), isOptional: true },
  ],
  steps: [
    { title: b("Register on IRIS", "ایرس پر رجسٹر ہوں"), body: b("On iris.fbr.gov.pk choose 'Registration for Unregistered Person', enter your CNIC, mobile and email, and confirm with the OTP codes. Your CNIC becomes your NTN.", "iris.fbr.gov.pk پر 'Registration for Unregistered Person' منتخب کریں، شناختی کارڈ، موبائل اور ای میل درج کریں اور او ٹی پی سے تصدیق کریں۔ آپ کا شناختی کارڈ نمبر ہی این ٹی این بن جاتا ہے۔") },
    { title: b("Complete the registration form", "رجسٹریشن فارم مکمل کریں"), body: b("Log in, fill in address and income source details, and submit.", "لاگ ان کر کے پتہ اور آمدنی کے ذرائع کی تفصیل بھر کر جمع کروائیں۔") },
    { title: b("File your income tax return", "انکم ٹیکس ریٹرن جمع کروائیں"), body: b("Use the IRIS return form (or the Tax Asaan app). Add income, tax already deducted and your wealth statement.", "ایرس ریٹرن فارم (یا ٹیکس آسان ایپ) استعمال کریں۔ آمدنی، کٹا ہوا ٹیکس اور ویلتھ اسٹیٹمنٹ شامل کریں۔") },
    { title: b("Check the ATL", "اے ٹی ایل چیک کریں"), body: b("The Active Taxpayers List is updated every Sunday. Check your status on the FBR website or by SMS 'ATL <CNIC>' to 9966.", "ایکٹو ٹیکس پیئرز لسٹ ہر اتوار اپ ڈیٹ ہوتی ہے۔ ایف بی آر ویب سائٹ پر یا 'ATL <CNIC>' لکھ کر ۹۹۶۶ پر ایس ایم ایس سے اسٹیٹس دیکھیں۔") },
  ],
  tips: [
    { text: b("Filers pay much lower withholding tax on property purchases, vehicle registration and cash withdrawals.", "فائلرز جائیداد کی خریداری، گاڑی کی رجسٹریشن اور نقد رقم نکلوانے پر کافی کم ود ہولڈنگ ٹیکس دیتے ہیں۔") },
    { text: b("FBR helpline: 051-111-772-772.", "ایف بی آر ہیلپ لائن: ۰۵۱-۱۱۱-۷۷۲-۷۷۲۔") },
  ],
  faqs: [
    { question: b("Does it cost money to become a filer?", "کیا فائلر بننے کے پیسے لگتے ہیں؟"), answer: b("No. Registration and filing on IRIS are free.", "نہیں۔ ایرس پر رجسٹریشن اور فائلنگ مفت ہے۔") },
    { question: b("When does my name appear on the ATL?", "اے ٹی ایل میں نام کب آتا ہے؟"), answer: b("After you file your return, on the next weekly update (Sundays).", "ریٹرن جمع کروانے کے بعد اگلی ہفتہ وار اپ ڈیٹ (اتوار) پر۔") },
  ],
};

export const citizenFreeGuides = [firRegistration, simCheck, bispCheck, fbrNtn];
