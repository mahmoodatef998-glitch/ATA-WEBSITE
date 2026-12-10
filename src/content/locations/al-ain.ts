import type { TopicEntry } from "../types";

export const alAin: TopicEntry = {
  slug: "al-ain",
  art: "map",
  brands: [],
  siblings: ["abu-dhabi", "dubai", "fujairah"],
  related: ["/switchgear/control-panels", "/switchgear/mcc", "/generators", "/cables/armoured-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supplier in Al Ain, UAE",
        description:
          "ATA supplies pump and control panels, MCCs, distribution boards, generators and cables for farms, institutions and industrial units in Al Ain's inland heat.",
      },
      navLabel: "Al Ain",
      h1: "Switchgear and Cable Supplier in Al Ain",
      intro:
        "ATA supplies pump and control panels, motor control, distribution boards, generators and cables to farms, institutions, residential projects and industrial units in Al Ain, selected for the high inland temperatures and quoted from your load list.",
      summary: "Farms, institutions and industrial units in inland heat.",
      sections: [
        {
          heading: "What Al Ain projects usually need",
          paragraphs: [
            "Al Ain sits inland in the Abu Dhabi emirate, with a mix of agriculture on its outskirts, large institutions such as universities and hospitals, residential communities and an established industrial area. Its climate is drier and, in summer, hotter than the coast. That heat affects every electrical decision, from the size of a cable to the rating of a breaker and the ventilation of a panel.",
          ],
          table: {
            caption: "Al Ain sites and the work we typically see there",
            head: ["Site type", "Typical loads", "Typical requests"],
            rows: [
              ["Farms and agricultural estates", "Borehole and irrigation pumps, cold rooms, sheds", "Pump control panels, generators with AMF panels, armoured cables"],
              ["Universities, schools and hospitals", "HVAC, lighting, labs, life safety", "MDBs, SMDBs, ATS panels, fire-resistant and LSZH cables"],
              ["Industrial area units", "Workshops, small factories, storage", "MCCs, DBs, replacement breakers and contactors"],
              ["Residential communities and villas", "Cooling, lighting, pools", "Villa DBs, SMDBs, building wires"],
            ],
          },
        },
        {
          heading: "Pumps and farm supply",
          paragraphs: [
            "Farm and estate projects revolve around pumps: borehole pumps, irrigation pumps and transfer pumps, often far from the main building and sometimes on generator power. Pump control panels need the right starter for the motor size, protection against dry running and phase failure where the pump maker recommends it, and controls that suit the way the water system is run, whether by float switch, pressure switch, timer or remote signal. Send the pump list and how each pump is controlled, and we quote panels that match. If pumps are far from the main board, send the cable lengths, because voltage drop over long runs can stop a motor from starting.",
          ],
        },
        {
          heading: "Designing for inland heat",
          bullets: [
            "Cable sizes are checked with derating for high air and ground temperatures, not only for current.",
            "Breakers and contactors in outdoor or unventilated panels are selected with temperature derating in mind.",
            "Outdoor panels get ventilation, sun shields or cooling where the internal temperature would otherwise be too high.",
            "Generators are sized with the site temperature in mind, because output falls as the air gets hotter.",
          ],
          paragraphs: [
            "Our cable size calculator includes ambient temperature and grouping, and can give a first estimate before you send the full schedule.",
          ],
        },
        {
          heading: "Institutions and public buildings",
          paragraphs: [
            "Universities, hospitals and schools in Al Ain are consultant-led projects with detailed specifications. We quote the full LV package from the SLD and BOQ, keep each protection chain within one brand family where the specification asks for it, and check life-safety circuits against the fire strategy. Phased deliveries can follow the building programme.",
          ],
        },
        {
          heading: "Delivery and documents",
          paragraphs: [
            "We supply Al Ain projects from our office in SAIF Zone, Sharjah. Lead time is stated per line in the quotation and delivery arrangements, including access to farms and remote sites, are agreed when the order is placed. Connection approvals and inspections are handled by the consultant and contractor; we provide datasheets and drawings for the equipment we supply.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an Al Ain project",
        items: [
          "Pump or motor list with kW, voltage and control method",
          "SLD, BOQ or board schedule",
          "Site location, panel locations (indoor or outdoor) and cable routes",
          "Load list for generator sizing on off-grid or backup sites",
          "Approved-brand list for consultant-led projects",
        ],
      },
      faqs: [
        { q: "Do you supply pump control panels for farms?", a: "Yes. Send the pump list with kW ratings and the control method, and we quote panels with the starters, protection and controls each pump needs." },
        { q: "How does Al Ain's heat affect cable sizes?", a: "High air and ground temperatures reduce how much current a cable can carry, so sizes are often larger than on the coast. We apply the derating for your route; the cable calculator gives a first estimate." },
        { q: "Can you supply a generator for an off-grid farm?", a: "Yes. We quote a prime-rated generator with an AMF panel and cables, sized from the load list and the site temperature." },
        { q: "Do you have an office in Al Ain?", a: "No. Our only office is in SAIF Zone, Sharjah. Delivery arrangements for Al Ain are confirmed on each quotation." },
      ],
    },
    ar: {
      meta: {
        title: "مورد لوحات كهربائية وكابلات في العين، الإمارات",
        description:
          "تورّد ATA لوحات المضخات والتحكم ولوحات MCC ولوحات التوزيع والمولدات والكابلات للمزارع والمؤسسات والوحدات الصناعية في العين، مع مراعاة الحرارة الداخلية.",
      },
      navLabel: "العين",
      h1: "مورد اللوحات الكهربائية والكابلات في العين",
      intro:
        "تورّد ATA لوحات المضخات والتحكم ولوحات التحكم في المحركات ولوحات التوزيع والمولدات والكابلات للمزارع والمؤسسات والمشاريع السكنية والوحدات الصناعية في العين، وتختارها لتناسب درجات الحرارة الداخلية المرتفعة، وتسعّرها من قائمة الأحمال لديك.",
      summary: "المزارع والمؤسسات والوحدات الصناعية في حرارة المناطق الداخلية.",
      sections: [
        {
          heading: "ما تحتاجه مشاريع العين عادةً",
          paragraphs: [
            "تقع العين في الداخل ضمن إمارة أبوظبي، وتجمع بين الزراعة في أطرافها، ومؤسسات كبيرة مثل الجامعات والمستشفيات، ومجمعات سكنية، ومنطقة صناعية قائمة منذ سنوات. ومناخها أكثر جفافاً من الساحل وأشد حرارة في الصيف، وهذه الحرارة تؤثر في كل قرار كهربائي، من مقاس الكابل إلى قيمة القاطع وتهوية اللوحة.",
          ],
          table: {
            caption: "مواقع العين والأعمال التي نراها فيها عادةً",
            head: ["نوع الموقع", "الأحمال المعتادة", "الطلبات المعتادة"],
            rows: [
              ["المزارع والعزب", "مضخات الآبار والري وغرف التبريد والمظلات", "لوحات تحكم المضخات ومولدات مع لوحات AMF وكابلات مسلحة"],
              ["الجامعات والمدارس والمستشفيات", "التكييف والإنارة والمختبرات وأحمال السلامة", "لوحات MDB وSMDB وATS وكابلات مقاومة للحريق وLSZH"],
              ["وحدات المنطقة الصناعية", "الورش والمصانع الصغيرة والتخزين", "لوحات MCC ولوحات توزيع وقواطع وكونتاكتورات بديلة"],
              ["المجمعات السكنية والفلل", "التبريد والإنارة والمسابح", "لوحات الفلل ولوحات SMDB وأسلاك المباني"],
            ],
          },
        },
        {
          heading: "المضخات وتغذية المزارع",
          paragraphs: [
            "تدور مشاريع المزارع والعزب حول المضخات: مضخات الآبار ومضخات الري ومضخات النقل، وكثيراً ما تكون بعيدة عن المبنى الرئيسي وأحياناً على تغذية من مولد. وتحتاج لوحات تحكم المضخات إلى البادئ المناسب لقدرة المحرك، وحماية من التشغيل الجاف وفقدان الطور حيث يوصي بها مصنّع المضخة، وتحكم يناسب طريقة تشغيل منظومة المياه، سواء بعوامة أو مفتاح ضغط أو مؤقت أو إشارة عن بعد. أرسل قائمة المضخات وطريقة التحكم في كل منها، ونسعّر لوحات تطابقها. وإذا كانت المضخات بعيدة عن اللوحة الرئيسية، فأرسل أطوال الكابلات إليها، لأن هبوط الجهد على المسافات الطويلة قد يمنع المحرك من بدء التشغيل.",
          ],
        },
        {
          heading: "التصميم لحرارة المناطق الداخلية",
          bullets: [
            "تُراجع مقاسات الكابلات مع تخفيض القيم لارتفاع حرارة الهواء والتربة، لا وفق التيار وحده.",
            "تُختار القواطع والكونتاكتورات في اللوحات الخارجية أو غير المهواة مع مراعاة تخفيض القيم بسبب الحرارة.",
            "تُزود اللوحات الخارجية بالتهوية أو مظلات الشمس أو التبريد عندما تكون الحرارة الداخلية مرتفعة أكثر من اللازم.",
            "تُحسب قدرة المولدات مع مراعاة حرارة الموقع، لأن القدرة تنخفض كلما ارتفعت حرارة الهواء.",
          ],
          paragraphs: [
            "تأخذ حاسبة مقاس الكابل لدينا درجة الحرارة المحيطة والتجميع في الحسبان، ويمكنها إعطاء تقدير أولي قبل أن ترسل الجدول الكامل.",
          ],
        },
        {
          heading: "المؤسسات والمباني العامة",
          paragraphs: [
            "مشاريع الجامعات والمستشفيات والمدارس في العين تقودها مكاتب استشارية بمواصفات تفصيلية. ونسعّر حزمة الجهد المنخفض كاملة من المخطط أحادي الخط وجدول الكميات، ونحافظ على كل سلسلة حماية ضمن عائلة علامة واحدة عندما تطلب المواصفات ذلك، ونراجع دوائر السلامة مقابل استراتيجية الحريق. ويمكن أن يتبع التوريد على مراحل البرنامج الزمني للمبنى، مع تمييز البنود طويلة التوريد في عرض السعر لتُطلب أولاً.",
          ],
        },
        {
          heading: "التسليم والمستندات",
          paragraphs: [
            "نورّد لمشاريع العين من مكتبنا في سيف زون بالشارقة. وتُذكر مدة التوريد لكل بند في عرض السعر، ويُتفق على ترتيبات التسليم، بما فيها الوصول إلى المزارع والمواقع النائية، عند تأكيد الطلب. ويتولى الاستشاري والمقاول اعتمادات التوصيل والفحوصات، ونحن نقدم النشرات الفنية والمخططات للمعدات التي نوردها.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مشروع في العين",
        items: [
          "قائمة المضخات أو المحركات مع القدرة والجهد وطريقة التحكم",
          "المخطط أحادي الخط أو جدول الكميات أو جدول اللوحات",
          "موقع المشروع ومواقع اللوحات (داخلية أو خارجية) ومسارات الكابلات",
          "قائمة الأحمال لحساب المولد في المواقع غير المتصلة بالشبكة أو الاحتياطية",
          "قائمة العلامات المعتمدة للمشاريع التي يقودها استشاري",
        ],
      },
      faqs: [
        { q: "هل توردون لوحات تحكم المضخات للمزارع؟", a: "نعم. أرسل قائمة المضخات مع قدراتها وطريقة التحكم، ونسعّر لوحات بالبادئات والحماية والتحكم الذي تحتاجه كل مضخة." },
        { q: "كيف تؤثر حرارة العين في مقاسات الكابلات؟", a: "ترتفع حرارة الهواء والتربة فتقل قدرة الكابل على حمل التيار، لذلك تكون المقاسات غالباً أكبر منها على الساحل. نطبق تخفيض القيم لمسارك، وتعطي حاسبة الكابلات تقديراً أولياً." },
        { q: "هل يمكنكم توريد مولد لمزرعة غير متصلة بالشبكة؟", a: "نعم. نسعّر مولداً بتصنيف رئيسي مع لوحة AMF والكابلات، بقدرة تُحسب من قائمة الأحمال وحرارة الموقع." },
        { q: "هل لديكم مكتب في العين؟", a: "لا. مكتبنا الوحيد في سيف زون بالشارقة، وتُؤكَّد ترتيبات التسليم للعين في كل عرض سعر." },
      ],
    },
  },
};
