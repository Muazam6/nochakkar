import { quick } from "./quick";

export const batch5Guides = [
  quick({
    slug: "birth-certificate", where: "sindh", cat: "civil-registration", office: "union-council",
    t: ["Birth Certificate in Sindh (Free)", "سندھ میں پیدائش سرٹیفکیٹ (مفت)"],
    s: ["Register a birth at your Union Council / Union Committee or on the CRMS mobile app. The Sindh government pays NADRA's fee, so it is free for citizens.", "یونین کونسل / یونین کمیٹی میں یا سی آر ایم ایس موبائل ایپ پر پیدائش درج کروائیں۔ سندھ حکومت نادرا کی فیس ادا کرتی ہے، اس لیے شہریوں کے لیے مفت ہے۔"],
    time: ["Usually one visit, or online from home.", "عموماً ایک وزٹ، یا گھر سے آن لائن۔"], fee: 0,
    note: ["Free. The Sindh cabinet decided the provincial government will bear all NADRA fees for birth and death registration.", "مفت۔ سندھ کابینہ نے فیصلہ کیا کہ پیدائش اور وفات کے اندراج کی نادرا فیس صوبائی حکومت ادا کرے گی۔"],
    src: ["https://www.brecorder.com/news/40394787", "https://tribune.com.pk/story/2579604/birth-death-marriage-and-divorce-registration-goes-online-in-sindh"],
    kw: ["birth certificate karachi", "birth certificate sindh", "union committee", "crms app", "پیدائش سرٹیفکیٹ کراچی", "سندھ پیدائش"],
    docs: [["Hospital birth slip (if born in hospital)", "ہسپتال کی پیدائش پرچی (اگر ہسپتال میں پیدائش ہوئی)", true], ["Father's and mother's CNIC", "والد اور والدہ کا شناختی کارڈ"], ["Parents' Nikah Nama", "والدین کا نکاح نامہ", true]],
    steps: [
      ["Choose app or office", "ایپ یا دفتر منتخب کریں", "Use Sindh's CRMS mobile app, the Pak-ID app (in Karachi East, Shaheed Benazirabad, Larkana, Jamshoro, Tando Muhammad Khan, Tando Allahyar), or your Union Council.", "سندھ کی سی آر ایم ایس موبائل ایپ، پاک آئی ڈی ایپ (کراچی ایسٹ، شہید بینظیر آباد، لاڑکانہ، جامشورو، ٹنڈو محمد خان، ٹنڈو الہ یار میں)، یا اپنی یونین کونسل استعمال کریں۔"],
      ["Submit parents' details", "والدین کی تفصیل جمع کروائیں", "Enter the child's and parents' details and upload the documents.", "بچے اور والدین کی تفصیل درج کر کے دستاویزات اپ لوڈ کریں۔"],
      ["Receive the certificate", "سرٹیفکیٹ وصول کریں", "Collect the computerized certificate, then apply for the child's B-Form at NADRA.", "کمپیوٹرائزڈ سرٹیفکیٹ وصول کریں، پھر نادرا میں بچے کا ب فارم بنوائیں۔"],
    ],
    tips: [["Nobody may charge you for a Sindh birth certificate. Report demands on the Citizen Portal.", "سندھ میں پیدائش سرٹیفکیٹ کے پیسے کوئی نہیں لے سکتا۔ مطالبے کی شکایت سٹیزن پورٹل پر کریں۔", true]],
  }),
  quick({
    slug: "death-certificate", where: "sindh", cat: "civil-registration", office: "union-council",
    t: ["Death Certificate in Sindh (Free)", "سندھ میں وفات سرٹیفکیٹ (مفت)"],
    s: ["Get a death certificate free at the municipal, union council or town committee office, or through the CRMS app. Needed for inheritance, succession and cancelling the CNIC.", "میونسپل، یونین کونسل یا ٹاؤن کمیٹی دفتر سے یا سی آر ایم ایس ایپ کے ذریعے مفت وفات سرٹیفکیٹ حاصل کریں۔ وراثت، جانشینی اور شناختی کارڈ کی منسوخی کے لیے درکار ہے۔"],
    time: ["Usually one visit.", "عموماً ایک وزٹ۔"], fee: 0,
    note: ["Free. The Sindh cabinet abolished death certificate fees; the government covers NADRA's service charges.", "مفت۔ سندھ کابینہ نے وفات سرٹیفکیٹ کی فیس ختم کر دی؛ نادرا کے سروس چارجز حکومت ادا کرتی ہے۔"],
    src: ["https://propakistani.pk/2025/10/07/sindh-announces-new-death-certificate-policy/", "https://tribune.com.pk/story/2571265/sindh-abolishes-death-certificate-fees-what-you-need-to-know?amp=1"],
    kw: ["death certificate sindh", "death certificate karachi", "وفات سرٹیفکیٹ", "union council death"],
    docs: [["Hospital death slip or graveyard receipt", "ہسپتال کی وفات پرچی یا قبرستان کی رسید"], ["Deceased's CNIC", "مرحوم کا شناختی کارڈ"], ["Applicant's CNIC", "درخواست گزار کا شناختی کارڈ"]],
    steps: [
      ["Go to the UC / municipal office or use the app", "یونین کونسل / میونسپل دفتر جائیں یا ایپ استعمال کریں", "Apply at the office where the death occurred, or through the CRMS / Pak-ID app where available.", "جہاں وفات ہوئی وہاں کے دفتر میں، یا جہاں دستیاب ہو سی آر ایم ایس / پاک آئی ڈی ایپ سے درخواست دیں۔"],
      ["Submit the documents", "دستاویزات جمع کروائیں", "Give the hospital/graveyard proof and CNICs.", "ہسپتال / قبرستان کا ثبوت اور شناختی کارڈ دیں۔"],
      ["Collect and use it", "وصول کر کے استعمال کریں", "Use it to cancel the CNIC at NADRA (free) and for a succession certificate.", "اسے نادرا میں شناختی کارڈ منسوخ کروانے (مفت) اور جانشینی سرٹیفکیٹ کے لیے استعمال کریں۔"],
    ],
  }),
  quick({
    slug: "sindh-land-record-online-check", where: "sindh", cat: "property-land",
    t: ["Check Land Record Online (Sindh Zameen)", "زمین کا ریکارڈ آن لائن چیک کریں (سندھ زمین)"],
    s: ["Search Board of Revenue Sindh land records online for free on Sindh Zameen before buying land.", "زمین خریدنے سے پہلے بورڈ آف ریونیو سندھ کا زمینی ریکارڈ سندھ زمین پر مفت آن لائن تلاش کریں۔"],
    time: ["A few minutes.", "چند منٹ۔"], fee: 0,
    note: ["Searching is free. Certified copies may carry a small charge.", "تلاش مفت ہے۔ تصدیق شدہ کاپیوں پر معمولی چارج ہو سکتا ہے۔"],
    src: ["https://sindhzameen.gos.pk/FAQs.aspx"],
    kw: ["sindh zameen", "land record sindh", "zameen record karachi", "سندھ زمین", "زمین ریکارڈ سندھ", "deh record"],
    docs: [["District, taluka, deh and survey number or owner name", "ضلع، تعلقہ، دیہ اور سروے نمبر یا مالک کا نام"]],
    steps: [
      ["Open Sindh Zameen", "سندھ زمین کھولیں", "Visit sindhzameen.gos.pk or the Sindh Zameen mobile app.", "sindhzameen.gos.pk یا سندھ زمین موبائل ایپ کھولیں۔"],
      ["Search the record", "ریکارڈ تلاش کریں", "Select district, taluka and deh, then search by survey number or owner.", "ضلع، تعلقہ اور دیہ منتخب کر کے سروے نمبر یا مالک سے تلاش کریں۔"],
      ["Know the limits", "حدود جانیں", "KDA, KMC and other agencies keep their own records; those plots aren't on Sindh Zameen.", "کے ڈی اے، کے ایم سی اور دیگر اداروں کا اپنا ریکارڈ ہے؛ وہ پلاٹ سندھ زمین پر نہیں۔"],
    ],
  }),
];
