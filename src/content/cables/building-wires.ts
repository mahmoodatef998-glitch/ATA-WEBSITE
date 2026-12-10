import type { TopicEntry } from "../types";

export const buildingWires: TopicEntry = {
  slug: "building-wires",
  art: "wire",
  brands: ["LS", "RR Kabel"],
  siblings: ["lv-power-cables", "fire-resistant-lszh-cables", "flexible-cables"],
  content: {
    en: {
      meta: {
        title: "Building Wire Supplier in UAE: PVC & LSZH Single-Core",
        description:
          "Single-core building wires for UAE villas, apartments and offices: PVC and LSZH insulated copper wires from 1.5 to 16 mm² and above for conduit and trunking.",
      },
      navLabel: "Building wires",
      h1: "Building Wires: PVC and LSZH Single-Core Copper",
      intro:
        "Building wires are the single-core copper conductors pulled through conduit and trunking to feed lights, sockets and small power from the distribution board. ATA supplies PVC and LSZH building wires in standard colours and sizes for residential, commercial and public buildings in the UAE.",
      summary: "PVC and LSZH single-core copper wires for conduit and trunking.",
      sections: [
        {
          heading: "PVC or LSZH wires",
          paragraphs: [
            "Standard PVC-insulated wires (for example to BS 6004 or IEC 60227) are the most common choice for villas and apartments. LSZH wires (for example to BS 7211) give off little smoke and no halogen gas if they burn, and are specified for public buildings, hospitals, malls, car parks and other enclosed spaces where many people may need to escape. Your specification states which one applies; both are rated 450/750 V.",
          ],
        },
        {
          heading: "Typical sizes and circuits",
          table: {
            caption: "Common building wire sizes",
            head: ["Size", "Typical circuit", "Typical protective device"],
            rows: [
              ["1.5 mm²", "Lighting", "6–10 A MCB"],
              ["2.5 mm²", "Socket outlets, small appliances", "16–20 A MCB, or 32 A on ring circuits"],
              ["4 mm²", "Water heaters, split AC units, radial sockets", "20–32 A MCB"],
              ["6 mm²", "Cookers, larger AC units", "32–40 A MCB"],
              ["10–16 mm²", "Sub-circuits, small DB feeders", "40–63 A MCB"],
            ],
            note: "Indicative only. Cable size depends on the installation method, grouping, ambient temperature and voltage drop; follow the designer's circuit schedule.",
          },
        },
        {
          heading: "Colours and identification",
          paragraphs: [
            "Core colours follow the specification and the local authority's rules. The IEC 60445 harmonised colours are brown, black and grey for phases, blue for neutral and green-and-yellow for protective earth. Check older buildings before extending them, because some existing installations use different colours, and mixed colour codes in one board cause mistakes during maintenance.",
          ],
        },
        {
          heading: "Conductor type and packaging",
          bullets: [
            "Class 1 solid conductors for the smallest sizes, class 2 stranded conductors from about 4 mm² upwards, and flexible class 5 conductors where the specification asks for them.",
            "Supplied in 100 m coils for most sizes, and on drums for larger sizes or long runs.",
            "Earth wires in green-and-yellow in the same sizes as the circuit conductors, or as specified.",
            "Wires for panel internal wiring in flexible versions and the colours the panel specification requires.",
          ],
        },
        {
          heading: "Installation points",
          bullets: [
            "Do not overfill conduits and trunking; follow the fill factors in the specification or the wiring regulations used.",
            "Derate for grouping when many circuits share one conduit or trunking.",
            "Keep wires in hot roof spaces and external walls away from direct heat, or size them for the higher temperature.",
          ],
        },
        {
          "heading": "Estimating quantities",
          "paragraphs": [
            "Wire quantities are usually taken from the conduit lengths on the drawings, plus allowances for drops to boards, risers and terminations. Estimators often add 10–15 % to the measured length and adjust it for the site. Ordering by size and colour per floor or per phase of the works helps the site team control stock and reduces offcuts."
          ]
        },
      ],
      rfq: {
        heading: "What to include in a building wire RFQ",
        items: [
          "Size, colour and quantity (coils or metres) for each wire",
          "PVC or LSZH, and the standard named in the specification",
          "Approved makes",
          "Delivery schedule if materials are needed in phases",
        ],
      },
      faqs: [
        {
          q: "What size wire is used for lighting and sockets?",
          a: "Lighting circuits commonly use 1.5 mm² and socket circuits 2.5 mm², but the final size depends on the protective device, the installation method and voltage drop. Follow the designer's circuit schedule.",
        },
        {
          q: "When do I need LSZH wires instead of PVC?",
          a: "When the specification calls for them, usually in public buildings, hospitals, malls, car parks and other enclosed spaces where smoke and toxic gas in a fire would endanger people.",
        },
        {
          q: "How are building wires packed?",
          a: "Most sizes come in 100 m coils; larger sizes and long runs come on drums. Tell us the quantity per size and colour and we will quote in the right packaging.",
        },
        {
          q: "Which brands of building wire do you supply?",
          a: "We supply building wires from LS and RR Kabel and quote other makes from your approved list where we can source them.",
        },
        {
          "q": "Can LSZH wires be used in a villa?",
          "a": "Yes. LSZH wires can be used anywhere PVC wires are allowed. They are mainly specified where smoke would endanger many people, but some owners choose them for homes as well."
        },
      ],
    },
    ar: {
      meta: {
        title: "أسلاك كهرباء للمباني في الإمارات: أسلاك PVC وLSZH مفردة",
        description:
          "أسلاك مبانٍ مفردة للفلل والشقق والمكاتب في الإمارات: أسلاك نحاسية معزولة بـ PVC أو LSZH من 1.5 حتى 16 ملم² وأكبر، للتمديد داخل المواسير والمجاري الكهربائية.",
      },
      navLabel: "أسلاك المباني",
      h1: "أسلاك المباني: أسلاك نحاس مفردة PVC وLSZH",
      intro:
        "أسلاك المباني هي الموصلات النحاسية المفردة التي تُسحب داخل المواسير والمجاري لتغذية الإنارة والمقابس والأحمال الصغيرة من لوحة التوزيع. تورّد ATA أسلاك PVC وLSZH بالألوان والمقاسات القياسية للمباني السكنية والتجارية والعامة في الإمارات.",
      summary: "أسلاك نحاس مفردة PVC وLSZH للمواسير والمجاري.",
      sections: [
        {
          heading: "أسلاك PVC أم LSZH",
          paragraphs: [
            "الأسلاك المعزولة بـ PVC القياسية (مثل BS 6004 أو IEC 60227) هي الخيار الأكثر شيوعاً للفلل والشقق. أما أسلاك LSZH (مثل BS 7211) فتطلق دخاناً قليلاً ولا تطلق غازات هالوجينية إذا احترقت، وتُحدد للمباني العامة والمستشفيات والمراكز التجارية والمواقف والأماكن المغلقة الأخرى التي قد يحتاج فيها كثير من الناس إلى الإخلاء. مواصفتك هي التي تحدد النوع، وكلاهما بجهد 450/750 فولت.",
          ],
        },
        {
          heading: "المقاسات والدوائر المعتادة",
          table: {
            caption: "مقاسات أسلاك المباني الشائعة",
            head: ["المقاس", "الدائرة المعتادة", "جهاز الحماية المعتاد"],
            rows: [
              ["1.5 ملم²", "الإنارة", "قاطع MCB من 6 إلى 10 أمبير"],
              ["2.5 ملم²", "المقابس والأجهزة الصغيرة", "قاطع MCB من 16 إلى 20 أمبير، أو 32 أمبير للدوائر الحلقية"],
              ["4 ملم²", "سخانات المياه والمكيفات المنفصلة والمقابس الشعاعية", "قاطع MCB من 20 إلى 32 أمبير"],
              ["6 ملم²", "المواقد والمكيفات الأكبر", "قاطع MCB من 32 إلى 40 أمبير"],
              ["10–16 ملم²", "الدوائر الفرعية ومغذيات اللوحات الصغيرة", "قاطع MCB من 40 إلى 63 أمبير"],
            ],
            note: "قيم استرشادية فقط. يعتمد المقاس على طريقة التمديد والتجميع والحرارة المحيطة وهبوط الجهد، فاتبع جدول الدوائر لدى المصمم.",
          },
        },
        {
          heading: "الألوان والتمييز",
          paragraphs: [
            "تتبع ألوان الموصلات المواصفة وقواعد الهيئة المحلية. ألوان IEC 60445 الموحدة هي البني والأسود والرمادي للأطوار، والأزرق للتعادل، والأخضر والأصفر للأرضي الوقائي. افحص المباني القديمة قبل توسعتها، لأن بعض التركيبات القائمة تستخدم ألواناً مختلفة، وخلط نظامي ألوان في لوحة واحدة يسبب أخطاء أثناء الصيانة.",
          ],
        },
        {
          heading: "نوع الموصل والتعبئة",
          bullets: [
            "موصلات مصمتة من الفئة 1 لأصغر المقاسات، ومجدولة من الفئة 2 من نحو 4 ملم² فما فوق، ومرنة من الفئة 5 حين تطلبها المواصفة.",
            "تُورّد في لفات 100 متر لمعظم المقاسات، وعلى بكرات للمقاسات الأكبر أو التمديدات الطويلة.",
            "أسلاك أرضي باللون الأخضر والأصفر بمقاسات موصلات الدائرة نفسها أو حسب المواصفة.",
            "أسلاك للتمديدات الداخلية في اللوحات بنسخ مرنة وبالألوان التي تطلبها مواصفة اللوحة.",
          ],
        },
        {
          heading: "نقاط التركيب",
          bullets: [
            "لا تملأ المواسير والمجاري أكثر من اللازم، واتبع نسب الملء في المواصفة أو قواعد التمديدات المعتمدة.",
            "طبّق معامل التجميع حين تشترك دوائر كثيرة في ماسورة أو مجرى واحد.",
            "أبعد الأسلاك في الأسقف الحارة والجدران الخارجية عن الحرارة المباشرة، أو اختر مقاسها لدرجة الحرارة الأعلى.",
          ],
        },
        {
          "heading": "تقدير الكميات",
          "paragraphs": [
            "تُحسب كميات الأسلاك عادة من أطوال المواسير في الرسومات، مع إضافة نسب للنزول إلى اللوحات والصواعد ونقاط الإنهاء. كثيراً ما يضيف المقدّرون 10–15% إلى الطول المقاس ويعدّلونها حسب الموقع. الطلب حسب المقاس واللون لكل طابق أو لكل مرحلة من الأعمال يساعد فريق الموقع على ضبط المخزون ويقلل الفضلات."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر أسلاك المباني",
        items: [
          "المقاس واللون والكمية (لفات أو أمتار) لكل سلك",
          "PVC أو LSZH والمواصفة المذكورة في المشروع",
          "العلامات المعتمدة",
          "جدول التسليم إن كانت المواد مطلوبة على مراحل",
        ],
      },
      faqs: [
        {
          q: "ما مقاس السلك المستخدم للإنارة والمقابس؟",
          a: "تستخدم دوائر الإنارة عادة 1.5 ملم² ودوائر المقابس 2.5 ملم²، لكن المقاس النهائي يعتمد على جهاز الحماية وطريقة التمديد وهبوط الجهد. اتبع جدول الدوائر لدى المصمم.",
        },
        {
          q: "متى أحتاج أسلاك LSZH بدلاً من PVC؟",
          a: "حين تطلبها المواصفة، وعادة في المباني العامة والمستشفيات والمراكز التجارية والمواقف والأماكن المغلقة التي يعرّض فيها الدخان والغازات السامة الناس للخطر أثناء الحريق.",
        },
        {
          q: "كيف تُعبأ أسلاك المباني؟",
          a: "معظم المقاسات في لفات 100 متر، والمقاسات الأكبر والتمديدات الطويلة على بكرات. أخبرنا بالكمية لكل مقاس ولون وسنسعّر بالتعبئة المناسبة.",
        },
        {
          q: "ما علامات أسلاك المباني التي توردونها؟",
          a: "نورد أسلاك المباني من LS وRR Kabel، ونسعّر علامات أخرى من قائمتك المعتمدة حين يتاح لنا توفيرها.",
        },
        {
          "q": "هل يمكن استخدام أسلاك LSZH في الفيلا؟",
          "a": "نعم. يمكن استخدام أسلاك LSZH في أي مكان يُسمح فيه بأسلاك PVC. وتُحدد غالباً حيث يعرّض الدخان عدداً كبيراً من الناس للخطر، لكن بعض الملاك يختارونها لمنازلهم أيضاً."
        },
        {
          "q": "هل تختلف ألوان الأسلاك بين المباني القديمة والجديدة؟",
          "a": "قد تختلف. تستخدم المشاريع الحديثة غالباً ألوان IEC 60445، بينما تستخدم بعض التركيبات القديمة ألواناً أخرى. راجع اللوحة القائمة قبل أي توسعة، والتزم بنظام ألوان واحد داخل اللوحة نفسها."
        },
      ],
    },
  },
};
