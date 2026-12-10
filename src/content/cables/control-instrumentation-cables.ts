import type { TopicEntry } from "../types";

export const controlCables: TopicEntry = {
  slug: "control-instrumentation-cables",
  art: "control",
  brands: ["LS", "RR Kabel"],
  siblings: ["armoured-cables", "flexible-cables", "fire-resistant-lszh-cables"],
  content: {
    en: {
      meta: {
        title: "Control & Instrumentation Cable Supplier in the UAE",
        description:
          "Multicore control cables and screened instrumentation cables for UAE plants and buildings: PLC I/O, 4–20 mA signals, BMS and Modbus, armoured or unarmoured.",
      },
      navLabel: "Control & instrumentation cables",
      h1: "Control and Instrumentation Cables",
      intro:
        "Control cables carry switching and interlock signals between panels and field devices; instrumentation cables carry low-level analogue and data signals that must be protected from interference. ATA supplies both, screened or unscreened, armoured or unarmoured, for building services and industrial plants in the UAE.",
      summary: "Multicore control and screened instrumentation cables.",
      sections: [
        {
          heading: "Control cables versus instrumentation cables",
          table: {
            caption: "Control and instrumentation cables compared",
            head: ["", "Control cables", "Instrumentation cables"],
            rows: [
              ["Signals", "On/off control, interlocks, 24 V DC or 230 V AC coils", "4–20 mA, 0–10 V, RTD and thermocouple signals, data"],
              ["Construction", "Multicore, numbered cores, typically 1.5 or 2.5 mm²", "Twisted pairs or triads, typically 0.5–1.5 mm²"],
              ["Screening", "Unscreened or overall screen", "Individual and/or overall screen with drain wire"],
              ["Typical voltage", "300/500 V or 0.6/1 kV", "300/500 V"],
            ],
          },
        },
        {
          heading: "Screening and why it matters",
          paragraphs: [
            "Analogue signals such as 4–20 mA loops from pressure or level transmitters are easily disturbed by nearby power cables and drives. Twisting the pair cancels most induced noise, and a screen (foil or copper braid) drains the rest to earth. Individually screened pairs stop signals in the same cable interfering with each other; an overall screen protects the whole cable. Screens are normally earthed at one end, usually the panel end, unless the system designer specifies otherwise.",
          ],
        },
        {
          heading: "Common constructions in UAE schedules",
          bullets: [
            "Multicore control cable, for example 12C × 1.5 mm² Cu/PVC/PVC or Cu/XLPE/SWA/PVC for outdoor and buried runs.",
            "Screened control cable (often called CY type) for drive control signals and areas with high interference.",
            "Instrumentation cable with individually and overall screened pairs, often to BS EN 50288-7 (formerly BS 5308), armoured for plant areas.",
            "Data cables for Modbus RTU and BACnet MS/TP: twisted, screened pairs with the impedance the protocol requires.",
            "LSZH-sheathed versions for public buildings, tunnels and enclosed spaces where the specification requires them.",
          ],
        },
        {
          heading: "Installation points",
          bullets: [
            "Keep instrumentation cables on separate trays or with separation from power cables and VFD output cables.",
            "Order spare cores: 10–20 % spare is common on multicore control cables for future changes.",
            "Use armoured versions where cables leave the building or run through areas exposed to damage.",
            "Terminate screens properly with the correct glands and earth bars in the panel.",
          ],
        },
        {
          heading: "Brands and supply",
          paragraphs: [
            "We supply control and instrumentation cables from LS and RR Kabel, and quote other approved makes on request. Send the cable schedule with core counts, sizes and screening, and we will check each line against the standard named in the specification.",
          ],
        },
        {
          "heading": "Matching cables to the panel schedule",
          "paragraphs": [
            "Control cables are easiest to manage when the cable schedule, the panel terminal schedule and the field device list use the same tag numbers. Before ordering, check that each cable's core count covers the terminals at both ends plus spares, that screened cables are used for every analogue and data signal, and that routes to outdoor devices use armoured types."
          ]
        },
      ],
      rfq: {
        heading: "What to include in a control cable RFQ",
        items: [
          "Cable schedule with cores or pairs, size and screening for each type",
          "Armoured or unarmoured, PVC or LSZH sheath",
          "Standard in the specification (for example BS EN 50288-7)",
          "Length per type and drum preferences",
        ],
      },
      faqs: [
        {
          q: "What cable is used for 4–20 mA signals?",
          a: "A twisted, screened pair, usually 0.5–1.5 mm², with an individual screen per pair when several signals share one cable. Armoured versions are used in plant areas and outdoors.",
        },
        {
          q: "Should the screen be earthed at both ends?",
          a: "For most instrumentation signals the screen is earthed at one end only, normally the panel end, to avoid earth loops. Follow the system designer's instructions.",
        },
        {
          q: "Which cable should I use for Modbus RTU?",
          a: "Use a twisted, screened pair cable with the characteristic impedance the RS-485 network needs, typically 120 Ω. Ordinary control cable can cause communication errors on long runs.",
        },
        {
          q: "How many spare cores should a control cable have?",
          a: "Many specifications ask for 10–20 % spare cores, with at least one or two spares per cable, so future signals can be added without pulling new cables.",
        },
        {
          "q": "Can control and power cables share a tray?",
          "a": "Low-voltage control cables can share a tray with power cables where the specification allows it and segregation rules are met, but instrumentation and data cables should be kept on a separate or divided tray to avoid interference."
        },
      ],
    },
    ar: {
      meta: {
        title: "كابلات التحكم والقياس في الإمارات: متعددة الموصلات ومحجوبة",
        description:
          "كابلات تحكم متعددة الموصلات وكابلات قياس محجوبة للمصانع والمباني في الإمارات: لمداخل PLC وإشارات 4–20 ملي أمبير وأنظمة إدارة المباني وModbus، مسلحة أو لا.",
      },
      navLabel: "كابلات التحكم والقياس",
      h1: "كابلات التحكم والقياس",
      intro:
        "تحمل كابلات التحكم إشارات التشغيل والتعشيق بين اللوحات والأجهزة الميدانية، أما كابلات القياس فتحمل الإشارات التناظرية وإشارات البيانات الضعيفة التي يجب حمايتها من التداخل. تورّد ATA النوعين، محجوبة أو غير محجوبة، مسلحة أو غير مسلحة، لخدمات المباني والمصانع في الإمارات.",
      summary: "كابلات تحكم متعددة الموصلات وكابلات قياس محجوبة.",
      sections: [
        {
          heading: "كابلات التحكم مقابل كابلات القياس",
          table: {
            caption: "مقارنة بين كابلات التحكم وكابلات القياس",
            head: ["", "كابلات التحكم", "كابلات القياس"],
            rows: [
              ["الإشارات", "تشغيل وإيقاف وتعشيقات وملفات 24 فولت مستمر أو 230 فولت متردد", "إشارات 4–20 ملي أمبير و0–10 فولت وحساسات الحرارة والبيانات"],
              ["التركيب", "متعددة الموصلات بأرقام، عادة 1.5 أو 2.5 ملم²", "أزواج أو ثلاثيات مجدولة، عادة 0.5–1.5 ملم²"],
              ["الحجب", "بدون حجب أو حجب عام", "حجب لكل زوج و/أو حجب عام مع سلك تصريف"],
              ["الجهد المعتاد", "300/500 فولت أو 0.6/1 كيلوفولت", "300/500 فولت"],
            ],
          },
        },
        {
          heading: "الحجب وأهميته",
          paragraphs: [
            "تتأثر الإشارات التناظرية مثل حلقات 4–20 ملي أمبير القادمة من مرسلات الضغط أو المنسوب بسهولة بكابلات القوى ومغيرات السرعة القريبة. جدل الزوج يلغي معظم التشويش المستحث، والحجب (رقائق أو جديلة نحاسية) يصرف الباقي إلى الأرض. الحجب لكل زوج يمنع تداخل الإشارات في الكابل نفسه، والحجب العام يحمي الكابل كله. يُؤرَّض الحجب عادة من طرف واحد، غالباً طرف اللوحة، ما لم يحدد مصمم النظام غير ذلك.",
          ],
        },
        {
          heading: "تراكيب شائعة في جداول الإمارات",
          bullets: [
            "كابل تحكم متعدد الموصلات، مثل 12C × 1.5 mm² Cu/PVC/PVC، أو Cu/XLPE/SWA/PVC للتمديدات الخارجية والمدفونة.",
            "كابل تحكم محجوب (يُسمى غالباً CY) لإشارات تحكم مغيرات السرعة والمناطق عالية التداخل.",
            "كابل قياس بأزواج محجوبة فردياً وحجب عام، غالباً وفق BS EN 50288-7 (سابقاً BS 5308)، ومسلح لمناطق المصانع.",
            "كابلات بيانات لشبكات Modbus RTU وBACnet MS/TP: أزواج مجدولة محجوبة بالممانعة التي يتطلبها البروتوكول.",
            "نسخ بغلاف LSZH للمباني العامة والأنفاق والأماكن المغلقة حين تطلبها المواصفة.",
          ],
        },
        {
          heading: "نقاط التركيب",
          bullets: [
            "أبقِ كابلات القياس على حوامل منفصلة أو بمسافة فاصلة عن كابلات القوى وكابلات خرج مغيرات السرعة.",
            "اطلب موصلات احتياطية: نسبة 10–20% شائعة في كابلات التحكم متعددة الموصلات للتعديلات المستقبلية.",
            "استخدم النسخ المسلحة حين تخرج الكابلات من المبنى أو تمر في مناطق معرضة للتلف.",
            "أنهِ الحجب بشكل صحيح بالجلاندات المناسبة وقضبان التأريض داخل اللوحة.",
          ],
        },
        {
          heading: "العلامات والتوريد",
          paragraphs: [
            "نورد كابلات التحكم والقياس من LS وRR Kabel، ونسعّر علامات معتمدة أخرى عند الطلب. أرسل جدول الكابلات مع عدد الموصلات والمقاسات والحجب، وسنراجع كل سطر مقابل المواصفة المذكورة في المشروع.",
          ],
        },
        {
          "heading": "مطابقة الكابلات مع جدول اللوحة",
          "paragraphs": [
            "تسهل إدارة كابلات التحكم حين يستخدم جدول الكابلات وجدول أطراف اللوحة وقائمة الأجهزة الميدانية أرقام الترميز نفسها. قبل الطلب، تحقق من أن عدد موصلات كل كابل يغطي الأطراف في الجهتين مع الاحتياطي، وأن الكابلات المحجوبة مستخدمة لكل الإشارات التناظرية وإشارات البيانات، وأن المسارات إلى الأجهزة الخارجية تستخدم أنواعاً مسلحة."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر كابلات التحكم",
        items: [
          "جدول الكابلات مع عدد الموصلات أو الأزواج والمقاس والحجب لكل نوع",
          "مسلح أو غير مسلح، وغلاف PVC أو LSZH",
          "المواصفة المذكورة في المشروع (مثل BS EN 50288-7)",
          "الطول لكل نوع وتفضيلات البكرات",
        ],
      },
      faqs: [
        {
          q: "ما الكابل المستخدم لإشارات 4–20 ملي أمبير؟",
          a: "زوج مجدول محجوب، عادة 0.5–1.5 ملم²، مع حجب لكل زوج حين تشترك عدة إشارات في كابل واحد. وتُستخدم النسخ المسلحة في مناطق المصانع والأماكن الخارجية.",
        },
        {
          q: "هل يُؤرَّض الحجب من الطرفين؟",
          a: "في معظم إشارات القياس يُؤرَّض الحجب من طرف واحد فقط، عادة طرف اللوحة، لتجنب الحلقات الأرضية. اتبع تعليمات مصمم النظام.",
        },
        {
          q: "أي كابل أستخدم لشبكة Modbus RTU؟",
          a: "استخدم كابل أزواج مجدولة محجوبة بالممانعة المميزة التي تحتاجها شبكة RS-485، وهي عادة 120 أوم. قد يسبب كابل التحكم العادي أخطاء اتصال في التمديدات الطويلة.",
        },
        {
          q: "كم موصلاً احتياطياً يجب أن يكون في كابل التحكم؟",
          a: "تطلب كثير من المواصفات نسبة 10–20% موصلات احتياطية، مع موصل أو اثنين على الأقل لكل كابل، لإضافة إشارات مستقبلية دون سحب كابلات جديدة.",
        },
        {
          "q": "هل يمكن أن تشترك كابلات التحكم والقوى في حامل واحد؟",
          "a": "يمكن أن تشترك كابلات التحكم منخفضة الجهد مع كابلات القوى في حامل واحد حيث تسمح المواصفة وتُستوفى قواعد الفصل، لكن يجب إبقاء كابلات القياس والبيانات على حامل منفصل أو مقسوم لتجنب التداخل."
        },
      ],
    },
  },
};
