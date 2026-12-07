import type { TopicEntry } from "../types";

export const controlPanels: TopicEntry = {
  slug: "control-panels",
  art: "panel",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS", "EKF"],
  siblings: ["mcc", "amf-panels", "smdb"],
  content: {
    en: {
      meta: {
        title: "Control Panel Supplier in Sharjah & UAE: PLC & Relay",
        description:
          "Control panels for UAE pumps, HVAC, lighting and process plant: PLC and relay logic, HMIs and BMS or SCADA interfaces, designed to your control narrative.",
      },
      navLabel: "Control panels",
      h1: "Electrical Control Panels: PLC, Relay and BMS Interface",
      intro:
        "A control panel turns a control narrative into working logic: it reads sensors and switches, decides what should run, and drives motors, valves and alarms. ATA designs and supplies PLC and relay-based control panels for building services and light industry in the UAE.",
      summary: "PLC and relay logic panels with HMI, BMS and SCADA interfaces.",
      sections: [
        {
          heading: "Control panel or MCC?",
          paragraphs: [
            "An MCC carries the power feeders for motors. A control panel carries the logic: PLCs, relays, timers, controllers, HMIs and the terminals that connect field devices. Small systems often combine both in one enclosure, for example a booster pump set with two starters and a pressure controller. Larger plants keep them separate so the logic can be modified without opening the power section.",
          ],
        },
        {
          heading: "Common control panels in UAE projects",
          table: {
            caption: "Typical applications",
            head: ["Application", "What the panel does"],
            rows: [
              ["Booster and transfer pumps", "Pressure or level control, duty/standby rotation, dry-run protection"],
              ["Drainage and sump pumps", "Float or level sensor control, high-level alarm to BMS"],
              ["Lighting control", "Time schedules, photocells, contactors and BMS override for common areas"],
              ["Car park ventilation", "CO sensor control, fan staging, fire mode override"],
              ["Irrigation and fountains", "Timers, valves, pump control, weatherproof enclosure"],
              ["Process and packaging lines", "PLC sequences, HMI, safety relays, interlocks"],
            ],
          },
        },
        {
          heading: "PLC or relay logic",
          paragraphs: [
            "Relay logic suits simple, fixed functions with a handful of inputs: it is easy to troubleshoot with a meter and needs no programming. Once there are more than a few interlocks, timers or analogue signals, a PLC is cheaper to build, easier to change and can report status to a BMS or SCADA system. Many specifications ask for a PLC whenever communication with the BMS is required.",
          ],
        },
        {
          heading: "Design points",
          bullets: [
            "I/O list with spare capacity, usually 20 % per signal type.",
            "Control voltage, typically 24 V DC for PLC I/O, with a separate power supply and protection per circuit.",
            "Communication with the BMS or SCADA: Modbus RTU/TCP, BACnet or volt-free contacts, as the specification asks.",
            "HMI or indicator panel on the door, in English, Arabic or both.",
            "Safety functions such as emergency stop circuits using safety relays where the machine risk assessment requires them.",
            "Enclosure rating, ventilation and sun protection for outdoor or high-temperature locations.",
            "Clear wiring numbers, ferrules and as-built drawings so the panel can be maintained by the site team.",
          ],
        },
        {
          heading: "Documentation you receive",
          paragraphs: [
            "Each control panel comes with the general arrangement drawing, schematic diagrams, terminal schedule, I/O list, bill of materials and the logic description that was approved. Where a PLC is used, the program backup is handed over with the as-built documents so the site team or a future integrator is never locked out.",
          ],
        },
        {
          "heading": "Testing before delivery",
          "paragraphs": [
            "Each control panel is tested before delivery: wiring is checked against the schematic, power circuits get an insulation resistance test, every input and output is exercised, and the control sequence is simulated, including alarms and fail-safe states. The results go on a test sheet that travels with the panel, so the commissioning team starts from a known point and any fault found on site can be traced to field wiring or devices instead of the panel."
          ]
        },
      ],
      rfq: {
        heading: "What to include in a control panel RFQ",
        items: [
          "Control narrative or sequence of operation",
          "I/O list or a list of field devices (sensors, switches, valves, motors)",
          "BMS or SCADA protocol and the points to be shared",
          "Power section requirements if starters are in the same panel",
          "Location, IP rating and preferred PLC brand",
        ],
      },
      faqs: [
        {
          q: "Can you work from a control narrative only?",
          a: "Yes. We turn the narrative into an I/O list and logic description, send it for approval, and design the panel from the approved version.",
        },
        {
          q: "Which BMS protocols can a control panel support?",
          a: "The common ones are Modbus RTU, Modbus TCP and BACnet, plus volt-free contacts for simple status and alarm signals. The specification and the BMS contractor decide which is used.",
        },
        {
          q: "Will we receive the PLC program?",
          a: "Yes. The PLC program backup is part of the as-built documentation, together with schematics, the I/O list and the terminal schedule.",
        },
        {
          q: "Can the panel display text in Arabic?",
          a: "Yes. HMI screens and door labels can be in English, Arabic or both, as long as the HMI model supports Arabic fonts.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات تحكم كهربائية في الشارقة والإمارات: PLC ومرحلات",
        description:
          "لوحات تحكم كهربائية للمضخات والتكييف والإنارة والعمليات الصناعية في الإمارات: منطق PLC ومرحلات وشاشات HMI وربط مع BMS وSCADA، وفق الوصف التشغيلي لمشروعك.",
      },
      navLabel: "لوحات التحكم",
      h1: "لوحات التحكم الكهربائية: PLC ومرحلات وربط مع BMS",
      intro:
        "تحوّل لوحة التحكم الوصف التشغيلي إلى منطق يعمل: تقرأ الحساسات والمفاتيح، وتقرر ما يجب تشغيله، وتشغّل المحركات والصمامات والإنذارات. تصمم ATA وتورّد لوحات تحكم بنظام PLC أو مرحلات لخدمات المباني والصناعات الخفيفة في الإمارات.",
      summary: "لوحات منطق PLC ومرحلات مع HMI وربط BMS وSCADA.",
      sections: [
        {
          heading: "لوحة تحكم أم لوحة MCC؟",
          paragraphs: [
            "تحمل لوحة MCC مخارج القوى للمحركات، أما لوحة التحكم فتحمل المنطق: أجهزة PLC والمرحلات والمؤقتات والمتحكمات وشاشات HMI والأطراف التي تربط الأجهزة الميدانية. كثيراً ما تجمع الأنظمة الصغيرة الاثنين في هيكل واحد، مثل مجموعة مضخات رفع ببادئين ومتحكم ضغط. أما المحطات الأكبر فتفصل بينهما ليمكن تعديل المنطق دون فتح قسم القوى.",
          ],
        },
        {
          heading: "لوحات تحكم شائعة في مشاريع الإمارات",
          table: {
            caption: "تطبيقات معتادة",
            head: ["التطبيق", "وظيفة اللوحة"],
            rows: [
              ["مضخات الرفع والنقل", "التحكم بالضغط أو المنسوب، والتبادل بين الأساسي والاحتياطي، والحماية من التشغيل الجاف"],
              ["مضخات الصرف والبيارات", "التحكم بالعوامات أو حساسات المنسوب، وإنذار المنسوب العالي إلى BMS"],
              ["التحكم في الإنارة", "جداول زمنية وخلايا ضوئية وكونتاكتورات وتجاوز من BMS للمناطق العامة"],
              ["تهوية المواقف", "التحكم عبر حساسات أول أكسيد الكربون وتشغيل المراوح على مراحل ووضع الحريق"],
              ["الري والنوافير", "مؤقتات وصمامات وتحكم بالمضخات وهيكل مقاوم للعوامل الجوية"],
              ["خطوط الإنتاج والتعبئة", "تسلسلات PLC وشاشة HMI ومرحلات أمان وتعشيقات"],
            ],
          },
        },
        {
          heading: "منطق PLC أم مرحلات",
          paragraphs: [
            "يناسب منطق المرحلات الوظائف البسيطة الثابتة ذات المداخل القليلة: يسهل تتبع أعطاله بجهاز القياس ولا يحتاج إلى برمجة. لكن حين تزيد التعشيقات أو المؤقتات أو الإشارات التناظرية، يصبح PLC أرخص في التنفيذ وأسهل في التعديل، ويمكنه إرسال الحالة إلى نظام إدارة المبنى أو SCADA. وتطلب كثير من المواصفات استخدام PLC كلما كان الربط مع نظام إدارة المبنى مطلوباً.",
          ],
        },
        {
          heading: "نقاط التصميم",
          bullets: [
            "قائمة مداخل ومخارج مع سعة احتياطية، عادة 20% لكل نوع إشارة.",
            "جهد التحكم، عادة 24 فولت مستمر لمداخل ومخارج PLC، مع مزود طاقة مستقل وحماية لكل دائرة.",
            "الربط مع نظام إدارة المبنى أو SCADA عبر Modbus RTU/TCP أو BACnet أو نقاط تلامس جافة، بحسب المواصفة.",
            "شاشة HMI أو لوحة بيان على الباب باللغة الإنجليزية أو العربية أو كلتيهما.",
            "وظائف الأمان مثل دوائر الإيقاف الطارئ باستخدام مرحلات أمان حين يتطلبها تقييم مخاطر الآلة.",
            "درجة حماية الهيكل والتهوية والحماية من الشمس للمواقع الخارجية أو عالية الحرارة.",
            "أرقام أسلاك واضحة ورسومات نهائية مطابقة للتنفيذ ليتمكن فريق الموقع من الصيانة.",
          ],
        },
        {
          heading: "المستندات التي تستلمها",
          paragraphs: [
            "تأتي كل لوحة تحكم مع رسم الترتيب العام والمخططات التفصيلية وجدول الأطراف وقائمة المداخل والمخارج وقائمة المكونات ووصف المنطق المعتمد. وعند استخدام PLC تُسلَّم نسخة احتياطية من البرنامج مع المستندات النهائية، حتى لا يُحرم فريق الموقع أو أي مبرمج لاحق من الوصول إليه.",
          ],
        },
        {
          "heading": "الاختبار قبل التسليم",
          "paragraphs": [
            "تُختبر كل لوحة تحكم قبل تسليمها: تُراجع التوصيلات مقابل المخطط، وتُجرى اختبارات مقاومة العزل لدوائر القوى، ويُشغَّل كل مدخل ومخرج، ويُحاكى تسلسل التحكم بما فيه الإنذارات وحالات الأمان عند الفشل. تُسجّل النتائج في ورقة اختبار ترافق اللوحة، فيبدأ فريق التشغيل من نقطة معروفة، ويمكن نسبة أي عطل في الموقع إلى التمديدات الميدانية أو الأجهزة بدلاً من اللوحة."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة التحكم",
        items: [
          "الوصف التشغيلي أو تسلسل العمل",
          "قائمة المداخل والمخارج أو قائمة الأجهزة الميدانية (حساسات، مفاتيح، صمامات، محركات)",
          "بروتوكول نظام إدارة المبنى أو SCADA والنقاط المطلوب مشاركتها",
          "متطلبات قسم القوى إذا كانت البادئات في اللوحة نفسها",
          "الموقع ودرجة الحماية وعلامة PLC المفضلة",
        ],
      },
      faqs: [
        {
          q: "هل يمكنكم العمل من الوصف التشغيلي فقط؟",
          a: "نعم. نحوّل الوصف إلى قائمة مداخل ومخارج ووصف للمنطق، ونرسله للاعتماد، ثم نصمم اللوحة على أساس النسخة المعتمدة.",
        },
        {
          q: "ما بروتوكولات نظام إدارة المبنى التي تدعمها لوحة التحكم؟",
          a: "الأكثر شيوعاً Modbus RTU وModbus TCP وBACnet، إضافة إلى نقاط التلامس الجافة لإشارات الحالة والإنذار البسيطة. تحدد المواصفة ومقاول نظام إدارة المبنى البروتوكول المستخدم.",
        },
        {
          q: "هل نستلم برنامج PLC؟",
          a: "نعم. نسخة برنامج PLC جزء من المستندات النهائية، مع المخططات وقائمة المداخل والمخارج وجدول الأطراف.",
        },
        {
          q: "هل يمكن أن تعرض اللوحة النصوص بالعربية؟",
          a: "نعم. يمكن أن تكون شاشات HMI وملصقات الباب بالإنجليزية أو العربية أو كلتيهما، بشرط أن يدعم طراز الشاشة الخطوط العربية.",
        },
      ],
    },
  },
};
