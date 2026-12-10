import type { TopicEntry } from "../types";

export const baudouin: TopicEntry = {
  slug: "baudouin",
  art: "genset",
  brands: ["Baudouin"],
  siblings: ["cummins", "perkins", "leroy-somer"],
  related: ["/generators", "/switchgear/synchronizing-panels", "/switchgear/amf-panels"],
  content: {
    en: {
      meta: {
        title: "Diesel Generator Sets with Baudouin Engines in the UAE",
        description:
          "ATA supplies diesel generator sets on Baudouin engines in the UAE, from medium to large ratings for standby and prime power, with AMF, ATS and sync panels.",
      },
      navLabel: "Baudouin",
      h1: "Generator Sets with Baudouin Engines in the UAE",
      intro:
        "ATA supplies diesel generator sets built on Baudouin engines for standby and prime power, paired with Stamford or Leroy-Somer alternators and the AMF, ATS or synchronizing panels your site needs, quoted from your load list and duty.",
      summary: "Gensets on Baudouin engines for standby and prime power.",
      sections: [
        {
          heading: "Baudouin engines in generator sets",
          paragraphs: [
            "Baudouin has a long background in marine diesel engines and also builds engines for power generation, including its PowerKit range designed for generator sets. Engines are identified by cylinder count and family, for example 4M, 6M, 12M and 16M, which roughly indicates the size band. The exact engine model in a quotation is chosen from the required rating, duty and site conditions.",
          ],
          table: {
            caption: "Baudouin engine families in generator sets",
            head: ["Family", "Size band", "Typical applications"],
            rows: [
              ["4M", "Small to medium", "Buildings, workshops, camps"],
              ["6M", "Medium", "Hotels, factories, larger buildings, prime-power sites"],
              ["12M and 16M", "Large", "Industrial plants, hospitals, multi-set installations"],
            ],
            note: "Indicative. The quotation states the engine model and the set rating under the applicable duty.",
          },
        },
        {
          heading: "When Baudouin is a good fit",
          bullets: [
            "When the specification or approved list names Baudouin, or allows it among engine makes.",
            "When the client wants another engine make priced side by side for value engineering.",
            "For prime-power sites where the duty and running hours have been defined clearly.",
            "Where the site already runs Baudouin-engined sets and wants to keep the fleet common.",
          ],
          paragraphs: [
            "Where the specification names a different engine make, we quote that make first and offer Baudouin only as an alternative if the consultant allows it.",
          ],
        },
        {
          heading: "Duty and rating",
          paragraphs: [
            "As with any engine, the kVA a Baudouin-engined set can deliver depends on the duty: standby for mains-failure backup, prime for sites where the set is the main source with a varying load, or continuous for a constant load. ISO 8528-1 defines these ratings. We state the rating basis in every quotation so offers from different engine makes can be compared fairly.",
          ],
        },
        {
          heading: "Panels and paralleling",
          paragraphs: [
            "Larger Baudouin-engined sets are often installed in pairs or groups, either for redundancy or to follow a varying load efficiently by starting and stopping sets as demand changes. That needs a synchronizing panel with load sharing and, where required, load-dependent start and stop. For single sets, an AMF or ATS panel handles mains failure and return. We quote the panels with the sets so the controllers and breakers are chosen together.",
          ],
        },
        {
          heading: "Transient performance and load steps",
          paragraphs: [
            "ISO 8528-5 groups generator sets into performance classes, G1 to G4, according to how far voltage and frequency may dip and how quickly they must recover when load is applied or removed. Sites with sensitive equipment usually need a higher class than a simple lighting load. If your specification states a performance class or maximum load step, include it with the enquiry; it influences the engine model, the alternator size and sometimes the number of sets.",
          ],
        },
        {
          heading: "Site conditions",
          paragraphs: [
            "For UAE sites, cooling systems are selected for the maximum ambient temperature, air filtration for dust, and canopies or plant-room ventilation for both cooling and noise. Coastal sites need attention to corrosion. Tell us where the set will be installed and whether there is a noise limit, and we specify the package accordingly.",
          ],
        },
        {
          heading: "Documents and comparison",
          paragraphs: [
            "With the quotation we provide the generator set datasheet, including engine model, alternator, rating under the stated duty, fuel consumption at part loads and dimensions. If you are comparing engine makes, ask for a side-by-side sheet and we prepare one on the same basis for each option.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Baudouin-engined generator quotation",
        items: [
          "Load list in kW, with large motors and UPS loads marked",
          "Duty and expected running hours",
          "Number of sets and redundancy requirement",
          "Site conditions and noise limit",
          "Changeover or synchronizing arrangement from the SLD",
        ],
      },
      faqs: [
        { q: "Do you supply generator sets with Baudouin engines?", a: "Yes. We quote complete sets on Baudouin engines with Stamford or Leroy-Somer alternators and the panels that control them." },
        { q: "Can you compare Baudouin with another engine make?", a: "Yes. We price the options on the same duty and site conditions and provide a side-by-side datasheet comparison." },
        { q: "Can Baudouin-engined sets run in parallel?", a: "Yes, with a synchronizing panel and suitable controllers. We confirm the arrangement in the quotation." },
        { q: "Which Baudouin family suits a hotel or factory?", a: "Often the 6M family, but the right model depends on the load and duty. Send the load list and we propose the engine and rating." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات ديزل بمحركات Baudouin للمباني والمصانع في الإمارات",
        description:
          "تورّد ATA مولدات ديزل بمحركات Baudouin في الإمارات، بقدرات متوسطة وكبيرة للتشغيل الاحتياطي والرئيسي، مع لوحات AMF وATS والتزامن المناسبة لكل موقع.",
      },
      navLabel: "Baudouin",
      h1: "مولدات بمحركات Baudouin في الإمارات",
      intro:
        "تورّد ATA مولدات ديزل مبنية على محركات Baudouin للتشغيل الاحتياطي والرئيسي، مع مولدات تيار Stamford أو Leroy-Somer ولوحات AMF أو ATS أو التزامن التي يحتاجها موقعك، مسعّرة من قائمة الأحمال وطبيعة التشغيل.",
      summary: "مولدات بمحركات Baudouin للتشغيل الاحتياطي والرئيسي.",
      sections: [
        {
          heading: "محركات Baudouin في المولدات",
          paragraphs: [
            "لدى Baudouin خلفية طويلة في محركات الديزل البحرية، وتصنع كذلك محركات لتوليد الكهرباء، منها سلسلة PowerKit المصممة للمولدات. وتُعرّف المحركات بعدد الأسطوانات والعائلة، مثل 4M و6M و12M و16M، وهذا يشير تقريباً إلى فئة الحجم. ويُختار طراز المحرك الدقيق في عرض السعر وفق القدرة المطلوبة وطبيعة التشغيل وظروف الموقع.",
          ],
          table: {
            caption: "عائلات محركات Baudouin في المولدات",
            head: ["العائلة", "فئة الحجم", "التطبيقات المعتادة"],
            rows: [
              ["4M", "صغيرة إلى متوسطة", "المباني والورش والمخيمات"],
              ["6M", "متوسطة", "الفنادق والمصانع والمباني الأكبر ومواقع التشغيل الرئيسي"],
              ["12M و16M", "كبيرة", "المنشآت الصناعية والمستشفيات والمنشآت متعددة المولدات"],
            ],
            note: "استرشادي. يذكر عرض السعر طراز المحرك وقدرة المولد وفق طبيعة التشغيل المطبقة.",
          },
        },
        {
          heading: "متى تكون Baudouin خياراً مناسباً",
          bullets: [
            "عندما تذكر المواصفات أو القائمة المعتمدة Baudouin، أو تسمح بها ضمن علامات المحركات.",
            "عندما يريد العميل تسعير علامة محركات أخرى جنباً إلى جنب لأغراض الهندسة القيمية.",
            "لمواقع التشغيل الرئيسي التي حُددت فيها طبيعة التشغيل وساعاته بوضوح.",
            "عندما يشغّل الموقع أصلاً مولدات بمحركات Baudouin ويريد توحيد المحركات.",
          ],
          paragraphs: [
            "وعندما تذكر المواصفات علامة محركات مختلفة، نسعّر تلك العلامة أولاً ونقدم Baudouin كبديل فقط إذا سمح الاستشاري بذلك.",
          ],
        },
        {
          heading: "طبيعة التشغيل والتصنيف",
          paragraphs: [
            "كما في أي محرك، تعتمد القدرة التي يقدمها مولد بمحرك Baudouin على طبيعة التشغيل: احتياطي لتغطية انقطاع الشبكة، أو رئيسي للمواقع التي يكون فيها المولد المصدر الأساسي بحمل متغير، أو مستمر لحمل ثابت. ويعرّف ISO 8528-1 هذه التصنيفات. ونذكر أساس التصنيف في كل عرض سعر لتُقارن العروض من علامات المحركات المختلفة بشكل عادل.",
          ],
        },
        {
          heading: "اللوحات والتشغيل على التوازي",
          paragraphs: [
            "كثيراً ما تُركّب المولدات الأكبر بمحركات Baudouin أزواجاً أو مجموعات، إما للاحتياط أو لمتابعة الحمل المتغير بكفاءة بتشغيل المولدات وإيقافها مع تغير الطلب. ويتطلب ذلك لوحة تزامن مع توزيع الحمل، وعند الحاجة تشغيلاً وإيقافاً حسب الحمل. وللمولد الواحد تتولى لوحة AMF أو ATS انقطاع الشبكة وعودتها. ونسعّر اللوحات مع المولدات لتُختار وحدات التحكم والقواطع معاً.",
          ],
        },
        {
          heading: "الأداء العابر وخطوات الحمل",
          paragraphs: [
            "يصنّف ISO 8528-5 المولدات في فئات أداء من G1 إلى G4، حسب مقدار هبوط الجهد والتردد المسموح به وسرعة استعادتهما عند إضافة الحمل أو فصله. وتحتاج المواقع التي تضم معدات حساسة عادةً إلى فئة أعلى مما يحتاجه حمل إنارة بسيط. وإذا كانت مواصفاتك تحدد فئة أداء أو أقصى خطوة حمل، فأرفقها مع الطلب، لأنها تؤثر في طراز المحرك ومقاس مولد التيار، وأحياناً في عدد المولدات المطلوبة للموقع.",
          ],
        },
        {
          heading: "ظروف الموقع",
          paragraphs: [
            "في مواقع الإمارات تُختار أنظمة التبريد لأقصى درجة حرارة محيطة، وفلترة الهواء للغبار، والأغطية أو تهوية غرف المعدات للتبريد والضوضاء معاً. وتحتاج المواقع الساحلية إلى اهتمام بالتآكل. أخبرنا أين سيُركّب المولد وهل هناك حد للضوضاء، ونحدد مواصفات الحزمة وفق ذلك، بما في ذلك ترتيب خزان الوقود ومسار العادم.",
          ],
        },
        {
          heading: "المستندات والمقارنة",
          paragraphs: [
            "نقدم مع عرض السعر النشرة الفنية للمولد، وتشمل طراز المحرك ومولد التيار والقدرة وفق طبيعة التشغيل المذكورة واستهلاك الوقود عند الأحمال الجزئية والأبعاد. وإذا كنت تقارن بين علامات المحركات، فاطلب جدول مقارنة ونجهزه على الأساس نفسه لكل خيار.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد بمحرك Baudouin",
        items: [
          "قائمة الأحمال بالكيلوواط مع تمييز المحركات الكبيرة وأحمال UPS",
          "طبيعة التشغيل وساعات التشغيل المتوقعة",
          "عدد المولدات ومتطلبات الاحتياط",
          "ظروف الموقع وحد الضوضاء",
          "ترتيب التحويل أو التزامن من المخطط أحادي الخط",
        ],
      },
      faqs: [
        { q: "هل توردون مولدات بمحركات Baudouin؟", a: "نعم. نسعّر مولدات كاملة بمحركات Baudouin مع مولدات تيار Stamford أو Leroy-Somer واللوحات التي تتحكم فيها." },
        { q: "هل يمكنكم مقارنة Baudouin بعلامة محركات أخرى؟", a: "نعم. نسعّر الخيارات على طبيعة التشغيل وظروف الموقع نفسها، ونقدم مقارنة للنشرات الفنية جنباً إلى جنب." },
        { q: "هل يمكن تشغيل مولدات Baudouin على التوازي؟", a: "نعم، مع لوحة تزامن ووحدات تحكم مناسبة، ونؤكد الترتيب في عرض السعر." },
        { q: "أي عائلة Baudouin تناسب فندقاً أو مصنعاً؟", a: "غالباً عائلة 6M، لكن الطراز الصحيح يعتمد على الحمل وطبيعة التشغيل. أرسل قائمة الأحمال ونقترح المحرك والقدرة." },
      ],
    },
  },
};
