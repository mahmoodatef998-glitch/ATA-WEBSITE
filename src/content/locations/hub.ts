import type { Hub } from "../types";

export const locationsHub: Hub = {
  path: "/locations",
  art: "map",
  content: {
    en: {
      meta: {
        title: "Service Areas: Switchgear and Cable Supply Across the UAE",
        description:
          "ATA supplies LV switchgear, control panels, generators and cables to projects in Sharjah, Dubai, Abu Dhabi, Ajman, RAK, Umm Al Quwain, Fujairah and Al Ain.",
      },
      navLabel: "Service areas",
      h1: "Switchgear and Cable Supply Across the UAE",
      intro:
        "ATA is based in SAIF Zone, Sharjah, and supplies switchgear, control panels, generators and cables to projects in every emirate. Delivery arrangements and lead times are confirmed on each quotation; there are no branch offices.",
      summary: "Where we supply and how delivery is arranged.",
      sections: [
        {
          heading: "One base, projects across the country",
          paragraphs: [
            "Our only office is Saif Suite X4-57 in SAIF Zone, next to Sharjah International Airport. From there we quote and supply contractors, consultants, factories and facility owners across the UAE. The city pages below explain what projects in each area typically need and what to tell us when you ask for a price, so the quotation reflects the site rather than a generic list.",
            "We do not list addresses we do not have. If a page mentions a city, it means we supply projects there, not that we have a branch or store in it.",
          ],
          table: {
            caption: "Typical demand by area",
            head: ["Area", "Common project types", "Points to mention in an RFQ"],
            rows: [
              ["Sharjah", "Factories, warehouses, residential buildings, free-zone units", "Free-zone or industrial-area location, existing board brand"],
              ["Dubai", "Towers, hospitality, fit-outs, data centres, logistics", "Approved-brand list, phasing, site access rules"],
              ["Abu Dhabi", "Industrial zones, oil and gas support, public buildings", "Client specification and approved-vendor list"],
              ["Ajman", "Workshops, factories, residential towers", "Motor list or board schedule, site location"],
              ["Ras Al Khaimah", "Manufacturing, quarries, resorts", "Load list, generator needs for remote sites"],
              ["Umm Al Quwain", "Industrial units, warehouses, coastal housing", "Board schedule, enclosure rating near the sea"],
              ["Fujairah", "Port and terminal support, quarries, east-coast hotels", "Corrosion protection, generator and panel package"],
              ["Al Ain", "Farms, institutions, industrial area units", "Pump and motor list, high ambient temperature"],
            ],
            note: "Indicative. Every project is quoted from its own documents.",
          },
        },
        {
          heading: "How supply and delivery work",
          bullets: [
            "Send the BOQ, SLD or panel schedule and the site location; we reply with a line-by-line quotation.",
            "Lead time is stated per line, and delivery arrangements are agreed when the order is placed.",
            "Sites in free zones, ports and industrial plants often need entry permits or delivery slots; tell us the requirements so they are planned in.",
            "Large orders can be split into phased deliveries that follow the site programme.",
          ],
        },
        {
          heading: "Site conditions change the selection",
          paragraphs: [
            "The same panel can be right for one emirate and wrong for another. Coastal sites in Dubai, Sharjah, Umm Al Quwain and Fujairah see humidity and salt-laden air that attack enclosures and terminals, so finishes and IP ratings matter. Inland sites such as Al Ain and desert locations see higher air and ground temperatures, which reduce the current that breakers and cables can carry. Mountain quarries and remote yards in Ras Al Khaimah and Fujairah often run on generators. Tell us where the equipment will be installed, indoors or outdoors, and we select ratings, enclosures and cable sizes for that location.",
          ],
        },
        {
          heading: "Find your city",
          paragraphs: [
            "Each city page covers the main industrial and free-zone areas, the project types we see most, and the technical points that come up repeatedly in enquiries from that area. If your site is outside the listed cities, send the location with your documents and we confirm supply arrangements in the quotation.",
          ],
        },
        {
          heading: "Approvals and local requirements",
          paragraphs: [
            "Connection approvals, inspections and authority submissions are handled by the consultant and contractor in each emirate. We supply equipment to the approved design and provide datasheets, drawings and other documents for the products we supply, so your submittals are complete. Where a local requirement affects a product choice, the consultant's specification decides it and we quote to that specification.",
          ],
        },
      ],
      faqs: [
        { q: "Where is ATA located?", a: "Saif Suite X4-57, SAIF Zone, Sharjah, P.O. Box 120144. This is our only office; we have no branches in other emirates." },
        { q: "Do you supply projects outside Sharjah?", a: "Yes. We supply projects in all seven emirates. Delivery arrangements and lead times are confirmed on each quotation." },
        { q: "Can you deliver to free zones and port areas?", a: "Yes, subject to the site's access rules. Tell us the location and any permit or delivery-slot requirements when ordering so they are planned in." },
        { q: "Do you handle authority approvals?", a: "No. Approvals are handled by the consultant and contractor. We provide the product documents needed for submittals for the items we supply." },
      ],
    },
    ar: {
      meta: {
        title: "مناطق الخدمة: توريد اللوحات الكهربائية والكابلات في الإمارات",
        description:
          "تورّد ATA لوحات الجهد المنخفض ولوحات التحكم والمولدات والكابلات لمشاريع الشارقة ودبي وأبوظبي وعجمان ورأس الخيمة وأم القيوين والفجيرة والعين.",
      },
      navLabel: "مناطق الخدمة",
      h1: "توريد اللوحات الكهربائية والكابلات في كل الإمارات",
      intro:
        "يقع مقر ATA في المنطقة الحرة لمطار الشارقة الدولي (سيف زون)، وتورّد اللوحات الكهربائية ولوحات التحكم والمولدات والكابلات للمشاريع في كل الإمارات. تُؤكَّد ترتيبات التسليم ومدد التوريد في كل عرض سعر، وليست لدينا فروع.",
      summary: "أين نورّد وكيف يُرتَّب التسليم.",
      sections: [
        {
          heading: "مقر واحد ومشاريع في كل الدولة",
          paragraphs: [
            "مكتبنا الوحيد هو سيف سويت X4-57 في المنطقة الحرة لمطار الشارقة الدولي، بجوار مطار الشارقة الدولي. ومن هناك نسعّر ونورّد للمقاولين والاستشاريين والمصانع وملاك المنشآت في كل أنحاء الإمارات. وتشرح صفحات المدن أدناه ما تحتاجه المشاريع في كل منطقة عادةً، وما الذي تذكره لنا عند طلب السعر، ليعكس عرض السعر ظروف الموقع الفعلية بدلاً من قائمة عامة.",
            "لا ننشر عناوين ليست لدينا. فإذا ذكرت صفحةٌ مدينةً ما، فالمقصود أننا نورّد لمشاريع فيها، لا أن لدينا فرعاً أو مستودعاً هناك.",
          ],
          table: {
            caption: "الطلب المعتاد حسب المنطقة",
            head: ["المنطقة", "أنواع المشاريع الشائعة", "نقاط تذكرها في طلب السعر"],
            rows: [
              ["الشارقة", "المصانع والمستودعات والمباني السكنية ووحدات المناطق الحرة", "الموقع في منطقة حرة أو صناعية وعلامة اللوحة القائمة"],
              ["دبي", "الأبراج والفنادق والتشطيبات ومراكز البيانات والخدمات اللوجستية", "قائمة العلامات المعتمدة والمراحل وقواعد دخول الموقع"],
              ["أبوظبي", "المناطق الصناعية ودعم النفط والغاز والمباني العامة", "مواصفات العميل وقائمة الموردين المعتمدين"],
              ["عجمان", "الورش والمصانع والأبراج السكنية", "قائمة المحركات أو جدول اللوحات وموقع المشروع"],
              ["رأس الخيمة", "التصنيع والمحاجر والمنتجعات", "قائمة الأحمال واحتياجات المولدات للمواقع النائية"],
              ["أم القيوين", "الوحدات الصناعية والمستودعات والمساكن الساحلية", "جدول اللوحات ودرجة حماية الصناديق قرب البحر"],
              ["الفجيرة", "دعم الموانئ والمحطات والمحاجر وفنادق الساحل الشرقي", "الحماية من التآكل وحزمة المولد واللوحات"],
              ["العين", "المزارع والمؤسسات ووحدات المنطقة الصناعية", "قائمة المضخات والمحركات وارتفاع درجة الحرارة المحيطة"],
            ],
            note: "استرشادي. يُسعَّر كل مشروع من مستنداته الخاصة.",
          },
        },
        {
          heading: "كيف يتم التوريد والتسليم",
          bullets: [
            "أرسل جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات مع موقع المشروع، ونرد بعرض سعر مفصّل بنداً بنداً.",
            "تُذكر مدة التوريد لكل بند، ويُتفق على ترتيبات التسليم عند تأكيد الطلب.",
            "كثيراً ما تحتاج المواقع في المناطق الحرة والموانئ والمنشآت الصناعية إلى تصاريح دخول أو مواعيد تسليم محددة؛ أخبرنا بالمتطلبات ليُخطط لها مسبقاً.",
            "يمكن تقسيم الطلبات الكبيرة إلى دفعات تسليم تتبع برنامج الموقع.",
          ],
        },
        {
          heading: "ظروف الموقع تغيّر الاختيار",
          paragraphs: [
            "قد تكون اللوحة نفسها مناسبة في إمارة وغير مناسبة في أخرى. فالمواقع الساحلية في دبي والشارقة وأم القيوين والفجيرة تتعرض للرطوبة والهواء المحمّل بالأملاح الذي يهاجم الصناديق وأطراف التوصيل، لذلك تهم التشطيبات ودرجات الحماية. أما المواقع الداخلية مثل العين والمواقع الصحراوية فتشهد درجات حرارة أعلى للهواء والتربة، وهذا يقلل التيار الذي تستطيع القواطع والكابلات حمله. وكثيراً ما تعمل المحاجر الجبلية والساحات النائية في رأس الخيمة والفجيرة على المولدات. أخبرنا أين ستُركّب المعدات، داخل المبنى أو خارجه، ونختار القيم والصناديق ومقاسات الكابلات المناسبة لذلك الموقع.",
          ],
        },
        {
          heading: "اختر مدينتك",
          paragraphs: [
            "لكل مدينة صفحة توضح المناطق الصناعية والحرة الرئيسية فيها، وأنواع المشاريع الشائعة، والنقاط الفنية التي تتكرر في طلبات الأسعار من تلك المنطقة. وإذا كان موقعك خارج المدن المذكورة، فأرسل الموقع مع المستندات ونؤكد ترتيبات التوريد في عرض السعر.",
          ],
        },
        {
          heading: "الاعتمادات والمتطلبات المحلية",
          paragraphs: [
            "يتولى الاستشاري والمقاول في كل إمارة اعتمادات التوصيل والفحوصات والتقديم للجهات المختصة. ونحن نورّد المعدات وفق التصميم المعتمد، ونقدم النشرات الفنية والمخططات وغيرها من المستندات للمنتجات التي نوردها، لتكتمل مستندات الاعتماد لديك. وعندما يؤثر متطلب محلي في اختيار منتج ما، فإن مواصفات الاستشاري هي التي تحسمه، ونسعّر وفقها. وإذا كان لديك سؤال عن متطلب محدد في إمارتك، فأرسله مع الطلب لنوضح ما يخص المنتجات التي نوردها.",
          ],
        },
      ],
      faqs: [
        { q: "أين تقع ATA؟", a: "سيف سويت X4-57، المنطقة الحرة لمطار الشارقة الدولي، الشارقة، ص.ب 120144. هذا مكتبنا الوحيد، وليست لدينا فروع في الإمارات الأخرى." },
        { q: "هل توردون لمشاريع خارج الشارقة؟", a: "نعم. نورّد للمشاريع في الإمارات السبع كلها، وتُؤكَّد ترتيبات التسليم ومدد التوريد في كل عرض سعر." },
        { q: "هل يمكنكم التسليم في المناطق الحرة ومناطق الموانئ؟", a: "نعم، وفق قواعد الدخول في الموقع. أخبرنا بالموقع وأي متطلبات للتصاريح أو مواعيد التسليم عند الطلب ليُخطط لها مسبقاً." },
        { q: "هل تتولون اعتمادات الجهات المختصة؟", a: "لا. يتولى الاستشاري والمقاول الاعتمادات، ونحن نقدم مستندات المنتجات اللازمة لملفات الاعتماد للبنود التي نوردها." },
      ],
    },
  },
};
