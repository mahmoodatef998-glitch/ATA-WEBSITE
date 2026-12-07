import type { TopicEntry } from "../types";

export const mcc: TopicEntry = {
  slug: "mcc",
  art: "mcc",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS"],
  siblings: ["control-panels", "smdb", "capacitor-banks-apfc"],
  content: {
    en: {
      meta: {
        title: "MCC Panel Supplier UAE: Motor Control Centres",
        description:
          "Motor control centres for UAE pumps, HVAC and factories: DOL, star-delta, soft starter and VFD feeders with type 2 coordination, Form 3b/4b and BMS interface.",
      },
      navLabel: "MCC panels",
      h1: "Motor Control Centres (MCC) for Pumps, HVAC and Industry",
      intro:
        "An MCC groups the starters, drives and protection for a set of motors into one board, so they can be fed, controlled and maintained together. ATA designs and supplies MCCs for pump stations, chiller plants, air handling units and factory lines, to your motor schedule and control philosophy.",
      summary: "DOL, star-delta, soft starter and VFD feeders in one board.",
      sections: [
        {
          heading: "What goes into an MCC",
          paragraphs: [
            "Each motor gets a feeder: a breaker or fuse switch for short-circuit protection, a contactor or electronic starter, an overload relay or motor protection relay, and the control circuit with push buttons, indication lamps and interface terminals. Feeders sit in a common enclosure on a shared busbar, fed from the MDB or an SMDB. The MCC can also carry a PLC that runs the duty/standby logic for pumps or fans.",
          ],
        },
        {
          heading: "Choosing the starting method",
          table: {
            caption: "Starting methods and where they fit",
            head: ["Method", "Starting current", "Typical use"],
            rows: [
              ["Direct-on-line (DOL)", "6–8 × full-load current", "Small motors, typically up to about 7.5 kW"],
              ["Star-delta", "About 1/3 of DOL", "Medium motors with light starting load, e.g. fans"],
              ["Soft starter", "Adjustable, about 2–4 × FLC", "Pumps (smooth ramp limits water hammer), compressors"],
              ["Variable frequency drive (VFD)", "Close to full-load current", "Variable-flow pumps, AHUs, cooling tower fans"],
            ],
            note: "Indicative. Utility limits on starting current and the mechanical design decide the method.",
          },
        },
        {
          heading: "Typical MCC specification points",
          bullets: [
            "Type 2 coordination to IEC 60947-4-1, so a short circuit does not leave the contactor or overload unusable.",
            "Fixed, plug-in or withdrawable feeders. Withdrawable units cost more but let a faulty feeder be swapped in minutes.",
            "Form 3b or Form 4b separation so one feeder can be worked on while the others run.",
            "Hand/Off/Auto selector switches, run, trip and stop indication, and an emergency stop where required.",
            "Interface to the BMS or SCADA through volt-free contacts or Modbus/BACnet gateways.",
            "Harmonic mitigation for VFD-heavy boards: line reactors, DC chokes or active filters.",
            "Ventilation or air conditioning for the board, since drives add heat and plant rooms run hot in summer.",
          ],
        },
        {
          heading: "MCCs for UAE building services",
          paragraphs: [
            "Most MCCs in UAE buildings serve chilled water pumps, condenser water pumps, cooling towers, booster pumps, transfer pumps, drainage pumps, AHUs and car park ventilation fans. Duty/standby and duty/assist logic, run-hour equalisation and dry-run protection for pumps are usually built into a small PLC or dedicated controller inside the MCC. Fire pump controllers follow their own listing requirements and are normally supplied as separate units, not as MCC feeders.",
          ],
        },
        {
          heading: "Brands we supply for MCCs",
          paragraphs: [
            "We supply MCCBs, contactors, overload relays, soft starters, drives and PLCs from Schneider Electric, ABB, Eaton and LS. Using one brand for starters and drives in a board keeps coordination tables and spare parts straightforward.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an MCC RFQ",
        items: [
          "Motor schedule: kW, voltage, starting method and duty for each motor",
          "Control philosophy or narrative (duty/standby, interlocks, BMS signals)",
          "Feeder type (fixed, plug-in, withdrawable) and form of separation",
          "Fault level, IP rating and room conditions",
          "Approved brands for breakers, starters and drives",
        ],
      },
      faqs: [
        {
          q: "When should a motor use a VFD instead of a soft starter?",
          a: "Use a VFD when the motor needs to run at different speeds, for example variable-flow pumps or AHU fans. A soft starter only limits starting current and runs the motor at full speed afterwards.",
        },
        {
          q: "What is type 2 coordination?",
          a: "It is a level defined in IEC 60947-4-1: after a short circuit the starter must still work, with at most light contact welding that is easy to separate. Type 1 allows the starter to be damaged. Most UAE specifications ask for type 2.",
        },
        {
          q: "Do I need withdrawable feeders?",
          a: "Withdrawable feeders suit critical plant where downtime is costly, because a spare unit can be swapped in quickly. Fixed feeders are cheaper and are common in building services MCCs.",
        },
        {
          q: "Can the MCC run the pump duty/standby logic?",
          a: "Yes. A small PLC or pump controller in the MCC can run duty/standby rotation, assist pumps, run-hour equalisation and alarms, and pass status to the BMS.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات MCC في الإمارات: مراكز التحكم في المحركات",
        description:
          "مراكز التحكم في المحركات للمضخات والتكييف والمصانع في الإمارات: مخارج DOL ونجمة دلتا وبادئ ناعم ومغير سرعة، بتنسيق من النوع 2 وفصل Form 3b أو 4b وربط مع BMS.",
      },
      navLabel: "لوحات MCC",
      h1: "لوحات MCC للتحكم في محركات المضخات والتكييف والمصانع",
      intro:
        "تجمع لوحة MCC البادئات ومغيرات السرعة والحماية لمجموعة من المحركات في لوحة واحدة، لتُغذّى وتُشغّل وتُصان معاً. تصمم ATA وتورّد لوحات MCC لمحطات الضخ ومحطات التبريد ووحدات مناولة الهواء وخطوط الإنتاج، وفق جدول المحركات وفلسفة التحكم في مشروعك.",
      summary: "مخارج DOL ونجمة دلتا وبادئ ناعم ومغير سرعة في لوحة واحدة.",
      sections: [
        {
          heading: "مكونات لوحة MCC",
          paragraphs: [
            "يحصل كل محرك على مخرج خاص: قاطع أو مفتاح فيوز للحماية من تيار القصر، وكونتاكتور أو بادئ إلكتروني، ومرحل زيادة حمل أو مرحل حماية محرك، ودائرة تحكم بأزرار ولمبات بيان وأطراف ربط. تُركّب المخارج في هيكل واحد على قضبان مشتركة تتغذى من اللوحة الرئيسية أو لوحة فرعية. ويمكن أن تحتوي اللوحة على PLC يدير منطق التشغيل الأساسي والاحتياطي للمضخات أو المراوح.",
          ],
        },
        {
          heading: "اختيار طريقة بدء التشغيل",
          table: {
            caption: "طرق بدء التشغيل ومجال كل منها",
            head: ["الطريقة", "تيار البدء", "الاستخدام المعتاد"],
            rows: [
              ["التشغيل المباشر DOL", "6–8 أضعاف تيار الحمل الكامل", "المحركات الصغيرة، عادة حتى نحو 7.5 كيلوواط"],
              ["نجمة دلتا", "نحو ثلث تيار DOL", "المحركات المتوسطة ذات حمل البدء الخفيف مثل المراوح"],
              ["بادئ ناعم", "قابل للضبط، نحو 2–4 أضعاف تيار الحمل الكامل", "المضخات (البدء التدريجي يحد من المطرقة المائية) والضواغط"],
              ["مغير سرعة VFD", "قريب من تيار الحمل الكامل", "مضخات التدفق المتغير ووحدات مناولة الهواء ومراوح أبراج التبريد"],
            ],
            note: "قيم استرشادية. قيود الهيئة على تيار البدء والتصميم الميكانيكي هما ما يحدد الطريقة.",
          },
        },
        {
          heading: "بنود معتادة في مواصفة لوحة MCC",
          bullets: [
            "تنسيق من النوع 2 وفق IEC 60947-4-1، حتى لا يتلف الكونتاكتور أو مرحل الحمل بعد تيار قصر.",
            "مخارج ثابتة أو قابلة للتوصيل أو قابلة للسحب. المخارج القابلة للسحب أغلى لكنها تسمح باستبدال المخرج المعطل في دقائق.",
            "فصل Form 3b أو Form 4b للعمل على مخرج واحد بينما تعمل المخارج الأخرى.",
            "مفاتيح يدوي/إيقاف/تلقائي، وبيان التشغيل والفصل والتوقف، وزر طوارئ عند الحاجة.",
            "ربط مع نظام إدارة المبنى أو SCADA عبر نقاط تلامس جافة أو بوابات Modbus/BACnet.",
            "معالجة التوافقيات في اللوحات الغنية بمغيرات السرعة: ملفات خط أو ملفات تيار مستمر أو مرشحات فعالة.",
            "تهوية أو تكييف للوحة، فمغيرات السرعة تضيف حرارة وغرف المعدات ساخنة صيفاً.",
          ],
        },
        {
          heading: "لوحات MCC لخدمات المباني في الإمارات",
          paragraphs: [
            "تخدم معظم لوحات MCC في مباني الإمارات مضخات المياه المبردة ومضخات مياه المكثفات وأبراج التبريد ومضخات الرفع والنقل والصرف ووحدات مناولة الهواء ومراوح تهوية المواقف. يُبنى منطق التشغيل الأساسي والاحتياطي والمساعد ومعادلة ساعات التشغيل وحماية المضخات من التشغيل الجاف عادة في PLC صغير أو متحكم مخصص داخل اللوحة. أما لوحات تحكم مضخات الحريق فتخضع لمتطلبات اعتماد خاصة وتُورّد عادة كوحدات مستقلة وليس كمخارج في لوحة MCC.",
          ],
        },
        {
          heading: "علامات نوردها للوحات MCC",
          paragraphs: [
            "نورد قواطع MCCB والكونتاكتورات ومرحلات الحمل والبادئات الناعمة ومغيرات السرعة وأجهزة PLC من Schneider Electric وABB وEaton وLS. استخدام علامة واحدة للبادئات ومغيرات السرعة في اللوحة يبقي جداول التنسيق وقطع الغيار بسيطة.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة MCC",
        items: [
          "جدول المحركات: القدرة والجهد وطريقة البدء ونوع التشغيل لكل محرك",
          "فلسفة التحكم أو الوصف التشغيلي (أساسي/احتياطي، تعشيقات، إشارات BMS)",
          "نوع المخارج (ثابت، قابل للتوصيل، قابل للسحب) وشكل الفصل",
          "مستوى تيار القصر ودرجة الحماية وظروف الغرفة",
          "العلامات المعتمدة للقواطع والبادئات ومغيرات السرعة",
        ],
      },
      faqs: [
        {
          q: "متى أستخدم مغير سرعة بدلاً من بادئ ناعم؟",
          a: "استخدم مغير السرعة عندما يحتاج المحرك إلى العمل بسرعات مختلفة، مثل مضخات التدفق المتغير أو مراوح وحدات مناولة الهواء. أما البادئ الناعم فيحد من تيار البدء فقط ثم يعمل المحرك بالسرعة الكاملة.",
        },
        {
          q: "ما معنى التنسيق من النوع 2؟",
          a: "هو مستوى تحدده المواصفة IEC 60947-4-1: بعد تيار القصر يجب أن يبقى البادئ صالحاً للعمل، مع لحام خفيف للتلامسات يسهل فصله على الأكثر. أما النوع 1 فيسمح بتلف البادئ. تطلب معظم المواصفات في الإمارات النوع 2.",
        },
        {
          q: "هل أحتاج إلى مخارج قابلة للسحب؟",
          a: "تناسب المخارج القابلة للسحب المعدات الحرجة التي يكون توقفها مكلفاً، لأن الوحدة الاحتياطية تُركّب بسرعة. أما المخارج الثابتة فأقل تكلفة وشائعة في لوحات خدمات المباني.",
        },
        {
          q: "هل يمكن أن تدير لوحة MCC منطق تبادل المضخات؟",
          a: "نعم. يمكن لـ PLC صغير أو متحكم مضخات داخل اللوحة إدارة التبادل بين الأساسي والاحتياطي والمضخات المساعدة ومعادلة ساعات التشغيل والإنذارات، وإرسال الحالة إلى نظام إدارة المبنى.",
        },
      ],
    },
  },
};
