/**
 * Copy for fixed pages (home, about, contact, RFQ, tools, legal). Server-only.
 * Facts come from src/lib/site.ts. No prices, stock, manufacturing, client or
 * certification claims (see CLAUDE.md).
 */
import type { Faq, L, Section } from "./types";
import { ENGINE_FAMILIES, fmt, rangeOf, warrantyText } from "@/lib/gensets";
import { DOMAIN, hoursText, site } from "@/lib/site";

const PHONE = site.phone.display;
const WA = site.whatsapp.display;
const { sales: SALES, general: INFO } = site.email;

const R = rangeOf();
const ENGINES = ENGINE_FAMILIES.map((f) => f.brand);
const list = (xs: string[], and: string) => `${xs.slice(0, -1).join(", ")} ${and} ${xs[xs.length - 1]}`;
const listAr = (xs: string[]) => `${xs.slice(0, -1).join(" و")} و${xs[xs.length - 1]}`;

export type StaticPage = { h1: string; intro: string; sections: Section[]; faqs: Faq[] };

/* --------------------------------- Home --------------------------------- */

export const home = {
  en: {
    eyebrow: "Diesel generators · ATS & AMF · Switchgear",
    h1: "Diesel generators and switchgear for UAE projects",
    intro: `ATA supplies ${R.count} diesel generator models from ${fmt(R.min)} to ${fmt(R.max)} kVA on ${list(ENGINES, "and")} engines, and handles the design, supply and integration of the ATS, AMF and synchronizing panels and MDBs that go with them. Send a load list, BOQ or SLD and get a clear, itemised quotation.`,
    families: [
      { href: "/generators", art: "genset" as const, title: "Diesel generators", body: `${R.count} ATA models from ${fmt(R.min)} to ${fmt(R.max)} kVA, open or in a silent canopy, each with a full specification and a downloadable datasheet.` },
      { href: "/switchgear", art: "panel" as const, title: "Switchgear & control panels", body: "ATS, AMF and synchronizing panels for the generator side, then MDB, SMDB, MCC, distribution boards, capacitor banks and control panels." },
      { href: "/cables", art: "cable" as const, title: "Cables & wires", body: "LV power, armoured, flexible, control and fire-resistant cables to connect the set, the changeover panel and the MDB, sized to your schedule." },
    ],
    showcaseHeading: "Switchgear, control panels and cables",
    // Home sections under the cinematic hero (owner's brief, 30 Dec 2026). Facts from site.ts and the range data.
    aboutEyebrow: "About ATA",
    aboutHeading: "Generating sets and switchgear from one UAE supplier",
    aboutBody: `ATA is a SAIF Zone, Sharjah company (licence ${site.licence.number}). We supply ${R.count} generator models under ATA model codes, assemble the ATS, AMF and distribution panels that go with them and source the cables, for projects in all seven emirates and for export to the Middle East and Asia.`,
    aboutLink: "More about ATA",
    capabilitiesEyebrow: "Our capabilities",
    capabilitiesHeading: "From the generator to the last distribution board",
    generatorsEyebrow: "Generator solutions",
    generatorsHeading: `${R.count} ATA models from ${fmt(R.min)} to ${fmt(R.max)} kVA`,
    generatorsIntro: "See an ATA set built in 3D, then pick any model from any engine brand to see its canopy size and its weight.",
    browse: "Browse the generator range",
    switchgearEyebrow: "Switchgear solutions",
    assemblyEyebrow: "Assembly & engineering",
    sectorsEyebrow: "Sectors",
    whyEyebrow: "Why ATA",
    whyHeading: "Why work with ATA",
    why: [
      { title: "ATA model codes, full datasheets", body: `Each of the ${R.count} models has its own page and a downloadable datasheet with ratings, fuel use and dimensions.` },
      { title: "Named engine and alternator brands", body: `Sets come with ${list(ENGINES, "or")} engines and Leroy-Somer or Stamford alternators.` },
      { title: "Set, panels and cables in one offer", body: "The generator, its ATS or AMF panel, the MDB and the cables, priced line by line in a single quotation." },
      { title: "A warranty on every set", body: `Generating sets carry a warranty of ${warrantyText("en")}.` },
      { title: "SAIF Zone, Sharjah", body: "Next to Sharjah International Airport, supplying all seven emirates and exporting to the Middle East and Asia." },
      { title: "Talk to an engineer", body: `WhatsApp ${WA}, call ${PHONE} or email ${SALES}${hoursText("en") ? `, ${hoursText("en")}` : ""}.` },
    ],
    /** Labels for the counters under the hero; the numbers are counted from the catalogue and site.ts. */
    stats: { models: "ATA generator models", engines: "Engine makes", switchgear: "Switchgear and panel types", brands: "Brands we supply" },
    stepsHeading: "How a quotation works",
    stepsIntro: "We size the set from your load list, design the ATS, AMF or synchronizing panel around it and assemble the switchgear to your single-line diagram. Every quotation follows the same four steps, from your documents to delivery on site.",
    steps: [
      { title: "Send your documents", body: "Load list, BOQ, SLD, panel schedule or cable schedule. PDF, Excel and DWG are all fine, or describe the load on WhatsApp." },
      { title: "Engineering review", body: "An engineer sizes the set for the load and duty, then checks the changeover panel, breaking capacity, IP and cable sizes against your specification and flags gaps." },
      { title: "Itemised quotation", body: "You get a clear offer per item with brand, rating and lead time on request, plus any alternatives worth considering." },
      { title: "Supply and coordination", body: "We coordinate drawings, approvals paperwork you need from us, and delivery to site anywhere in the UAE." },
    ],
    brandsHeading: "Brands we supply",
    brandsBody: "We source from the brands consultants and contractors specify most often in the UAE. Tell us what your specification names and we quote that, or propose an approved equivalent.",
    sectorsHeading: "Industries we serve",
    coverageHeading: "Supply across the UAE",
    coverageBody: "Based in SAIF Zone, Sharjah, next to Sharjah International Airport. We supply projects in all seven emirates.",
    toolsHeading: "Free engineering tools",
    tools: [
      { href: "/tools/cable-size-calculator", title: "Cable size calculator", body: "Design current, breaker, derating and voltage drop for 230/400 V circuits." },
      { href: "/tools/panel-rfq-builder", title: "Panel RFQ builder", body: "Specify panel type, incomer, feeders, form and IP in a few steps, then attach your SLD." },
    ],
    faqs: [
      { q: "What does ATA supply?", a: `Diesel generating sets (${R.count} ATA models from ${fmt(R.min)} to ${fmt(R.max)} kVA), the panels around them (ATS, AMF, synchronizing panels, MDB, SMDB, MCC, capacitor banks, distribution boards and control panels) and the cables that connect them.` },
      { q: "Which generator sizes and engines do you offer?", a: `The ATA range runs from ${fmt(R.min)} to ${fmt(R.max)} kVA prime on ${list(ENGINES, "and")} engines. Each model page lists the ratings, fuel use, dimensions and a datasheet; sets carry a warranty of ${warrantyText("en")}.` },
      { q: "Do you work from a consultant's BOQ?", a: "Yes. Most requests arrive as a BOQ or SLD. We price each line against the specification and call out anything missing or inconsistent before you place an order." },
      { q: "Which brands can you quote?", a: "Generating sets come with Cummins, Perkins, Lister Petter, Baudouin or Kubota engines and Leroy-Somer or Stamford alternators. For switchgear we regularly quote Schneider Electric, ABB, Eaton, LS, Legrand and EKF, and LS and RR Kabel for cables. All trademarks belong to their respective owners." },
      { q: "Do you deliver outside Sharjah?", a: "Yes. We supply projects in Abu Dhabi, Dubai, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah and Fujairah. Lead time and delivery are confirmed on each quotation." },
      { q: "How do I send drawings?", a: `Use the request-a-quote form to upload up to five files (PDF, Excel, Word, DWG or images, 20 MB each), email ${SALES}, or share them on WhatsApp.` },
    ],
  },
  ar: {
    eyebrow: "مولدات ديزل · لوحات ATS وAMF · لوحات كهربائية",
    h1: "مولدات ديزل ولوحات كهربائية لمشاريع الإمارات",
    intro: `تورّد ATA ‏${R.count} طرازاً من مجموعات توليد الديزل من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ بمحركات ${listAr(ENGINES)}، وتتولى تصميم وتوريد وتجميع لوحات ATS وAMF والتزامن ولوحات التوزيع الرئيسية المرافقة لها. أرسل قائمة الأحمال أو جدول الكميات أو المخطط أحادي الخط واحصل على عرض سعر واضح ومفصّل.`,
    families: [
      { href: "/generators", art: "genset" as const, title: "مولدات الديزل", body: `${R.count} طرازاً من ATA من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ، مفتوحة أو داخل كابينة عازلة للصوت، لكل منها مواصفات كاملة ونشرة بيانات قابلة للتنزيل.` },
      { href: "/switchgear", art: "panel" as const, title: "اللوحات الكهربائية ولوحات التحكم", body: "لوحات ATS وAMF والتزامن لجهة المولد، ثم لوحات MDB وSMDB وMCC ولوحات التوزيع ومكثفات تحسين معامل القدرة ولوحات التحكم." },
      { href: "/cables", art: "cable" as const, title: "الكابلات والأسلاك", body: "كابلات الجهد المنخفض والمسلحة والمرنة وكابلات التحكم والمقاومة للحريق لتوصيل المولد ولوحة التحويل ولوحة التوزيع الرئيسية، بالمقاسات المطلوبة في جدولك." },
    ],
    showcaseHeading: "لوحات كهربائية ولوحات تحكم وكابلات",
    aboutEyebrow: "عن ATA",
    aboutHeading: "مجموعات توليد ولوحات كهربائية من مورّد واحد في الإمارات",
    aboutBody: `ATA شركة في المنطقة الحرة لمطار الشارقة الدولي (سيف زون)، رخصة رقم ${site.licence.number}. نورّد ${R.count} طرازاً من المولدات بأكواد طرازات ATA، ونجمّع لوحات ATS وAMF والتوزيع المرافقة لها ونوفّر الكابلات، لمشاريع في الإمارات السبع وللتصدير إلى الشرق الأوسط وآسيا.`,
    aboutLink: "المزيد عن ATA",
    capabilitiesEyebrow: "قدراتنا",
    capabilitiesHeading: "من المولد حتى آخر لوحة توزيع",
    generatorsEyebrow: "حلول المولدات",
    generatorsHeading: `${R.count} طرازاً من ATA من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ`,
    generatorsIntro: "شاهد مجموعة ATA تُبنى أمامك ثلاثية الأبعاد، ثم اختر أي طراز من أي علامة محركات لترى مقاس كابينته ووزنه.",
    browse: "تصفّح فئة المولدات",
    switchgearEyebrow: "حلول اللوحات الكهربائية",
    assemblyEyebrow: "التجميع والهندسة",
    sectorsEyebrow: "القطاعات",
    whyEyebrow: "لماذا ATA",
    whyHeading: "لماذا تتعامل مع ATA",
    why: [
      { title: "أكواد طرازات ATA بنشرات بيانات كاملة", body: `لكل طراز من الطرازات الـ${R.count} صفحة خاصة ونشرة بيانات قابلة للتنزيل تضم القدرات واستهلاك الوقود والأبعاد.` },
      { title: "علامات محركات ومولّدات معروفة", body: `تأتي المجموعات بمحركات ${listAr(ENGINES)} ومولّدات Leroy-Somer أو Stamford.` },
      { title: "المولد واللوحات والكابلات في عرض واحد", body: "المولد ولوحة ATS أو AMF ولوحة التوزيع الرئيسية والكابلات، مسعّرة بنداً بنداً في عرض سعر واحد." },
      { title: "ضمان على كل مجموعة", body: `تحمل مجموعات التوليد ضماناً لمدة ${warrantyText("ar")}.` },
      { title: "سيف زون، الشارقة", body: "بجوار مطار الشارقة الدولي، نورّد إلى الإمارات السبع ونصدّر إلى الشرق الأوسط وآسيا." },
      { title: "تحدّث مع مهندس", body: `واتساب ‎${WA}، أو اتصل على ‎${PHONE}، أو راسل ${SALES}${hoursText("ar") ? `، ${hoursText("ar")}` : ""}.` },
    ],
    stats: { models: "طرازاً من مولدات ATA", engines: "علامات محركات", switchgear: "أنواع من اللوحات الكهربائية ولوحات التحكم", brands: "علامة تجارية نوردها" },
    stepsHeading: "كيف نُعدّ عرض السعر",
    stepsIntro: "نحدد قدرة المولد من قائمة أحمالك، ونصمّم لوحة ATS أو AMF أو التزامن حوله، ونجمّع اللوحات الكهربائية وفق مخططك أحادي الخط. ويمر كل عرض سعر بالخطوات الأربع نفسها، من مستنداتك حتى التسليم في الموقع.",
    steps: [
      { title: "أرسل مستنداتك", body: "قائمة الأحمال أو جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات أو الكابلات. نقبل PDF وExcel وDWG، أو صف الحمل عبر واتساب." },
      { title: "مراجعة هندسية", body: "يحدد مهندس قدرة المولد وفق الحمل وطبيعة التشغيل، ثم يراجع لوحة التحويل وسعة القطع ودرجة الحماية ومقاسات الكابلات مقابل مواصفاتك وينبّه إلى أي نقص." },
      { title: "عرض سعر مفصّل", body: "تحصل على عرض واضح لكل بند يتضمن العلامة التجارية والقيمة الاسمية ومدة التوريد عند الطلب، مع بدائل تستحق النظر." },
      { title: "التوريد والتنسيق", body: "ننسّق المخططات والمستندات المطلوبة منا للاعتماد، والتسليم إلى الموقع في أي إمارة." },
    ],
    brandsHeading: "علامات تجارية نوردها",
    brandsBody: "نورّد من العلامات التي يحددها الاستشاريون والمقاولون في الإمارات غالباً. أخبرنا بما تنص عليه مواصفاتك ونسعّره، أو نقترح بديلاً مكافئاً معتمداً.",
    sectorsHeading: "القطاعات التي نخدمها",
    coverageHeading: "توريد في جميع الإمارات",
    coverageBody: "مقرنا في المنطقة الحرة لمطار الشارقة الدولي (سيف زون) بجوار مطار الشارقة الدولي، ونورّد للمشاريع في الإمارات السبع.",
    toolsHeading: "أدوات هندسية مجانية",
    tools: [
      { href: "/tools/cable-size-calculator", title: "حاسبة مقاس الكابل", body: "تيار التصميم والقاطع ومعاملات التصحيح وهبوط الجهد لدوائر 230/400 فولت." },
      { href: "/tools/panel-rfq-builder", title: "منشئ طلب عرض سعر اللوحة", body: "حدّد نوع اللوحة والقاطع الرئيسي والمخارج وشكل الفصل ودرجة الحماية بخطوات قليلة، ثم أرفق المخطط." },
    ],
    faqs: [
      { q: "ماذا تورّد ATA؟", a: `مجموعات توليد الديزل (${R.count} طرازاً من ATA من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ)، واللوحات المحيطة بها (ATS وAMF ولوحات التزامن وMDB وSMDB وMCC ومكثفات تحسين معامل القدرة ولوحات التوزيع ولوحات التحكم)، والكابلات التي تربط بينها.` },
      { q: "ما قدرات المولدات والمحركات المتاحة؟", a: `تمتد فئة ATA من ${fmt(R.min)} إلى ${fmt(R.max)} ك.ف.أ تشغيلاً أساسياً بمحركات ${listAr(ENGINES)}. تعرض صفحة كل طراز القدرات واستهلاك الوقود والأبعاد ونشرة البيانات، وتحمل المجموعات ضماناً لمدة ${warrantyText("ar")}.` },
      { q: "هل تعملون من جدول كميات الاستشاري؟", a: "نعم. تصلنا معظم الطلبات كجدول كميات أو مخطط أحادي الخط. نسعّر كل بند وفق المواصفات وننبّه إلى أي نقص أو تعارض قبل تأكيد الطلب." },
      { q: "ما العلامات التجارية التي تسعّرونها؟", a: "تأتي مجموعات التوليد بمحركات Cummins أو Perkins أو Lister Petter أو Baudouin أو Kubota ومولّدات Leroy-Somer أو Stamford. وللوحات نسعّر بانتظام Schneider Electric وABB وEaton وLS وLegrand وEKF، وLS وRR Kabel للكابلات. جميع العلامات التجارية مملوكة لأصحابها." },
      { q: "هل توردون خارج الشارقة؟", a: "نعم. نورّد للمشاريع في أبوظبي ودبي والشارقة وعجمان وأم القيوين ورأس الخيمة والفجيرة، وتُؤكَّد مدة التوريد والتسليم في كل عرض سعر." },
      { q: "كيف أرسل المخططات؟", a: `استخدم نموذج طلب عرض السعر لرفع حتى خمسة ملفات (PDF أو Excel أو Word أو DWG أو صور، حتى 20 ميغابايت لكل ملف)، أو راسل ${SALES}، أو شاركها عبر واتساب.` },
    ],
  },
};

/* --------------------------------- About -------------------------------- */

export const about: L<StaticPage & { licenceHeading: string; verify: string; labels: Record<string, string> }> = {
  en: {
    h1: "About ATA",
    intro:
      "ATA (AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS FZC) is a SAIF Zone, Sharjah company that supplies diesel generating sets, handles the design, supply and integration of switchgear and control panels, and supplies power and control cables for projects across the UAE.",
    sections: [
      {
        heading: "What we do",
        paragraphs: [
          "We work from the documents you already have: the BOQ, the single-line diagram, the panel schedule or the cable schedule. Each line is checked against the specification for ratings, breaking capacity, form of separation, IP rating and cable size, then quoted with the brand and lead time stated clearly.",
          "Our scope covers diesel generating sets (the ATA range, on engines and alternators from the brands named on each model), changeover and generator panels (ATS, AMF, synchronizing), LV switchgear (MDB, SMDB, MCC, distribution boards), power factor correction, control panels, and LV power, armoured, flexible, control and fire-resistant cables.",
        ],
      },
      {
        heading: "How we work",
        bullets: [
          "One point of contact from enquiry to delivery, in English or Arabic.",
          "Itemised quotations: brand, rating and lead time per line, no bundled lump sums.",
          "Alternatives flagged openly when a specified item has a long lead time or a better-value equivalent.",
          "Supply to site in all seven emirates, coordinated with your programme.",
        ],
      },
      {
        heading: "What we will and will not claim",
        paragraphs: [
          "We list brands we supply, not brands we represent: we do not describe ourselves as an authorised dealer or distributor of any brand unless we hold the letter to prove it. We quote lead times per order rather than advertising stock, and we never publish prices on the website. Ask and we will give you a written quotation.",
        ],
      },
    ],
    faqs: [
      { q: "Where is ATA located?", a: "Saif Suite X4-57, SAIF Zone, Sharjah, United Arab Emirates (P.O. Box 120144), next to Sharjah International Airport." },
      { q: "Is ATA a licensed company?", a: "Yes. ATA holds SAIF Zone Commercial Licence No. 25442 for power generation, transmission and distribution equipment trading and wires and cables trading." },
      { q: "Which languages do you work in?", a: "English and Arabic, for quotations, technical clarifications and site coordination." },
    ],
    licenceHeading: "Company registration",
    verify: "Verify with SAIF Zone",
    labels: { legalName: "Legal name", legalForm: "Legal form", authority: "Licensing authority", type: "Licence type", number: "Licence number", activities: "Licensed activities", address: "Registered address" },
  },
  ar: {
    h1: "من نحن",
    intro:
      "ATA (الطاقة الملونة جينيريتورز اند سويتشجير سوليوشنز ش.م.ح) شركة في المنطقة الحرة لمطار الشارقة الدولي (سيف زون) تورّد مجموعات توليد الديزل، وتتولى تصميم وتوريد وتجميع اللوحات الكهربائية ولوحات التحكم، وتورّد كابلات الطاقة والتحكم للمشاريع في كل الإمارات.",
    sections: [
      {
        heading: "ماذا نفعل",
        paragraphs: [
          "نعمل من المستندات المتوفرة لديك: جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات أو جدول الكابلات. نراجع كل بند مقابل المواصفات من حيث القيمة الاسمية وسعة القطع وشكل الفصل ودرجة الحماية ومقاس الكابل، ثم نسعّره مع توضيح العلامة التجارية ومدة التوريد.",
          "يشمل نطاقنا مجموعات توليد الديزل (فئة ATA بمحركات ومولّدات من العلامات المذكورة على كل طراز)، ولوحات التحويل والمولدات (ATS وAMF والتزامن)، ولوحات الجهد المنخفض (MDB وSMDB وMCC ولوحات التوزيع)، وتحسين معامل القدرة، ولوحات التحكم، وكابلات الجهد المنخفض والمسلحة والمرنة وكابلات التحكم والمقاومة للحريق.",
        ],
      },
      {
        heading: "كيف نعمل",
        bullets: [
          "جهة تواصل واحدة من الاستفسار حتى التسليم، بالعربية أو الإنجليزية.",
          "عروض أسعار مفصّلة: العلامة والقيمة الاسمية ومدة التوريد لكل بند، دون مبالغ إجمالية مجمّعة.",
          "نوضح البدائل بشفافية عندما تكون مدة توريد البند المحدد طويلة أو يتوفر مكافئ أنسب.",
          "التوريد إلى الموقع في الإمارات السبع بالتنسيق مع برنامج مشروعك.",
        ],
      },
      {
        heading: "ما نقوله وما لا نقوله",
        paragraphs: [
          "نذكر العلامات التي نوردها لا العلامات التي نمثّلها: لا نصف أنفسنا بوكيل أو موزع معتمد لأي علامة ما لم نملك خطاباً يثبت ذلك. نحدد مدة التوريد لكل طلب بدلاً من الإعلان عن مخزون، ولا ننشر الأسعار على الموقع. اطلب عرض سعر وسنرسله مكتوباً.",
        ],
      },
    ],
    faqs: [
      { q: "أين تقع ATA؟", a: "سيف سويت X4-57، المنطقة الحرة لمطار الشارقة الدولي، الشارقة، الإمارات العربية المتحدة (ص.ب 120144)، بجوار مطار الشارقة الدولي." },
      { q: "هل ATA شركة مرخّصة؟", a: "نعم. تحمل ATA رخصة تجارية من سيف زون رقم 25442 لتجارة معدات توليد ونقل وتوزيع الطاقة وتجارة الأسلاك والكابلات." },
      { q: "ما اللغات التي تعملون بها؟", a: "العربية والإنجليزية، لعروض الأسعار والاستيضاحات الفنية والتنسيق في الموقع." },
    ],
    licenceHeading: "بيانات التسجيل",
    verify: "تحقق لدى سيف زون",
    labels: { legalName: "الاسم القانوني", legalForm: "الشكل القانوني", authority: "جهة الترخيص", type: "نوع الرخصة", number: "رقم الرخصة", activities: "الأنشطة المرخّصة", address: "العنوان المسجل" },
  },
};

/* -------------------------------- Contact ------------------------------- */

export const contact: L<StaticPage & { labels: Record<string, string>; formHeading: string; mapLoad: string; mapNote: string }> = {
  en: {
    h1: "Contact ATA",
    intro: `Call ${PHONE}, WhatsApp ${WA} or email ${SALES} with your BOQ or SLD. We are in SAIF Zone, Sharjah, supply projects across the UAE and export to the Middle East and Asia.`,
    sections: [],
    faqs: [
      { q: "What is the fastest way to get a quotation?", a: "Upload your BOQ or SLD on the request-a-quote page or send it on WhatsApp. Clear documents let an engineer price every line without back-and-forth." },
      { q: "Can I visit your office?", a: "Yes, by appointment. Call or WhatsApp first so the right engineer is available. Our address is Saif Suite X4-57, SAIF Zone, Sharjah." },
      { q: "Which email should I use?", a: `${SALES} for quotations and orders, ${INFO} for everything else.` },
    ],
    labels: { phone: "Phone", whatsapp: "WhatsApp", hours: "Working hours", sales: "Quotations & orders", info: "General enquiries", address: "Address", gbp: "Google Business Profile", gbpLink: "Directions on Google Maps" },
    formHeading: "Send us a message",
    mapLoad: "Show map",
    mapNote: "Loads Google Maps (Google may set cookies).",
  },
  ar: {
    h1: "تواصل مع ATA",
    intro: `اتصل على ‎${PHONE} أو راسلنا عبر واتساب على ‎${WA}، أو أرسل جدول الكميات أو المخطط إلى ${SALES}. مقرنا في سيف زون بالشارقة، ونورّد للمشاريع في كل الإمارات ونصدّر إلى الشرق الأوسط وآسيا.`,
    sections: [],
    faqs: [
      { q: "ما أسرع طريقة للحصول على عرض سعر؟", a: "ارفع جدول الكميات أو المخطط في صفحة طلب عرض السعر أو أرسله عبر واتساب. المستندات الواضحة تتيح للمهندس تسعير كل بند دون مراسلات إضافية." },
      { q: "هل يمكنني زيارة مكتبكم؟", a: "نعم، بموعد مسبق. اتصل أو راسلنا عبر واتساب أولاً ليكون المهندس المختص متاحاً. عنواننا: سيف سويت X4-57، سيف زون، الشارقة." },
      { q: "أي بريد إلكتروني أستخدم؟", a: `${SALES} لعروض الأسعار والطلبات، و${INFO} لأي استفسار آخر.` },
    ],
    labels: { phone: "الهاتف", whatsapp: "واتساب", hours: "ساعات العمل", sales: "عروض الأسعار والطلبات", info: "الاستفسارات العامة", address: "العنوان", gbp: "ملف النشاط التجاري على Google", gbpLink: "الاتجاهات على خرائط Google" },
    formHeading: "أرسل لنا رسالة",
    mapLoad: "عرض الخريطة",
    mapNote: "يحمّل خرائط Google (قد تضع Google ملفات تعريف الارتباط).",
  },
};

/* ------------------------------ Request quote --------------------------- */

export const rfq: L<StaticPage & { checklistHeading: string; checklist: string[]; formHeading: string }> = {
  en: {
    h1: "Request a quote",
    intro: "Upload your BOQ, SLD, panel schedule or cable schedule and an engineer reviews ratings, brands and quantities, then sends a clear, itemised quotation.",
    sections: [],
    checklistHeading: "What helps us quote accurately",
    checklist: [
      "BOQ or panel schedule with quantities",
      "Single-line diagram (SLD) for panels",
      "Preferred brands or the consultant's approved list",
      "Form of separation, IP rating and indoor/outdoor",
      "Cable sizes, cores, armour and lengths",
      "Project location (emirate) and required delivery date",
    ],
    formHeading: "Your details and documents",
    faqs: [
      { q: "Which file types can I upload?", a: "PDF, Excel (XLSX), Word (DOCX), AutoCAD (DWG), PNG, JPG and WebP. Up to five files, 20 MB each. Files are stored privately and only our team can open them." },
      { q: "Do I need a complete BOQ?", a: "No. A partial schedule, a sketch or a photo of an existing panel nameplate is enough to start. We will ask for anything missing." },
      { q: "Will you publish or share my drawings?", a: "No. Uploaded documents are kept in a private store, used only to prepare your quotation and deleted on request. See the privacy notice." },
      { q: "Can you quote an alternative brand?", a: "Yes. Tell us if alternatives are acceptable and we will quote the specified brand and an equivalent side by side." },
    ],
  },
  ar: {
    h1: "اطلب عرض سعر",
    intro: "ارفع جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات أو الكابلات ليراجع مهندس القيم الاسمية والعلامات والكميات ويرسل عرض سعر واضحاً ومفصّلاً.",
    sections: [],
    checklistHeading: "ما يساعدنا على التسعير بدقة",
    checklist: [
      "جدول الكميات أو جدول اللوحات مع الكميات",
      "المخطط أحادي الخط (SLD) للوحات",
      "العلامات المفضلة أو قائمة الاستشاري المعتمدة",
      "شكل الفصل ودرجة الحماية والتركيب الداخلي أو الخارجي",
      "مقاسات الكابلات وعدد الأقطاب والتسليح والأطوال",
      "موقع المشروع (الإمارة) وتاريخ التسليم المطلوب",
    ],
    formHeading: "بياناتك ومستنداتك",
    faqs: [
      { q: "ما أنواع الملفات التي يمكنني رفعها؟", a: "PDF وExcel (XLSX) وWord (DOCX) وAutoCAD (DWG) وPNG وJPG وWebP. حتى خمسة ملفات بحد أقصى 20 ميغابايت لكل ملف. تُحفظ الملفات بشكل خاص ولا يطّلع عليها إلا فريقنا." },
      { q: "هل أحتاج إلى جدول كميات كامل؟", a: "لا. يكفي جدول جزئي أو رسم تخطيطي أو صورة للوحة البيانات على لوحة قائمة للبدء، وسنطلب أي معلومات ناقصة." },
      { q: "هل تنشرون مخططاتي أو تشاركونها؟", a: "لا. تُحفظ المستندات في مخزن خاص وتُستخدم فقط لإعداد عرض السعر وتُحذف عند الطلب. راجع إشعار الخصوصية." },
      { q: "هل يمكن تسعير علامة بديلة؟", a: "نعم. أخبرنا إن كانت البدائل مقبولة وسنسعّر العلامة المحددة ومكافئاً لها جنباً إلى جنب." },
    ],
  },
};

/* --------------------------------- Tools -------------------------------- */

export const cableCalcPage: L<StaticPage> = {
  en: {
    h1: "Cable size calculator for 230/400 V circuits",
    intro:
      "Enter the load, run length and installation conditions to get an indicative copper or aluminium cable size, the protective device rating and the voltage drop. Results follow IEC 60364-5-52 / BS 7671 tables for armoured XLPE cables and must be verified by an engineer.",
    sections: [
      {
        heading: "How the calculator sizes a cable",
        bullets: [
          "Design current Ib from kW and power factor (or entered directly in amps).",
          "Protective device In: the next standard rating at or above Ib.",
          "Required tabulated rating It = In ÷ (Ca × Cg), using ambient temperature (Ca) and grouping (Cg) factors.",
          "Smallest size whose tabulated rating meets It, then increased if voltage drop exceeds your limit.",
          "Voltage drop = √3 × Ib × L × (R cosφ + X sinφ) for three-phase; 2 × Ib × L × (…) for single-phase, with R at 90 °C.",
        ],
      },
      {
        heading: "Assumptions and limits",
        paragraphs: [
          "Ratings are for multicore armoured XLPE (90 °C) cables, clipped direct (method C) or on perforated tray (method E), at a 30 °C reference ambient. Aluminium is estimated from copper by conductivity ratio and offered from 16 mm². The tool does not check short-circuit withstand, earth fault loop impedance, harmonics, buried installation or authority-specific requirements.",
        ],
      },
    ],
    faqs: [
      { q: "Is the result enough to order cable?", a: "No. It is an indicative starting point. Final sizes depend on fault level, disconnection times, installation details and the consultant's specification. Use “Get this verified” and an engineer will check it." },
      { q: "What ambient temperature should I use in the UAE?", a: "Many UAE specifications use 40–50 °C for cables in air. Use the figure from your project specification; the calculator applies the matching correction factor." },
      { q: "What voltage drop limit should I use?", a: "Common design limits are 3% for lighting and 5% for other uses from the origin of the installation, but your specification governs. The default here is 4% for a single circuit." },
      { q: "Why does the size jump when I increase the length?", a: "Long runs are often limited by voltage drop rather than current. The result tells you which one governed the selected size." },
    ],
  },
  ar: {
    h1: "حاسبة مقاس الكابل لدوائر 230/400 فولت",
    intro:
      "أدخل الحمل وطول المسار وظروف التمديد لتحصل على مقاس كابل نحاس أو ألمنيوم استرشادي، والقيمة الاسمية لجهاز الحماية، ونسبة هبوط الجهد. تعتمد النتائج على جداول IEC 60364-5-52 / BS 7671 للكابلات المسلحة XLPE ويجب أن يتحقق منها مهندس.",
    sections: [
      {
        heading: "كيف تحدد الحاسبة مقاس الكابل",
        bullets: [
          "تيار التصميم Ib من القدرة بالكيلوواط ومعامل القدرة (أو يُدخل مباشرة بالأمبير).",
          "جهاز الحماية In: أول قيمة قياسية تساوي Ib أو تزيد عليه.",
          "القيمة الجدولية المطلوبة It = In ÷ (Ca × Cg) باستخدام معاملي درجة الحرارة المحيطة (Ca) والتجميع (Cg).",
          "أصغر مقاس تحقق قيمته الجدولية It، ثم يُكبَّر إذا تجاوز هبوط الجهد الحد المحدد.",
          "هبوط الجهد = √3 × Ib × L × (R cosφ + X sinφ) للثلاثي الطور، و2 × Ib × L × (…) للأحادي، مع R عند 90 درجة.",
        ],
      },
      {
        heading: "الافتراضات والحدود",
        paragraphs: [
          "القيم لكابلات مسلحة متعددة الأقطاب بعزل XLPE (90 درجة)، مثبتة مباشرة (الطريقة C) أو على حامل كابلات مثقب (الطريقة E)، عند درجة حرارة مرجعية 30 درجة. تُقدَّر قيم الألمنيوم من النحاس بنسبة الموصلية وتبدأ من 16 مم². لا تتحقق الأداة من تحمّل القصر أو معاوقة حلقة العطل الأرضي أو التوافقيات أو الدفن المباشر أو متطلبات الجهات المختصة.",
        ],
      },
    ],
    faqs: [
      { q: "هل تكفي النتيجة لطلب الكابل؟", a: "لا. إنها نقطة بداية استرشادية، ويعتمد المقاس النهائي على مستوى القصر وأزمنة الفصل وتفاصيل التمديد ومواصفات الاستشاري. استخدم «اطلب مراجعة النتيجة» وسيتحقق منها مهندس." },
      { q: "ما درجة الحرارة المحيطة المناسبة في الإمارات؟", a: "تعتمد كثير من المواصفات في الإمارات 40 إلى 50 درجة للكابلات في الهواء. استخدم القيمة الواردة في مواصفات مشروعك وستطبق الحاسبة معامل التصحيح المقابل." },
      { q: "ما حد هبوط الجهد المناسب؟", a: "الحدود الشائعة 3% للإنارة و5% للاستخدامات الأخرى من بداية التركيب، لكن مواصفاتك هي المرجع. القيمة الافتراضية هنا 4% للدائرة الواحدة." },
      { q: "لماذا يكبر المقاس عند زيادة الطول؟", a: "غالباً ما يحكم هبوط الجهد المسارات الطويلة وليس التيار. توضح النتيجة أيهما حدد المقاس المختار." },
    ],
  },
};

export const panelBuilderPage: L<StaticPage> = {
  en: {
    h1: "Panel RFQ builder: specify your switchgear in five steps",
    intro:
      "Choose the panel type, incomer, feeders and construction details, attach your SLD or BOQ, and send a structured request our engineers can price without back-and-forth.",
    sections: [],
    faqs: [
      { q: "What if I don't know the form of separation or IP rating?", a: "Choose “Not sure”. The engineer reviewing your request will recommend one based on the application and the specification." },
      { q: "Can I specify several panels in one request?", a: "Describe the additional panels in the notes field or upload the panel schedule. We will price each panel separately." },
      { q: "Does the builder give me a price?", a: "No. It produces a structured request. Pricing depends on brand, rating and lead time, so every quotation is prepared by an engineer." },
    ],
  },
  ar: {
    h1: "منشئ طلب عرض سعر اللوحة: حدّد مواصفاتك في خمس خطوات",
    intro:
      "اختر نوع اللوحة والقاطع الرئيسي والمخارج وتفاصيل البناء، وأرفق المخطط أحادي الخط أو جدول الكميات، وأرسل طلباً منظماً يمكن لمهندسينا تسعيره دون مراسلات إضافية.",
    sections: [],
    faqs: [
      { q: "ماذا لو لم أعرف شكل الفصل أو درجة الحماية؟", a: "اختر «غير متأكد». سيوصي المهندس الذي يراجع طلبك بالخيار المناسب وفق الاستخدام والمواصفات." },
      { q: "هل يمكنني تحديد أكثر من لوحة في طلب واحد؟", a: "صف اللوحات الإضافية في خانة الملاحظات أو ارفع جدول اللوحات، وسنسعّر كل لوحة على حدة." },
      { q: "هل يعطيني المنشئ سعراً؟", a: "لا. إنه يُنشئ طلباً منظماً. يعتمد السعر على العلامة والقيمة الاسمية ومدة التوريد، لذلك يُعدّ مهندس كل عرض سعر." },
    ],
  },
};

/* --------------------------------- Legal -------------------------------- */

export const privacy: L<StaticPage & { updated: string }> = {
  en: {
    h1: "Privacy notice",
    intro: `This notice explains what personal data ATA collects through ${DOMAIN}, why, how long we keep it and how to contact us about it.`,
    updated: "Last updated: 8 December 2026",
    sections: [
      { heading: "Who we are", paragraphs: [`AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS (FZC), Saif Suite X4-57, SAIF Zone, Sharjah, UAE, P.O. Box 120144. Contact: ${INFO}.`] },
      {
        heading: "What we collect",
        bullets: [
          "Details you type into our forms: name, company, email, phone, message and the technical details of your request.",
          "Files you upload (BOQs, drawings, schedules).",
          "Basic technical data used to protect the site: a one-way hash of your IP address, the page you submitted from, and campaign parameters (such as utm_source) from the link you arrived by.",
          "Clicks on our WhatsApp and phone buttons (page and button only, no personal data).",
        ],
      },
      {
        heading: "Why we use it",
        bullets: [
          "To answer your enquiry and prepare quotations (steps taken at your request before a contract).",
          "To keep the site secure and stop spam and abuse (legitimate interest).",
          "To understand which pages and campaigns bring enquiries (legitimate interest, aggregated).",
        ],
      },
      {
        heading: "Where it is stored and who sees it",
        paragraphs: [
          "Form data and files are stored with our database and storage provider in a private store that only authorised ATA staff can access. Notification emails are sent through our email provider. If enabled, Cloudflare Turnstile checks that a form is sent by a person. We do not sell personal data or share it for advertising.",
        ],
      },
      {
        heading: "How long we keep it",
        paragraphs: [
          "Enquiries and files are kept for as long as needed to answer and follow up on your request and for our business records, then deleted. Security logs are kept for a short period. You can ask us to delete your data at any time.",
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          "We count visits with Vercel Web Analytics, which uses no cookies and reports only aggregated figures such as page views, countries and device types. Query strings are removed from the addresses it records, except campaign tags.",
          "When Google Analytics 4 is switched on, it runs only after you click “Accept analytics” in the cookie banner. It then records which pages you visit and whether you sent an enquiry or tapped a call, WhatsApp or email button. Advertising features and Google signals are off. If you reject, no Google Analytics code is loaded.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We set one first-party cookie (ata_utm, 90 days) that remembers the campaign you arrived from so we can attribute enquiries, and one (ata_consent, 180 days) that remembers your analytics choice. If you accept analytics, Google Analytics sets its own cookies (_ga and _ga_*). You can change your choice at any time with “Cookie settings” at the bottom of every page; rejecting removes those cookies. Your theme choice is stored in your browser. The map on the contact page loads only when you click it, and Google may then set its own cookies.",
        ],
      },
      { heading: "Your choices", paragraphs: [`Email ${INFO} to access, correct or delete your data, or to object to its use. We reply within a reasonable time.`] },
    ],
    faqs: [
      { q: "Do you sell or share my details?", a: "No. Your details and files are used only to answer your request and prepare quotations. We do not sell personal data or share it for advertising." },
      { q: "Who can open the files I upload?", a: "Only authorised ATA staff. Files sit in a private store and are opened through short-lived links from our admin area." },
      { q: "How do I ask you to delete my data?", a: `Email ${INFO} with the email address or phone number you used. We will confirm once the data is deleted.` },
    ],
  },
  ar: {
    h1: "إشعار الخصوصية",
    intro: `يوضح هذا الإشعار البيانات الشخصية التي تجمعها ATA عبر موقع ${DOMAIN} وسبب جمعها ومدة الاحتفاظ بها وكيفية التواصل معنا بشأنها.`,
    updated: "آخر تحديث: 8 ديسمبر 2026",
    sections: [
      { heading: "من نحن", paragraphs: [`الطاقة الملونة جينيريتورز اند سويتشجير سوليوشنز (ش.م.ح)، سيف سويت X4-57، المنطقة الحرة لمطار الشارقة الدولي، الشارقة، الإمارات، ص.ب 120144. للتواصل: ${INFO}.`] },
      {
        heading: "ما الذي نجمعه",
        bullets: [
          "البيانات التي تكتبها في نماذجنا: الاسم والشركة والبريد الإلكتروني والهاتف والرسالة والتفاصيل الفنية لطلبك.",
          "الملفات التي ترفعها (جداول الكميات والمخططات والجداول).",
          "بيانات فنية أساسية لحماية الموقع: تجزئة أحادية الاتجاه لعنوان IP، والصفحة التي أرسلت منها، ومعاملات الحملة (مثل utm_source) من الرابط الذي وصلت عبره.",
          "النقرات على أزرار واتساب والاتصال (الصفحة والزر فقط، دون بيانات شخصية).",
        ],
      },
      {
        heading: "لماذا نستخدمها",
        bullets: [
          "للرد على استفسارك وإعداد عروض الأسعار (إجراءات بطلبك قبل التعاقد).",
          "لحماية الموقع ومنع الرسائل المزعجة وإساءة الاستخدام (مصلحة مشروعة).",
          "لمعرفة الصفحات والحملات التي تجلب الاستفسارات (مصلحة مشروعة، بشكل إجمالي).",
        ],
      },
      {
        heading: "أين تُحفظ ومن يطّلع عليها",
        paragraphs: [
          "تُحفظ بيانات النماذج والملفات لدى مزوّد قاعدة البيانات والتخزين في مخزن خاص لا يصل إليه إلا موظفو ATA المخوّلون. تُرسل رسائل التنبيه عبر مزوّد البريد الإلكتروني. وعند تفعيله، يتحقق Cloudflare Turnstile من أن النموذج مُرسل من شخص. لا نبيع البيانات الشخصية ولا نشاركها لأغراض إعلانية.",
        ],
      },
      {
        heading: "مدة الاحتفاظ",
        paragraphs: [
          "نحتفظ بالاستفسارات والملفات طوال المدة اللازمة للرد على طلبك ومتابعته ولسجلاتنا التجارية، ثم نحذفها. تُحفظ سجلات الأمان لفترة قصيرة. يمكنك طلب حذف بياناتك في أي وقت.",
        ],
      },
      {
        heading: "التحليلات",
        paragraphs: [
          "نحصي الزيارات باستخدام Vercel Web Analytics، وهي خدمة لا تستخدم ملفات تعريف الارتباط وتعرض أرقاماً إجمالية فقط مثل عدد مشاهدات الصفحات والدول وأنواع الأجهزة. وتُحذف من العناوين المسجلة كل المعاملات بعد علامة الاستفهام باستثناء وسوم الحملات.",
          "عند تفعيل Google Analytics 4، لا يعمل إلا بعد النقر على «قبول التحليلات» في شريط ملفات تعريف الارتباط. وعندها يسجّل الصفحات التي تزورها، وهل أرسلت استفساراً أو نقرت على زر الاتصال أو واتساب أو البريد الإلكتروني. ميزات الإعلانات وإشارات Google معطّلة، وإن اخترت الرفض فلا تُحمَّل أي شيفرة من Google Analytics.",
        ],
      },
      {
        heading: "ملفات تعريف الارتباط",
        paragraphs: [
          "نضع ملف تعريف ارتباط خاصاً بنا (ata_utm لمدة 90 يوماً) يتذكر الحملة التي وصلت منها لنعرف مصدر الاستفسارات، وملفاً آخر (ata_consent لمدة 180 يوماً) يتذكر اختيارك بشأن التحليلات. إن قبلت التحليلات تضع Google Analytics ملفاتها الخاصة (_ga و_ga_*). يمكنك تغيير اختيارك في أي وقت من «إعدادات ملفات تعريف الارتباط» أسفل كل صفحة، والرفض يحذف هذه الملفات. يُحفظ اختيارك للمظهر في متصفحك. لا تُحمَّل الخريطة في صفحة التواصل إلا عند النقر عليها، وقد تضع Google حينها ملفاتها الخاصة.",
        ],
      },
      { heading: "خياراتك", paragraphs: [`راسل ${INFO} للاطلاع على بياناتك أو تصحيحها أو حذفها أو الاعتراض على استخدامها، وسنرد خلال مدة معقولة.`] },
    ],
    faqs: [
      { q: "هل تبيعون بياناتي أو تشاركونها؟", a: "لا. تُستخدم بياناتك وملفاتك فقط للرد على طلبك وإعداد عروض الأسعار، ولا نبيع البيانات الشخصية ولا نشاركها لأغراض إعلانية." },
      { q: "من يمكنه فتح الملفات التي أرفعها؟", a: "موظفو ATA المخوّلون فقط. تُحفظ الملفات في مخزن خاص وتُفتح عبر روابط قصيرة الصلاحية من منطقة الإدارة." },
      { q: "كيف أطلب حذف بياناتي؟", a: `راسل ${INFO} بالبريد الإلكتروني أو رقم الهاتف الذي استخدمته، وسنؤكد لك بعد حذف البيانات.` },
    ],
  },
};

export const terms: L<StaticPage & { updated: string }> = {
  en: {
    h1: "Website terms of use",
    intro: `These terms apply when you use ${DOMAIN} and its tools. By using the site you accept them.`,
    updated: "Last updated: 7 December 2026",
    sections: [
      { heading: "About these terms", paragraphs: ["The site is operated by AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS (FZC), SAIF Zone Commercial Licence No. 25442, Sharjah, UAE."] },
      {
        heading: "Information on the site",
        paragraphs: [
          "Product and technical information is general guidance. It is not an offer, a specification or a guarantee of availability. Quotations, prices, lead times and warranties apply only when we confirm them to you in writing.",
        ],
      },
      {
        heading: "Calculators and tools",
        paragraphs: [
          "The cable size calculator and panel RFQ builder give indicative results based on stated assumptions. They do not replace a design by a qualified engineer or the requirements of the project specification and the relevant authority. You use the results at your own risk.",
        ],
      },
      {
        heading: "Trademarks",
        paragraphs: ["Brand names and logos shown on the site belong to their respective owners. Their use identifies products we supply and does not imply endorsement, partnership or authorised distribution unless stated."],
      },
      {
        heading: "Acceptable use",
        bullets: [
          "Do not upload files you have no right to share, or files containing malware.",
          "Do not attempt to probe, overload or bypass the site's security controls.",
          "Automated scraping of the site is not permitted.",
        ],
      },
      { heading: "Liability", paragraphs: ["To the extent the law allows, ATA is not liable for losses arising from the use of the site or its tools. Nothing in these terms limits liability that cannot be limited by law."] },
      { heading: "Law", paragraphs: ["These terms are governed by the laws of the Emirate of Sharjah and the federal laws of the UAE."] },
    ],
    faqs: [
      { q: "Is the calculator result a design?", a: "No. It is an indicative estimate based on stated assumptions. A qualified engineer must check it against the project specification before anything is ordered." },
      { q: "When does a price or lead time become binding?", a: "Only when ATA confirms it to you in a written quotation. Nothing on the website is an offer." },
      { q: "Does showing a brand mean ATA is its distributor?", a: "No. Brand names identify products we supply. We do not claim authorised distribution unless stated with proof." },
    ],
  },
  ar: {
    h1: "شروط استخدام الموقع",
    intro: `تنطبق هذه الشروط عند استخدامك موقع ${DOMAIN} وأدواته، وباستخدامك للموقع فإنك توافق عليها.`,
    updated: "آخر تحديث: 7 ديسمبر 2026",
    sections: [
      { heading: "عن هذه الشروط", paragraphs: ["يُدار الموقع من قبل الطاقة الملونة جينيريتورز اند سويتشجير سوليوشنز (ش.م.ح)، رخصة سيف زون التجارية رقم 25442، الشارقة، الإمارات."] },
      {
        heading: "المعلومات على الموقع",
        paragraphs: [
          "المعلومات الفنية ومعلومات المنتجات إرشادات عامة، وليست عرضاً أو مواصفة أو ضماناً للتوفر. لا تسري عروض الأسعار والأسعار ومدد التوريد والضمانات إلا عند تأكيدها لك كتابياً.",
        ],
      },
      {
        heading: "الحاسبات والأدوات",
        paragraphs: [
          "تقدّم حاسبة مقاس الكابل ومنشئ طلب عرض سعر اللوحة نتائج استرشادية وفق افتراضات معلنة، ولا تغني عن تصميم يعدّه مهندس مؤهل أو عن متطلبات مواصفات المشروع والجهة المختصة. تستخدم النتائج على مسؤوليتك.",
        ],
      },
      {
        heading: "العلامات التجارية",
        paragraphs: ["أسماء العلامات وشعاراتها المعروضة على الموقع مملوكة لأصحابها، ويقتصر استخدامها على تعريف المنتجات التي نوردها، ولا يعني تأييداً أو شراكة أو توزيعاً معتمداً ما لم يُذكر ذلك."],
      },
      {
        heading: "الاستخدام المقبول",
        bullets: [
          "لا ترفع ملفات لا يحق لك مشاركتها أو ملفات تحتوي على برمجيات خبيثة.",
          "لا تحاول فحص الموقع أو إثقاله أو تجاوز ضوابط الأمان فيه.",
          "لا يُسمح بالاستخراج الآلي لمحتوى الموقع.",
        ],
      },
      { heading: "المسؤولية", paragraphs: ["في الحدود التي يسمح بها القانون، لا تتحمل ATA المسؤولية عن الخسائر الناتجة عن استخدام الموقع أو أدواته، ولا يحدّ أي شيء في هذه الشروط من مسؤولية لا يجوز تحديدها قانوناً."] },
      { heading: "القانون", paragraphs: ["تخضع هذه الشروط لقوانين إمارة الشارقة والقوانين الاتحادية لدولة الإمارات."] },
    ],
    faqs: [
      { q: "هل نتيجة الحاسبة تصميم معتمد؟", a: "لا. إنها تقدير استرشادي وفق افتراضات معلنة، ويجب أن يتحقق منها مهندس مؤهل مقابل مواصفات المشروع قبل أي طلب." },
      { q: "متى يصبح السعر أو مدة التوريد ملزماً؟", a: "فقط عندما تؤكده ATA لك في عرض سعر مكتوب، ولا يُعد أي شيء على الموقع عرضاً." },
      { q: "هل يعني عرض علامة تجارية أن ATA موزعها؟", a: "لا. أسماء العلامات تعرّف بالمنتجات التي نوردها، ولا ندّعي توزيعاً معتمداً ما لم يُذكر ذلك مع إثبات." },
    ],
  },
};
