import type { Hub } from "../types";
import { fmt, rangeOf, warrantyText } from "@/lib/gensets";

const r = rangeOf();

/** Generators hub. The engine-family pages and the model pages hang off it (src/content/generators/index.ts). */
export const generatorsHub: Hub = {
  path: "/generators",
  art: "genset",
  content: {
    en: {
      meta: {
        title: "Diesel Generator Supplier UAE: Gensets and ATS Panels",
        description:
          `${r.count} ATA diesel generator models on Cummins, Perkins, Lister Petter, Baudouin and Kubota engines, each with a datasheet and the ATS or AMF panel to match.`,
      },
      navLabel: "Generators",
      h1: "Diesel Generators and Changeover Panels in the UAE",
      intro:
        `ATA supplies ${r.count} diesel generating sets for standby and prime power under its own model codes, from ${fmt(r.min)} to ${fmt(r.max)} kVA prime on Cummins, Perkins, Lister Petter, Baudouin or Kubota engines, together with the ATS, AMF or synchronizing panel that connects them to your building.`,
      summary: "Standby and prime diesel gensets with the ATS, AMF or sync panel to match.",
      sections: [
        {
          heading: "Generator and panel: one package",
          paragraphs: [
            "A generator on its own does not keep a building running. It needs a changeover panel that senses the mains failure, starts the set and transfers the load, and returns it when the mains comes back. Quoting the set and the panel together means the controller, the transfer switch rating and the cable between them are checked as one system, and there is one supplier to call if the changeover does not behave as expected.",
          ],
          bullets: [
            "ATS panel: transfers the load between mains and generator automatically.",
            "AMF panel: monitors the mains, starts and stops the generator, and controls the transfer.",
            "Synchronizing panel: runs two or more sets in parallel, or a set in parallel with the mains.",
          ],
        },
        {
          heading: "Engines and alternators we supply",
          table: {
            caption: "Engine and alternator brands",
            head: ["Brand", "Part of the set", "Where it is typically used"],
            rows: [
              ["Cummins", "Diesel engine", "Wide range of standby and prime sets, small to large"],
              ["Perkins", "Diesel engine", "Commercial and industrial standby sets"],
              ["Kubota", "Diesel engine", "Compact sets for small buildings, telecom and site cabins"],
              ["Baudouin", "Diesel engine", "Industrial and prime power sets"],
              ["Lister Petter", "Diesel engine", "Air-cooled and water-cooled sets, small to large"],
              ["Stamford", "Alternator", "Paired with most engine brands across the range"],
              ["Leroy-Somer", "Alternator", "Paired with most engine brands across the range"],
            ],
            note: "Brands we supply. All trademarks belong to their respective owners.",
          },
        },
        {
          heading: "Standby, prime or continuous",
          paragraphs: [
            "Generator ratings follow the duty definitions in ISO 8528-1. A standby rating is for emergency use during mains failures, with limited annual hours and a variable load. A prime rating is for sets that are the main source of power, running unlimited hours at a variable load. A continuous rating is for a constant load. The same engine carries a lower prime rating than standby rating, so the duty has to be fixed before the size.",
          ],
        },
        {
          heading: "Sizing: kVA, kW and current at 400 V",
          paragraphs: [
            "Sets are rated in kVA at 0.8 power factor, so the kW output is 80% of the kVA figure. Full-load current at 400 V three-phase is about 1.44 A per kVA. Size the set for the running load plus the largest motor starting step, then check the margin left at the site's ambient temperature and altitude using the manufacturer's derating data, which matters in UAE summers.",
          ],
          table: {
            caption: "kVA, kW and full-load current at 400 V, 0.8 PF",
            head: ["Set rating (kVA)", "Output (kW)", "Full-load current (A)"],
            rows: [
              ["20", "16", "29"],
              ["50", "40", "72"],
              ["100", "80", "144"],
              ["250", "200", "361"],
              ["500", "400", "722"],
              ["1000", "800", "1443"],
            ],
            note: "Arithmetic only: I = kVA × 1000 ÷ (√3 × 400). Motor starting, derating and redundancy decide the real size.",
          },
        },
        {
          heading: "Options to decide early",
          bullets: [
            "Canopy: acoustic (silent) enclosure for buildings and residential areas, or open skid inside a plant room.",
            "Fuel: base-frame tank size for the running hours you need, or an external day tank.",
            "Controller: auto-start, remote monitoring and the signals the BMS expects.",
            "Load bank testing and the commissioning scope on site.",
            "Cable size and route between the set and the changeover panel (use the cable size calculator as a first check).",
          ],
        },
      ],
      rfq: {
        heading: "What to include in a generator enquiry",
        items: [
          "Required kVA, or the load list with the largest motor",
          "Duty: standby or prime",
          "Canopy type and any noise limit at the site boundary",
          "Changeover panel: ATS, AMF or synchronizing",
          "Preferred engine and alternator brands, if specified",
          "Site location and access for delivery",
        ],
      },
      faqs: [
        { q: "Do you supply the changeover panel with the generator?", a: "Yes. We quote the ATS, AMF or synchronizing panel with the set so the controller, transfer switch and cables are checked together." },
        { q: "What is the difference between standby and prime rating?", a: "Standby is for emergency use during mains failures with limited hours. Prime is for sets that are the main power source and run unlimited hours at a variable load. The prime rating of an engine is lower than its standby rating." },
        { q: "How do I size a generator?", a: "Start from the running load in kW, add the largest motor's starting step, convert to kVA at 0.8 PF and allow for derating at site temperature. Send the load list and an engineer will check it." },
        { q: "Do you publish generator prices?", a: "No. Price depends on engine, alternator, canopy, tank and controller. Send the enquiry form and we will reply with a written quotation." },
        { q: "Can you supply sets for parallel operation?", a: "Yes, with a synchronizing panel. Tell us the number of sets, the load sharing you need and whether the sets also run in parallel with the mains." },
        { q: "What warranty do ATA generating sets carry?", a: `Every ATA generating set carries a warranty of ${warrantyText("en")}.` },
        { q: "Where do I find a model's datasheet?", a: "Open the model from its engine family page. Each model page has the ATA datasheet in PDF with ratings, engine, alternator, fuel consumption and dimensions." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات ديزل في الإمارات مع لوحات ATS وAMF والتزامن",
        description:
          `${r.count} طرازاً من مولدات الديزل من ATA بمحركات Cummins وPerkins وLister Petter وBaudouin وKubota، لكل منها نشرة بيانات ولوحة ATS أو AMF مناسبة لها.`,
      },
      navLabel: "المولدات",
      h1: "مولدات الديزل ولوحات التحويل في الإمارات",
      intro:
        `تورّد ATA عدد ${r.count} مجموعة توليد ديزل للطاقة الاحتياطية والرئيسية برموز طرازاتها الخاصة، من ${fmt(r.min)} إلى ${fmt(r.max)} ك.ف.أ أساسي، بمحركات Cummins أو Perkins أو Lister Petter أو Baudouin أو Kubota، مع لوحة ATS أو AMF أو لوحة التزامن التي تربطها بمبناك.`,
      summary: "مولدات ديزل احتياطية ورئيسية مع لوحة ATS أو AMF أو تزامن مناسبة.",
      sections: [
        {
          heading: "المولد واللوحة: حزمة واحدة",
          paragraphs: [
            "المولد وحده لا يُبقي المبنى يعمل؛ فهو يحتاج إلى لوحة تحويل تستشعر انقطاع الشبكة وتشغّل المولد وتنقل الحمل إليه، ثم تعيده إلى الشبكة عند عودتها. وتسعير المولد واللوحة معاً يعني أن وحدة التحكم والقيمة الاسمية لمفتاح التحويل والكابل بينهما تُراجع كنظام واحد، وأن هناك مورداً واحداً تتواصل معه إذا لم يعمل التحويل كما هو متوقع.",
          ],
          bullets: [
            "لوحة ATS: تنقل الحمل تلقائياً بين الشبكة والمولد.",
            "لوحة AMF: تراقب الشبكة وتشغّل المولد وتوقفه وتتحكم في عملية التحويل.",
            "لوحة التزامن: تشغّل مولدين أو أكثر على التوازي، أو مولداً على التوازي مع الشبكة.",
          ],
        },
        {
          heading: "المحركات والمولّدات الكهربائية التي نوردها",
          table: {
            caption: "علامات المحركات والمولّدات الكهربائية",
            head: ["العلامة", "الجزء في المجموعة", "الاستخدام المعتاد"],
            rows: [
              ["Cummins", "محرك ديزل", "نطاق واسع من المولدات الاحتياطية والرئيسية من الصغيرة إلى الكبيرة"],
              ["Perkins", "محرك ديزل", "مولدات احتياطية تجارية وصناعية"],
              ["Kubota", "محرك ديزل", "مولدات صغيرة للمباني الصغيرة وأبراج الاتصالات والكبائن في المواقع"],
              ["Baudouin", "محرك ديزل", "مولدات صناعية وللطاقة الرئيسية"],
              ["Lister Petter", "محرك ديزل", "مجموعات بتبريد هوائي أو مائي من الصغيرة إلى الكبيرة"],
              ["Stamford", "مولّد كهربائي (Alternator)", "يُركّب مع معظم علامات المحركات في مختلف القدرات"],
              ["Leroy-Somer", "مولّد كهربائي (Alternator)", "يُركّب مع معظم علامات المحركات في مختلف القدرات"],
            ],
            note: "علامات تجارية نوردها. جميع العلامات التجارية مملوكة لأصحابها.",
          },
        },
        {
          heading: "احتياطي أم رئيسي أم مستمر",
          paragraphs: [
            "تتبع القيم الاسمية للمولدات تعريفات التشغيل في المعيار ISO 8528-1. فالقيمة الاحتياطية (Standby) مخصصة للاستخدام الطارئ أثناء انقطاع الشبكة بعدد ساعات سنوية محدود وحمل متغير. والقيمة الرئيسية (Prime) للمولدات التي تمثل المصدر الأساسي للطاقة وتعمل ساعات غير محدودة بحمل متغير. أما القيمة المستمرة (Continuous) فهي لحمل ثابت. والمحرك نفسه تكون قيمته الرئيسية أقل من قيمته الاحتياطية، لذلك يجب تحديد نوع التشغيل قبل تحديد القدرة.",
          ],
        },
        {
          heading: "تحديد القدرة: كيلو فولت أمبير وكيلوواط والتيار عند 400 فولت",
          paragraphs: [
            "تُحدد قدرة المولدات بالكيلو فولت أمبير عند معامل قدرة 0.8، لذلك تساوي القدرة بالكيلوواط 80% من رقم الكيلو فولت أمبير. ويبلغ تيار الحمل الكامل عند 400 فولت ثلاثي الطور نحو 1.44 أمبير لكل كيلو فولت أمبير. اختر المولد ليغطي حمل التشغيل مضافاً إليه خطوة بدء أكبر محرك، ثم تحقق من الهامش المتبقي عند درجة حرارة الموقع وارتفاعه باستخدام بيانات التخفيض (Derating) من الشركة المصنّعة، وهو أمر مهم في صيف الإمارات.",
          ],
          table: {
            caption: "الكيلو فولت أمبير والكيلوواط وتيار الحمل الكامل عند 400 فولت ومعامل قدرة 0.8",
            head: ["قدرة المولد (كيلو فولت أمبير)", "الخرج (كيلوواط)", "تيار الحمل الكامل (أمبير)"],
            rows: [
              ["20", "16", "29"],
              ["50", "40", "72"],
              ["100", "80", "144"],
              ["250", "200", "361"],
              ["500", "400", "722"],
              ["1000", "800", "1443"],
            ],
            note: "حساب رياضي فقط: I = kVA × 1000 ÷ (√3 × 400). يحدد بدء المحركات والتخفيض والاحتياطية القدرة الفعلية.",
          },
        },
        {
          heading: "خيارات يجب حسمها مبكراً",
          bullets: [
            "الكابينة: كابينة عازلة للصوت (صامتة) للمباني والمناطق السكنية، أو قاعدة مفتوحة داخل غرفة المعدات.",
            "الوقود: سعة خزان القاعدة بحسب ساعات التشغيل المطلوبة، أو خزان يومي خارجي.",
            "وحدة التحكم: التشغيل التلقائي والمراقبة عن بُعد والإشارات التي يحتاجها نظام إدارة المبنى.",
            "اختبار المولد على حمل وهمي (Load Bank) ونطاق التشغيل الأولي في الموقع.",
            "مقاس الكابل ومساره بين المولد ولوحة التحويل (استخدم حاسبة مقاس الكابل كفحص أولي).",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في استفسار المولد",
        items: [
          "القدرة المطلوبة بالكيلو فولت أمبير، أو قائمة الأحمال مع أكبر محرك",
          "نوع التشغيل: احتياطي أم رئيسي",
          "نوع الكابينة وأي حد للضوضاء عند حدود الموقع",
          "لوحة التحويل: ATS أو AMF أو تزامن",
          "العلامات المفضلة للمحرك والمولّد الكهربائي إن كانت محددة",
          "موقع المشروع وإمكانية الوصول للتسليم",
        ],
      },
      faqs: [
        { q: "هل توردون لوحة التحويل مع المولد؟", a: "نعم. نسعّر لوحة ATS أو AMF أو لوحة التزامن مع المولد لتُراجع وحدة التحكم ومفتاح التحويل والكابلات معاً." },
        { q: "ما الفرق بين القيمة الاحتياطية والرئيسية؟", a: "الاحتياطية للاستخدام الطارئ أثناء انقطاع الشبكة بساعات محدودة، والرئيسية للمولدات التي تمثل المصدر الأساسي للطاقة وتعمل ساعات غير محدودة بحمل متغير. والقيمة الرئيسية للمحرك أقل من قيمته الاحتياطية." },
        { q: "كيف أحدد قدرة المولد؟", a: "ابدأ بحمل التشغيل بالكيلوواط وأضف خطوة بدء أكبر محرك، ثم حوّلها إلى كيلو فولت أمبير عند معامل قدرة 0.8 مع مراعاة التخفيض عند حرارة الموقع. أرسل قائمة الأحمال وسيراجعها مهندس." },
        { q: "هل تنشرون أسعار المولدات؟", a: "لا. يعتمد السعر على المحرك والمولّد الكهربائي والكابينة والخزان ووحدة التحكم. أرسل نموذج الاستفسار وسنرد بعرض سعر مكتوب." },
        { q: "هل يمكنكم توريد مولدات للتشغيل على التوازي؟", a: "نعم، مع لوحة تزامن. أخبرنا بعدد المولدات وطريقة توزيع الحمل المطلوبة وهل ستعمل أيضاً على التوازي مع الشبكة." },
        { q: "ما الضمان على مجموعات التوليد من ATA؟", a: `تحمل كل مجموعة توليد من ATA ضماناً لمدة ${warrantyText("ar")}.` },
        { q: "أين أجد نشرة بيانات الطراز؟", a: "افتح الطراز من صفحة عائلة المحرك. في صفحة كل طراز نشرة بيانات ATA بصيغة PDF تشمل القدرات والمحرك والمولّد الكهربائي واستهلاك الوقود والأبعاد." },
      ],
    },
  },
};
