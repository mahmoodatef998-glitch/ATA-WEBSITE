import type { TopicEntry } from "../types";

export const fujairah: TopicEntry = {
  slug: "fujairah",
  art: "map",
  brands: [],
  siblings: ["ras-al-khaimah", "sharjah", "al-ain"],
  related: ["/generators", "/switchgear/amf-panels", "/cables/armoured-cables", "/industries/oil-gas-support"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supplier in Fujairah, UAE",
        description:
          "ATA supplies LV panels, generators with AMF panels, MCCs and armoured cables to port and terminal support sites, quarries and east-coast hotels in Fujairah.",
      },
      navLabel: "Fujairah",
      h1: "Switchgear and Cable Supplier in Fujairah",
      intro:
        "ATA supplies LV switchgear, generators with AMF and synchronizing panels, motor control and industrial cables to port and terminal support facilities, quarries, hotels and buildings in Fujairah and along the east coast, delivered from our base in SAIF Zone, Sharjah.",
      summary: "Port and terminal support, quarries and east-coast hotels.",
      sections: [
        {
          heading: "What Fujairah projects usually need",
          paragraphs: [
            "Fujairah's economy is shaped by its port, its role as a bunkering and oil storage hub on the Gulf of Oman, the quarries of the Hajar mountains, and tourism along the east coast. Each brings its own electrical profile: support facilities around the port and terminals that follow client specifications, quarries that run heavy motors and often depend on generators, and hotels that need complete building packages built to survive sea air.",
          ],
          table: {
            caption: "Areas of Fujairah and the work we typically see there",
            head: ["Area", "Typical sites", "Typical requests"],
            rows: [
              ["Port and terminal support areas", "Workshops, warehouses, offices, utility buildings", "Safe-area MDBs, MCCs, control panels, armoured cables"],
              ["Fujairah Free Zone", "Trading, light industry, logistics", "MDBs, DBs, power factor correction"],
              ["Quarries and crusher sites", "Crushers, conveyors, screens", "Generators, AMF panels, MCCs, flexible and armoured cables"],
              ["East-coast hotels and resorts", "Hotels, villas, leisure", "MDBs, SMDBs, guest-room DBs, ATS, LSZH cables"],
              ["Fujairah city and Dibba", "Residential and commercial buildings", "SMDBs, DBs, building wires, replacement components"],
            ],
          },
        },
        {
          heading: "Support facilities around the port and terminals",
          paragraphs: [
            "Facilities that support port and terminal operations, such as workshops, stores, offices and utility buildings, are usually built to the operator's specification and approved-vendor list. Our scope is safe-area equipment. Anything to be installed inside a classified hazardous area must be certified for that zone, gas group and temperature class; send the classification with the enquiry and we confirm whether we can source such items before quoting.",
          ],
        },
        {
          heading: "Quarries and generator-fed sites",
          bullets: [
            "Prime-rated generator sets sized for crusher and conveyor motor starting.",
            "AMF panels, and synchronizing panels where more than one set runs.",
            "MCCs with soft starters or drives to reduce the voltage dip when large motors start.",
            "Dust-protected enclosures and canopies for open sites.",
            "Flexible cables for mobile plant and armoured cables for fixed routes.",
          ],
          paragraphs: [
            "Send the motor list and the way the site runs through the day, and we size the generator and the motor control together.",
          ],
        },
        {
          heading: "Sea air and humidity on the east coast",
          paragraphs: [
            "The east coast is humid for much of the year and close to salt water. Outdoor boards, generator panels and terminal boxes corrode quickly if the enclosure, finish and glands are not chosen for that environment. We ask where each item will be installed and select IP ratings, materials and anti-condensation measures to suit, and we flag any outdoor item in the BOQ that appears to be specified for indoor use.",
          ],
        },
        {
          heading: "Delivery across the mountains",
          paragraphs: [
            "We supply Fujairah and the east coast from Sharjah. Lead times are stated per line in the quotation, and delivery arrangements, including access to port areas, quarries and remote sites, are confirmed when the order is placed. Authority approvals and inspections are handled by the consultant and contractor; we provide datasheets and drawings for the equipment we supply. For remote east-coast sites, grouping items into fewer deliveries, where the programme allows, makes receiving them on site simpler.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Fujairah project",
        items: [
          "Client specification and approved-vendor list for port or terminal work",
          "Area classification, if any equipment is near hazardous areas",
          "Motor list and running pattern for quarries",
          "SLD, BOQ and panel schedules for buildings",
          "Site location and access requirements",
        ],
      },
      faqs: [
        { q: "Do you supply port and terminal support facilities?", a: "Yes, with safe-area equipment built to the operator's specification. Hazardous-area items are confirmed case by case once we have the area classification." },
        { q: "Can you supply generators for a quarry in Fujairah?", a: "Yes. We quote generator sets with AMF or synchronizing panels, MCCs and cables, sized from the motor list and running pattern." },
        { q: "How do you protect panels from sea air?", a: "By selecting a suitable IP rating, corrosion-resistant finishes or materials, proper glanding and anti-condensation measures for the location. Tell us where each item will be installed." },
        { q: "Do you have an office in Fujairah?", a: "No. Our only office is in SAIF Zone, Sharjah. Delivery arrangements for Fujairah and the east coast are confirmed on each quotation." },
      ],
    },
    ar: {
      meta: {
        title: "مورد لوحات كهربائية وكابلات في الفجيرة، الإمارات",
        description:
          "تورّد ATA لوحات الجهد المنخفض والمولدات مع لوحات AMF ولوحات MCC والكابلات المسلحة لمنشآت دعم الموانئ والمحطات والمحاجر وفنادق الساحل الشرقي في الفجيرة.",
      },
      navLabel: "الفجيرة",
      h1: "مورد اللوحات الكهربائية والكابلات في الفجيرة",
      intro:
        "تورّد ATA لوحات الجهد المنخفض والمولدات مع لوحات AMF والتزامن ولوحات التحكم في المحركات والكابلات الصناعية لمنشآت دعم الموانئ والمحطات والمحاجر والفنادق والمباني في الفجيرة وعلى امتداد الساحل الشرقي، من مقرنا في سيف زون بالشارقة.",
      summary: "دعم الموانئ والمحطات والمحاجر وفنادق الساحل الشرقي.",
      sections: [
        {
          heading: "ما تحتاجه مشاريع الفجيرة عادةً",
          paragraphs: [
            "يتشكل اقتصاد الفجيرة حول مينائها، ودورها مركزاً لتزويد السفن بالوقود وتخزين النفط على خليج عُمان، ومحاجر جبال الحجر، والسياحة على امتداد الساحل الشرقي. ولكل منها طابعه الكهربائي: منشآت دعم حول الميناء والمحطات تتبع مواصفات العملاء، ومحاجر تشغّل محركات ثقيلة وتعتمد غالباً على المولدات، وفنادق تحتاج إلى حزم مبانٍ كاملة مصممة لتتحمل هواء البحر.",
          ],
          table: {
            caption: "مناطق الفجيرة والأعمال التي نراها فيها عادةً",
            head: ["المنطقة", "المواقع المعتادة", "الطلبات المعتادة"],
            rows: [
              ["مناطق دعم الميناء والمحطات", "الورش والمستودعات والمكاتب ومباني المرافق", "لوحات MDB وMCC للمناطق الآمنة ولوحات تحكم وكابلات مسلحة"],
              ["المنطقة الحرة في الفجيرة", "التجارة والصناعات الخفيفة والخدمات اللوجستية", "لوحات MDB ولوحات توزيع وتحسين معامل القدرة"],
              ["المحاجر ومواقع الكسارات", "الكسارات والسيور والغرابيل", "مولدات ولوحات AMF ولوحات MCC وكابلات مرنة ومسلحة"],
              ["فنادق ومنتجعات الساحل الشرقي", "الفنادق والفلل والمرافق الترفيهية", "لوحات MDB وSMDB ولوحات الغرف وATS وكابلات LSZH"],
              ["مدينة الفجيرة ودبا", "المباني السكنية والتجارية", "لوحات SMDB ولوحات توزيع وأسلاك المباني ومكونات بديلة"],
            ],
          },
        },
        {
          heading: "منشآت الدعم حول الميناء والمحطات",
          paragraphs: [
            "تُبنى المنشآت التي تدعم عمليات الميناء والمحطات، مثل الورش والمخازن والمكاتب ومباني المرافق، عادةً وفق مواصفات المشغّل وقائمة الموردين المعتمدين لديه. ونطاقنا معدات المناطق الآمنة. أما أي معدات ستُركّب داخل منطقة خطرة مصنفة فيجب أن تكون معتمدة لتلك المنطقة ومجموعة الغاز وفئة الحرارة؛ أرسل التصنيف مع الطلب ونؤكد إمكانية توفير هذه البنود قبل التسعير.",
          ],
        },
        {
          heading: "المحاجر والمواقع التي تتغذى من المولدات",
          bullets: [
            "مولدات بتصنيف رئيسي بقدرة تناسب بدء تشغيل محركات الكسارات والسيور.",
            "لوحات AMF، ولوحات تزامن عندما يعمل أكثر من مولد.",
            "لوحات MCC مع بادئات ناعمة أو محركات متغيرة السرعة للحد من هبوط الجهد عند بدء المحركات الكبيرة.",
            "صناديق وأغطية محمية من الغبار للمواقع المفتوحة.",
            "كابلات مرنة للمعدات المتنقلة وكابلات مسلحة للمسارات الثابتة.",
          ],
          paragraphs: [
            "أرسل قائمة المحركات وطريقة تشغيل الموقع على مدار اليوم، ونحسب قدرة المولد ونصمم التحكم في المحركات معاً، لأن اختيار أحدهما بمعزل عن الآخر سبب شائع لتوقف المولد عند بدء تشغيل الكسارة.",
          ],
        },
        {
          heading: "هواء البحر والرطوبة على الساحل الشرقي",
          paragraphs: [
            "الساحل الشرقي رطب معظم أيام السنة وقريب من المياه المالحة. وتتآكل اللوحات الخارجية ولوحات المولدات وصناديق التوصيل بسرعة إذا لم تُختر الصناديق والتشطيبات ومثبتات الكابلات لهذه البيئة. نسأل أين سيُركّب كل بند، ونختار درجات الحماية والمواد وإجراءات منع التكثف المناسبة، وننبّه إلى أي بند خارجي في جدول الكميات يبدو أنه محدد للاستخدام الداخلي.",
          ],
        },
        {
          heading: "التسليم عبر الجبال",
          paragraphs: [
            "نورّد للفجيرة والساحل الشرقي من الشارقة. وتُذكر مدد التوريد لكل بند في عرض السعر، وتُؤكَّد ترتيبات التسليم، بما فيها الدخول إلى مناطق الموانئ والمحاجر والمواقع النائية، عند تأكيد الطلب. ويتولى الاستشاري والمقاول اعتمادات الجهات المختصة والفحوصات، ونحن نقدم النشرات الفنية والمخططات للمعدات التي نوردها. وللمواقع البعيدة على الساحل الشرقي، نوصي بتجميع البنود في دفعات تسليم أقل عدداً كلما سمح برنامج الموقع بذلك، لتقليل عدد الرحلات وتسهيل الاستلام في الموقع.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مشروع في الفجيرة",
        items: [
          "مواصفات العميل وقائمة الموردين المعتمدين لأعمال الموانئ والمحطات",
          "تصنيف المناطق إذا كانت أي معدات قريبة من مناطق خطرة",
          "قائمة المحركات ونمط التشغيل للمحاجر",
          "المخطط أحادي الخط وجدول الكميات وجداول اللوحات للمباني",
          "موقع المشروع ومتطلبات الدخول",
        ],
      },
      faqs: [
        { q: "هل توردون لمنشآت دعم الموانئ والمحطات؟", a: "نعم، بمعدات المناطق الآمنة وفق مواصفات المشغّل. وتُؤكَّد بنود المناطق الخطرة حسب كل حالة بعد استلام تصنيف المنطقة." },
        { q: "هل يمكنكم توريد مولدات لمحجر في الفجيرة؟", a: "نعم. نسعّر المولدات مع لوحات AMF أو التزامن ولوحات MCC والكابلات، بقدرة تُحسب من قائمة المحركات ونمط التشغيل." },
        { q: "كيف تحمون اللوحات من هواء البحر؟", a: "باختيار درجة حماية مناسبة وتشطيبات أو مواد مقاومة للتآكل وتثبيت صحيح للكابلات وإجراءات لمنع التكثف حسب الموقع. أخبرنا أين سيُركّب كل بند." },
        { q: "هل لديكم مكتب في الفجيرة؟", a: "لا. مكتبنا الوحيد في سيف زون بالشارقة، وتُؤكَّد ترتيبات التسليم للفجيرة والساحل الشرقي في كل عرض سعر." },
      ],
    },
  },
};
