import type { TopicEntry } from "../types";

export const distributionBoards: TopicEntry = {
  slug: "distribution-boards",
  art: "db",
  brands: ["Schneider Electric", "ABB", "Legrand", "Eaton", "EKF"],
  siblings: ["smdb", "mdb", "control-panels"],
  content: {
    en: {
      meta: {
        title: "Distribution Board Supplier in Dubai, Sharjah & UAE",
        description:
          "Final distribution boards (DB) for UAE villas, apartments, offices and shops: SPN and TPN boards with MCBs, RCBOs and RCCBs, flush or surface mounted.",
      },
      navLabel: "Distribution boards",
      h1: "Distribution Boards (DB) for UAE Buildings",
      intro:
        "A distribution board is the final board in the chain: it feeds lighting, sockets, air-conditioning units and small power through MCBs and residual current devices. ATA supplies single-phase and three-phase DBs, assembled or as loose components, for villas, apartments, offices and retail.",
      summary: "SPN and TPN boards with MCB, RCBO and RCCB protection.",
      sections: [
        {
          heading: "SPN or TPN: choosing the board type",
          paragraphs: [
            "Single-phase-and-neutral (SPN) boards suit small apartments and shops fed with one phase. Triple-pole-and-neutral (TPN) boards are used where the supply is three-phase, which covers most villas, offices and larger apartments in the UAE, because air-conditioning loads are spread across the three phases. Board size is given in ways: an 8-way TPN board has eight outgoing positions on each phase.",
          ],
          table: {
            caption: "Typical DB sizes",
            head: ["Board", "Typical incomer", "Common sizes", "Typical use"],
            rows: [
              ["SPN", "40–100 A isolator or MCB", "6, 8, 12, 16, 18, 24 ways", "Studio and one-bedroom apartments, kiosks, shops"],
              ["TPN", "63–125 A isolator or MCCB", "4, 6, 8, 12 ways per phase", "Villas, larger apartments, offices"],
              ["TPN with split busbar", "63–125 A", "8–12 ways per phase", "Boards where only some circuits need RCD protection"],
              ["Power DB", "125–250 A MCCB", "MCCB ways", "Kitchens, workshops, AC plant"],
            ],
            note: "Indicative sizes; the panel schedule decides.",
          },
        },
        {
          heading: "Protective devices inside a DB",
          bullets: [
            "MCBs to IEC 60898-1, with curve B for lighting and sockets, curve C for motors and AC units, and curve D for high inrush loads.",
            "RCBOs to IEC 61009, combining overcurrent and 30 mA earth leakage protection per circuit, so one fault does not trip the whole board.",
            "RCCBs to IEC 61008 protecting a group of circuits, used where the specification allows grouped RCD protection.",
            "Type A residual current devices where the circuit feeds electronics, washing machines or inverters; Type B where an EV charger or drive requires it.",
            "An incoming isolator or MCCB, plus a Type 2 SPD where the board feeds sensitive equipment.",
          ],
        },
        {
          heading: "Enclosure and installation",
          bullets: [
            "Flush-mounted boards for finished walls in apartments and villas; surface-mounted metal boards for plant rooms and car parks.",
            "IP rating to suit the location: IP40 or higher indoors and IP65 for outdoor or wash-down areas.",
            "Assemblies for ordinary persons follow IEC 61439-3, which covers boards that untrained users may operate.",
            "Circuit chart, labels and a door lock where the board is in a public area.",
            "Spare ways for future circuits, typically 20 %.",
          ],
        },
        {
          heading: "Typical circuits in a UAE villa DB",
          paragraphs: [
            "A three-phase villa DB usually carries lighting circuits on 10 A MCBs, socket circuits on 20 A or 32 A protection depending on the wiring design, split and ducted AC units on their own curve C breakers, a water heater circuit, kitchen appliances and outdoor circuits for the garden, gate and pool pump. Wet areas and outdoor sockets get 30 mA RCD protection. The exact ratings come from your designer's circuit schedule and cable sizes.",
          ],
        },
        {
          heading: "Brands we supply for distribution boards",
          paragraphs: [
            "We supply boards and protective devices from Schneider Electric, ABB, Legrand, Eaton and EKF. Contractors often order the same DB design in large quantities for apartment blocks, so we keep the bill of materials identical across every unit.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in a DB RFQ",
        items: [
          "Panel schedules for each DB type with circuit ratings and RCD requirements",
          "SPN or TPN, number of ways and incomer rating",
          "Flush or surface mounting, IP rating and finish",
          "Quantity of each DB type",
          "Approved brands",
        ],
      },
      faqs: [
        {
          q: "What is the difference between an SPN and a TPN distribution board?",
          a: "An SPN board is fed by one phase and neutral. A TPN board is fed by three phases and neutral and spreads the outgoing circuits across the phases, which suits villas and larger apartments with several AC units.",
        },
        {
          q: "Should I use RCBOs or RCCBs?",
          a: "RCBOs protect each circuit separately, so a leakage fault only trips that circuit. RCCBs protect a group and are cheaper, but one fault can switch off several circuits. Many UAE specifications now prefer RCBOs for socket and wet-area circuits.",
        },
        {
          q: "How many ways does a villa DB need?",
          a: "It depends on the number of circuits plus about 20 % spare. A typical three-phase villa DB is 8 or 12 ways per phase; larger villas often have a main DB and separate DBs per floor.",
        },
        {
          q: "Can you supply DBs in bulk for an apartment project?",
          a: "Yes. We quote per DB type and quantity, and keep the same components and layout for every unit so installation and maintenance stay consistent.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات توزيع كهرباء نهائية DB في دبي والشارقة والإمارات",
        description:
          "لوحات توزيع نهائية DB للفلل والشقق والمكاتب والمحلات في الإمارات: لوحات أحادية وثلاثية الطور بقواطع MCB وRCBO وRCCB، للتركيب الغاطس أو السطحي.",
      },
      navLabel: "لوحات التوزيع النهائية",
      h1: "لوحات التوزيع النهائية DB لمباني الإمارات",
      intro:
        "لوحة التوزيع النهائية هي آخر لوحة في السلسلة: تغذي الإنارة والمقابس والمكيفات والأحمال الصغيرة عبر قواطع MCB وأجهزة التيار المتبقي. تورّد ATA لوحات أحادية وثلاثية الطور، مجمّعة أو كمكونات منفصلة، للفلل والشقق والمكاتب والمحلات.",
      summary: "لوحات أحادية وثلاثية الطور بحماية MCB وRCBO وRCCB.",
      sections: [
        {
          heading: "أحادية الطور SPN أم ثلاثية الطور TPN",
          paragraphs: [
            "تناسب اللوحات أحادية الطور مع التعادل (SPN) الشقق الصغيرة والمحلات التي تتغذى بطور واحد. أما اللوحات ثلاثية الأقطاب مع التعادل (TPN) فتُستخدم حين تكون التغذية ثلاثية الطور، وهذا يشمل معظم الفلل والمكاتب والشقق الكبيرة في الإمارات، لأن أحمال التكييف تُوزّع على الأطوار الثلاثة. يُعبَّر عن حجم اللوحة بعدد المخارج، فلوحة TPN بثمانية مخارج تعني ثمانية مخارج على كل طور.",
          ],
          table: {
            caption: "أحجام لوحات التوزيع المعتادة",
            head: ["اللوحة", "القاطع الرئيسي المعتاد", "الأحجام الشائعة", "الاستخدام المعتاد"],
            rows: [
              ["SPN", "مفتاح عزل أو MCB من 40 إلى 100 أمبير", "6 أو 8 أو 12 أو 16 أو 18 أو 24 مخرجاً", "الاستوديو وشقق الغرفة الواحدة والأكشاك والمحلات"],
              ["TPN", "مفتاح عزل أو MCCB من 63 إلى 125 أمبير", "4 أو 6 أو 8 أو 12 مخرجاً لكل طور", "الفلل والشقق الكبيرة والمكاتب"],
              ["TPN بقضبان مقسمة", "63 إلى 125 أمبير", "8 إلى 12 مخرجاً لكل طور", "لوحات تحتاج فيها بعض الدوائر فقط إلى حماية RCD"],
              ["لوحة قوى", "قاطع MCCB من 125 إلى 250 أمبير", "مخارج MCCB", "المطابخ والورش ومعدات التكييف"],
            ],
            note: "أحجام استرشادية، وجدول اللوحة هو المرجع.",
          },
        },
        {
          heading: "أجهزة الحماية داخل لوحة التوزيع",
          bullets: [
            "قواطع MCB وفق IEC 60898-1، بمنحنى B للإنارة والمقابس، ومنحنى C للمحركات والمكيفات، ومنحنى D للأحمال ذات تيار البدء العالي.",
            "قواطع RCBO وفق IEC 61009 تجمع حماية زيادة التيار والتسرب الأرضي 30 ملي أمبير لكل دائرة، فلا يفصل عطل واحد اللوحة كلها.",
            "قواطع RCCB وفق IEC 61008 لحماية مجموعة دوائر، حين تسمح المواصفة بالحماية المجمعة.",
            "أجهزة تيار متبقٍ من النوع A للدوائر التي تغذي الإلكترونيات والغسالات والعواكس، ومن النوع B حين يتطلبها شاحن سيارة كهربائية أو مغير سرعة.",
            "مفتاح عزل أو قاطع MCCB رئيسي، مع جهاز SPD من النوع 2 إذا كانت اللوحة تغذي أجهزة حساسة.",
          ],
        },
        {
          heading: "الهيكل وطريقة التركيب",
          bullets: [
            "لوحات غاطسة للجدران المشطبة في الشقق والفلل، ولوحات معدنية سطحية لغرف المعدات والمواقف.",
            "درجة حماية مناسبة للموقع: IP40 أو أعلى داخلياً وIP65 للمناطق الخارجية أو مناطق الغسيل.",
            "تتبع اللوحات التي يستخدمها غير المختصين المواصفة IEC 61439-3.",
            "جدول دوائر وملصقات وقفل للباب إذا كانت اللوحة في منطقة عامة.",
            "مخارج احتياطية لدوائر مستقبلية، عادة بنسبة 20%.",
          ],
        },
        {
          heading: "دوائر معتادة في لوحة فيلا بالإمارات",
          paragraphs: [
            "تحمل لوحة الفيلا ثلاثية الطور عادة دوائر الإنارة على قواطع 10 أمبير، ودوائر المقابس على حماية 20 أو 32 أمبير بحسب تصميم التمديدات، والمكيفات المنفصلة والمركزية على قواطع منحنى C خاصة بها، ودائرة سخان الماء، وأجهزة المطبخ، والدوائر الخارجية للحديقة والبوابة ومضخة المسبح. تحصل المناطق الرطبة والمقابس الخارجية على حماية RCD بقيمة 30 ملي أمبير. القيم الدقيقة تأتي من جدول الدوائر ومقاسات الكابلات لدى المصمم.",
          ],
        },
        {
          heading: "علامات نوردها للوحات التوزيع",
          paragraphs: [
            "نورد اللوحات وأجهزة الحماية من Schneider Electric وABB وLegrand وEaton وEKF. وكثيراً ما يطلب المقاولون تصميم لوحة واحدة بكميات كبيرة لمشاريع الشقق، لذا نحافظ على قائمة مكونات موحدة لكل الوحدات.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحات التوزيع",
        items: [
          "جداول اللوحات لكل نوع مع قيم الدوائر ومتطلبات RCD",
          "أحادية أو ثلاثية الطور، وعدد المخارج وقيمة القاطع الرئيسي",
          "تركيب غاطس أو سطحي، ودرجة الحماية والتشطيب",
          "كمية كل نوع من اللوحات",
          "العلامات التجارية المعتمدة",
        ],
      },
      faqs: [
        {
          q: "ما الفرق بين لوحة التوزيع SPN ولوحة TPN؟",
          a: "تتغذى لوحة SPN بطور واحد وتعادل، أما لوحة TPN فتتغذى بثلاثة أطوار وتعادل وتوزع الدوائر على الأطوار، وهي مناسبة للفلل والشقق الكبيرة التي فيها عدة مكيفات.",
        },
        {
          q: "هل أستخدم RCBO أم RCCB؟",
          a: "يحمي RCBO كل دائرة على حدة، فلا يفصل عطل التسرب إلا تلك الدائرة. أما RCCB فيحمي مجموعة دوائر وهو أقل تكلفة، لكن عطلاً واحداً قد يفصل عدة دوائر. تفضّل كثير من المواصفات في الإمارات اليوم RCBO لدوائر المقابس والمناطق الرطبة.",
        },
        {
          q: "كم مخرجاً تحتاج لوحة الفيلا؟",
          a: "يعتمد ذلك على عدد الدوائر مع نحو 20% احتياطي. لوحة الفيلا ثلاثية الطور المعتادة 8 أو 12 مخرجاً لكل طور، والفلل الكبيرة غالباً فيها لوحة رئيسية ولوحات منفصلة لكل طابق.",
        },
        {
          q: "هل توردون لوحات التوزيع بكميات كبيرة لمشاريع الشقق؟",
          a: "نعم. نسعّر حسب نوع اللوحة والكمية، ونحافظ على المكونات والترتيب نفسه في كل الوحدات ليبقى التركيب والصيانة متسقين.",
        },
      ],
    },
  },
};
