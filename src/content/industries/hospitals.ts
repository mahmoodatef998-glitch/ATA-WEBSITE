import type { TopicEntry } from "../types";

export const hospitals: TopicEntry = {
  slug: "hospitals",
  art: "ats",
  brands: [],
  siblings: ["data-centres-telecom", "buildings-towers", "hospitality"],
  related: ["/switchgear/ats-panels", "/switchgear/synchronizing-panels", "/generators", "/cables/fire-resistant-lszh-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear, ATS and Generators for Hospitals and Clinics",
        description:
          "ATS, AMF and synchronizing panels, generators, distribution boards and fire-resistant cables for UAE hospitals, clinics and healthcare buildings.",
      },
      navLabel: "Hospitals & healthcare",
      h1: "Switchgear, Changeover Panels and Generators for Hospitals and Clinics",
      intro:
        "For hospitals, clinics and other healthcare buildings, ATA supplies the changeover panels, generators, distribution boards and fire-resistant cables that keep critical loads supplied, built to the consultant's design for how each load group must behave when normal power fails.",
      summary: "ATS, AMF and sync panels, generators and fire-resistant cables.",
      sections: [
        {
          heading: "Why healthcare power is designed differently",
          paragraphs: [
            "In most buildings, a short loss of power is an inconvenience. In a hospital, some loads cannot tolerate it at all, others must return within seconds, and others can wait. The electrical design therefore splits loads into groups by how quickly they need power back, and gives each group its own path from the normal supply and the standby source. The switchgear has to follow that split exactly: the wrong load on the wrong section defeats the design.",
          ],
          table: {
            caption: "Typical load groups in a healthcare building",
            head: ["Load group", "Examples", "Usual supply arrangement"],
            rows: [
              ["Life safety", "Escape lighting, fire alarm, smoke control", "Dedicated changeover, fire-resistant cabling"],
              ["Critical care", "Operating theatres, ICU, critical medical equipment", "Changeover to standby, often with UPS for no-break loads"],
              ["Essential equipment", "Medical gases, lifts for patients, sterilisation, cooling for critical areas", "Changeover to standby within the time the design sets"],
              ["Normal", "General lighting, small power, comfort cooling", "Normal supply, shed during standby operation if needed"],
            ],
            note: "Groupings and transfer times come from the project design and the applicable healthcare standards, not from this table.",
          },
        },
        {
          heading: "Panels that carry the most risk",
          bullets: [
            "Automatic transfer switch panels for each essential section, with the transfer timing the design specifies.",
            "AMF panels that start the generator, monitor it and hand the load back when normal supply returns.",
            "Synchronizing panels where two or more generators share the load or must cover for each other.",
            "Distribution boards for critical areas, often with selective protection so one fault does not trip a whole ward.",
            "Isolated power supply boards in medical locations where the design calls for them, quoted to the specified system.",
          ],
          paragraphs: [
            "We quote each panel to the SLD and list the transfer logic, interlocks and signals in the quotation so the consultant can check them before approval.",
          ],
        },
        {
          heading: "Generators and redundancy",
          paragraphs: [
            "Healthcare buildings commonly use two or more generators so that the loss of one set does not remove standby power. That makes the synchronizing panel and its load-shedding logic as important as the generators themselves. We can quote the generator sets with Cummins, Perkins, Kubota or Baudouin engines and Stamford or Leroy-Somer alternators, together with the AMF and synchronizing panels, so that the controller, breakers and protection are selected as one system.",
          ],
        },
        {
          heading: "Cables for healthcare buildings",
          paragraphs: [
            "Life-safety and many critical circuits need fire-resistant cables that keep working for the time the fire strategy sets. Elsewhere, LSZH cables are normally specified to keep smoke and corrosive gases low where patients cannot evacuate quickly. We quote the cable types exactly as the schedule lists them and flag any critical circuit that appears to use a standard cable.",
          ],
        },
        {
          heading: "Extensions and work in live hospitals",
          paragraphs: [
            "Clinic fit-outs and hospital extensions are often carried out while the building stays in use. New boards may need to connect to an existing essential section without interrupting it. Send the existing SLD and photos of the panels you are connecting to, and we will match the brand and range where possible and set out the shutdown points the connection will need.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a healthcare package",
        items: [
          "Single-line diagram showing normal, essential and critical sections",
          "Panel schedules with the transfer logic for each ATS",
          "Generator sizing or load list, with the number of sets",
          "Cable schedule, marking fire-resistant circuits",
          "Approved-brand list and the consultant's specification",
        ],
      },
      faqs: [
        { q: "Do you design the hospital's emergency power system?", a: "No. The consultant designs the system and the load groupings. We supply the panels, generators and cables to that design and point out anything in the BOQ that does not match it." },
        { q: "Can you supply ATS panels with different transfer times for different sections?", a: "Yes. Each ATS is quoted with the transfer timing and logic shown in the design, and the settings are stated in the quotation for the consultant to confirm." },
        { q: "Do you supply generators for clinics as well as hospitals?", a: "Yes. Smaller clinics often need a single set with an AMF panel; larger hospitals usually need several sets with synchronizing panels. Send the load list and we quote accordingly." },
        { q: "Which cables are used for critical circuits?", a: "Usually fire-resistant cables to the standard named in the fire strategy, with LSZH cables elsewhere. We quote exactly what the specification lists." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية وATS ومولدات للمستشفيات والعيادات",
        description:
          "لوحات ATS وAMF والتزامن والمولدات ولوحات التوزيع والكابلات المقاومة للحريق للمستشفيات والعيادات والمراكز الطبية ومباني الرعاية الصحية في الإمارات.",
      },
      navLabel: "المستشفيات والرعاية الصحية",
      h1: "اللوحات الكهربائية ولوحات التحويل والمولدات للمستشفيات والعيادات",
      intro:
        "تورّد ATA للمستشفيات والعيادات وغيرها من مباني الرعاية الصحية لوحات التحويل والمولدات ولوحات التوزيع والكابلات المقاومة للحريق التي تحافظ على تغذية الأحمال الحرجة، وفق تصميم الاستشاري لطريقة عمل كل مجموعة أحمال عند انقطاع التغذية العادية.",
      summary: "لوحات ATS وAMF والتزامن والمولدات والكابلات المقاومة للحريق.",
      sections: [
        {
          heading: "لماذا تُصمَّم كهرباء المنشآت الصحية بشكل مختلف",
          paragraphs: [
            "في معظم المباني يكون الانقطاع القصير للكهرباء مجرد إزعاج. أما في المستشفى فبعض الأحمال لا تحتمله إطلاقاً، وبعضها يجب أن يعود خلال ثوانٍ، وبعضها يمكنه الانتظار. ولذلك يقسّم التصميم الكهربائي الأحمال إلى مجموعات حسب سرعة حاجتها لعودة التغذية، ويعطي كل مجموعة مسارها الخاص من التغذية العادية ومن المصدر الاحتياطي. ويجب أن تتبع اللوحات هذا التقسيم بدقة، فوضع حمل في القسم الخطأ يُفشل التصميم كله.",
          ],
          table: {
            caption: "مجموعات الأحمال المعتادة في المنشأة الصحية",
            head: ["مجموعة الأحمال", "أمثلة", "ترتيب التغذية المعتاد"],
            rows: [
              ["السلامة", "إنارة الهروب وإنذار الحريق والتحكم في الدخان", "تحويل مخصص وكابلات مقاومة للحريق"],
              ["الرعاية الحرجة", "غرف العمليات والعناية المركزة والأجهزة الطبية الحرجة", "تحويل إلى الاحتياطي، وغالباً مع UPS للأحمال التي لا تحتمل الانقطاع"],
              ["المعدات الأساسية", "الغازات الطبية ومصاعد المرضى والتعقيم وتبريد المناطق الحرجة", "تحويل إلى الاحتياطي خلال الزمن الذي يحدده التصميم"],
              ["العادية", "الإنارة العامة والمقابس وتكييف الراحة", "التغذية العادية، مع فصلها أثناء التشغيل الاحتياطي عند الحاجة"],
            ],
            note: "تحدد مجموعات الأحمال وأزمنة التحويل من تصميم المشروع ومعايير الرعاية الصحية المطبقة، وليس من هذا الجدول.",
          },
        },
        {
          heading: "اللوحات التي تحمل أكبر قدر من المخاطر",
          bullets: [
            "لوحات مفاتيح التحويل الأوتوماتيكي لكل قسم أساسي، بزمن التحويل الذي يحدده التصميم.",
            "لوحات AMF التي تشغّل المولد وتراقبه وتعيد الحمل إلى التغذية العادية عند عودتها.",
            "لوحات التزامن عندما يتقاسم مولدان أو أكثر الحمل أو يجب أن يغطي أحدهما الآخر.",
            "لوحات التوزيع للمناطق الحرجة، غالباً مع حماية انتقائية حتى لا يفصل عطل واحد جناحاً كاملاً.",
            "لوحات التغذية المعزولة في المواقع الطبية عندما يطلبها التصميم، مسعّرة وفق النظام المحدد.",
          ],
          paragraphs: [
            "نسعّر كل لوحة وفق المخطط أحادي الخط، ونذكر منطق التحويل والتعشيقات والإشارات في عرض السعر ليتحقق منها الاستشاري قبل الاعتماد.",
          ],
        },
        {
          heading: "المولدات والاحتياط المزدوج",
          paragraphs: [
            "تستخدم مباني الرعاية الصحية عادةً مولدين أو أكثر حتى لا يؤدي توقف أحدها إلى فقدان الطاقة الاحتياطية. وهذا يجعل لوحة التزامن ومنطق فصل الأحمال فيها بأهمية المولدات نفسها. ويمكننا تسعير المولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin ومولدات تيار Stamford أو Leroy-Somer، مع لوحات AMF والتزامن، لتُختار وحدة التحكم والقواطع والحماية كمنظومة واحدة متكاملة.",
          ],
        },
        {
          heading: "الكابلات لمباني الرعاية الصحية",
          paragraphs: [
            "تحتاج دوائر السلامة وكثير من الدوائر الحرجة إلى كابلات مقاومة للحريق تستمر في العمل للمدة التي تحددها استراتيجية الحريق. وفي بقية المبنى تُحدد عادةً كابلات LSZH للحد من الدخان والغازات المسببة للتآكل في أماكن لا يستطيع فيها المرضى الإخلاء بسرعة. نسعّر أنواع الكابلات كما يذكرها الجدول تماماً، وننبّه إلى أي دائرة حرجة يبدو أنها تستخدم كابلاً عادياً.",
          ],
        },
        {
          heading: "التوسعات والعمل في مستشفيات قيد التشغيل",
          paragraphs: [
            "كثيراً ما تُنفذ تشطيبات العيادات وتوسعات المستشفيات والمبنى قيد الاستخدام، وقد تحتاج اللوحات الجديدة إلى الربط مع قسم أساسي قائم دون قطعه. أرسل المخطط أحادي الخط الحالي وصور اللوحات التي ستربط بها، وسنطابق العلامة والسلسلة حيثما أمكن، ونوضح نقاط الفصل التي سيحتاجها الربط ليُخطَّط لها مع إدارة المنشأة مسبقاً.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة منشأة صحية",
        items: [
          "المخطط أحادي الخط موضحاً الأقسام العادية والأساسية والحرجة",
          "جداول اللوحات مع منطق التحويل لكل ATS",
          "حسابات المولدات أو قائمة الأحمال مع عدد المولدات",
          "جدول الكابلات مع تمييز الدوائر المقاومة للحريق",
          "قائمة العلامات المعتمدة ومواصفات الاستشاري",
        ],
      },
      faqs: [
        { q: "هل تصممون منظومة الطوارئ الكهربائية للمستشفى؟", a: "لا. يصمم الاستشاري المنظومة ومجموعات الأحمال، ونحن نورد اللوحات والمولدات والكابلات وفق هذا التصميم وننبّه إلى أي بند في جدول الكميات لا يطابقه." },
        { q: "هل يمكنكم توريد لوحات ATS بأزمنة تحويل مختلفة لأقسام مختلفة؟", a: "نعم. نسعّر كل ATS بزمن التحويل ومنطقه الموضحين في التصميم، ونذكر الإعدادات في عرض السعر ليؤكدها الاستشاري." },
        { q: "هل توردون مولدات للعيادات وكذلك للمستشفيات؟", a: "نعم. تحتاج العيادات الصغيرة غالباً إلى مولد واحد مع لوحة AMF، بينما تحتاج المستشفيات الكبيرة عادةً إلى عدة مولدات مع لوحات تزامن. أرسل قائمة الأحمال ونسعّر وفقها." },
        { q: "ما الكابلات المستخدمة للدوائر الحرجة؟", a: "عادةً كابلات مقاومة للحريق حسب المعيار المذكور في استراتيجية الحريق، وكابلات LSZH في بقية المبنى. نسعّر ما تذكره المواصفات تماماً." },
      ],
    },
  },
};
