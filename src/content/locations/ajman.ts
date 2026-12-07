import type { TopicEntry } from "../types";

export const ajman: TopicEntry = {
  slug: "ajman",
  art: "map",
  brands: [],
  siblings: ["sharjah", "umm-al-quwain", "dubai"],
  related: ["/switchgear/mcc", "/switchgear/distribution-boards", "/components", "/cables/armoured-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supplier in Ajman, UAE",
        description:
          "ATA supplies MCCs, distribution boards, breakers, contactors, generators and cables to workshops, factories and residential towers across Ajman.",
      },
      navLabel: "Ajman",
      h1: "Switchgear and Cable Supplier in Ajman",
      intro:
        "ATA supplies MCCs, distribution boards, loose breakers and contactors, generators and cables to workshops, factories and residential buildings in Ajman, which borders Sharjah, where our base in SAIF Zone is. Delivery arrangements are confirmed on each quotation.",
      summary: "Workshops, factories, free-zone units and residential towers.",
      sections: [
        {
          heading: "What Ajman projects usually need",
          paragraphs: [
            "Ajman's industrial areas are dense with small and medium factories, workshops and storage units, many of them running motors, compressors and process machines on boards that have been extended several times. Alongside them, the emirate has a steady flow of residential and mixed-use towers. Enquiries therefore split into two kinds: replacement and extension work on existing industrial boards, and new building packages quoted from a consultant's design.",
          ],
          table: {
            caption: "Areas of Ajman and the work we typically see there",
            head: ["Area", "Typical sites", "Typical requests"],
            rows: [
              ["Ajman industrial areas", "Workshops, small factories, storage", "MCCs, DOL and star-delta starters, replacement breakers"],
              ["Ajman Free Zone", "Light manufacturing and trading units", "MDBs, DBs, control panels, power factor correction"],
              ["Al Jurf and newer industrial zones", "Factories and larger plants", "MCCs, VFD panels, armoured cables"],
              ["Residential and mixed-use districts", "Towers and low-rise buildings", "MDBs, SMDBs, DBs, ATS panels, building wires"],
            ],
          },
        },
        {
          heading: "Replacement parts and loose components",
          paragraphs: [
            "Many Ajman enquiries are for individual components rather than whole panels: an MCCB that has tripped one time too many, a contactor that has worn out, an overload relay for a new motor or a meter for a tenant. For these, the fastest route to a correct quotation is a clear photo of the old device's nameplate and the panel it sits in. We quote the same brand and range where it is still available, and a compatible current-range alternative where it is not.",
          ],
          bullets: [
            "MCBs, RCCBs and RCBOs for distribution boards.",
            "MCCBs and their accessories: shunt trips, auxiliary contacts, motor operators.",
            "Contactors, overload relays and motor protection circuit breakers.",
            "Energy meters, current transformers and indicating lamps.",
          ],
        },
        {
          heading: "Extending crowded industrial boards",
          paragraphs: [
            "Boards in older workshops are often full, warm and missing documentation. Before adding a new feeder we check the incomer and busbar rating against the existing load, the space left for a new device and the condition of the enclosure. If the board cannot take more, we propose a small sub-board fed from a spare way, rather than squeezing another breaker into a panel that is already at its limit.",
          ],
        },
        {
          heading: "Residential towers",
          paragraphs: [
            "For towers and residential buildings we quote from the consultant's SLD and BOQ: main boards, floor sub-mains, apartment DBs, life-safety changeover and the cables in between. Typical floors are quoted once and multiplied, and the cable schedule is checked for the grouping and ambient temperature conditions in shared risers.",
          ],
        },
        {
          heading: "Generators for workshops and sites",
          paragraphs: [
            "Workshops waiting for a supply upgrade and construction sites in Ajman often need a generator for a period. We quote diesel generator sets with the matching AMF or changeover panel and the cable to the main board, sized from the actual load list rather than an estimate.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an Ajman project",
        items: [
          "For components: nameplate photos and quantities",
          "For panels: SLD or board schedule, or a motor list for MCCs",
          "Photos of the existing board for extension work",
          "Site location and delivery contact",
          "For buildings: BOQ and approved-brand list",
        ],
      },
      faqs: [
        { q: "Do you supply single breakers and contactors in Ajman?", a: "Yes. Send a nameplate photo and the quantity; we quote the same brand and range where available, or a compatible current-range alternative." },
        { q: "Can you add a feeder to our existing panel?", a: "Usually. Send photos of the panel and its incomer; we check the busbar capacity and space first, and propose a small sub-board if the panel is already at its limit." },
        { q: "Do you have a branch in Ajman?", a: "No. We supply Ajman from our office in SAIF Zone, Sharjah. Delivery arrangements are confirmed on each order." },
        { q: "Can you quote a full building package in Ajman?", a: "Yes. Send the BOQ, SLD and approved-brand list and we quote every line, with lead times stated per line." },
      ],
    },
    ar: {
      meta: {
        title: "مورد لوحات كهربائية وكابلات في عجمان، الإمارات",
        description:
          "تورّد ATA لوحات MCC ولوحات التوزيع والقواطع والكونتاكتورات والمولدات والكابلات للورش والمصانع ووحدات المنطقة الحرة والأبراج السكنية في أنحاء عجمان.",
      },
      navLabel: "عجمان",
      h1: "مورد اللوحات الكهربائية والكابلات في عجمان",
      intro:
        "تورّد ATA لوحات MCC ولوحات التوزيع والقواطع والكونتاكتورات المنفصلة والمولدات والكابلات للورش والمصانع والمباني السكنية في عجمان المجاورة للشارقة حيث يقع مقرنا في سيف زون. وتُؤكَّد ترتيبات التسليم في كل عرض سعر.",
      summary: "الورش والمصانع ووحدات المنطقة الحرة والأبراج السكنية.",
      sections: [
        {
          heading: "ما تحتاجه مشاريع عجمان عادةً",
          paragraphs: [
            "تزدحم المناطق الصناعية في عجمان بالمصانع الصغيرة والمتوسطة والورش ووحدات التخزين، وكثير منها يشغّل المحركات والضواغط وآلات الإنتاج على لوحات وُسّعت عدة مرات. وإلى جانبها تشهد الإمارة حركة مستمرة من الأبراج السكنية والمباني متعددة الاستخدام. ولذلك تنقسم الطلبات إلى نوعين: أعمال استبدال وتوسعة على لوحات صناعية قائمة، وحزم مبانٍ جديدة تُسعّر من تصميم استشاري.",
          ],
          table: {
            caption: "مناطق عجمان والأعمال التي نراها فيها عادةً",
            head: ["المنطقة", "المواقع المعتادة", "الطلبات المعتادة"],
            rows: [
              ["المناطق الصناعية في عجمان", "الورش والمصانع الصغيرة والتخزين", "لوحات MCC وبادئات مباشرة ونجمة-دلتا وقواطع بديلة"],
              ["المنطقة الحرة في عجمان", "وحدات التصنيع الخفيف والتجارة", "لوحات MDB ولوحات توزيع ولوحات تحكم وتحسين معامل القدرة"],
              ["الجرف والمناطق الصناعية الأحدث", "المصانع والمنشآت الأكبر", "لوحات MCC وVFD وكابلات مسلحة"],
              ["المناطق السكنية ومتعددة الاستخدام", "الأبراج والمباني المنخفضة", "لوحات MDB وSMDB ولوحات توزيع وATS وأسلاك المباني"],
            ],
          },
        },
        {
          heading: "قطع الاستبدال والمكونات المنفصلة",
          paragraphs: [
            "كثير من طلبات عجمان تخص مكونات منفردة لا لوحات كاملة: قاطع مقولب فصل مرات كثيرة، أو كونتاكتور تآكل، أو مرحل حمل زائد لمحرك جديد، أو عداد لمستأجر. وفي هذه الحالات يكون أسرع طريق إلى عرض سعر صحيح صورة واضحة للوحة تعريف الجهاز القديم واللوحة المركب فيها. نسعّر العلامة والسلسلة نفسيهما إذا كانتا متوفرتين، وبديلاً متوافقاً من السلسلة الحالية إذا لم تكونا كذلك.",
          ],
          bullets: [
            "قواطع MCB وRCCB وRCBO للوحات التوزيع.",
            "القواطع المقولبة وملحقاتها: ملفات الفصل والملامسات المساعدة ومشغلات المحرك.",
            "الكونتاكتورات ومرحلات الحمل الزائد وقواطع حماية المحركات.",
            "عدادات الطاقة ومحولات التيار ولمبات البيان.",
          ],
        },
        {
          heading: "توسعة اللوحات الصناعية المزدحمة",
          paragraphs: [
            "كثيراً ما تكون لوحات الورش القديمة ممتلئة وساخنة وبلا مستندات. وقبل إضافة مخرج جديد نتحقق من قيمة القاطع الرئيسي وقضبان التوزيع مقابل الحمل القائم، ومن المساحة المتبقية لجهاز جديد، ومن حالة الصندوق. وإذا لم تكن اللوحة قادرة على تحمّل المزيد، نقترح لوحة فرعية صغيرة تُغذّى من مخرج احتياطي، بدلاً من حشر قاطع آخر في لوحة وصلت إلى حدها. ونوضح في عرض السعر سبب الاقتراح، ليكون القرار واضحاً لمالك الورشة أو مديرها الفني.",
          ],
        },
        {
          heading: "الأبراج السكنية",
          paragraphs: [
            "للأبراج والمباني السكنية نسعّر من المخطط أحادي الخط وجدول الكميات لدى الاستشاري: اللوحات الرئيسية ولوحات الطوابق الفرعية ولوحات الشقق وتحويل أحمال السلامة والكابلات بينها. وتُسعّر الطوابق النموذجية مرة واحدة وتُضرب في عددها، ويُراجع جدول الكابلات لظروف التجميع ودرجة الحرارة المحيطة في الصواعد المشتركة، لأن هذه الظروف تخفض قدرة الكابل على حمل التيار.",
          ],
        },
        {
          heading: "المولدات للورش والمواقع",
          paragraphs: [
            "كثيراً ما تحتاج الورش التي تنتظر رفع قدرة التغذية ومواقع الإنشاء في عجمان إلى مولد لفترة. ونسعّر مولدات الديزل مع لوحة AMF أو لوحة التحويل المناسبة والكابل حتى اللوحة الرئيسية، بقدرة تُحسب من قائمة الأحمال الفعلية لا من تقدير تقريبي، لأن المولد الأصغر من اللازم يتوقف عند بدء تشغيل المحركات الكبيرة، والأكبر من اللازم يعمل بحمل منخفض ويستهلك وقوداً أكثر.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مشروع في عجمان",
        items: [
          "للمكونات: صور لوحات التعريف والكميات",
          "للوحات: المخطط أحادي الخط أو جدول اللوحات، أو قائمة المحركات للوحات MCC",
          "صور اللوحة القائمة في أعمال التوسعة",
          "موقع المشروع وجهة الاتصال للتسليم",
          "للمباني: جدول الكميات وقائمة العلامات المعتمدة",
        ],
      },
      faqs: [
        { q: "هل توردون قواطع وكونتاكتورات منفردة في عجمان؟", a: "نعم. أرسل صورة لوحة التعريف والكمية، ونسعّر العلامة والسلسلة نفسيهما إذا توفرتا، أو بديلاً متوافقاً من السلسلة الحالية." },
        { q: "هل يمكنكم إضافة مخرج إلى لوحتنا القائمة؟", a: "في الغالب نعم. أرسل صور اللوحة وقاطعها الرئيسي، ونتحقق أولاً من سعة القضبان والمساحة، ونقترح لوحة فرعية صغيرة إذا كانت اللوحة قد وصلت إلى حدها." },
        { q: "هل لديكم فرع في عجمان؟", a: "لا. نورّد لعجمان من مكتبنا في سيف زون بالشارقة، وتُؤكَّد ترتيبات التسليم في كل طلب." },
        { q: "هل يمكنكم تسعير حزمة مبنى كاملة في عجمان؟", a: "نعم. أرسل جدول الكميات والمخطط أحادي الخط وقائمة العلامات المعتمدة، ونسعّر كل البنود مع ذكر مدة التوريد لكل بند، ونذكر أي استيضاحات قبل تثبيت السعر." },
      ],
    },
  },
};
