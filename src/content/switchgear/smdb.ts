import type { TopicEntry } from "../types";

export const smdb: TopicEntry = {
  slug: "smdb",
  art: "panel",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS", "Legrand"],
  siblings: ["mdb", "distribution-boards", "control-panels"],
  content: {
    en: {
      meta: {
        title: "SMDB Panel Supplier UAE: Sub-Main Distribution Boards",
        description:
          "Sub-main distribution boards (SMDB) for UAE towers, villas, plant rooms and tenants: MCCB incomers from 100 to 800 A, sub-metering and Form 2b/3b layouts.",
      },
      navLabel: "SMDB panels",
      h1: "SMDB Panels: Sub-Main Distribution Boards",
      intro:
        "An SMDB takes one feeder from the main board and distributes it to a floor, a plant room, a tenant or an outdoor area. ATA designs and supplies SMDBs from 100 A to 800 A with the incomer, metering and outgoing ways your SLD calls for.",
      summary: "Sub-main boards 100–800 A with MCCB incomers and sub-metering.",
      sections: [
        {
          heading: "Where SMDBs sit in the network",
          paragraphs: [
            "Between the MDB and the final distribution boards there is usually one level of sub-main boards. In a residential tower that is often one SMDB per floor or per group of floors; in a mall it is one per tenant zone; in a hospital or factory it is one per plant room or process area. Each SMDB groups the circuits for that area so they can be isolated, metered and maintained without touching the main board.",
            "Because each SMDB is fed by a single MDB feeder, the two must be coordinated: the MDB breaker protects the cable to the SMDB, and the SMDB's own breakers must clear downstream faults first.",
          ],
        },
        {
          heading: "Typical SMDB configurations",
          table: {
            caption: "Common SMDB arrangements in UAE projects",
            head: ["Application", "Typical incomer", "Typical outgoing"],
            rows: [
              ["Residential floor in a tower", "250–400 A MCCB", "MCCBs 63–125 A to apartment DBs"],
              ["Mechanical plant room", "400–630 A MCCB", "MCCBs to pumps, AHUs and the MCC"],
              ["Retail or office tenant", "100–250 A MCCB", "MCCBs and MCBs with a tenant kWh meter"],
              ["Car park and landscape lighting", "100–250 A MCCB", "MCBs with contactors, timers or photocells"],
              ["Villa or low-rise building", "100–200 A MCCB", "MCBs to DBs, AC units and the pool pump"],
            ],
            note: "Indicative. Ratings come from the load schedule and the MDB feeder size.",
          },
        },
        {
          heading: "Incomer: MCCB or switch-disconnector",
          paragraphs: [
            "Most UAE specifications use an MCCB as the SMDB incomer, which gives local overload and short-circuit protection and a clear isolation point. Where the MDB feeder already protects the cable and the specification allows it, a switch-disconnector can be used instead. Either way, the incomer must be lockable in the off position for safe maintenance.",
          ],
        },
        {
          heading: "Features specified on SMDBs",
          bullets: [
            "Sub-metering: kWh or multifunction meters for tenant billing or energy monitoring, with Modbus output to the BMS where required.",
            "Lighting control: contactors with timers, photocells or BMS signals for common areas and car parks.",
            "Earth leakage protection on outgoing circuits that need it, using RCBOs or MCCBs with earth leakage modules.",
            "Surge protection (Type 2 SPD) where the board feeds sensitive equipment.",
            "Form 2b or Form 3b separation, wall-mounted for smaller boards and floor-standing above roughly 400 A.",
            "Spare ways, typically 20 %, and space for future meters.",
          ],
        },
        {
          heading: "Getting selectivity right",
          paragraphs: [
            "A fault in an apartment DB should trip the apartment breaker, not the floor SMDB, and a fault in the SMDB should not trip the MDB. We check the breaker combinations against the manufacturer's selectivity tables and keep each chain within one brand where possible. Mixing brands between levels is allowed, but it makes selectivity harder to prove.",
          ],
        },
        {
          heading: "Brands we supply for SMDBs",
          paragraphs: [
            "We supply MCCBs, MCBs, meters and enclosures from Schneider Electric, ABB, Eaton, LS and Legrand, matched to the approved vendor list of your project.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an SMDB RFQ",
        items: [
          "Panel schedule or SLD with the incomer and each outgoing rating",
          "Metering requirements (kWh, multifunction, BMS output)",
          "Wall-mounted or floor-standing, IP rating and form of separation",
          "Fault level at the board, if known",
          "Number of identical boards (for example one per floor)",
        ],
      },
      faqs: [
        {
          q: "What is the difference between an SMDB and a DB?",
          a: "An SMDB distributes power to several boards or large loads in an area, usually with MCCB outgoing ways. A DB is the final board feeding lighting, sockets and small power circuits with MCBs or RCBOs.",
        },
        {
          q: "Does an SMDB need an MCCB incomer?",
          a: "Most UAE specifications ask for one. A switch-disconnector can be accepted when the upstream MDB breaker already protects the feeder cable, but follow your consultant's specification.",
        },
        {
          q: "Can an SMDB include tenant metering?",
          a: "Yes. SMDBs often carry kWh or multifunction meters per tenant or per outgoing feeder, with a Modbus output so the BMS can read consumption.",
        },
        {
          q: "Do you supply repeated SMDBs for every floor of a tower?",
          a: "Yes. Typical-floor boards are designed once, approved once and supplied as a batch, which keeps the drawings and spare parts consistent across the building.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحة SMDB في الإمارات: لوحات التوزيع الفرعية للمباني",
        description:
          "لوحات التوزيع الفرعية SMDB للأبراج والفلل وغرف المعدات والمستأجرين في الإمارات: قواطع MCCB رئيسية من 100 حتى 800 أمبير، عدادات فرعية وترتيب فصل Form 2b أو 3b.",
      },
      navLabel: "لوحات SMDB",
      h1: "لوحات SMDB: لوحات التوزيع الفرعية",
      intro:
        "تأخذ لوحة SMDB مخرجاً واحداً من اللوحة الرئيسية وتوزعه على طابق أو غرفة معدات أو مستأجر أو منطقة خارجية. تصمم ATA وتورّد لوحات SMDB من 100 حتى 800 أمبير بالقاطع الرئيسي والعدادات والمخارج التي يحددها مخططك.",
      summary: "لوحات فرعية 100–800 أمبير بقواطع MCCB رئيسية وعدادات فرعية.",
      sections: [
        {
          heading: "موقع لوحات SMDB في الشبكة",
          paragraphs: [
            "بين اللوحة الرئيسية ولوحات التوزيع النهائية يوجد عادة مستوى من اللوحات الفرعية. في البرج السكني تكون غالباً لوحة لكل طابق أو لكل مجموعة طوابق، وفي المراكز التجارية لوحة لكل منطقة مستأجرين، وفي المستشفيات والمصانع لوحة لكل غرفة معدات أو منطقة إنتاج. تجمع كل لوحة فرعية دوائر منطقتها بحيث يمكن عزلها وقياس استهلاكها وصيانتها دون المساس باللوحة الرئيسية.",
            "ولأن كل لوحة فرعية تتغذى من مخرج واحد في اللوحة الرئيسية، يجب التنسيق بينهما: قاطع اللوحة الرئيسية يحمي كابل التغذية، وقواطع اللوحة الفرعية يجب أن تفصل الأعطال بعدها أولاً.",
          ],
        },
        {
          heading: "ترتيبات شائعة للوحات SMDB",
          table: {
            caption: "ترتيبات SMDB الشائعة في مشاريع الإمارات",
            head: ["الاستخدام", "القاطع الرئيسي المعتاد", "المخارج المعتادة"],
            rows: [
              ["طابق سكني في برج", "قاطع MCCB من 250 إلى 400 أمبير", "قواطع MCCB من 63 إلى 125 أمبير للوحات الشقق"],
              ["غرفة معدات ميكانيكية", "قاطع MCCB من 400 إلى 630 أمبير", "قواطع MCCB للمضخات ووحدات مناولة الهواء ولوحة MCC"],
              ["مستأجر تجاري أو مكتبي", "قاطع MCCB من 100 إلى 250 أمبير", "قواطع MCCB وMCB مع عداد كيلوواط ساعة"],
              ["إنارة المواقف والمناطق الخارجية", "قاطع MCCB من 100 إلى 250 أمبير", "قواطع MCB مع كونتاكتورات ومؤقتات أو خلايا ضوئية"],
              ["فيلا أو مبنى منخفض", "قاطع MCCB من 100 إلى 200 أمبير", "قواطع MCB للوحات والمكيفات ومضخة المسبح"],
            ],
            note: "قيم استرشادية. تأتي القيم من جدول الأحمال ومقاس مخرج اللوحة الرئيسية.",
          },
        },
        {
          heading: "القاطع الرئيسي: MCCB أم مفتاح عزل",
          paragraphs: [
            "تستخدم معظم المواصفات في الإمارات قاطع MCCB كقاطع رئيسي للوحة الفرعية، فهو يوفر حماية محلية من زيادة الحمل وتيار القصر ونقطة عزل واضحة. وإذا كان مخرج اللوحة الرئيسية يحمي الكابل بالفعل وسمحت المواصفة بذلك، يمكن استخدام مفتاح عزل بدلاً منه. وفي الحالتين يجب أن يكون القاطع الرئيسي قابلاً للقفل في وضع الفصل لصيانة آمنة.",
          ],
        },
        {
          heading: "خصائص تُطلب في لوحات SMDB",
          bullets: [
            "عدادات فرعية: عدادات كيلوواط ساعة أو متعددة الوظائف لفوترة المستأجرين أو مراقبة الطاقة، مع مخرج Modbus لنظام إدارة المبنى عند الحاجة.",
            "التحكم في الإنارة: كونتاكتورات مع مؤقتات أو خلايا ضوئية أو إشارات من نظام إدارة المبنى للمناطق العامة والمواقف.",
            "حماية من التسرب الأرضي للدوائر التي تحتاجها، باستخدام RCBO أو قواطع MCCB مع وحدات تسرب أرضي.",
            "حماية من التذبذبات بجهاز SPD من النوع 2 عندما تغذي اللوحة أجهزة حساسة.",
            "فصل Form 2b أو Form 3b، تثبيت جداري للوحات الصغيرة وأرضي فوق نحو 400 أمبير.",
            "مخارج احتياطية بنسبة 20% عادة، ومساحة لعدادات مستقبلية.",
          ],
        },
        {
          heading: "ضبط التمييز بين القواطع",
          paragraphs: [
            "يجب أن يفصل العطل في لوحة الشقة قاطع الشقة فقط وليس اللوحة الفرعية للطابق، وأن لا يفصل العطل في اللوحة الفرعية اللوحة الرئيسية. نراجع تركيبات القواطع من جداول التمييز الخاصة بالشركة المصنعة، ونحافظ على علامة واحدة في كل سلسلة قدر الإمكان. خلط العلامات بين المستويات مسموح، لكنه يجعل إثبات التمييز أصعب.",
          ],
        },
        {
          heading: "علامات نوردها للوحات SMDB",
          paragraphs: [
            "نورد قواطع MCCB وMCB والعدادات والهياكل من Schneider Electric وABB وEaton وLS وLegrand بما يطابق قائمة الموردين المعتمدين في مشروعك.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة SMDB",
        items: [
          "جدول اللوحة أو المخطط مع قيمة القاطع الرئيسي وكل مخرج",
          "متطلبات العدادات (كيلوواط ساعة، متعدد الوظائف، ربط مع نظام إدارة المبنى)",
          "تثبيت جداري أو أرضي ودرجة الحماية وشكل الفصل",
          "مستوى تيار القصر عند اللوحة إن كان معروفاً",
          "عدد اللوحات المتكررة (مثلاً لوحة لكل طابق)",
        ],
      },
      faqs: [
        {
          q: "ما الفرق بين لوحة SMDB ولوحة DB؟",
          a: "توزع لوحة SMDB الكهرباء على عدة لوحات أو أحمال كبيرة في منطقة ما، غالباً بمخارج MCCB. أما لوحة DB فهي اللوحة النهائية التي تغذي الإنارة والمقابس والأحمال الصغيرة بقواطع MCB أو RCBO.",
        },
        {
          q: "هل تحتاج لوحة SMDB إلى قاطع MCCB رئيسي؟",
          a: "تطلبه معظم المواصفات في الإمارات. يمكن قبول مفتاح عزل إذا كان قاطع اللوحة الرئيسية يحمي كابل التغذية بالفعل، لكن اتبع مواصفة الاستشاري.",
        },
        {
          q: "هل يمكن أن تحتوي لوحة SMDB على عدادات للمستأجرين؟",
          a: "نعم. تحمل لوحات SMDB غالباً عدادات كيلوواط ساعة أو متعددة الوظائف لكل مستأجر أو لكل مخرج، مع مخرج Modbus ليقرأ نظام إدارة المبنى الاستهلاك.",
        },
        {
          q: "هل توردون لوحات SMDB متكررة لكل طوابق البرج؟",
          a: "نعم. تُصمم لوحة الطابق النموذجي مرة واحدة وتُعتمد مرة واحدة وتُورّد كدفعة، مما يحافظ على توحيد الرسومات وقطع الغيار في المبنى كله.",
        },
      ],
    },
  },
};
