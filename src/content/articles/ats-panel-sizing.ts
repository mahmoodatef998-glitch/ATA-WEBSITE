import type { Article, Table } from "../types";

/** kVA → [FLC at 400 V, FLC at 415 V, next standard ATS rating]; unit-tested against kVA·1000/(√3·V). */
export const ATS_ROWS: [
  kva: number,
  at400: number,
  at415: number,
  ats: number,
][] = [
  [20, 29, 28, 40],
  [30, 43, 42, 63],
  [45, 65, 63, 80],
  [60, 87, 83, 100],
  [80, 115, 111, 125],
  [100, 144, 139, 160],
  [150, 217, 209, 250],
  [200, 289, 278, 315],
  [250, 361, 348, 400],
  [300, 433, 417, 500],
  [400, 577, 556, 630],
  [500, 722, 696, 800],
  [650, 938, 904, 1000],
  [800, 1155, 1113, 1250],
  [1000, 1443, 1391, 1600],
  [1250, 1804, 1739, 2000],
  [1500, 2165, 2087, 2500],
  [2000, 2887, 2782, 3200],
  [2500, 3608, 3478, 4000],
];

const rows = ATS_ROWS.map((r) => r.map(String));

const table = (caption: string, head: string[], note: string): Table => ({
  caption,
  head,
  rows,
  note,
});

export const atsSizing: Article = {
  slug: "ats-panel-sizing-for-generators",
  published: "2026-12-08",
  art: "ats",
  related: [
    "/switchgear/ats-panels",
    "/switchgear/amf-panels",
    "/switchgear/synchronizing-panels",
    "/generators",
    "/tools/panel-rfq-builder",
  ],
  content: {
    en: {
      meta: {
        title: "How to Size an ATS Panel for a Generator (A per kVA, 400 V)",
        description:
          "Size an ATS for a standby generator: full-load amps per kVA at 400 V and 415 V, the next standard rating, then poles, utilisation category and fault checks.",
      },
      navLabel: "Sizing an ATS for a generator",
      h1: "How to size an ATS panel for a generator: amps per kVA at 400 V",
      intro:
        "Work out the generator's full-load current, kVA × 1000 ÷ (√3 × voltage), which is about 1.44 A per kVA at 400 V, and choose the next standard switch rating above it. Then check the mains load the switch also carries, the room temperature, the fault level, the number of poles and the utilisation category.",
      summary:
        "Amps-per-kVA table at 400 V and 415 V, with the checks that fix the size.",
      sections: [
        {
          heading: "The quick method",
          paragraphs: [
            "An automatic transfer switch has to carry the current of whichever source is feeding the load, without overheating, and survive a fault downstream without damage. The starting point is the generator's full-load current.",
            "Full-load current (A) = kVA × 1000 ÷ (√3 × line voltage). At 400 V that is about 1.44 A per kVA; at 415 V about 1.39 A per kVA.",
            "Pick the standard switch rating at or just above that current, then work through the checks below before you fix the size.",
          ],
        },
        {
          heading: "Generator kVA to amps and ATS rating",
          table: table(
            "Generator rating, full-load current and next standard ATS rating (three-phase)",
            [
              "Generator (kVA)",
              "Full-load current at 400 V (A)",
              "Full-load current at 415 V (A)",
              "Next standard ATS rating (A)",
            ],
            "Currents rounded to the nearest amp; the ATS column is for 400 V. Some manufacturers use 320 A instead of 315 A. Check the selected switch's data at your room temperature.",
          ),
        },
        {
          heading: "Step by step",
          bullets: [
            "1. Decide what the switch carries. If it changes over the whole building at the main incomer, it carries the full mains load when the utility supply is on, and that can be larger than the generator. Size it to the larger of the two.",
            "2. Calculate the full-load current from the generator kVA, or from the maximum demand of the load if that is larger, using the formula above.",
            "3. Choose the next standard rating at or above that current.",
            "4. Check that the rating holds inside its enclosure and at the room temperature. UAE plant rooms and outdoor enclosures run hot, and manufacturers publish derating for ambient temperature and for mounting in an enclosure.",
            "5. Check the short-circuit rating. The switch's rated short-time withstand current, or its conditional short-circuit rating with the specified upstream protective device, must cover the prospective fault current at its terminals. On the mains side that is set by the transformer and is usually far higher than anything the generator can deliver.",
            "6. Choose 3-pole or 4-pole. Where the generator's star point is earthed at the generator, a 4-pole switch that also switches the neutral avoids parallel neutral paths that can upset earth fault protection. The consultant's earthing design decides.",
            "7. Choose the switch class and the utilisation category, described next.",
          ],
        },
        {
          heading: "PC or CB class, and utilisation categories",
          paragraphs: [
            "IEC 60947-6-1 covers transfer switching equipment. A PC class switch can make and withstand short-circuit current but is not designed to break it, so the upstream protection does that job. A CB class switch includes overcurrent releases and can break fault current itself.",
            "The utilisation category says what kind of load the switch has been tested to switch. The suffix A means frequent operation and B means infrequent operation:",
          ],
          bullets: [
            "AC-31: non-inductive or slightly inductive loads.",
            "AC-32: mixed resistive and inductive loads, including moderate overloads.",
            "AC-33: motor loads, or mixed loads with motors, resistive loads and up to 30 % incandescent lamps.",
            "AC-35: electric discharge lamp loads.",
            "AC-36: incandescent lamp loads.",
          ],
          outro: [
            "Building standby systems usually feed pumps, fans, lifts and air conditioning as well as lighting and sockets, so AC-33 is the usual starting point. Pick A or B by how often the switch will operate in service and in testing.",
          ],
        },
        {
          heading: "Worked example: a generator feeding an essential bus",
          paragraphs: [
            "A 500 kVA, 400 V generator feeds an essential services board through a transfer switch. Full-load current = 500 × 1000 ÷ (√3 × 400) ≈ 722 A, so the next standard rating is 800 A.",
            "The load includes fire and booster pumps, so the category is AC-33. The generator's neutral is earthed at the generator, so the switch is 4-pole. The last check is the fault rating: the switch's short-time withstand or conditional rating must cover the fault level of the mains feeder at the board, taken from the design's fault calculation.",
          ],
        },
        {
          heading: "Worked example: a transfer switch at the main incomer",
          paragraphs: [
            "A building has a 1000 kVA transformer and a 500 kVA standby generator. The transfer switch sits at the main incomer, and a load-shedding scheme drops non-essential loads before the generator picks up the rest.",
            "On mains, the switch carries up to the transformer's full-load current: 1000 × 1000 ÷ (√3 × 400) ≈ 1443 A. Sizing it to the generator would give 800 A, which is far too small. The switch is 1600 A, and the load-shedding controls make sure the generator never sees more load than it can carry.",
          ],
        },
        {
          heading: "Common mistakes",
          bullets: [
            "Sizing to the generator when the switch also carries the mains load.",
            "Ignoring derating for a hot room or a sealed outdoor enclosure.",
            "Checking breaking or withstand capacity on the generator side only, when the mains fault level is usually the higher one.",
            "Using a 3-pole switch where the earthing arrangement needs the neutral switched.",
            "Forgetting the control side: mains-fail and return delays, generator cool-down, manual override, bypass and BMS signals.",
          ],
          outro: [
            "If you are choosing the set as well, our [generators](/generators) page lists what we supply alongside the changeover panel.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an ATS quotation",
        items: [
          "Generator rating (kVA), voltage and neutral earthing arrangement",
          "Transformer rating, or the mains maximum demand the switch must carry",
          "Fault level at the switch location",
          "Number of poles, switch class and approved brands",
          "Control requirements: timers, manual override, bypass and BMS signals",
        ],
      },
      faqs: [
        {
          q: "Why is the ATS rating higher than the generator's current?",
          a: "Switches come in standard ratings, so you pick the next one up. It can also be higher because the switch carries the mains load, which may be larger than the generator.",
        },
        {
          q: "Can I use 415 V figures for a 400 V system?",
          a: "UAE low-voltage systems are 400/230 V nominal. Using 415 V gives a slightly lower current, about 1.39 A per kVA instead of 1.44, so on a 400 V system it understates the current. Use the voltage your system actually runs at.",
        },
        {
          q: "Is a motorised changeover switch or two interlocked breakers better?",
          a: "Both are used. A motorised transfer switch is compact and purpose-built for changeover; two interlocked breakers add overcurrent protection on each source and suit larger ratings. The choice depends on protection needs, space and the specification.",
        },
        {
          q: "Does the ATS need to be rated for the generator's fault current?",
          a: "Yes, but a generator's fault contribution is usually much lower than the mains fault level, so the mains side normally sets the requirement.",
        },
        {
          q: "What is the difference between an ATS and an AMF panel?",
          a: "An ATS switches the load between two sources. An AMF panel adds generator control: it detects mains failure, starts and stops the generator and protects it. Many installations use both together.",
        },
      ],
    },
    ar: {
      meta: {
        title: "كيف تحدد مقاس لوحة ATS للمولد: جدول الأمبير لكل kVA",
        description:
          "حدد مقاس مفتاح التحويل التلقائي للمولد الاحتياطي: تيار الحمل الكامل لكل kVA عند 400 و415 فولت، والقيمة القياسية التالية، ثم الأقطاب وفئة الاستخدام والقصر.",
      },
      navLabel: "تحديد مقاس لوحة ATS للمولد",
      h1: "كيف تحدد مقاس لوحة ATS للمولد: الأمبير لكل kVA عند 400 فولت",
      intro:
        "احسب تيار الحمل الكامل للمولد بقسمة kVA × 1000 على (√3 × الجهد)، أي نحو 1.44 أمبير لكل kVA عند 400 فولت، ثم اختر أقرب قيمة قياسية أعلى للمفتاح. بعدها تحقق من حمل الشبكة الذي يمر عبر المفتاح، ومن حرارة الغرفة وتيار القصر وعدد الأقطاب وفئة الاستخدام.",
      summary:
        "جدول الأمبير لكل kVA عند 400 و415 فولت، مع الفحوص التي تثبّت المقاس.",
      sections: [
        {
          heading: "الطريقة السريعة",
          paragraphs: [
            "يجب أن يحمل مفتاح التحويل التلقائي تيار المصدر الذي يغذي الحمل، أياً كان، دون أن يسخن فوق حدوده، وأن يصمد أمام عطل يحدث بعده دون أن يتلف. ونقطة البداية هي تيار الحمل الكامل للمولد.",
            "تيار الحمل الكامل (أمبير) = kVA × 1000 ÷ (√3 × جهد الخط). عند 400 فولت يساوي ذلك نحو 1.44 أمبير لكل kVA، وعند 415 فولت نحو 1.39 أمبير لكل kVA.",
            "اختر قيمة المفتاح القياسية المساوية لهذا التيار أو الأعلى منه مباشرة، ثم راجع الفحوص التالية قبل تثبيت المقاس.",
          ],
        },
        {
          heading: "من kVA المولد إلى الأمبير وقيمة المفتاح",
          table: table(
            "قدرة المولد وتيار الحمل الكامل والقيمة القياسية التالية لمفتاح ATS (ثلاثي الطور)",
            [
              "المولد (kVA)",
              "تيار الحمل الكامل عند 400 فولت (أمبير)",
              "تيار الحمل الكامل عند 415 فولت (أمبير)",
              "القيمة القياسية التالية للمفتاح (أمبير)",
            ],
            "التيارات مقرّبة لأقرب أمبير، وعمود المفتاح محسوب عند 400 فولت. بعض الشركات المصنعة تستخدم 320 أمبير بدلاً من 315. راجع بيانات المفتاح المختار عند حرارة غرفتك.",
          ),
        },
        {
          heading: "خطوة بخطوة",
          bullets: [
            "1. حدد ما يحمله المفتاح. إن كان يحوّل المبنى كله عند القاطع الرئيسي، فهو يحمل حمل الشبكة كاملاً عندما تكون التغذية العامة متوفرة، وقد يكون هذا الحمل أكبر من قدرة المولد. اختر المقاس على أساس الأكبر بينهما.",
            "2. احسب تيار الحمل الكامل من قدرة المولد بالـkVA، أو من الحمل الأقصى إن كان أكبر، بالمعادلة السابقة.",
            "3. اختر القيمة القياسية التالية المساوية لهذا التيار أو الأعلى منه.",
            "4. تحقق من أن القيمة تصمد داخل الغلاف وعند حرارة الغرفة. غرف المعدات والأغلفة الخارجية في الإمارات حارة، والشركات المصنعة تنشر معاملات تخفيض لحرارة المحيط وللتركيب داخل غلاف.",
            "5. تحقق من تيار القصر. يجب أن يغطي تيار التحمل قصير المدة للمفتاح، أو قيمة القصر المشروطة مع جهاز الحماية المحدد قبله، تيارَ القصر المتوقع عند أطرافه. في جهة الشبكة يحدد المحول هذا التيار، وهو عادة أعلى بكثير مما يستطيع المولد تقديمه.",
            "6. اختر ثلاثة أقطاب أو أربعة. عندما تُؤرَّض نقطة النجمة للمولد عند المولد نفسه، فإن المفتاح رباعي الأقطاب الذي يحوّل المحايد أيضاً يمنع مسارات المحايد المتوازية التي قد تُربك حماية التسرب الأرضي. وتصميم التأريض من الاستشاري هو الذي يحسم ذلك.",
            "7. اختر فئة المفتاح وفئة الاستخدام كما هو موضح أدناه.",
          ],
        },
        {
          heading: "فئة PC أو CB وفئات الاستخدام",
          paragraphs: [
            "تغطي المواصفة IEC 60947-6-1 معدات التحويل. المفتاح من فئة PC يستطيع غلق الدائرة على تيار القصر وتحمّله، لكنه غير مصمم لقطعه، فتتولى الحماية التي قبله هذه المهمة. أما المفتاح من فئة CB فيتضمن وحدات فصل للتيار الزائد ويستطيع قطع تيار العطل بنفسه.",
            "فئة الاستخدام تبين نوع الحمل الذي اختُبر المفتاح على تحويله، والحرف A يعني تشغيلاً متكرراً والحرف B تشغيلاً غير متكرر:",
          ],
          bullets: [
            "AC-31: أحمال غير حثية أو قليلة الحثية.",
            "AC-32: أحمال مختلطة مقاومة وحثية، تشمل أحمالاً زائدة معتدلة.",
            "AC-33: أحمال محركات، أو أحمال مختلطة تضم محركات وأحمالاً مقاومة وحتى 30 % من مصابيح التوهج.",
            "AC-35: أحمال مصابيح التفريغ الكهربائي.",
            "AC-36: أحمال مصابيح التوهج.",
          ],
          outro: [
            "أنظمة الطوارئ في المباني تغذي عادة المضخات والمراوح والمصاعد والتكييف إلى جانب الإنارة والمقابس، لذا تكون AC-33 نقطة البداية المعتادة. ويُختار A أو B حسب عدد مرات تشغيل المفتاح في الخدمة وفي الاختبارات.",
          ],
        },
        {
          heading: "مثال محلول: مولد يغذي لوحة الأحمال الأساسية",
          paragraphs: [
            "مولد 500 kVA بجهد 400 فولت يغذي لوحة الخدمات الأساسية عبر مفتاح تحويل. تيار الحمل الكامل = 500 × 1000 ÷ (√3 × 400) ≈ 722 أمبير، فتكون القيمة القياسية التالية 800 أمبير.",
            "يشمل الحمل مضخات الحريق ومضخات رفع الضغط، فتكون الفئة AC-33، ونقطة نجمة المولد مؤرَّضة عنده، فيكون المفتاح رباعي الأقطاب. يبقى فحص تيار القصر: يجب أن يغطي تيار التحمل قصير المدة أو القيمة المشروطة للمفتاح تيارَ القصر لتغذية الشبكة عند اللوحة، كما يظهر في حسابات القصر الخاصة بالتصميم.",
          ],
        },
        {
          heading: "مثال محلول: مفتاح التحويل عند القاطع الرئيسي",
          paragraphs: [
            "مبنى لديه محول 1000 kVA ومولد احتياطي 500 kVA، ومفتاح التحويل عند القاطع الرئيسي، مع نظام لتخفيف الأحمال يفصل الأحمال غير الأساسية قبل أن يلتقط المولد الباقي.",
            "في وضع الشبكة يحمل المفتاح حتى تيار الحمل الكامل للمحول: 1000 × 1000 ÷ (√3 × 400) ≈ 1443 أمبير. لو اختير المقاس على أساس المولد لكان 800 أمبير، وهو أصغر بكثير من اللازم. المفتاح هنا 1600 أمبير، ونظام تخفيف الأحمال يضمن ألا يزيد الحمل على المولد عما يستطيع حمله.",
          ],
        },
        {
          heading: "أخطاء شائعة",
          bullets: [
            "اختيار المقاس على أساس المولد بينما يحمل المفتاح حمل الشبكة أيضاً.",
            "إهمال تخفيض القيمة في غرفة حارة أو غلاف خارجي محكم.",
            "التحقق من قدرة القطع أو التحمل في جهة المولد فقط، مع أن تيار القصر من الشبكة هو الأعلى عادة.",
            "استخدام مفتاح ثلاثي الأقطاب حيث يتطلب نظام التأريض تحويل المحايد.",
            "نسيان جانب التحكم: تأخير انقطاع الشبكة وعودتها، وتبريد المولد، والتشغيل اليدوي، والتجاوز، وإشارات نظام إدارة المبنى.",
          ],
          outro: [
            "وإن كنت تختار المولد أيضاً، فصفحة [المولدات](/generators) تعرض ما نورّده مع لوحة التحويل.",
          ],
        },
      ],
      rfq: {
        heading: "ما نحتاجه لتسعير لوحة ATS",
        items: [
          "قدرة المولد بالـkVA وجهده وطريقة تأريض المحايد",
          "قدرة المحول، أو الحمل الأقصى من الشبكة الذي يحمله المفتاح",
          "تيار القصر في موقع المفتاح",
          "عدد الأقطاب وفئة المفتاح والعلامات المعتمدة",
          "متطلبات التحكم: المؤقتات والتشغيل اليدوي والتجاوز وإشارات نظام إدارة المبنى",
        ],
      },
      faqs: [
        {
          q: "لماذا تكون قيمة مفتاح ATS أعلى من تيار المولد؟",
          a: "لأن المفاتيح تأتي بقيم قياسية فتختار القيمة التالية الأعلى. وقد تكون أعلى أيضاً لأن المفتاح يحمل حمل الشبكة الذي قد يتجاوز قدرة المولد.",
        },
        {
          q: "هل أستخدم أرقام 415 فولت لنظام 400 فولت؟",
          a: "الجهد الاسمي لشبكات الجهد المنخفض في الإمارات 400/230 فولت. استخدام 415 فولت يعطي تياراً أقل قليلاً، نحو 1.39 أمبير لكل kVA بدلاً من 1.44، أي أنه يقلل التيار الفعلي في نظام 400 فولت. استخدم الجهد الذي يعمل عليه نظامك فعلاً.",
        },
        {
          q: "أيهما أفضل: مفتاح تحويل بمحرك أم قاطعان متشابكان؟",
          a: "يُستخدم الاثنان. مفتاح التحويل بمحرك صغير الحجم ومصمم للتحويل تحديداً، أما القاطعان المتشابكان فيضيفان حماية من التيار الزائد لكل مصدر ويناسبان القيم الكبيرة. ويعتمد الاختيار على متطلبات الحماية والمساحة والمواصفات.",
        },
        {
          q: "هل يجب أن يتحمل مفتاح ATS تيار القصر من المولد؟",
          a: "نعم، لكن مساهمة المولد في تيار القصر أقل عادة بكثير من تيار القصر من الشبكة، لذا تحدد جهة الشبكة المتطلب في الغالب.",
        },
        {
          q: "ما الفرق بين لوحة ATS ولوحة AMF؟",
          a: "لوحة ATS تحوّل الحمل بين مصدرين. أما لوحة AMF فتضيف التحكم بالمولد: تكتشف انقطاع الشبكة، وتشغّل المولد وتوقفه وتحميه. وكثير من المنشآت تستخدم الاثنتين معاً.",
        },
      ],
    },
  },
};
