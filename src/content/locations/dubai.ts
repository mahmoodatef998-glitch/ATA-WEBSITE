import type { TopicEntry } from "../types";

export const dubai: TopicEntry = {
  slug: "dubai",
  art: "map",
  brands: [],
  siblings: ["sharjah", "abu-dhabi", "ajman"],
  related: ["/switchgear/mdb", "/switchgear/smdb", "/cables/fire-resistant-lszh-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supplier in Dubai, UAE",
        description:
          "ATA supplies MDBs, SMDBs, DBs, ATS panels, generators and cables to towers, hotels, fit-outs, data centres and logistics sites across Dubai from Sharjah.",
      },
      navLabel: "Dubai",
      h1: "Switchgear and Cable Supplier in Dubai",
      intro:
        "ATA supplies LV switchgear, changeover panels, generators and cables to contractors and owners in Dubai, from tower and hotel packages to fit-outs, data rooms and logistics warehouses, quoted from your BOQ and SLD and delivered from our base in SAIF Zone, Sharjah.",
      summary: "Towers, hospitality, fit-outs, data centres and logistics.",
      sections: [
        {
          heading: "What Dubai projects usually need",
          paragraphs: [
            "Dubai's project mix leans towards high-rise residential and commercial buildings, hotels, retail and office fit-outs, and a growing number of data and logistics facilities. These projects are usually consultant-led, with detailed specifications, approved-brand lists and tight programmes. Our quotations follow that structure: every BOQ line priced, the specified brand quoted, approved alternatives shown side by side, and lead times stated per line.",
          ],
          table: {
            caption: "Areas of Dubai and the work we typically see there",
            head: ["Area", "Typical sites", "Typical requests"],
            rows: [
              ["Business Bay, Downtown, Marina and other high-rise districts", "Towers and mixed-use buildings", "MDBs, floor SMDBs, tenant DBs, life-safety ATS, fire-resistant cables"],
              ["Jebel Ali Free Zone and Dubai South", "Warehouses, logistics hubs, light industry", "MDBs, MCCs for conveyors and HVAC, armoured cables"],
              ["Al Quoz, Al Qusais and Ras Al Khor industrial areas", "Workshops, small factories, showrooms", "DBs, MCCs, replacement breakers and contactors"],
              ["Dubai Investments Park and Dubai Industrial City", "Factories and process plants", "MCCs, VFD panels, APFC, control panels"],
              ["Hotels and resorts across the city", "Guest rooms, kitchens, central plant", "Guest-room DBs, kitchen panels, generator changeover"],
            ],
          },
        },
        {
          heading: "Fit-outs and tenant works",
          paragraphs: [
            "Office, retail and restaurant fit-outs in Dubai often run on short programmes inside buildings that are already occupied. The tenant DB must fit the space the landlord allows, connect to the landlord's sub-main and meet the building's own specification as well as the fit-out consultant's. Send the landlord's requirements together with your design and we will quote a board that satisfies both, with the outgoing ways, RCD protection and metering the drawings show.",
          ],
        },
        {
          heading: "High-rise packages",
          bullets: [
            "Typical-floor boards are quoted once and multiplied, with non-typical floors priced separately.",
            "Life-safety changeover panels and fire-resistant cables are checked against the fire strategy.",
            "Busbar and cable risers are checked for the final design load, not only the first phase.",
            "Deliveries can follow the floor sequence so material arrives as each level is ready.",
          ],
        },
        {
          heading: "District cooling and building services",
          paragraphs: [
            "Many Dubai developments take chilled water from a district cooling network instead of running their own chillers. That changes the building's electrical load profile: fewer large chiller feeders, but pumps, heat exchangers and air handling units that still need MCCs, drives and control panels. Where a building does run its own plant, chiller feeders and their starters become the largest items in the MDB. We quote either case from the mechanical load list.",
          ],
        },
        {
          heading: "Data rooms and logistics",
          paragraphs: [
            "Data rooms, server halls and automated warehouses need clean, resilient supply: dual feeds, changeover panels, power factor correction that tolerates harmonics, and generators sized for the critical load. We supply the LV switchgear, generators and cables up to the UPS input, and the boards for cooling and building services around them.",
          ],
        },
        {
          heading: "Delivery and approvals in Dubai",
          paragraphs: [
            "We deliver to Dubai sites from Sharjah. Lead time is stated per line in the quotation and delivery arrangements, including site access, permits and delivery slots, are agreed when the order is placed. Authority approvals and inspections are handled by the consultant and contractor; we provide the product documents needed for submittals.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Dubai project",
        items: [
          "BOQ, SLD and panel schedules",
          "Approved-brand list and specification sections",
          "Landlord requirements for fit-out work",
          "Site location and access or delivery-slot rules",
          "Programme or phasing dates",
        ],
      },
      faqs: [
        { q: "Do you have an office in Dubai?", a: "No. Our only office is in SAIF Zone, Sharjah. We supply Dubai projects from there, with delivery arrangements confirmed on each quotation." },
        { q: "Can you work to a Dubai consultant's approved-brand list?", a: "Yes. Send the list with the BOQ and we quote within it, offering listed alternatives where an item has a long lead time." },
        { q: "Do you supply fit-out DBs to landlord requirements?", a: "Yes. Send the landlord's technical requirements and the fit-out design; we quote a board that meets both." },
        { q: "Can you deliver to sites with delivery slots or permits?", a: "Yes. Tell us the access rules when ordering and we plan the delivery around them." },
      ],
    },
    ar: {
      meta: {
        title: "مورد لوحات كهربائية وكابلات في دبي، الإمارات",
        description:
          "تورّد ATA لوحات MDB وSMDB ولوحات التوزيع وATS والمولدات والكابلات للأبراج والفنادق والتشطيبات ومراكز البيانات والمواقع اللوجستية في دبي.",
      },
      navLabel: "دبي",
      h1: "مورد اللوحات الكهربائية والكابلات في دبي",
      intro:
        "تورّد ATA لوحات الجهد المنخفض ولوحات التحويل والمولدات والكابلات للمقاولين والملاك في دبي، من حزم الأبراج والفنادق إلى التشطيبات وغرف البيانات والمستودعات اللوجستية، وتسعّرها من جدول الكميات والمخطط أحادي الخط، وتورّدها من مقرنا في سيف زون بالشارقة.",
      summary: "الأبراج والضيافة والتشطيبات ومراكز البيانات والخدمات اللوجستية.",
      sections: [
        {
          heading: "ما تحتاجه مشاريع دبي عادةً",
          paragraphs: [
            "يميل مزيج المشاريع في دبي إلى المباني السكنية والتجارية الشاهقة والفنادق وتشطيبات المحلات والمكاتب، وعدد متزايد من منشآت البيانات والخدمات اللوجستية. وتقود هذه المشاريع عادةً مكاتب استشارية بمواصفات تفصيلية وقوائم علامات معتمدة وبرامج زمنية ضيقة. وتتبع عروض أسعارنا هذا الهيكل: تسعير كل بنود جدول الكميات، وتسعير العلامة المحددة، وعرض البدائل المعتمدة جنباً إلى جنب، وذكر مدة التوريد لكل بند.",
          ],
          table: {
            caption: "مناطق دبي والأعمال التي نراها فيها عادةً",
            head: ["المنطقة", "المواقع المعتادة", "الطلبات المعتادة"],
            rows: [
              ["الخليج التجاري ووسط المدينة والمرسى ومناطق الأبراج الأخرى", "الأبراج والمباني متعددة الاستخدام", "لوحات MDB ولوحات الطوابق ولوحات المستأجرين وATS لأحمال السلامة وكابلات مقاومة للحريق"],
              ["المنطقة الحرة لجبل علي ودبي الجنوب", "المستودعات والمراكز اللوجستية والصناعات الخفيفة", "لوحات MDB ولوحات MCC للسيور والتكييف وكابلات مسلحة"],
              ["المناطق الصناعية في القوز والقصيص ورأس الخور", "الورش والمصانع الصغيرة وصالات العرض", "لوحات توزيع ولوحات MCC وقواطع وكونتاكتورات بديلة"],
              ["مجمع دبي للاستثمار ومدينة دبي الصناعية", "المصانع ومحطات المعالجة", "لوحات MCC وVFD وتحسين معامل القدرة ولوحات تحكم"],
              ["الفنادق والمنتجعات في أنحاء المدينة", "غرف النزلاء والمطابخ والمحطة المركزية", "لوحات الغرف ولوحات المطابخ وتحويل المولدات"],
            ],
          },
        },
        {
          heading: "التشطيبات وأعمال المستأجرين",
          paragraphs: [
            "كثيراً ما تُنفذ تشطيبات المكاتب والمحلات والمطاعم في دبي ببرامج قصيرة داخل مبانٍ مشغولة. ويجب أن تناسب لوحة المستأجر المساحة التي يسمح بها المالك، وأن تتصل باللوحة الفرعية للمالك، وأن تلبي مواصفات المبنى ومواصفات استشاري التشطيبات معاً. أرسل متطلبات المالك مع تصميمك، وسنسعّر لوحة تلبي الطرفين، بالمخارج والحماية بأجهزة التيار المتبقي والقياس الموضحة في المخططات.",
          ],
        },
        {
          heading: "حزم الأبراج الشاهقة",
          bullets: [
            "تُسعّر لوحات الطابق النموذجي مرة واحدة وتُضرب في عدد الطوابق، وتُسعّر الطوابق غير النموذجية على حدة.",
            "تُراجع لوحات تحويل أحمال السلامة والكابلات المقاومة للحريق مقابل استراتيجية الحريق.",
            "تُراجع صواعد القضبان والكابلات للحمل التصميمي النهائي، لا للمرحلة الأولى فقط.",
            "يمكن أن يتبع التسليم تسلسل الطوابق لتصل المواد عند جاهزية كل طابق.",
          ],
        },
        {
          heading: "التبريد المركزي وخدمات المبنى",
          paragraphs: [
            "تحصل مشاريع كثيرة في دبي على المياه المبردة من شبكة تبريد مركزي بدلاً من تشغيل مبرداتها الخاصة. وهذا يغيّر شكل الحمل الكهربائي للمبنى: مغذيات مبردات كبيرة أقل، لكن تبقى المضخات والمبادلات الحرارية ووحدات مناولة الهواء التي تحتاج إلى لوحات MCC ومحركات متغيرة السرعة ولوحات تحكم. وعندما يشغّل المبنى محطته الخاصة تصبح مغذيات المبردات وبادئاتها أكبر بنود اللوحة الرئيسية. ونسعّر الحالتين من قائمة الأحمال الميكانيكية.",
          ],
        },
        {
          heading: "غرف البيانات والخدمات اللوجستية",
          paragraphs: [
            "تحتاج غرف البيانات وقاعات الخوادم والمستودعات المؤتمتة إلى تغذية نظيفة ومرنة: تغذية مزدوجة ولوحات تحويل وتحسين لمعامل القدرة يتحمل التوافقيات ومولدات بقدرة تناسب الحمل الحرج. ونورّد لوحات الجهد المنخفض والمولدات والكابلات حتى مدخل UPS، إضافة إلى لوحات التبريد وخدمات المبنى المحيطة بها.",
          ],
        },
        {
          heading: "التسليم والاعتمادات في دبي",
          paragraphs: [
            "نسلّم لمواقع دبي من الشارقة. تُذكر مدة التوريد لكل بند في عرض السعر، ويُتفق على ترتيبات التسليم، بما فيها دخول الموقع والتصاريح ومواعيد التسليم، عند تأكيد الطلب. ويتولى الاستشاري والمقاول اعتمادات الجهات المختصة والفحوصات، ونحن نقدم مستندات المنتجات اللازمة لملفات الاعتماد.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مشروع في دبي",
        items: [
          "جدول الكميات والمخطط أحادي الخط وجداول اللوحات",
          "قائمة العلامات المعتمدة وأقسام المواصفات",
          "متطلبات المالك في أعمال التشطيبات",
          "موقع المشروع وقواعد الدخول أو مواعيد التسليم",
          "البرنامج الزمني أو تواريخ المراحل",
        ],
      },
      faqs: [
        { q: "هل لديكم مكتب في دبي؟", a: "لا. مكتبنا الوحيد في سيف زون بالشارقة، ومنه نورّد لمشاريع دبي، وتُؤكَّد ترتيبات التسليم في كل عرض سعر." },
        { q: "هل يمكنكم العمل وفق قائمة العلامات المعتمدة لدى استشاري في دبي؟", a: "نعم. أرسل القائمة مع جدول الكميات ونسعّر ضمنها، ونقترح بدائل من القائمة نفسها عندما يكون أحد البنود طويل التوريد." },
        { q: "هل توردون لوحات التشطيبات وفق متطلبات المالك؟", a: "نعم. أرسل المتطلبات الفنية للمالك وتصميم التشطيبات، ونسعّر لوحة تلبي الاثنين." },
        { q: "هل يمكنكم التسليم لمواقع تتطلب مواعيد تسليم أو تصاريح؟", a: "نعم. أخبرنا بقواعد الدخول عند الطلب ونخطط التسليم وفقها." },
      ],
    },
  },
};
