import type { TopicEntry } from "../types";

export const synchronizingPanels: TopicEntry = {
  slug: "synchronizing-panels",
  art: "sync",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS"],
  siblings: ["ats-panels", "amf-panels", "mdb"],
  content: {
    en: {
      meta: {
        title: "Generator Synchronizing Panel Supplier in the UAE",
        description:
          "Synchronizing panels for UAE hospitals, data centres and plants: paralleling two or more generators, load sharing, load-dependent start/stop and protection.",
      },
      navLabel: "Synchronizing panels",
      h1: "Generator Synchronizing Panels: Paralleling and Load Sharing",
      intro:
        "A synchronizing panel connects two or more generators to a common busbar so they share the load as one power source. ATA designs and supplies synchronizing panels for standby and prime power systems in hospitals, data centres, towers and industrial sites.",
      summary: "Paralleling 2+ generators with load sharing and protection.",
      sections: [
        {
          heading: "Why parallel generators",
          bullets: [
            "Redundancy: with N+1 sets, the load stays on even if one generator fails or is under maintenance.",
            "Efficiency: load-dependent start/stop runs only the sets the load needs, so engines run closer to their best loading.",
            "Growth: a new set can be added to the bus as the load grows, instead of replacing one large generator.",
            "Size limits: several medium sets are easier to deliver, install and service than one very large set.",
          ],
        },
        {
          heading: "How synchronizing works",
          paragraphs: [
            "Before a generator breaker closes onto a live busbar, the incoming set must match the bus in voltage, frequency and phase angle. The synchronizing controller adjusts the engine speed and the alternator excitation until they match, then closes the breaker. Once connected, the controllers share real power (kW) through the engine governors and reactive power (kVAr) through the voltage regulators, so each set carries its share of the load.",
          ],
        },
        {
          heading: "Operating modes",
          table: {
            caption: "Common synchronizing modes",
            head: ["Mode", "What it means", "Notes"],
            rows: [
              ["Island paralleling", "Generators run in parallel with each other, isolated from the mains", "Standard standby arrangement"],
              ["Short-term mains parallel", "Brief overlap with the mains for a no-break return or a load test", "Only where the utility permits"],
              ["Long-term mains parallel", "Generators run in parallel with the mains for peak shaving", "Needs utility approval and extra protection"],
            ],
            note: "Any operation in parallel with the utility network depends on the local authority's rules and approval.",
          },
        },
        {
          heading: "What a synchronizing panel contains",
          bullets: [
            "One generator incomer section per set, with a motorised ACB or MCCB.",
            "A synchronizing and load-sharing controller per generator, linked over a communication bus.",
            "Protection relays as specified, for example check synchronizing (ANSI 25), reverse power (32), overcurrent (50/51) and loss of excitation (40).",
            "Common busbar sized for the total generator capacity and the fault level of all sets together.",
            "Outgoing feeders and, where the generators cannot carry every load, automatic load shedding in priority order.",
            "Master controller or PLC for start/stop priority, run-hour equalisation and the interface with ATS panels and the BMS.",
          ],
        },
        {
          heading: "Typical UAE applications",
          paragraphs: [
            "Synchronizing systems are common in hospitals, data centres, telecom hubs, high-rise towers with large life-safety loads, hotels and factories with continuous processes. A typical arrangement is two to six generators on a common LV busbar feeding the essential sections of the MDB through ATS panels or bus couplers.",
          ],
        },
        {
          heading: "Generators and brands",
          paragraphs: [
            "We supply synchronizing panels for diesel generator sets with Cummins, Perkins, Kubota or Baudouin engines and Stamford or Leroy-Somer alternators, with breakers and protection from Schneider Electric, ABB, Eaton or LS as specified.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in a synchronizing panel RFQ",
        items: [
          "Number of generators, kVA rating, engine and alternator make, governor and AVR type",
          "Island or mains-parallel operation and the utility requirements",
          "SLD showing the generator bus, feeders and ATS connections",
          "Fault level of the combined sets and protection relay requirements",
          "Load shedding priorities and BMS interface",
        ],
      },
      faqs: [
        {
          q: "How many generators can be synchronized?",
          a: "Most synchronizing controllers support many sets on one bus, often 16 or more. In practice UAE building projects use two to six generators.",
        },
        {
          q: "Can different generator sizes run in parallel?",
          a: "Yes. Load sharing works in proportion to each set's rating, so sets of different sizes can share the load correctly, provided their governors and AVRs can be controlled by the synchronizing controller.",
        },
        {
          q: "Can generators run in parallel with the DEWA or SEWA network?",
          a: "Only with the utility's approval and the protection it requires. Most UAE standby systems run in island mode and transfer the load through open-transition ATS panels.",
        },
        {
          q: "What is load-dependent start/stop?",
          a: "The master controller starts additional sets when the load rises above a set level and stops sets when the load falls, so only the generators the load needs keep running.",
        },
        {
          "q": "What maintenance does a synchronizing system need?",
          "a": "Plan regular on-load tests, check that each generator breaker opens and closes correctly, verify protection relay settings, and confirm that load sharing stays balanced between sets. Follow the maintenance schedule agreed for the generators."
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات تزامن المولدات في الإمارات: التشغيل على التوازي",
        description:
          "لوحات تزامن المولدات للمستشفيات ومراكز البيانات والمصانع في الإمارات: تشغيل مولدين أو أكثر على التوازي وتقاسم الحمل والتشغيل والإيقاف حسب الحمل والحماية.",
      },
      navLabel: "لوحات التزامن",
      h1: "لوحات تزامن المولدات: التشغيل على التوازي وتقاسم الحمل",
      intro:
        "تربط لوحة التزامن مولدين أو أكثر على قضبان مشتركة لتتقاسم الحمل كمصدر طاقة واحد. تصمم ATA وتورّد لوحات التزامن لأنظمة الطاقة الاحتياطية والأساسية في المستشفيات ومراكز البيانات والأبراج والمواقع الصناعية.",
      summary: "تشغيل مولدين أو أكثر على التوازي مع تقاسم الحمل والحماية.",
      sections: [
        {
          heading: "لماذا تُشغّل المولدات على التوازي",
          bullets: [
            "الاحتياطية: مع نظام N+1 يبقى الحمل موصولاً حتى لو تعطل مولد أو كان في الصيانة.",
            "الكفاءة: التشغيل والإيقاف حسب الحمل يشغّل فقط المولدات التي يحتاجها الحمل، فتعمل المحركات قرب أفضل نقطة تحميل.",
            "التوسع: يمكن إضافة مولد جديد إلى القضبان مع نمو الحمل بدلاً من استبدال مولد كبير.",
            "حدود الحجم: عدة مولدات متوسطة أسهل في النقل والتركيب والصيانة من مولد واحد ضخم.",
          ],
        },
        {
          heading: "كيف يتم التزامن",
          paragraphs: [
            "قبل أن يُغلق قاطع المولد على قضبان موصولة، يجب أن يطابق المولد القادم القضبان في الجهد والتردد وزاوية الطور. يضبط متحكم التزامن سرعة المحرك وإثارة المولد حتى تتطابق القيم، ثم يغلق القاطع. وبعد التوصيل تتقاسم المتحكمات القدرة الفعالة (كيلوواط) عبر منظمات سرعة المحركات، والقدرة غير الفعالة (كيلوفار) عبر منظمات الجهد، فيحمل كل مولد حصته من الحمل.",
          ],
        },
        {
          heading: "أوضاع التشغيل",
          table: {
            caption: "أوضاع التزامن الشائعة",
            head: ["الوضع", "المعنى", "ملاحظات"],
            rows: [
              ["توازي معزول", "تعمل المولدات على التوازي فيما بينها، معزولة عن الشبكة", "الترتيب المعتاد للطاقة الاحتياطية"],
              ["توازي قصير مع الشبكة", "تداخل قصير مع الشبكة للعودة دون انقطاع أو لاختبار الحمل", "فقط حيث تسمح الهيئة"],
              ["توازي طويل مع الشبكة", "تعمل المولدات على التوازي مع الشبكة لخفض ذروة الاستهلاك", "يحتاج موافقة الهيئة وحماية إضافية"],
            ],
            note: "أي تشغيل على التوازي مع شبكة الهيئة يخضع لقواعد الهيئة المحلية وموافقتها.",
          },
        },
        {
          heading: "مكونات لوحة التزامن",
          bullets: [
            "قسم مدخل لكل مولد مع قاطع ACB أو MCCB بمحرك.",
            "متحكم تزامن وتقاسم حمل لكل مولد، مرتبط بالبقية عبر خط اتصال.",
            "مرحلات حماية حسب المواصفة، مثل التحقق من التزامن (ANSI 25) والقدرة العكسية (32) وزيادة التيار (50/51) وفقد الإثارة (40).",
            "قضبان مشتركة بمقاس يناسب مجموع قدرات المولدات وتيار القصر لكل المولدات معاً.",
            "مخارج، ومع عدم كفاية المولدات لكل الأحمال، فصل أحمال تلقائي حسب الأولوية.",
            "متحكم رئيسي أو PLC لأولوية التشغيل والإيقاف ومعادلة ساعات التشغيل والربط مع لوحات ATS ونظام إدارة المبنى.",
          ],
        },
        {
          heading: "تطبيقات معتادة في الإمارات",
          paragraphs: [
            "تنتشر أنظمة التزامن في المستشفيات ومراكز البيانات ومحطات الاتصالات والأبراج العالية ذات أحمال السلامة الكبيرة والفنادق والمصانع ذات العمليات المستمرة. الترتيب المعتاد من مولدين إلى ستة مولدات على قضبان جهد منخفض مشتركة تغذي الأقسام الأساسية في اللوحة الرئيسية عبر لوحات ATS أو قواطع ربط.",
          ],
        },
        {
          heading: "المولدات والعلامات",
          paragraphs: [
            "نورد لوحات التزامن لمجموعات توليد ديزل بمحركات Cummins أو Perkins أو Kubota أو Baudouin ومولدات تيار Stamford أو Leroy-Somer، مع قواطع وحمايات من Schneider Electric أو ABB أو Eaton أو LS حسب المواصفة.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة التزامن",
        items: [
          "عدد المولدات وقدرتها وعلامة المحرك ومولد التيار ونوع منظم السرعة ومنظم الجهد",
          "تشغيل معزول أو على التوازي مع الشبكة ومتطلبات الهيئة",
          "مخطط أحادي الخط يوضح قضبان المولدات والمخارج ووصلات لوحات ATS",
          "تيار القصر للمولدات مجتمعة ومتطلبات مرحلات الحماية",
          "أولويات فصل الأحمال والربط مع نظام إدارة المبنى",
        ],
      },
      faqs: [
        {
          q: "كم مولداً يمكن تشغيله بالتزامن؟",
          a: "تدعم معظم متحكمات التزامن عدداً كبيراً من المولدات على القضبان نفسها، غالباً 16 أو أكثر. وفي مشاريع المباني بالإمارات يُستخدم عملياً من مولدين إلى ستة.",
        },
        {
          q: "هل يمكن تشغيل مولدات مختلفة القدرات على التوازي؟",
          a: "نعم. يتم تقاسم الحمل بنسبة قدرة كل مولد، فتتقاسم المولدات مختلفة الأحجام الحمل بشكل صحيح، بشرط أن يمكن لمتحكم التزامن التحكم في منظمات السرعة والجهد لديها.",
        },
        {
          q: "هل يمكن تشغيل المولدات على التوازي مع شبكة هيئة دبي أو الشارقة؟",
          a: "فقط بموافقة الهيئة ومع الحماية التي تطلبها. تعمل معظم أنظمة الطاقة الاحتياطية في الإمارات في وضع معزول وتنقل الحمل عبر لوحات ATS بتحويل مفتوح.",
        },
        {
          q: "ما المقصود بالتشغيل والإيقاف حسب الحمل؟",
          a: "يشغّل المتحكم الرئيسي مولدات إضافية حين يرتفع الحمل فوق حد معين، ويوقف مولدات حين ينخفض الحمل، فلا يبقى في الخدمة إلا ما يحتاجه الحمل من المولدات.",
        },
        {
          "q": "ما الصيانة التي يحتاجها نظام التزامن؟",
          "a": "خطط لاختبارات منتظمة على الحمل، وتحقق من أن قاطع كل مولد يفتح ويغلق بشكل صحيح، وراجع إعدادات مرحلات الحماية، وتأكد من بقاء تقاسم الحمل متوازناً بين المولدات. اتبع جدول الصيانة المتفق عليه للمولدات."
        },
      ],
    },
  },
};
