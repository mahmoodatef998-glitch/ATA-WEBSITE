import type { TopicEntry } from "../types";

export const solarEpc: TopicEntry = {
  slug: "solar-epc",
  art: "panel",
  brands: [],
  siblings: ["factories", "oil-gas-support", "contractors-mep"],
  related: ["/switchgear/mdb", "/switchgear/control-panels", "/cables/armoured-cables", "/cables/lv-power-cables"],
  content: {
    en: {
      meta: {
        title: "AC Switchgear and Cables for Solar PV and EPC Contractors",
        description:
          "AC combiner boards, LV interconnection panels, metering provisions and armoured and LV power cables for UAE rooftop and ground-mounted solar PV projects.",
      },
      navLabel: "Solar & EPC contractors",
      h1: "AC Switchgear and Cables for Solar PV and EPC Contractors",
      intro:
        "For solar EPC contractors and developers, ATA supplies the AC side of PV systems: inverter combiner boards, LV interconnection panels, the breakers and protection inside them, and the cables from the inverters to the point of connection, quoted to the approved single-line diagram.",
      summary: "AC combiner boards, interconnection panels and PV cabling.",
      sections: [
        {
          heading: "Where our scope sits in a PV system",
          paragraphs: [
            "A grid-connected PV system has a DC side (modules, strings, DC cabling and isolators up to the inverters) and an AC side (inverter outputs, combiner boards, interconnection panel and the connection to the building's main board or the utility supply). ATA focuses on the AC side, where LV switchgear and power cables do the work. DC items such as solar cable and DC isolators can be included on request when they are specified, and we confirm them line by line.",
          ],
          table: {
            caption: "Typical AC-side equipment in a PV project",
            head: ["Item", "Purpose", "What we need to quote it"],
            rows: [
              ["AC combiner board", "Collects the outputs of several inverters", "Inverter count and rated output current"],
              ["LV interconnection panel", "Connects the PV system to the main board or supply", "Connection point, fault level, breaker type"],
              ["Metering provision", "Space and wiring for the meters the design requires", "Metering scheme from the approved design"],
              ["Protection relay provision", "Space and wiring for the interface protection the design specifies", "Relay type and functions from the design"],
              ["AC power cables", "Inverter outputs and feeders to the connection point", "Lengths, routes, installation method"],
            ],
            note: "Grid connection requirements are set by the distribution utility and reflected in the consultant's approved design. We supply to that design.",
          },
        },
        {
          heading: "Design points that drive the price",
          bullets: [
            "Inverter count and output current, which set the busbar and outgoing breaker ratings.",
            "Ambient temperature at the board location; outdoor and rooftop boards often need derating or ventilation.",
            "Enclosure IP rating and UV-resistant materials for boards exposed to sun and dust.",
            "Whether the interconnection breaker must be lockable or motorised for remote disconnection.",
            "Space for metering and interface protection the approved design requires.",
          ],
          paragraphs: [
            "With the inverter datasheet and the approved SLD we can size these correctly. Without them, the quotation has to assume ratings that may not match the final design.",
          ],
        },
        {
          heading: "Rooftop and commercial systems",
          paragraphs: [
            "On commercial and industrial rooftops, the PV system usually connects into an existing main board. That raises two questions: whether the existing board has a spare way and busbar capacity for the PV feeder, and whether its brand and range can accept the new breaker. Send photos of the main board's nameplate and busbar section, and we will check before proposing a separate interconnection panel.",
          ],
        },
        {
          heading: "Ground-mounted and larger systems",
          paragraphs: [
            "On ground-mounted plants, inverters are spread across the site and long cable runs connect them to combiner boards and the point of connection. Armoured cables in trenches are common, and voltage drop and ground temperature often decide the conductor size rather than current alone. We quote the cable schedule by length and size, and check that terminals in each board suit the conductor delivered, including aluminium conductors where they are specified.",
          ],
        },
        {
          heading: "Working with EPC programmes",
          paragraphs: [
            "Solar projects often move quickly from award to installation. We state the lead time per line in the quotation, flag long-lead items such as larger breakers and enclosures, and can split deliveries so that boards needed for early commissioning arrive first.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a solar package",
        items: [
          "Approved single-line diagram and system rating",
          "Inverter make, model and quantity, with datasheets",
          "Connection point details, including photos of the existing main board",
          "Cable schedule with lengths, routes and installation method",
          "Board locations (indoor, outdoor, rooftop) and required IP rating",
        ],
      },
      faqs: [
        { q: "Do you design the grid connection?", a: "No. The consultant designs the connection to the utility's requirements. We supply the AC switchgear and cables to the approved single-line diagram and flag anything in the BOQ that does not match it." },
        { q: "Can you supply DC solar cable and isolators?", a: "When they are specified, yes on request. Our main scope is the AC side; DC items are confirmed line by line in the quotation." },
        { q: "Can the PV feeder connect to our existing main board?", a: "Often. Send photos of the main board nameplate and busbars and we check for a spare way and capacity before proposing a separate interconnection panel." },
        { q: "Do outdoor boards need special enclosures?", a: "Usually. Boards exposed to sun, heat and dust need a suitable IP rating, UV-resistant materials and attention to internal temperature. Tell us the location and we quote accordingly." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات وكابلات التيار المتردد لمشاريع الطاقة الشمسية",
        description:
          "لوحات تجميع التيار المتردد ولوحات الربط والقياس والكابلات المسلحة وكابلات الجهد المنخفض لمشاريع الطاقة الشمسية على الأسطح والأرضية في الإمارات.",
      },
      navLabel: "الطاقة الشمسية ومقاولو EPC",
      h1: "لوحات التيار المتردد والكابلات لمشاريع الطاقة الشمسية ومقاولي EPC",
      intro:
        "تورّد ATA لمقاولي EPC ومطوري مشاريع الطاقة الشمسية جانب التيار المتردد من الأنظمة الكهروضوئية: لوحات تجميع خرج العواكس، ولوحات الربط على الجهد المنخفض، والقواطع والحماية داخلها، والكابلات من العواكس إلى نقطة الربط، وفق المخطط أحادي الخط المعتمد.",
      summary: "لوحات تجميع التيار المتردد ولوحات الربط وكابلات الأنظمة الكهروضوئية.",
      sections: [
        {
          heading: "أين يقع نطاقنا في النظام الكهروضوئي",
          paragraphs: [
            "يتكون النظام الكهروضوئي المربوط بالشبكة من جانب تيار مستمر (الألواح والسلاسل وكابلات التيار المستمر ومفاتيح العزل حتى العواكس)، وجانب تيار متردد (خرج العواكس ولوحات التجميع ولوحة الربط والتوصيل باللوحة الرئيسية للمبنى أو بتغذية الشبكة). وتركز ATA على جانب التيار المتردد، حيث تؤدي لوحات الجهد المنخفض وكابلات القدرة الدور الأساسي. ويمكن إدراج بنود التيار المستمر مثل كابلات الطاقة الشمسية ومفاتيح العزل عند الطلب إذا كانت مذكورة في المواصفات، ونؤكدها بنداً بنداً.",
          ],
          table: {
            caption: "معدات جانب التيار المتردد المعتادة في مشروع كهروضوئي",
            head: ["البند", "الغرض", "ما نحتاجه لتسعيره"],
            rows: [
              ["لوحة تجميع التيار المتردد", "تجمع خرج عدة عواكس", "عدد العواكس وتيار الخرج المقنن"],
              ["لوحة الربط على الجهد المنخفض", "تربط النظام الكهروضوئي باللوحة الرئيسية أو التغذية", "نقطة الربط ومستوى العطل ونوع القاطع"],
              ["تجهيزات القياس", "مساحة وتمديدات للعدادات التي يطلبها التصميم", "نظام القياس من التصميم المعتمد"],
              ["تجهيزات مرحلات الحماية", "مساحة وتمديدات لحماية الربط التي يحددها التصميم", "نوع المرحل ووظائفه من التصميم"],
              ["كابلات القدرة للتيار المتردد", "خرج العواكس والمغذيات حتى نقطة الربط", "الأطوال والمسارات وطريقة التركيب"],
            ],
            note: "تحدد شركة التوزيع متطلبات الربط بالشبكة، وتنعكس في التصميم المعتمد من الاستشاري. ونحن نورّد وفق هذا التصميم.",
          },
        },
        {
          heading: "نقاط التصميم التي تحدد السعر",
          bullets: [
            "عدد العواكس وتيار خرجها، وهما ما يحدد قيم قضبان التوزيع وقواطع المخارج.",
            "درجة الحرارة المحيطة في موقع اللوحة؛ فاللوحات الخارجية وعلى الأسطح تحتاج غالباً إلى تخفيض القيم أو تهوية.",
            "درجة حماية الصندوق ومواد مقاومة للأشعة فوق البنفسجية للوحات المعرضة للشمس والغبار.",
            "هل يجب أن يكون قاطع الربط قابلاً للقفل أو مزوداً بمحرك للفصل عن بعد.",
            "المساحة اللازمة للقياس وحماية الربط التي يطلبها التصميم المعتمد.",
          ],
          paragraphs: [
            "بنشرة العاكس والمخطط أحادي الخط المعتمد نستطيع تحديد هذه القيم بشكل صحيح. ومن دونهما يضطر عرض السعر إلى افتراض قيم قد لا تطابق التصميم النهائي.",
          ],
        },
        {
          heading: "الأنظمة على الأسطح التجارية",
          paragraphs: [
            "على أسطح المباني التجارية والصناعية يُربط النظام الكهروضوئي عادةً بلوحة رئيسية قائمة. وهذا يطرح سؤالين: هل في اللوحة القائمة مخرج احتياطي وسعة كافية في قضبان التوزيع لمغذي النظام، وهل تقبل علامتها وسلسلتها القاطع الجديد. أرسل صور لوحة بيانات اللوحة الرئيسية وقسم قضبان التوزيع، وسنتحقق قبل أن نقترح لوحة ربط منفصلة.",
          ],
        },
        {
          heading: "الأنظمة الأرضية والأكبر حجماً",
          paragraphs: [
            "في المحطات الأرضية تتوزع العواكس على الموقع، وتربطها مسارات كابلات طويلة بلوحات التجميع ونقطة الربط. والكابلات المسلحة في الخنادق شائعة، وكثيراً ما يحدد هبوط الجهد ودرجة حرارة الأرض مقاس الموصل وليس التيار وحده. نسعّر جدول الكابلات حسب الطول والمقاس، ونتحقق من أن أطراف التوصيل في كل لوحة تناسب الموصل المورد، بما في ذلك موصلات الألمنيوم عندما تكون محددة في المواصفات.",
          ],
        },
        {
          heading: "العمل مع برامج مقاولي EPC",
          paragraphs: [
            "تنتقل مشاريع الطاقة الشمسية غالباً بسرعة من الترسية إلى التركيب. لذلك نذكر مدة التوريد لكل بند في عرض السعر، ونميّز البنود طويلة التوريد مثل القواطع والصناديق الأكبر، ويمكننا تقسيم التوريد لتصل اللوحات المطلوبة للتشغيل المبكر أولاً. وإذا كان المشروع على مراحل، فأرسل جدول المراحل لنطابق التوريد معه.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة طاقة شمسية",
        items: [
          "المخطط أحادي الخط المعتمد وقدرة النظام",
          "علامة العواكس وطرازها وعددها مع النشرات الفنية",
          "تفاصيل نقطة الربط، بما فيها صور اللوحة الرئيسية القائمة",
          "جدول الكابلات مع الأطوال والمسارات وطريقة التركيب",
          "مواقع اللوحات (داخلية أو خارجية أو على السطح) ودرجة الحماية المطلوبة",
        ],
      },
      faqs: [
        { q: "هل تصممون الربط بالشبكة؟", a: "لا. يصمم الاستشاري الربط وفق متطلبات شركة التوزيع، ونحن نورّد لوحات التيار المتردد والكابلات وفق المخطط أحادي الخط المعتمد وننبّه إلى أي بند في جدول الكميات لا يطابقه." },
        { q: "هل توردون كابلات الطاقة الشمسية ومفاتيح العزل للتيار المستمر؟", a: "عندما تكون محددة في المواصفات، نعم عند الطلب. نطاقنا الأساسي جانب التيار المتردد، وتُؤكد بنود التيار المستمر بنداً بنداً في عرض السعر." },
        { q: "هل يمكن ربط مغذي النظام باللوحة الرئيسية القائمة؟", a: "في كثير من الأحيان. أرسل صور لوحة بيانات اللوحة الرئيسية وقضبانها ونتحقق من وجود مخرج احتياطي وسعة كافية قبل أن نقترح لوحة ربط منفصلة." },
        { q: "هل تحتاج اللوحات الخارجية إلى صناديق خاصة؟", a: "عادةً نعم. تحتاج اللوحات المعرضة للشمس والحرارة والغبار إلى درجة حماية مناسبة ومواد مقاومة للأشعة فوق البنفسجية واهتمام بالحرارة الداخلية. أخبرنا بالموقع ونسعّر وفقه." },
      ],
    },
  },
};
