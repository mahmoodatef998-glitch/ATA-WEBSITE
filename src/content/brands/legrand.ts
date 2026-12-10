import type { TopicEntry } from "../types";

export const legrand: TopicEntry = {
  slug: "legrand",
  art: "db",
  brands: ["Legrand"],
  siblings: ["schneider-electric", "abb", "ekf"],
  related: ["/components", "/switchgear/distribution-boards", "/switchgear/capacitor-banks-apfc"],
  content: {
    en: {
      meta: {
        title: "Legrand DX³, DPX³, DMX³ and XL³ Products in the UAE",
        description:
          "ATA supplies Legrand DX³ modular devices, DPX³ and DMX³ breakers, XL³ enclosures, EMDX³ meters and power factor correction in the UAE, loose or in panels.",
      },
      navLabel: "Legrand",
      h1: "Legrand Products We Supply in the UAE",
      intro:
        "ATA supplies Legrand modular protection, moulded case and air circuit breakers, XL³ enclosure systems, metering and power factor correction, as loose items by part number or built into the distribution boards and switchboards we design, supply and integrate.",
      summary: "DX³, DPX³, DMX³, XL³ enclosures, EMDX³, PFC.",
      sections: [
        {
          heading: "Legrand ranges we work with",
          paragraphs: [
            "Legrand's low-voltage distribution ranges are built as one system: DX³ modular devices for final circuits, DPX³ moulded case breakers for sub-mains, DMX³ air circuit breakers for incomers, and XL³ enclosures designed to house them with matching mounting plates and busbar supports. Specifying the whole chain within the system keeps mechanical fit and coordination straightforward.",
          ],
          table: {
            caption: "Legrand ranges and typical use",
            head: ["Range", "Product type", "Typical use"],
            rows: [
              ["DX³", "MCBs, RCCBs, RCBOs and auxiliaries", "Final distribution boards"],
              ["DPX³", "Moulded case circuit breakers", "SMDB incomers and feeders"],
              ["DMX³", "Air circuit breakers", "MDB incomers and bus couplers"],
              ["XL³", "Distribution enclosures and cabinets", "DBs, SMDBs and MDBs built around Legrand devices"],
              ["EMDX³", "Energy meters and measuring devices", "Incomer, feeder and tenant metering"],
              ["Alpivar and Alpimatic", "Capacitors and automatic capacitor banks", "Power factor correction panels"],
            ],
          },
        },
        {
          heading: "XL³ enclosures and the board system",
          paragraphs: [
            "Much of the value in a Legrand board is the enclosure system. XL³ enclosures come in wall-mounted and floor-standing versions across a range of current ratings, with mounting plates, covers and busbar supports made for DX³, DPX³ and DMX³ devices. When we quote a Legrand board, we list the enclosure size, the mounting kits and the busbar arrangement together with the devices, so that the assembly is complete on paper before it is ordered.",
          ],
        },
        {
          heading: "Power factor correction",
          paragraphs: [
            "Legrand's capacitor ranges cover individual capacitors and automatic banks with step controllers. Like any capacitor bank, the selection depends on the transformer rating, the existing power factor and the harmonic content of the load. On sites with drives or other non-linear loads, detuned banks with reactors are normally needed. Send the electricity bills or a load profile and the drive list, and we size the bank and its steps accordingly. If a harmonic study exists for the site, send it; its recommendations take priority over a standard selection.",
          ],
        },
        {
          heading: "Older Legrand installations",
          bullets: [
            "Earlier modular ranges in existing boards are usually matched with current DX³ devices of the same rating and curve.",
            "Earlier moulded case breakers are replaced with DPX³ after checking mounting, terminals and accessories.",
            "Older air circuit breakers can be replaced with DMX³ where the board's space and connections allow.",
            "For boards in older XL enclosures, photos help us confirm which mounting kits are needed.",
          ],
        },
        {
          heading: "Selectivity within the Legrand chain",
          paragraphs: [
            "Legrand publishes selectivity and cascading tables for its breakers. When the specification keeps the MDB, SMDB and DB chain within Legrand, we follow those tables, state each breaker's breaking capacity against the fault level on the SLD, and flag any BOQ line that would break the chain or leave a level under-rated.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For each Legrand item we supply, we provide the manufacturer's datasheets and catalogue references; for complete boards, GA drawings and SLD mark-ups as well. If the consultant needs a statement of compliance against the specification, ask at enquiry stage and we prepare it with the quotation.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Legrand quotation",
        items: [
          "Part numbers or BOQ lines naming Legrand ranges",
          "For boards: SLD, panel schedule and enclosure type",
          "For power factor correction: bills or load profile and drive list",
          "For replacements: nameplate and board photos",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Do you build distribution boards in Legrand XL³ enclosures?", a: "Yes. We offer design, supply and integration of boards using XL³ enclosures with DX³, DPX³ and DMX³ devices, with the enclosure and mounting kits listed in the quotation." },
        { q: "Can you supply Legrand capacitor banks?", a: "Yes. We size them from your bills or load profile and the drive list, and recommend detuned banks where harmonics are present." },
        { q: "Can you replace old Legrand breakers?", a: "Usually. Send nameplate and board photos; we confirm the current replacement and any mounting kits needed." },
        { q: "Do you supply Legrand meters?", a: "Yes. EMDX³ meters are quoted for incomer, feeder and tenant metering, with current transformers sized to the circuit." },
      ],
    },
    ar: {
      meta: {
        title: "منتجات Legrand من DX³ وDPX³ وDMX³ وXL³ في الإمارات",
        description:
          "تورّد ATA أجهزة Legrand المعيارية DX³ وقواطع DPX³ وDMX³ وصناديق XL³ وعدادات EMDX³ وتحسين معامل القدرة في الإمارات، منفصلة أو مركبة داخل اللوحات.",
      },
      navLabel: "Legrand",
      h1: "منتجات Legrand التي نوردها في الإمارات",
      intro:
        "تورّد ATA أجهزة الحماية المعيارية من Legrand والقواطع المقولبة والهوائية وأنظمة صناديق XL³ والقياس وتحسين معامل القدرة، كبنود منفصلة برقم القطعة أو مركبة داخل لوحات التوزيع واللوحات الرئيسية التي نصممها ونوردها وننفذ تكاملها.",
      summary: "DX³ وDPX³ وDMX³ وصناديق XL³ وEMDX³ وتحسين معامل القدرة.",
      sections: [
        {
          heading: "سلاسل Legrand التي نعمل بها",
          paragraphs: [
            "صُممت سلاسل التوزيع للجهد المنخفض لدى Legrand كنظام واحد: أجهزة DX³ المعيارية للدوائر النهائية، وقواطع DPX³ المقولبة للمغذيات الفرعية، وقواطع DMX³ الهوائية للمداخل الرئيسية، وصناديق XL³ المصممة لاحتوائها بألواح تثبيت ودعامات قضبان مطابقة. وتحديد السلسلة كاملة ضمن هذا النظام يجعل التوافق الميكانيكي والتنسيق أمراً مباشراً.",
          ],
          table: {
            caption: "سلاسل Legrand واستخداماتها المعتادة",
            head: ["السلسلة", "نوع المنتج", "الاستخدام المعتاد"],
            rows: [
              ["DX³", "قواطع MCB وRCCB وRCBO والملحقات", "لوحات التوزيع النهائية"],
              ["DPX³", "قواطع مقولبة", "القواطع الرئيسية ومخارج اللوحات الفرعية"],
              ["DMX³", "قواطع هوائية", "القواطع الرئيسية للوحات MDB وقواطع الربط"],
              ["XL³", "صناديق وخزائن التوزيع", "لوحات DB وSMDB وMDB مبنية حول أجهزة Legrand"],
              ["EMDX³", "عدادات الطاقة وأجهزة القياس", "قياس المداخل والمغذيات والمستأجرين"],
              ["Alpivar وAlpimatic", "مكثفات وبنوك مكثفات أوتوماتيكية", "لوحات تحسين معامل القدرة"],
            ],
          },
        },
        {
          heading: "صناديق XL³ ونظام اللوحة",
          paragraphs: [
            "جزء كبير من قيمة لوحة Legrand يكمن في نظام الصناديق. فصناديق XL³ متوفرة بإصدارات تُثبت على الجدار وأخرى قائمة على الأرض بنطاق من قيم التيار، مع ألواح تثبيت وأغطية ودعامات قضبان مصممة لأجهزة DX³ وDPX³ وDMX³. وعندما نسعّر لوحة Legrand نذكر مقاس الصندوق وأطقم التثبيت وترتيب القضبان مع الأجهزة، لتكتمل اللوحة على الورق قبل طلبها، ولا تظهر قطع ناقصة أثناء التجميع.",
          ],
        },
        {
          heading: "تحسين معامل القدرة",
          paragraphs: [
            "تغطي سلاسل المكثفات لدى Legrand المكثفات المنفردة والبنوك الأوتوماتيكية مع وحدات التحكم في المراحل. وكأي بنك مكثفات، يعتمد الاختيار على قدرة المحول ومعامل القدرة الحالي ومحتوى التوافقيات في الحمل. وفي المواقع التي تضم محركات متغيرة السرعة أو أحمالاً غير خطية أخرى تلزم عادةً بنوك مزودة بملفات خانقة. أرسل فواتير الكهرباء أو منحنى الأحمال وقائمة المحركات، ونحدد قدرة البنك ومراحله وفقها. وإذا كانت هناك دراسة توافقيات للموقع فأرسلها، لأن توصياتها مقدَّمة على الاختيار القياسي، وقد تتطلب نسبة إخماد مختلفة للملفات الخانقة.",
          ],
        },
        {
          heading: "تركيبات Legrand الأقدم",
          bullets: [
            "تُطابق السلاسل المعيارية الأقدم في اللوحات القائمة عادةً مع أجهزة DX³ الحالية بالقيمة ومنحنى الفصل نفسيهما.",
            "تُستبدل القواطع المقولبة الأقدم بقواطع DPX³ بعد التحقق من التثبيت وأطراف التوصيل والملحقات.",
            "يمكن استبدال القواطع الهوائية الأقدم بقواطع DMX³ عندما تسمح مساحة اللوحة وتوصيلاتها.",
            "في اللوحات المركبة في صناديق XL أقدم، تساعدنا الصور على تأكيد أطقم التثبيت المطلوبة.",
          ],
        },
        {
          heading: "الانتقائية ضمن سلسلة Legrand",
          paragraphs: [
            "تنشر Legrand جداول الانتقائية والحماية المتتالية لقواطعها. وعندما تُبقي المواصفات سلسلة MDB وSMDB وDB ضمن Legrand، نتبع هذه الجداول، ونذكر سعة القطع لكل قاطع مقابل مستوى العطل في المخطط أحادي الخط، وننبّه إلى أي بند في جدول الكميات قد يكسر السلسلة أو يترك مستوى بقيمة أقل من المطلوب. وإذا لم يكن مستوى العطل مذكوراً في المخطط، نطلبه قبل التسعير بدلاً من افتراضه.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "نقدم لكل بند Legrand نورده النشرات الفنية ومراجع الكتالوج من الشركة المصنّعة، ونضيف للوحات الكاملة مخططات الترتيب العام وتعديلات المخطط أحادي الخط. وإذا كان الاستشاري يحتاج إلى بيان مطابقة مقابل المواصفات، فاطلبه عند الاستفسار ونجهزه مع عرض السعر.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات Legrand",
        items: [
          "أرقام القطع أو بنود جدول الكميات التي تذكر سلاسل Legrand",
          "للوحات: المخطط أحادي الخط وجدول اللوحات ونوع الصندوق",
          "لتحسين معامل القدرة: الفواتير أو منحنى الأحمال وقائمة المحركات",
          "للاستبدال: صور لوحات التعريف واللوحة",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل تنفذون لوحات توزيع في صناديق Legrand XL³؟", a: "نعم. نقدم تصميم وتوريد وتكامل اللوحات بصناديق XL³ مع أجهزة DX³ وDPX³ وDMX³، مع ذكر الصندوق وأطقم التثبيت في عرض السعر." },
        { q: "هل يمكنكم توريد بنوك مكثفات Legrand؟", a: "نعم. نحدد قدرتها من الفواتير أو منحنى الأحمال وقائمة المحركات، ونوصي ببنوك مزودة بملفات خانقة عند وجود توافقيات." },
        { q: "هل يمكنكم استبدال قواطع Legrand القديمة؟", a: "في الغالب نعم. أرسل صور لوحات التعريف واللوحة، ونؤكد البديل الحالي وأي أطقم تثبيت مطلوبة." },
        { q: "هل توردون عدادات Legrand؟", a: "نعم. نسعّر عدادات EMDX³ لقياس المداخل والمغذيات والمستأجرين، مع محولات تيار بقيمة تناسب الدائرة وطريقة القراءة المطلوبة." },
      ],
    },
  },
};
