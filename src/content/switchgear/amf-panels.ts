import type { TopicEntry } from "../types";

export const amfPanels: TopicEntry = {
  slug: "amf-panels",
  art: "ats",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS"],
  siblings: ["ats-panels", "synchronizing-panels", "control-panels"],
  content: {
    en: {
      meta: {
        title: "AMF Panel Supplier UAE: Automatic Mains Failure Panels",
        description:
          "AMF panels for single standby generators in the UAE: mains monitoring, engine start and protection, changeover, battery charger and remote alarms in one unit.",
      },
      navLabel: "AMF panels",
      h1: "AMF Panels: Automatic Mains Failure Control for Generators",
      intro:
        "An AMF panel watches the mains, starts the standby generator when the mains fails, transfers the load, and returns it when the mains is back, all from one controller. ATA designs and supplies AMF panels for single generators in villas, buildings, telecom sites and small plants.",
      summary: "Mains monitoring, generator control and changeover in one panel.",
      sections: [
        {
          heading: "What an AMF panel does",
          paragraphs: [
            "The AMF controller has two jobs. On the mains side it monitors voltage, frequency and phase sequence. On the generator side it starts and stops the engine, watches its protections and controls the changeover. A typical sequence is: mains fails, delay, engine start with crank attempts, warm-up, transfer to generator, mains returns, return delay, transfer back, cool-down run, stop.",
            "Because the controller sees both sources, it can also run scheduled test runs on or off load, keep an event log, and send alarms to the BMS or to a phone.",
          ],
        },
        {
          heading: "Functions inside a typical AMF panel",
          table: {
            caption: "AMF panel functions",
            head: ["Function", "What it covers"],
            rows: [
              ["Mains monitoring", "Under/over voltage, under/over frequency, phase loss and phase sequence"],
              ["Engine control", "Start/stop, crank attempts, warm-up and cool-down timers, fuel solenoid"],
              ["Engine protection", "Low oil pressure, high coolant temperature, overspeed, fail to start, low fuel"],
              ["Generator protection", "Over/under voltage and frequency, overcurrent, earth fault where specified"],
              ["Changeover", "Interlocked contactors, MCCBs, ACBs or a motorised changeover switch"],
              ["Battery charger", "Float charger for the starting battery with charge-fail alarm"],
              ["Communication", "Modbus or Ethernet to the BMS, optional remote monitoring"],
            ],
          },
        },
        {
          heading: "AMF or separate ATS?",
          paragraphs: [
            "For a single generator up to a few hundred kVA, an AMF panel is usually the simplest choice: one controller, one panel, one set of wiring to the engine. On larger sites, or where the changeover sits in the main LV room far from the generator, a separate ATS panel with the engine controller on the generator is often easier to install. With two or more generators that must share the load, you need a synchronizing panel instead.",
          ],
        },
        {
          heading: "Design points for UAE sites",
          bullets: [
            "Changeover rating sized to the generator's full-load current at 400 V, about 1.44 A per kVA, with derating for hot generator rooms.",
            "4-pole changeover when the generator neutral is earthed at the generator.",
            "Enclosure with sun protection and ventilation for outdoor or canopy-mounted panels; IP54 or higher.",
            "Weekly exercise schedule set in the controller, with load bank or on-load test as the maintenance plan requires.",
            "Clear alarm and status signals for the BMS: generator running, on load, common alarm, mains available.",
            "Compatibility with the engine's ECU on modern electronic engines, using the controller's CAN interface.",
          ],
        },
        {
          heading: "Generators and brands",
          paragraphs: [
            "AMF panels can be matched to diesel generator sets with Cummins, Perkins, Kubota or Baudouin engines and Stamford or Leroy-Somer alternators, and to the changeover devices from Schneider Electric, ABB, Eaton or LS named in your specification.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an AMF panel RFQ",
        items: [
          "Generator kVA rating, engine make and whether the engine has an ECU",
          "Load to be transferred and the fault level at the panel",
          "Mounting: on the generator, wall-mounted or floor-standing",
          "Required alarms, BMS protocol and remote monitoring",
          "Changeover type preference (contactors, MCCBs, ACBs or changeover switch)",
        ],
      },
      faqs: [
        {
          q: "What does AMF stand for?",
          a: "AMF means automatic mains failure. An AMF panel detects a mains failure, starts the generator, transfers the load and returns it to the mains automatically.",
        },
        {
          q: "Is an AMF panel the same as an ATS panel?",
          a: "No. An ATS panel transfers the load and sends a start signal to the generator. An AMF panel also controls and protects the engine itself, so it replaces the separate generator controller.",
        },
        {
          q: "Can an AMF panel run weekly generator tests?",
          a: "Yes. Most AMF controllers have an exercise timer that runs the generator on a schedule, off load or on load, and records the result in the event log.",
        },
        {
          q: "Can I monitor the generator remotely?",
          a: "Yes. The controller can report to the BMS over Modbus or Ethernet, and many controllers support remote monitoring modules for alarms on a phone or web portal.",
        },
        {
          "q": "Can an AMF panel be fitted to an existing generator?",
          "a": "In most cases, yes. We check the engine type, its sensors, the starter motor and any existing controller, then match the AMF controller and wiring. Older mechanical engines use their pressure and temperature switches; engines with an ECU connect over CAN."
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحة AMF في الإمارات: لوحات انقطاع الكهرباء التلقائية",
        description:
          "لوحات AMF للمولدات الاحتياطية المفردة في الإمارات: مراقبة الكهرباء وتشغيل المحرك وحمايته والتحويل وشاحن البطارية والإنذارات عن بعد في لوحة واحدة.",
      },
      navLabel: "لوحات AMF",
      h1: "لوحات AMF: التحكم التلقائي في المولد عند انقطاع الكهرباء",
      intro:
        "تراقب لوحة AMF الكهرباء العمومية، وتشغّل المولد الاحتياطي عند انقطاعها، وتنقل الحمل إليه، ثم تعيده حين تعود الكهرباء، كل ذلك من متحكم واحد. تصمم ATA وتورّد لوحات AMF للمولدات المفردة في الفلل والمباني ومواقع الاتصالات والمصانع الصغيرة.",
      summary: "مراقبة الكهرباء والتحكم بالمولد والتحويل في لوحة واحدة.",
      sections: [
        {
          heading: "وظيفة لوحة AMF",
          paragraphs: [
            "لمتحكم AMF مهمتان. من جهة الكهرباء العمومية يراقب الجهد والتردد وتتابع الأطوار. ومن جهة المولد يشغّل المحرك ويوقفه ويراقب حماياته ويتحكم في التحويل. التسلسل المعتاد: انقطاع الكهرباء، ثم تأخير، ثم محاولات تشغيل المحرك، ثم التسخين، ثم التحويل إلى المولد، ثم عودة الكهرباء، ثم تأخير العودة، ثم التحويل إلى الكهرباء، ثم تشغيل التبريد، ثم الإيقاف.",
            "ولأن المتحكم يرى المصدرين، فيمكنه أيضاً تنفيذ اختبارات تشغيل مجدولة بحمل أو بدون حمل، والاحتفاظ بسجل للأحداث، وإرسال الإنذارات إلى نظام إدارة المبنى أو إلى الهاتف.",
          ],
        },
        {
          heading: "الوظائف داخل لوحة AMF المعتادة",
          table: {
            caption: "وظائف لوحة AMF",
            head: ["الوظيفة", "ما تشمله"],
            rows: [
              ["مراقبة الكهرباء", "انخفاض وارتفاع الجهد والتردد، فقد الطور وتتابع الأطوار"],
              ["التحكم بالمحرك", "التشغيل والإيقاف ومحاولات الإدارة ومؤقتات التسخين والتبريد وملف الوقود"],
              ["حماية المحرك", "انخفاض ضغط الزيت، ارتفاع حرارة المبرد، زيادة السرعة، فشل التشغيل، انخفاض الوقود"],
              ["حماية المولد", "ارتفاع وانخفاض الجهد والتردد، زيادة التيار، والتسرب الأرضي عند الطلب"],
              ["التحويل", "كونتاكتورات أو قواطع MCCB أو ACB معشقة أو مفتاح تحويل بمحرك"],
              ["شاحن البطارية", "شاحن تعويمي لبطارية التشغيل مع إنذار فشل الشحن"],
              ["الاتصال", "Modbus أو Ethernet إلى نظام إدارة المبنى، ومراقبة عن بعد اختيارية"],
            ],
          },
        },
        {
          heading: "لوحة AMF أم ATS منفصلة؟",
          paragraphs: [
            "لمولد واحد حتى بضع مئات من الكيلوفولت أمبير، تكون لوحة AMF عادة الخيار الأبسط: متحكم واحد ولوحة واحدة ومجموعة أسلاك واحدة إلى المحرك. أما في المواقع الأكبر، أو حين يكون التحويل في غرفة الجهد المنخفض الرئيسية بعيداً عن المولد، فغالباً ما يكون تركيب لوحة ATS منفصلة مع متحكم المحرك على المولد أسهل. ومع مولدين أو أكثر يتقاسمون الحمل تحتاج إلى لوحة تزامن.",
          ],
        },
        {
          heading: "نقاط التصميم لمواقع الإمارات",
          bullets: [
            "مقاس التحويل حسب تيار الحمل الكامل للمولد عند 400 فولت، أي نحو 1.44 أمبير لكل كيلوفولت أمبير، مع تخفيض القيمة لغرف المولدات الحارة.",
            "تحويل رباعي الأقطاب حين يُؤرَّض تعادل المولد عند المولد.",
            "هيكل بحماية من الشمس وتهوية للوحات الخارجية أو المركبة على غطاء المولد، بدرجة IP54 أو أعلى.",
            "جدول تشغيل أسبوعي في المتحكم، مع اختبار على حمل وهمي أو حمل فعلي حسب خطة الصيانة.",
            "إشارات إنذار وحالة واضحة لنظام إدارة المبنى: المولد يعمل، على الحمل، إنذار عام، الكهرباء متوفرة.",
            "التوافق مع وحدة التحكم الإلكترونية في المحركات الحديثة عبر واجهة CAN في المتحكم.",
          ],
        },
        {
          heading: "المولدات والعلامات",
          paragraphs: [
            "يمكن مطابقة لوحات AMF مع مجموعات توليد ديزل بمحركات Cummins أو Perkins أو Kubota أو Baudouin ومولدات تيار Stamford أو Leroy-Somer، ومع أجهزة التحويل من Schneider Electric أو ABB أو Eaton أو LS المذكورة في مواصفتك.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة AMF",
        items: [
          "قدرة المولد بالكيلوفولت أمبير وعلامة المحرك وهل يحتوي على وحدة تحكم إلكترونية",
          "الحمل المطلوب تحويله ومستوى تيار القصر عند اللوحة",
          "طريقة التركيب: على المولد أو جدارية أو أرضية",
          "الإنذارات المطلوبة وبروتوكول نظام إدارة المبنى والمراقبة عن بعد",
          "نوع التحويل المفضل (كونتاكتورات، MCCB، ACB أو مفتاح تحويل)",
        ],
      },
      faqs: [
        {
          q: "ما معنى AMF؟",
          a: "AMF اختصار لعبارة انقطاع الكهرباء التلقائي. تكتشف لوحة AMF انقطاع الكهرباء وتشغّل المولد وتنقل الحمل إليه ثم تعيده إلى الكهرباء تلقائياً.",
        },
        {
          q: "هل لوحة AMF هي نفسها لوحة ATS؟",
          a: "لا. تنقل لوحة ATS الحمل وترسل إشارة تشغيل إلى المولد، أما لوحة AMF فتتحكم أيضاً في المحرك نفسه وتحميه، فتحل محل متحكم المولد المنفصل.",
        },
        {
          q: "هل تستطيع لوحة AMF إجراء اختبارات أسبوعية للمولد؟",
          a: "نعم. تحتوي معظم متحكمات AMF على مؤقت تشغيل دوري يشغّل المولد وفق جدول، بحمل أو بدون حمل، ويسجل النتيجة في سجل الأحداث.",
        },
        {
          q: "هل يمكنني مراقبة المولد عن بعد؟",
          a: "نعم. يمكن للمتحكم إرسال البيانات إلى نظام إدارة المبنى عبر Modbus أو Ethernet، وتدعم كثير من المتحكمات وحدات مراقبة عن بعد تعرض الإنذارات على الهاتف أو بوابة ويب.",
        },
        {
          "q": "هل يمكن تركيب لوحة AMF على مولد قائم؟",
          "a": "في معظم الحالات نعم. نراجع نوع المحرك وحساساته ومحرك بدء التشغيل وأي متحكم موجود، ثم نطابق متحكم AMF والتوصيلات. المحركات الميكانيكية القديمة تستخدم مفاتيح الضغط والحرارة الخاصة بها، أما المحركات ذات وحدة التحكم الإلكترونية فتتصل عبر CAN."
        },
      ],
    },
  },
};
