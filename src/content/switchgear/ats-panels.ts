import type { TopicEntry } from "../types";

export const atsPanels: TopicEntry = {
  slug: "ats-panels",
  art: "ats",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS"],
  siblings: ["amf-panels", "synchronizing-panels", "mdb"],
  content: {
    en: {
      meta: {
        title: "ATS Panel Supplier in UAE: Automatic Transfer Switches",
        description:
          "ATS panels for mains–generator changeover in the UAE: 63 to 4000 A, 3- or 4-pole, PC or CB class switches, with timers, interlocks and generator start.",
      },
      navLabel: "ATS panels",
      h1: "ATS Panels: Automatic Mains–Generator Changeover",
      intro:
        "An ATS panel switches a load from the mains to a standby generator when the mains fails, and back again when it returns. ATA designs and supplies ATS panels from 63 A to 4000 A, sized to your generator and load and built around your approved switch brand.",
      summary: "Mains–generator changeover from 63 A to 4000 A, 3- or 4-pole.",
      sections: [
        {
          heading: "How an ATS panel works",
          paragraphs: [
            "A controller monitors the mains voltage and frequency. When the mains fails or goes out of limits for longer than a set delay, the controller sends a start signal to the generator. Once the generator voltage and frequency are stable, the transfer switch moves the load to the generator. When the mains returns and stays healthy for the return delay, the load is moved back and the generator runs on without load to cool down before it stops.",
            "The two sources are interlocked mechanically and electrically so they can never be connected together. This is called open transition, and it is the standard arrangement for UAE buildings.",
          ],
        },
        {
          heading: "Sizing an ATS for a generator at 400 V",
          paragraphs: [
            "Full-load current at 400 V three-phase is kVA × 1000 ÷ (√3 × 400), about 1.44 A per kVA. The ATS is then the next standard rating above that current. If the ATS also carries the full mains load, size it to the larger of the mains load and the generator rating.",
          ],
          table: {
            caption: "Generator rating and typical ATS size at 400 V",
            head: ["Generator", "Full-load current", "Typical ATS rating"],
            rows: [
              ["60 kVA", "87 A", "100 A"],
              ["100 kVA", "144 A", "160 A"],
              ["200 kVA", "289 A", "315 A"],
              ["250 kVA", "361 A", "400 A"],
              ["400 kVA", "577 A", "630 A"],
              ["500 kVA", "722 A", "800 A"],
              ["800 kVA", "1155 A", "1250 A"],
              ["1000 kVA", "1443 A", "1600 A"],
              ["1500 kVA", "2165 A", "2500 A"],
              ["2000 kVA", "2887 A", "3200 A"],
            ],
            note: "Indicative. Check the switch's utilisation category, fault rating and temperature derating for the room.",
          },
        },
        {
          heading: "Choices that change the design",
          bullets: [
            "3-pole or 4-pole. A 4-pole switch also switches the neutral, which is usually needed when the generator neutral is earthed separately, to keep earth fault protection reliable.",
            "PC or CB class to IEC 60947-6-1. PC class switches make and withstand fault current but do not break it; CB class switches include overcurrent tripping.",
            "Switch type: motorised changeover switch, two interlocked breakers (ACB or MCCB), or contactors for small ratings.",
            "Timers: mains-fail delay, generator warm-up, return-to-mains delay and generator cool-down.",
            "Manual override and a bypass where the load cannot be shut down for maintenance.",
            "Indication and BMS signals: source available, load on mains, load on generator, ATS fault.",
          ],
        },
        {
          heading: "ATS, AMF or synchronizing panel?",
          paragraphs: [
            "An ATS panel only transfers the load; the generator's own controller starts and stops the set when it receives the signal. An AMF panel combines the mains monitoring, generator control and transfer in one controller. A synchronizing panel is used when several generators run in parallel or when a generator must run in parallel with the mains. If you are not sure which you need, send us the generator details and the SLD.",
          ],
        },
        {
          heading: "Brands we supply for ATS panels",
          paragraphs: [
            "We supply transfer switches, ACBs, MCCBs and controllers from Schneider Electric, ABB, Eaton and LS, and match the generator interface to the engine controller on site.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an ATS panel RFQ",
        items: [
          "Generator rating (kVA), voltage and the load the ATS must carry",
          "3-pole or 4-pole, PC or CB class, and switch type preference",
          "Fault level at the ATS",
          "Required timers, bypass and BMS signals",
          "Floor-standing or wall-mounted, IP rating and cable entry",
        ],
      },
      faqs: [
        {
          q: "What size ATS do I need for a 500 kVA generator?",
          a: "A 500 kVA generator at 400 V has a full-load current of about 722 A, so an 800 A ATS is the usual choice, as long as the mains load through the ATS is not higher.",
        },
        {
          q: "Do I need a 3-pole or a 4-pole ATS?",
          a: "Use a 4-pole ATS when the neutral must be switched, which is common when the generator neutral is earthed at the generator. Your designer's earthing arrangement decides.",
        },
        {
          q: "What is the difference between PC and CB class transfer switches?",
          a: "Both are defined in IEC 60947-6-1. PC class switches can make and withstand short-circuit current but are not designed to break it. CB class switches include overcurrent protection and can trip on a fault.",
        },
        {
          q: "Can the ATS start the generator by itself?",
          a: "The ATS controller sends a start signal to the generator's controller, which then starts the engine. If you want one controller to do both, an AMF panel is the better fit.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحة ATS في الإمارات: مفاتيح التحويل التلقائي للمولد",
        description:
          "لوحات ATS للتحويل بين الكهرباء العمومية والمولد في الإمارات: من 63 حتى 4000 أمبير، ثلاثية أو رباعية الأقطاب، فئة PC أو CB، مع مؤقتات وتعشيق وتشغيل المولد.",
      },
      navLabel: "لوحات ATS",
      h1: "لوحات ATS: التحويل التلقائي بين الكهرباء والمولد",
      intro:
        "تنقل لوحة ATS الحمل من الكهرباء العمومية إلى المولد الاحتياطي عند انقطاعها، وتعيده عند عودتها. تصمم ATA وتورّد لوحات ATS من 63 حتى 4000 أمبير، بمقاس يناسب المولد والحمل، وبالعلامة المعتمدة لمفتاح التحويل.",
      summary: "تحويل بين الكهرباء والمولد من 63 حتى 4000 أمبير، ثلاثي أو رباعي الأقطاب.",
      sections: [
        {
          heading: "طريقة عمل لوحة ATS",
          paragraphs: [
            "يراقب المتحكم جهد وتردد الكهرباء العمومية. وعند انقطاعها أو خروجها عن الحدود لمدة أطول من التأخير المضبوط، يرسل إشارة تشغيل إلى المولد. وحين يستقر جهد المولد وتردده، ينقل مفتاح التحويل الحمل إلى المولد. وعند عودة الكهرباء واستقرارها طوال مدة تأخير العودة، يُعاد الحمل إليها ويستمر المولد في العمل بدون حمل ليبرد قبل أن يتوقف.",
            "يُعشَّق المصدران ميكانيكياً وكهربائياً بحيث لا يمكن توصيلهما معاً أبداً. يسمى هذا التحويل المفتوح، وهو الترتيب المعتاد في مباني الإمارات.",
          ],
        },
        {
          heading: "اختيار مقاس ATS للمولد عند 400 فولت",
          paragraphs: [
            "تيار الحمل الكامل عند 400 فولت ثلاثي الطور يساوي القدرة بالكيلوفولت أمبير × 1000 ÷ (√3 × 400)، أي نحو 1.44 أمبير لكل كيلوفولت أمبير. ثم يُختار مقاس ATS القياسي التالي فوق هذا التيار. وإذا كان المفتاح يحمل حمل الكهرباء العمومية كاملاً، فاختر المقاس حسب الأكبر بين حمل الكهرباء وقدرة المولد.",
          ],
          table: {
            caption: "قدرة المولد والمقاس المعتاد لمفتاح ATS عند 400 فولت",
            head: ["المولد", "تيار الحمل الكامل", "مقاس ATS المعتاد"],
            rows: [
              ["60 ك.ف.أ", "87 أمبير", "100 أمبير"],
              ["100 ك.ف.أ", "144 أمبير", "160 أمبير"],
              ["200 ك.ف.أ", "289 أمبير", "315 أمبير"],
              ["250 ك.ف.أ", "361 أمبير", "400 أمبير"],
              ["400 ك.ف.أ", "577 أمبير", "630 أمبير"],
              ["500 ك.ف.أ", "722 أمبير", "800 أمبير"],
              ["800 ك.ف.أ", "1155 أمبير", "1250 أمبير"],
              ["1000 ك.ف.أ", "1443 أمبير", "1600 أمبير"],
              ["1500 ك.ف.أ", "2165 أمبير", "2500 أمبير"],
              ["2000 ك.ف.أ", "2887 أمبير", "3200 أمبير"],
            ],
            note: "قيم استرشادية. راجع فئة الاستخدام لمفتاح التحويل وقيمة تيار القصر وتخفيض القيمة بسبب حرارة الغرفة.",
          },
        },
        {
          heading: "اختيارات تغيّر التصميم",
          bullets: [
            "ثلاثي أو رباعي الأقطاب. المفتاح رباعي الأقطاب يفصل التعادل أيضاً، وهو مطلوب عادة حين يُؤرَّض تعادل المولد بشكل مستقل، لتبقى حماية التسرب الأرضي موثوقة.",
            "فئة PC أو CB وفق IEC 60947-6-1. مفاتيح فئة PC تتحمل تيار القصر وتغلق عليه لكنها لا تفصله، ومفاتيح فئة CB تتضمن حماية من زيادة التيار.",
            "نوع المفتاح: مفتاح تحويل بمحرك، أو قاطعان معشقان (ACB أو MCCB)، أو كونتاكتورات للقيم الصغيرة.",
            "المؤقتات: تأخير انقطاع الكهرباء، وتسخين المولد، وتأخير العودة إلى الكهرباء، وتبريد المولد.",
            "تشغيل يدوي وتحويلة تجاوز حين لا يمكن إيقاف الحمل للصيانة.",
            "إشارات البيان ونظام إدارة المبنى: توفر المصدر، الحمل على الكهرباء، الحمل على المولد، عطل المفتاح.",
          ],
        },
        {
          heading: "لوحة ATS أم AMF أم لوحة تزامن؟",
          paragraphs: [
            "لوحة ATS تنقل الحمل فقط، ومتحكم المولد هو الذي يشغّله ويوقفه عند استلام الإشارة. أما لوحة AMF فتجمع مراقبة الكهرباء والتحكم بالمولد والتحويل في متحكم واحد. وتُستخدم لوحة التزامن عندما تعمل عدة مولدات على التوازي أو حين يجب تشغيل المولد على التوازي مع الشبكة. إذا لم تكن متأكداً مما تحتاجه، أرسل لنا بيانات المولد والمخطط أحادي الخط.",
          ],
        },
        {
          heading: "علامات نوردها للوحات ATS",
          paragraphs: [
            "نورد مفاتيح التحويل وقواطع ACB وMCCB والمتحكمات من Schneider Electric وABB وEaton وLS، ونطابق الربط مع متحكم المولد الموجود في الموقع.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة ATS",
        items: [
          "قدرة المولد بالكيلوفولت أمبير والجهد والحمل الذي يجب أن يحمله المفتاح",
          "ثلاثي أو رباعي الأقطاب، فئة PC أو CB، ونوع المفتاح المفضل",
          "مستوى تيار القصر عند لوحة ATS",
          "المؤقتات المطلوبة وتحويلة التجاوز وإشارات نظام إدارة المبنى",
          "تثبيت أرضي أو جداري ودرجة الحماية واتجاه دخول الكابلات",
        ],
      },
      faqs: [
        {
          q: "ما مقاس ATS المناسب لمولد 500 ك.ف.أ؟",
          a: "تيار الحمل الكامل لمولد 500 ك.ف.أ عند 400 فولت نحو 722 أمبير، لذلك يكون الاختيار المعتاد مفتاح ATS بقيمة 800 أمبير، ما دام حمل الكهرباء المار عبره ليس أعلى.",
        },
        {
          q: "هل أحتاج إلى ATS ثلاثي أم رباعي الأقطاب؟",
          a: "استخدم مفتاحاً رباعي الأقطاب حين يجب فصل التعادل، وهذا شائع عندما يُؤرَّض تعادل المولد عند المولد نفسه. ترتيب التأريض لدى المصمم هو الذي يحدد ذلك.",
        },
        {
          q: "ما الفرق بين مفاتيح التحويل من فئة PC وفئة CB؟",
          a: "كلاهما معرّف في IEC 60947-6-1. مفاتيح PC تغلق على تيار القصر وتتحمله لكنها غير مصممة لفصله، أما مفاتيح CB فتتضمن حماية من زيادة التيار ويمكنها الفصل عند العطل.",
        },
        {
          q: "هل يستطيع مفتاح ATS تشغيل المولد بنفسه؟",
          a: "يرسل متحكم ATS إشارة تشغيل إلى متحكم المولد الذي يشغّل المحرك. وإذا أردت متحكماً واحداً يقوم بالأمرين، فلوحة AMF هي الخيار الأنسب.",
        },
      ],
    },
  },
};
