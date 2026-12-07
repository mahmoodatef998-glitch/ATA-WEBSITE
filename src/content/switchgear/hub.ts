import type { Hub } from "../types";

export const switchgearHub: Hub = {
  path: "/switchgear",
  art: "panel",
  content: {
    en: {
      meta: {
        title: "LV Switchgear & Electrical Panels Supplier in UAE",
        description:
          "Design and supply of LV switchgear in the UAE: MDB, SMDB, distribution boards, MCC, ATS, AMF, synchronizing and capacitor bank panels built to your SLD.",
      },
      navLabel: "Switchgear & panels",
      h1: "LV Switchgear & Electrical Panels in the UAE",
      intro:
        "ATA designs and supplies low-voltage switchgear and control panels for UAE buildings, factories and infrastructure, from the main distribution board down to the final DB, built around your single-line diagram, BOQ and approved brands.",
      summary: "MDB, SMDB, DB, MCC, ATS, AMF, synchronizing and APFC panels to your SLD.",
      sections: [
        {
          heading: "Panel types we design and supply",
          paragraphs: [
            "A typical UAE building has a chain of boards: the main distribution board (MDB) takes power from the transformer, sub-main boards (SMDBs) feed each floor or plant room, and final distribution boards (DBs) serve lighting and small power. Motors, generators and power factor correction each need their own panel type. The table shows where each one sits and the rating range it usually covers.",
          ],
          table: {
            caption: "LV panel types and their role",
            head: ["Panel", "Role in the network", "Typical rating"],
            rows: [
              ["MDB", "Main board fed from the transformer or utility intake", "800–6300 A"],
              ["SMDB", "Sub-main board feeding floors, plant rooms or tenants", "100–800 A"],
              ["DB (final distribution)", "Lighting, sockets and small power circuits", "32–250 A"],
              ["MCC", "Starters and drives for pumps, fans and HVAC plant", "Per motor schedule"],
              ["Control panel", "PLC or relay logic, BMS and SCADA interface", "Per I/O list"],
              ["ATS / AMF panel", "Changeover between mains and generator", "63–4000 A"],
              ["Synchronizing panel", "Paralleling generators, with or without mains", "Per generator set"],
              ["Capacitor bank (APFC)", "Automatic power factor correction", "50–600 kVAr"],
            ],
            note: "Ranges are indicative. The final rating always comes from your load schedule and fault study.",
          },
        },
        {
          heading: "Forms of internal separation (Form 1 to Form 4)",
          paragraphs: [
            "IEC 61439-2 defines how the inside of a panel is divided by barriers or partitions. Higher forms let you work on one outgoing feeder while the rest of the board stays live, at the cost of a larger and more expensive enclosure. Consultants in the UAE commonly specify Form 3b or Form 4 for main boards and Form 2 or Form 3 for sub-main boards, but your specification decides.",
          ],
          table: {
            caption: "Forms of separation in plain terms",
            head: ["Form", "What is separated"],
            rows: [
              ["Form 1", "No internal separation"],
              ["Form 2a / 2b", "Busbars separated from functional units; terminals with the busbars (2a) or separated from them (2b)"],
              ["Form 3a / 3b", "As Form 2, plus functional units separated from each other; terminals with the busbars (3a) or separated (3b)"],
              ["Form 4a / 4b", "As Form 3, plus terminals of each unit separated from each other; terminals inside their unit (4a) or in a separate compartment (4b)"],
            ],
          },
        },
        {
          heading: "Ratings that drive the design",
          bullets: [
            "Rated current of the incomer and main busbar, taken from the load schedule with diversity.",
            "Short-time withstand current (Icw), for example 50 kA for 1 s, matched to the prospective fault level at the board.",
            "Ingress protection to IEC 60529: indoor electrical rooms often use IP42, dusty plant rooms IP54 and outdoor kiosks IP55 or higher.",
            "Ambient temperature. UAE plant rooms can run at 40–50 °C, so busbar and breaker ratings are derated and ventilation is checked.",
            "Neutral sizing. LED lighting and drives create harmonics, so a full-size or oversized neutral is often specified.",
            "Supply system: 400/230 V, 50 Hz, three-phase four-wire, usually TN-S.",
          ],
        },
        {
          heading: "Standards consultants specify",
          paragraphs: [
            "Most UAE specifications call for assemblies to IEC 61439-1 and IEC 61439-2, with distribution boards for ordinary persons under IEC 61439-3. Breakers, contactors and relays follow the IEC 60947 series, enclosures are rated to IEC 60529 for ingress and IEC 62262 for impact. Local utility requirements, for example DEWA in Dubai or SEWA in Sharjah, also apply to incomers and metering. Your consultant's specification sets which clauses apply, and our technical submittal answers them line by line.",
          ],
        },
        {
          heading: "How a panel order runs",
          bullets: [
            "Review: we read the SLD, BOQ and specification and list any gaps or conflicts.",
            "Technical submittal: general arrangement drawing, SLD, component datasheets and a compliance statement.",
            "Approval: we revise the submittal until the consultant approves it.",
            "Build and inspection: the panel is built to the approved drawing and inspected before dispatch, witnessed if your specification requires it.",
            "Delivery and support: delivery to site anywhere in the UAE and technical support during installation and commissioning.",
          ],
        },
        {
          heading: "Brands we supply",
          paragraphs: [
            "We select breakers, contactors, relays, meters and enclosures from the brands named in your specification or approved vendor list, including Schneider Electric, ABB, Eaton, LS, Legrand and EKF. If a project has no brand preference, we propose options and explain the difference in ratings, availability and cost.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a switchgear quotation",
        items: [
          "Single-line diagram (SLD) with incomer and feeder ratings",
          "BOQ or panel schedule with quantities",
          "Specification or the relevant sections, plus the approved vendor list",
          "Fault level, form of separation and IP rating if already decided",
          "Site location and the date you need the submittal",
        ],
      },
      faqs: [
        {
          q: "What is the difference between an MDB, an SMDB and a DB?",
          a: "The MDB is the main board fed from the transformer and protects the large outgoing feeders. Each SMDB is fed from the MDB and serves an area such as a floor or plant room. DBs are the final boards that feed lighting, sockets and small power circuits.",
        },
        {
          q: "Which form of separation do I need?",
          a: "It depends on how much of the board must stay live during maintenance. Form 1 or 2 suits small boards; main boards in UAE buildings are usually specified as Form 3b or Form 4. Follow your consultant's specification, and ask us if it is not stated.",
        },
        {
          q: "Can you match the brands approved by our consultant?",
          a: "Yes. We build the component selection around the approved vendor list, for example Schneider Electric, ABB, Eaton, LS, Legrand or EKF, and submit datasheets with the technical submittal.",
        },
        {
          q: "What IP rating do outdoor panels need in the UAE?",
          a: "Outdoor panels are usually specified at IP54 or higher, often IP55 or IP65, with a sun canopy, anti-condensation heater and ventilation sized for high ambient temperatures. The specification sets the final value.",
        },
        {
          q: "What do you need to prepare a quotation?",
          a: "The SLD, BOQ or panel schedule and the specification are enough to start. If you only have a load list, we can propose a configuration and confirm it with you first.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات توزيع كهرباء الإمارات: تصميم وتوريد لوحات الجهد المنخفض",
        description:
          "تصميم وتوريد لوحات الجهد المنخفض في الإمارات: لوحات MDB وSMDB ولوحات التوزيع النهائية وMCC وATS وAMF ولوحات التزامن والمكثفات وفق المخطط أحادي الخط لمشروعك.",
      },
      navLabel: "اللوحات الكهربائية",
      h1: "لوحات توزيع الكهرباء ولوحات التحكم في الإمارات",
      intro:
        "تصمم ATA وتورّد لوحات الجهد المنخفض ولوحات التحكم للمباني والمصانع ومشاريع البنية التحتية في الإمارات، من لوحة التوزيع الرئيسية حتى لوحة التوزيع النهائية، وفق المخطط أحادي الخط وجدول الكميات والعلامات التجارية المعتمدة في مشروعك.",
      summary: "لوحات MDB وSMDB وDB وMCC وATS وAMF والتزامن والمكثفات وفق مخططك.",
      sections: [
        {
          heading: "أنواع اللوحات التي نصممها ونوردها",
          paragraphs: [
            "يحتوي المبنى النموذجي في الإمارات على سلسلة من اللوحات: لوحة التوزيع الرئيسية (MDB) تستقبل التغذية من المحول، ثم لوحات التوزيع الفرعية (SMDB) تغذي كل طابق أو غرفة معدات، ثم لوحات التوزيع النهائية (DB) التي تخدم الإنارة والمقابس والأحمال الصغيرة. أما المحركات والمولدات وتحسين معامل القدرة فلكل منها نوع خاص من اللوحات. يوضح الجدول موقع كل لوحة ونطاق التيار المعتاد لها.",
          ],
          table: {
            caption: "أنواع لوحات الجهد المنخفض ودور كل منها",
            head: ["اللوحة", "دورها في الشبكة", "التيار المعتاد"],
            rows: [
              ["MDB", "اللوحة الرئيسية المغذاة من المحول أو من مدخل الهيئة", "800–6300 أمبير"],
              ["SMDB", "لوحة فرعية تغذي الطوابق أو غرف المعدات أو المستأجرين", "100–800 أمبير"],
              ["DB لوحة توزيع نهائية", "دوائر الإنارة والمقابس والأحمال الصغيرة", "32–250 أمبير"],
              ["MCC", "بادئات ومغيرات سرعة للمضخات والمراوح والتكييف", "حسب جدول المحركات"],
              ["لوحة تحكم", "منطق PLC أو مرحلات وربط مع BMS وSCADA", "حسب قائمة المداخل والمخارج"],
              ["لوحة ATS / AMF", "التحويل بين الكهرباء العمومية والمولد", "63–4000 أمبير"],
              ["لوحة تزامن", "تشغيل المولدات على التوازي مع أو بدون الشبكة", "حسب مجموعة المولدات"],
              ["لوحة مكثفات APFC", "تحسين معامل القدرة تلقائياً", "50–600 كيلوفار"],
            ],
            note: "النطاقات استرشادية. القيمة النهائية تأتي دائماً من جدول الأحمال ودراسة تيار القصر.",
          },
        },
        {
          heading: "أشكال الفصل الداخلي من Form 1 إلى Form 4",
          paragraphs: [
            "تحدد المواصفة IEC 61439-2 طريقة تقسيم داخل اللوحة بحواجز أو فواصل. كلما ارتفع رقم الشكل أمكنك العمل على مخرج واحد بينما تبقى بقية اللوحة موصولة بالكهرباء، لكن ذلك يعني هيكلاً أكبر وتكلفة أعلى. في الإمارات يحدد الاستشاريون عادة Form 3b أو Form 4 للوحات الرئيسية، وForm 2 أو Form 3 للوحات الفرعية، والمرجع النهائي هو مواصفة مشروعك.",
          ],
          table: {
            caption: "أشكال الفصل بلغة مبسطة",
            head: ["الشكل", "ما الذي يتم فصله"],
            rows: [
              ["Form 1", "لا يوجد فصل داخلي"],
              ["Form 2a / 2b", "فصل القضبان الرئيسية عن الوحدات الوظيفية، والأطراف مع القضبان (2a) أو مفصولة عنها (2b)"],
              ["Form 3a / 3b", "مثل Form 2 مع فصل الوحدات الوظيفية عن بعضها، والأطراف مع القضبان (3a) أو مفصولة (3b)"],
              ["Form 4a / 4b", "مثل Form 3 مع فصل أطراف كل وحدة عن الأخرى، داخل وحدتها (4a) أو في حجرة مستقلة (4b)"],
            ],
          },
        },
        {
          heading: "القيم التي تحدد التصميم",
          bullets: [
            "التيار المقنن للقاطع الرئيسي والقضبان، ويؤخذ من جدول الأحمال مع معامل التباين.",
            "تيار التحمل قصير الأمد (Icw) مثل 50 كيلوأمبير لمدة ثانية، بما يطابق تيار القصر المتوقع عند اللوحة.",
            "درجة الحماية وفق IEC 60529: غرف الكهرباء الداخلية غالباً IP42، وغرف المعدات المغبرة IP54، والأكشاك الخارجية IP55 أو أعلى.",
            "درجة الحرارة المحيطة. قد تصل غرف المعدات في الإمارات إلى 40–50 درجة مئوية، لذا تُخفَّض قيم القضبان والقواطع ويُراجع التهوية.",
            "مقطع موصل التعادل. الإنارة LED ومغيرات السرعة تولد توافقيات، لذا يُطلب غالباً تعادل كامل المقطع أو أكبر.",
            "نظام التغذية: 400/230 فولت، 50 هرتز، ثلاثي الطور بأربعة أسلاك، وغالباً نظام تأريض TN-S.",
          ],
        },
        {
          heading: "المواصفات التي يطلبها الاستشاريون",
          paragraphs: [
            "تطلب معظم المواصفات في الإمارات أن تكون اللوحات وفق IEC 61439-1 وIEC 61439-2، ولوحات التوزيع التي يستخدمها غير المختصين وفق IEC 61439-3. أما القواطع والكونتاكتورات والمرحلات فتتبع سلسلة IEC 60947، وتُصنَّف الهياكل وفق IEC 60529 للحماية من الغبار والماء وIEC 62262 لمقاومة الصدمات. كما تنطبق متطلبات هيئة الكهرباء المحلية على المداخل والعدادات، مثل هيئة كهرباء ومياه دبي في دبي أو هيئة كهرباء ومياه وغاز الشارقة في الشارقة. مواصفة الاستشاري هي التي تحدد البنود المطلوبة، ونرد عليها بنداً بنداً في الملف الفني.",
          ],
        },
        {
          heading: "مراحل طلب اللوحة",
          bullets: [
            "المراجعة: نقرأ المخطط وجدول الكميات والمواصفة ونوضح أي نقص أو تعارض.",
            "الملف الفني: رسم الترتيب العام والمخطط أحادي الخط وكتالوجات المكونات وبيان المطابقة.",
            "الاعتماد: نعدّل الملف حتى يعتمده الاستشاري.",
            "التنفيذ والفحص: تُنفّذ اللوحة وفق الرسم المعتمد وتُفحص قبل الشحن، وبحضورك إذا طلبت المواصفة ذلك.",
            "التسليم والدعم: التوصيل إلى الموقع في أي إمارة ودعم فني أثناء التركيب والتشغيل.",
          ],
        },
        {
          heading: "علامات تجارية نوردها",
          paragraphs: [
            "نختار القواطع والكونتاكتورات والمرحلات والعدادات والهياكل من العلامات المذكورة في مواصفتك أو قائمة الموردين المعتمدين، ومنها Schneider Electric وABB وEaton وLS وLegrand وEKF. وإذا لم يحدد المشروع علامة معينة نقترح بدائل ونشرح الفرق في القيم والتوفر والتكلفة.",
          ],
        },
      ],
      rfq: {
        heading: "ما الذي ترسله لعرض سعر لوحة كهربائية",
        items: [
          "المخطط أحادي الخط (SLD) مع قيم القاطع الرئيسي والمخارج",
          "جدول الكميات أو جدول اللوحات مع الأعداد",
          "المواصفة أو الأجزاء المتعلقة بها وقائمة الموردين المعتمدين",
          "مستوى تيار القصر وشكل الفصل ودرجة الحماية إن كانت محددة",
          "موقع المشروع والموعد المطلوب لتقديم الملف الفني",
        ],
      },
      faqs: [
        {
          q: "ما الفرق بين لوحة MDB ولوحة SMDB ولوحة DB؟",
          a: "لوحة MDB هي اللوحة الرئيسية المغذاة من المحول وتحمي المخارج الكبيرة. كل لوحة SMDB تتغذى من MDB وتخدم منطقة مثل طابق أو غرفة معدات. أما لوحات DB فهي اللوحات النهائية التي تغذي الإنارة والمقابس والأحمال الصغيرة.",
        },
        {
          q: "ما شكل الفصل الداخلي الذي أحتاجه؟",
          a: "يعتمد على الجزء الذي يجب أن يبقى موصولاً أثناء الصيانة. يناسب Form 1 أو Form 2 اللوحات الصغيرة، أما اللوحات الرئيسية في مباني الإمارات فتُحدد غالباً Form 3b أو Form 4. اتبع مواصفة الاستشاري، واسألنا إن لم تكن محددة.",
        },
        {
          q: "هل يمكنكم الالتزام بالعلامات التجارية المعتمدة من الاستشاري؟",
          a: "نعم. نبني اختيار المكونات على قائمة الموردين المعتمدين، مثل Schneider Electric أو ABB أو Eaton أو LS أو Legrand أو EKF، ونرفق الكتالوجات مع الملف الفني.",
        },
        {
          q: "ما درجة الحماية المطلوبة للوحات الخارجية في الإمارات؟",
          a: "تُحدد اللوحات الخارجية عادة بدرجة IP54 أو أعلى، وغالباً IP55 أو IP65، مع مظلة شمسية وسخان لمنع التكثف وتهوية مناسبة لدرجات الحرارة العالية. المواصفة هي التي تحدد القيمة النهائية.",
        },
        {
          q: "ما الذي تحتاجونه لإعداد عرض السعر؟",
          a: "يكفي المخطط أحادي الخط وجدول الكميات أو جدول اللوحات والمواصفة للبدء. وإذا كان لديك جدول أحمال فقط، نقترح ترتيباً للوحة ونؤكده معك أولاً.",
        },
      ],
    },
  },
};
