import type { Article } from "../types";

export const panelRfqChecklist: Article = {
  slug: "panel-rfq-checklist",
  published: "2026-12-28",
  art: "sld",
  related: [
    "/tools/panel-rfq-builder",
    "/request-quote",
    "/switchgear",
    "/news/forms-of-separation-explained",
    "/news/mdb-vs-smdb-vs-db",
  ],
  content: {
    en: {
      meta: {
        title: "What to Include in a Switchgear Panel RFQ: A Checklist",
        description:
          "What a supplier needs to quote an MDB, SMDB, MCC or ATS panel in one go: SLD, BOQ, fault level, form of separation, IP rating, approved makes and documents.",
      },
      navLabel: "Panel RFQ checklist",
      h1: "What to include in a panel RFQ: SLD, BOQ, fault level, IP rating and forms",
      intro:
        "Send the single-line diagram, the panel schedule or BOQ, the fault level at each board, the form of separation, the IP rating, the installation conditions and your approved makes. With those seven items most panel enquiries can be quoted without a round of questions, and quotations from different suppliers can be compared line by line.",
      summary: "The seven things every panel quotation needs, as a printable checklist.",
      sections: [
        {
          heading: "Why incomplete RFQs cost time",
          paragraphs: [
            "A panel quotation is a design exercise. When the fault level, the form or the brand is missing, each supplier fills the gap with its own assumption, and the prices that come back describe different boards. Comparing them means a second round of questions, and the clarification often arrives after the tender date.",
            "The checklist below follows the order in which a panel is designed: what it connects to, what it carries, how it is built and where it will stand. The [panel RFQ builder](/tools/panel-rfq-builder) asks the same questions step by step and lets you attach the drawings.",
          ],
        },
        {
          heading: "1. Single-line diagram",
          paragraphs: [
            "The single-line diagram (SLD) is the most useful document you can send. It shows the incoming supply, every outgoing circuit with its rating and device type, metering, changeovers and how the boards relate to each other. If the SLD is still a draft, send it anyway and mark it as such: a draft is far better than a list of ratings without context.",
          ],
        },
        {
          heading: "2. Panel schedule or BOQ",
          paragraphs: [
            "The bill of quantities or panel schedule lists each board and its contents: incomer rating and type, number and rating of outgoing ways, breaker type (ACB, MCCB, MCB), poles, and any motor starters, capacitor steps or meters. Where the SLD and the BOQ disagree, say which one governs.",
          ],
        },
        {
          heading: "3. Electrical ratings",
          table: {
            caption: "Ratings that decide the design of the board",
            head: ["Item", "What to state", "Why it matters"],
            rows: [
              ["System", "Voltage, frequency, number of phases and wires", "Sets device ratings and the neutral arrangement"],
              ["Earthing arrangement", "TN-S, TN-C-S or TT", "Decides neutral switching and earth bar layout"],
              ["Rated current", "Incomer and main busbar current", "Sets busbar size, incomer frame and enclosure"],
              ["Fault level", "Short-time withstand current (Icw) and its duration, or the prospective fault current", "Sets breaker breaking capacity and busbar bracing"],
              ["Ambient temperature", "Design temperature of the room or site", "Busbars and devices are derated in hot rooms"],
            ],
            note: "If the fault level is not known yet, give the transformer rating and impedance, or the utility's declared fault level, and say that the figure is provisional.",
          },
        },
        {
          heading: "4. Construction: form, IP and access",
          bullets: [
            "Form of separation for each board, with a or b. See [forms of separation explained](/news/forms-of-separation-explained) for what each form means.",
            "IP rating of the enclosure to IEC 60529, for example IP42 indoors or IP54 and above for outdoor or dusty locations.",
            "Indoor or outdoor installation, floor-standing or wall-mounted.",
            "Cable entry top or bottom, and whether busbar trunking connects to the board.",
            "Access front only, or front and rear, and the space available in the room.",
            "Paint colour and finish if the specification fixes them.",
          ],
        },
        {
          heading: "5. Devices and approved makes",
          paragraphs: [
            "List the approved makes for breakers, contactors, relays and meters, or say that any of the makes we supply is acceptable. Where the consultant has an approved-make list, attach it; it saves a submittal rejection later.",
            "State the protection and metering you need: trip units with earth fault protection, multifunction meters with communication, current transformer class, surge protection, and indication lamps. If the boards must connect to a building management system, say which signals and protocol.",
          ],
        },
        {
          heading: "6. Special functions",
          bullets: [
            "Changeover between mains and generator: ATS or AMF, three-pole or four-pole. See [MDB vs SMDB vs DB](/news/mdb-vs-smdb-vs-db) for where each board sits in the system.",
            "Power factor correction: total kVAr, steps and whether detuning reactors are needed.",
            "Motor starters: direct-on-line, star-delta, soft starter or variable speed drive, with motor ratings.",
            "Interlocks, key systems and any requirement for arc fault containment, stated separately.",
          ],
        },
        {
          heading: "7. Documents and inspection",
          paragraphs: [
            "Say which documents you need with the quotation and after the order: general arrangement drawings, wiring diagrams, device datasheets, design verification evidence to IEC 61439-1 and IEC 61439-2, and routine test reports. If the consultant or client will witness factory tests, say so at the enquiry stage.",
            "Give the delivery location and any site access limits. Delivery dates are confirmed with the quotation once the drawings and makes are fixed.",
          ],
        },
        {
          heading: "The checklist in one place",
          paragraphs: [
            "Print this page or save it as a PDF from your browser and tick off each line before sending the enquiry. Everything on it can also be entered in the [panel RFQ builder](/tools/panel-rfq-builder) or attached to the [quote form](/request-quote).",
          ],
          bullets: [
            "SLD (draft is fine, marked as draft)",
            "Panel schedule or BOQ, and which document governs",
            "Voltage, phases, earthing arrangement",
            "Incomer and busbar rating",
            "Fault level (Icw and duration) or transformer data",
            "Ambient temperature",
            "Form of separation per board",
            "IP rating, indoor or outdoor, mounting",
            "Cable entry, access and available space",
            "Approved makes and protection and metering requirements",
            "Changeover, power factor correction and motor starter details",
            "Documents and inspection required, delivery location",
          ],
        },
      ],
      rfq: {
        heading: "The minimum for a first quotation",
        items: [
          "SLD or a sketch showing incomer and outgoing ways",
          "Fault level or transformer rating",
          "Form of separation and IP rating",
          "Approved makes",
          "Installation location and space",
        ],
      },
      faqs: [
        {
          q: "Can you quote from a BOQ without an SLD?",
          a: "Yes, but expect a few questions, because the BOQ rarely shows how the boards connect or what the fault level is. Sending even a draft SLD usually shortens the process.",
        },
        {
          q: "What if we do not know the fault level yet?",
          a: "Give the transformer rating and its impedance, or the utility's declared fault level, and mark it as provisional. The quotation will state the fault rating it is based on.",
        },
        {
          q: "Do we have to name a brand?",
          a: "No. If you do not, say that any of the makes we supply is acceptable and we will propose one. If the project has an approved-make list, attach it.",
        },
        {
          q: "Is there a downloadable version of the checklist?",
          a: "Print this page or save it as a PDF from your browser. The panel RFQ builder asks the same questions online and lets you attach drawings to the enquiry.",
        },
        {
          q: "Do you include prices on the website?",
          a: "No. Every panel is different, so prices are given only in a written quotation based on your drawings and specification.",
        },
      ],
    },
    ar: {
      meta: {
        title: "ماذا تكتب في طلب عرض سعر لوحة كهربائية: قائمة تحقق كاملة",
        description:
          "ما يحتاجه مورّد اللوحات لتسعير لوحة MDB أو SMDB أو MCC أو ATS دفعة واحدة: المخطط والكميات وتيار القصر والفصل ودرجة الحماية والعلامات والمستندات.",
      },
      navLabel: "قائمة تحقق طلب عرض سعر اللوحة",
      h1: "ماذا تكتب في طلب عرض سعر اللوحة: المخطط والكميات وتيار القصر ودرجة الحماية والفصل",
      intro:
        "أرسل المخطط أحادي الخط، وجدول اللوحات أو جدول الكميات، ومستوى تيار القصر عند كل لوحة، وشكل الفصل الداخلي، ودرجة الحماية IP، وظروف التركيب، والعلامات المعتمدة. بهذه البنود السبعة تُسعّر معظم طلبات اللوحات دون جولة أسئلة، وتصبح عروض الموردين المختلفين قابلة للمقارنة بنداً ببند.",
      summary: "البنود السبعة التي يحتاجها كل عرض سعر للوحة، في قائمة قابلة للطباعة.",
      sections: [
        {
          heading: "لماذا يضيع الطلب الناقص الوقت",
          paragraphs: [
            "تسعير اللوحة عمل تصميمي. عندما يغيب مستوى تيار القصر أو شكل الفصل أو العلامة، يملأ كل مورد الفراغ بافتراضه الخاص، فتصلك أسعار للوحات مختلفة. ومقارنتها تعني جولة ثانية من الأسئلة، وكثيراً ما يصل التوضيح بعد موعد المناقصة.",
            "تتبع القائمة التالية ترتيب تصميم اللوحة: بماذا تتصل، وماذا تحمل، وكيف تُبنى، وأين تُركّب. ويطرح [منشئ طلب عرض سعر اللوحة](/tools/panel-rfq-builder) الأسئلة نفسها خطوة بخطوة ويتيح إرفاق المخططات.",
          ],
        },
        {
          heading: "1. المخطط أحادي الخط",
          paragraphs: [
            "المخطط أحادي الخط أهم مستند يمكنك إرساله. يوضح التغذية الداخلة، وكل دائرة خارجة بقيمتها ونوع جهازها، والقياس، وأجهزة التحويل، وعلاقة اللوحات ببعضها. إذا كان المخطط مسودة فأرسله مع ذكر ذلك، فالمسودة أفضل بكثير من قائمة قيم بلا سياق.",
          ],
        },
        {
          heading: "2. جدول اللوحات أو جدول الكميات",
          paragraphs: [
            "جدول الكميات أو جدول اللوحات يذكر كل لوحة ومحتوياتها: قيمة القاطع الرئيسي ونوعه، وعدد المخارج وقيمها، ونوع القواطع (ACB أو MCCB أو MCB)، وعدد الأقطاب، وأي بادئات محركات أو مراحل مكثفات أو عدادات. وإذا اختلف المخطط عن جدول الكميات فاذكر أيهما المرجع.",
          ],
        },
        {
          heading: "3. القيم الكهربائية",
          table: {
            caption: "القيم التي تحدد تصميم اللوحة",
            head: ["البند", "ماذا تذكر", "لماذا يهم"],
            rows: [
              ["النظام", "الجهد والتردد وعدد الأطوار والأسلاك", "يحدد قيم الأجهزة وترتيب الخط المحايد"],
              ["نظام التأريض", "TN-S أو TN-C-S أو TT", "يحدد فصل المحايد وتصميم قضيب الأرضي"],
              ["التيار المقنن", "تيار القاطع الرئيسي والقضبان الرئيسية", "يحدد مقاس القضبان وإطار القاطع والصندوق"],
              ["مستوى تيار القصر", "تيار التحمل قصير الأمد Icw ومدته، أو تيار القصر المتوقع", "يحدد سعة قطع القواطع وتدعيم القضبان"],
              ["حرارة المحيط", "حرارة التصميم للغرفة أو الموقع", "تُخفّض قيم القضبان والأجهزة في الغرف الحارة"],
            ],
            note: "إذا لم يكن مستوى تيار القصر معروفاً بعد، فاذكر قدرة المحول ومعاوقته أو المستوى الذي تعلنه شركة الكهرباء، وبيّن أن الرقم مبدئي.",
          },
        },
        {
          heading: "4. البناء: الفصل والحماية والوصول",
          bullets: [
            "شكل الفصل الداخلي لكل لوحة مع a أو b. راجع [شرح أشكال الفصل الداخلي](/news/forms-of-separation-explained) لمعنى كل شكل.",
            "درجة حماية الصندوق IP وفق IEC 60529، مثل IP42 للداخل أو IP54 وما فوق للخارج والأماكن المغبرة.",
            "تركيب داخلي أو خارجي، وقائمة على الأرض أو معلقة على الجدار.",
            "دخول الكابلات من الأعلى أو الأسفل، وهل تتصل بها مجاري قضبان.",
            "الوصول من الأمام فقط أو من الأمام والخلف، والمساحة المتاحة في الغرفة.",
            "لون الطلاء ونوعه إذا حددته المواصفة.",
          ],
        },
        {
          heading: "5. الأجهزة والعلامات المعتمدة",
          paragraphs: [
            "اذكر العلامات المعتمدة للقواطع والكونتاكتورات والمرحّلات والعدادات، أو اذكر أن أي علامة من العلامات التي نوردها مقبولة. وإذا كانت لدى الاستشاري قائمة علامات معتمدة فأرفقها، فهذا يجنّبك رفض ملف الاعتماد لاحقاً.",
            "حدّد الحماية والقياس المطلوبين: وحدات فصل مع حماية من عطل الأرضي، وعدادات متعددة الوظائف مع اتصال، ودرجة دقة محولات التيار، والحماية من الارتفاع المفاجئ في الجهد، ومصابيح البيان. وإذا كانت اللوحات سترتبط بنظام إدارة المبنى فاذكر الإشارات والبروتوكول.",
          ],
        },
        {
          heading: "6. الوظائف الخاصة",
          bullets: [
            "التحويل بين الكهرباء العامة والمولد: ATS أو AMF، بثلاثة أقطاب أو أربعة. راجع [الفرق بين MDB وSMDB وDB](/news/mdb-vs-smdb-vs-db) لمكان كل لوحة في النظام.",
            "تحسين معامل القدرة: إجمالي الكيلوفار وعدد المراحل، وهل تلزم ملفات حماية من التوافقيات.",
            "بادئات المحركات: تشغيل مباشر أو نجمة دلتا أو بادئ ناعم أو مغيّر سرعة، مع قدرات المحركات.",
            "التشابك وأنظمة المفاتيح، وأي متطلب لاحتواء القوس الكهربائي الداخلي، مذكوراً بشكل منفصل.",
          ],
        },
        {
          heading: "7. المستندات والفحص",
          paragraphs: [
            "اذكر المستندات المطلوبة مع العرض وبعد أمر الشراء: مخططات الترتيب العام، ومخططات التوصيل، ونشرات الأجهزة، وإثبات التحقق من التصميم وفق IEC 61439-1 وIEC 61439-2، وتقارير الاختبار الروتيني. وإذا كان الاستشاري أو العميل سيحضر اختبارات المصنع فاذكر ذلك من مرحلة الطلب.",
            "اذكر موقع التسليم وأي قيود على الوصول إلى الموقع. مواعيد التسليم تُؤكَّد مع العرض بعد تثبيت المخططات والعلامات.",
          ],
        },
        {
          heading: "القائمة كاملة في مكان واحد",
          paragraphs: [
            "اطبع هذه الصفحة أو احفظها بصيغة PDF من المتصفح، وضع علامة أمام كل بند قبل إرسال الطلب. ويمكن إدخال كل ما فيها في [منشئ طلب عرض سعر اللوحة](/tools/panel-rfq-builder) أو إرفاقه في [نموذج طلب عرض السعر](/request-quote).",
          ],
          bullets: [
            "المخطط أحادي الخط (المسودة مقبولة مع ذكر ذلك)",
            "جدول اللوحات أو جدول الكميات، وأي المستندين هو المرجع",
            "الجهد وعدد الأطوار ونظام التأريض",
            "قيمة القاطع الرئيسي والقضبان",
            "مستوى تيار القصر (Icw ومدته) أو بيانات المحول",
            "حرارة المحيط",
            "شكل الفصل لكل لوحة",
            "درجة الحماية IP، داخلي أو خارجي، وطريقة التركيب",
            "دخول الكابلات والوصول والمساحة المتاحة",
            "العلامات المعتمدة ومتطلبات الحماية والقياس",
            "تفاصيل التحويل وتحسين معامل القدرة وبادئات المحركات",
            "المستندات والفحص المطلوبان وموقع التسليم",
          ],
        },
      ],
      rfq: {
        heading: "الحد الأدنى لأول عرض سعر",
        items: [
          "المخطط أحادي الخط أو رسم يوضح القاطع الرئيسي والمخارج",
          "مستوى تيار القصر أو قدرة المحول",
          "شكل الفصل ودرجة الحماية IP",
          "العلامات المعتمدة",
          "مكان التركيب والمساحة المتاحة",
        ],
      },
      faqs: [
        {
          q: "هل يمكنكم التسعير من جدول الكميات دون مخطط؟",
          a: "نعم، لكن توقع بعض الأسئلة، لأن جدول الكميات نادراً ما يوضح كيف تتصل اللوحات أو ما مستوى تيار القصر. إرسال مسودة المخطط وحدها يختصر الطريق عادة.",
        },
        {
          q: "ماذا لو لم نعرف مستوى تيار القصر بعد؟",
          a: "اذكر قدرة المحول ومعاوقته أو المستوى الذي تعلنه شركة الكهرباء، وبيّن أنه مبدئي. وسيذكر العرض قيمة تيار القصر التي بُني عليها.",
        },
        {
          q: "هل يجب أن نحدد علامة تجارية؟",
          a: "لا. إن لم تحدد فاذكر أن أي علامة من العلامات التي نوردها مقبولة وسنقترح واحدة. وإذا كانت للمشروع قائمة علامات معتمدة فأرفقها.",
        },
        {
          q: "هل توجد نسخة قابلة للتنزيل من القائمة؟",
          a: "اطبع هذه الصفحة أو احفظها بصيغة PDF من المتصفح. ويطرح منشئ طلب عرض سعر اللوحة الأسئلة نفسها أونلاين ويتيح إرفاق المخططات بالطلب.",
        },
        {
          q: "هل تنشرون الأسعار على الموقع؟",
          a: "لا. كل لوحة مختلفة، لذلك تُعطى الأسعار فقط في عرض سعر مكتوب مبني على مخططاتك ومواصفاتك.",
        },
      ],
    },
  },
};
