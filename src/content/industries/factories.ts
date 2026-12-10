import type { TopicEntry } from "../types";

export const factories: TopicEntry = {
  slug: "factories",
  art: "mcc",
  brands: [],
  siblings: ["oil-gas-support", "solar-epc", "contractors-mep"],
  related: ["/switchgear/mcc", "/switchgear/control-panels", "/switchgear/capacitor-banks-apfc", "/cables/armoured-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear, MCCs and Cables for Factories in the UAE",
        description:
          "MCCs, VFD and control panels, power factor correction and armoured cables for UAE factories, warehouses and process plants, sized to the motor list.",
      },
      navLabel: "Factories & industrial plants",
      h1: "Switchgear, MCCs and Cables for Factories and Industrial Plants",
      intro:
        "For factories and process plants, ATA supplies the motor control centres, drive and control panels, power factor correction and industrial cables that keep production running, quoted from your motor list and process description rather than a generic board schedule.",
      summary: "MCCs, VFD and control panels, APFC and armoured cables.",
      sections: [
        {
          heading: "What makes an industrial package different",
          paragraphs: [
            "In a building, most load is lighting, small power and HVAC. In a factory, motors dominate: conveyors, pumps, fans, compressors, mixers and process machines. Motors draw several times their running current when they start, they need overload protection matched to their rating, and many run on variable speed drives that change the harmonic profile of the whole site. The panels are therefore built around starters and drives, not around outgoing breakers alone.",
          ],
          table: {
            caption: "Typical factory loads and the panels that serve them",
            head: ["Load", "Usual starter or control", "Panel"],
            rows: [
              ["Small pumps and fans", "Direct-on-line (DOL) starter", "MCC"],
              ["Larger fixed-speed motors", "Star-delta or soft starter", "MCC"],
              ["Conveyors, process fans, pumps on flow control", "Variable speed drive (VFD)", "VFD panel or MCC with drive sections"],
              ["Process sequences and interlocks", "PLC with I/O", "Control panel"],
              ["Compressors and chillers", "Packaged starter or interface panel", "MCC feeder or local control panel"],
              ["Low power factor across the site", "Automatic capacitor steps", "APFC panel, detuned where drives are present"],
            ],
          },
        },
        {
          heading: "Information we need to size an MCC",
          bullets: [
            "Motor list with kW rating, voltage and quantity for each drive.",
            "Starting method for each motor, or the process duty so we can propose one.",
            "Control voltage and whether starters are controlled locally, remotely or from a PLC.",
            "Feedback signals required by the plant control system (run, trip, available).",
            "Form of separation and whether withdrawable or fixed starter units are needed.",
            "Ambient temperature and whether the MCC room is air-conditioned.",
          ],
          paragraphs: [
            "With this list we can quote starters, protection and wiring correctly the first time. Without it, the quotation becomes a set of assumptions that the plant engineer has to check line by line.",
          ],
        },
        {
          heading: "Drives, harmonics and power factor",
          paragraphs: [
            "Variable speed drives save energy but draw distorted current. On sites with many drives, a standard capacitor bank can resonate with the network and fail early. Where the drive load is significant we quote detuned capacitor banks with reactors, and we ask for the transformer rating and drive list so the step sizes suit the site. If a harmonic study exists, send it; its recommendations take priority over our standard selection.",
          ],
        },
        {
          heading: "Industrial cables",
          paragraphs: [
            "Factory cabling is mostly armoured power cable for buried runs and trays, flexible cable for moving or vibrating equipment, and screened control cable between field devices and the control panels. Drive output cables often need a screened or symmetrical design recommended by the drive maker to limit interference. We quote each type against the cable schedule and check that the panel glanding suits the cables delivered.",
          ],
        },
        {
          heading: "Expansions and shutdown work",
          paragraphs: [
            "Many factory projects are extensions: a new line, an added compressor, a replacement MCC during a planned shutdown. For these, the existing switchboard often sets the constraints. Send photos of the nameplates and the existing busbar arrangement, and we will check whether the new feeders can match the installed brand and range before quoting alternatives.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a factory package",
        items: [
          "Motor list with kW, voltage, quantity and starting method",
          "Single-line diagram and process or control description",
          "PLC and SCADA interface requirements, if any",
          "Cable schedule and route description (buried, tray, flexible)",
          "Photos of existing boards for extension work",
        ],
      },
      faqs: [
        { q: "Can you build an MCC from just a motor list?", a: "Yes. A motor list with kW, voltage and starting method is enough to quote. We propose the starter, protection and layout, and state every assumption in the quotation." },
        { q: "Do you supply VFDs as loose items as well as in panels?", a: "Yes. We quote drives loose for the contractor to install, or built into VFD panels and MCC sections with the protection and bypass the specification asks for." },
        { q: "When does a capacitor bank need to be detuned?", a: "When drives, UPS units or other non-linear loads are a significant share of the site load. Detuning reactors protect the capacitors from harmonic resonance. Send the drive list and we will advise." },
        { q: "Can you match the brand of our existing switchboard?", a: "Usually. Send nameplate photos and we check whether the current range of that brand fits the existing board before offering an alternative." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية ولوحات MCC وكابلات للمصانع في الإمارات",
        description:
          "لوحات MCC ولوحات VFD والتحكم وتحسين معامل القدرة والكابلات المسلحة للمصانع والمستودعات ومحطات المعالجة في الإمارات، مصممة وفق قائمة المحركات.",
      },
      navLabel: "المصانع والمنشآت الصناعية",
      h1: "اللوحات الكهربائية ولوحات MCC والكابلات للمصانع والمنشآت الصناعية",
      intro:
        "تورّد ATA للمصانع ومحطات المعالجة مراكز التحكم في المحركات ولوحات المحركات متغيرة السرعة والتحكم وتحسين معامل القدرة والكابلات الصناعية التي تحافظ على استمرار الإنتاج، وتسعّرها من قائمة المحركات ووصف العملية وليس من جدول لوحات عام.",
      summary: "لوحات MCC وVFD والتحكم وتحسين معامل القدرة والكابلات المسلحة.",
      sections: [
        {
          heading: "ما الذي يميز الحزمة الصناعية",
          paragraphs: [
            "في المباني يكون معظم الحمل إنارة ومقابس وتكييفاً. أما في المصنع فالمحركات هي الغالبة: السيور الناقلة والمضخات والمراوح والضواغط والخلاطات وآلات الإنتاج. وتسحب المحركات عند بدء التشغيل تياراً يساوي عدة أضعاف تيار التشغيل، وتحتاج إلى حماية من الحمل الزائد تطابق قدرتها، ويعمل كثير منها على محركات متغيرة السرعة تغيّر شكل التوافقيات في الموقع كله. ولذلك تُبنى اللوحات حول البادئات والمحركات متغيرة السرعة، وليس حول قواطع المخارج وحدها.",
          ],
          table: {
            caption: "الأحمال المعتادة في المصنع واللوحات التي تخدمها",
            head: ["الحمل", "البادئ أو التحكم المعتاد", "اللوحة"],
            rows: [
              ["المضخات والمراوح الصغيرة", "بادئ مباشر DOL", "MCC"],
              ["المحركات الأكبر ثابتة السرعة", "بادئ نجمة-دلتا أو بادئ ناعم", "MCC"],
              ["السيور ومراوح العمليات والمضخات بالتحكم في التدفق", "محرك متغير السرعة VFD", "لوحة VFD أو MCC بأقسام للمحركات"],
              ["تسلسل العمليات والتعشيقات", "PLC مع وحدات الإدخال والإخراج", "لوحة تحكم"],
              ["الضواغط والمبردات", "بادئ مدمج مع الجهاز أو لوحة ربط", "مخرج من MCC أو لوحة تحكم محلية"],
              ["انخفاض معامل القدرة في الموقع", "مراحل مكثفات أوتوماتيكية", "لوحة APFC مع ملفات خانقة عند وجود محركات متغيرة السرعة"],
            ],
          },
        },
        {
          heading: "المعلومات التي نحتاجها لتصميم لوحة MCC",
          bullets: [
            "قائمة المحركات مع القدرة بالكيلوواط والجهد والعدد لكل محرك.",
            "طريقة بدء التشغيل لكل محرك، أو طبيعة التشغيل لنقترح الطريقة المناسبة.",
            "جهد التحكم، وهل يُتحكم في البادئات محلياً أو عن بعد أو من PLC.",
            "إشارات التغذية الراجعة التي يحتاجها نظام التحكم في المصنع (تشغيل، فصل، جاهزية).",
            "شكل الفصل، وهل المطلوب وحدات بادئ قابلة للسحب أو ثابتة.",
            "درجة الحرارة المحيطة، وهل غرفة اللوحات مكيفة.",
          ],
          paragraphs: [
            "بهذه القائمة نسعّر البادئات والحماية والتمديدات الداخلية بشكل صحيح من المرة الأولى. ومن دونها يصبح عرض السعر مجموعة افتراضات على مهندس المصنع أن يراجعها بنداً بنداً.",
          ],
        },
        {
          heading: "المحركات متغيرة السرعة والتوافقيات ومعامل القدرة",
          paragraphs: [
            "توفر المحركات متغيرة السرعة الطاقة لكنها تسحب تياراً مشوهاً. وفي المواقع التي تضم عدداً كبيراً منها قد يدخل بنك المكثفات العادي في رنين مع الشبكة ويتلف مبكراً. لذلك عندما يكون حمل هذه المحركات كبيراً نسعّر بنوك مكثفات مع ملفات خانقة، ونطلب قدرة المحول وقائمة المحركات لتناسب أحجام المراحل الموقع. وإذا كانت هناك دراسة توافقيات فأرسلها، فتوصياتها مقدَّمة على اختيارنا القياسي.",
          ],
        },
        {
          heading: "الكابلات الصناعية",
          paragraphs: [
            "معظم كابلات المصنع كابلات قدرة مسلحة للمسارات المدفونة والحوامل، وكابلات مرنة للمعدات المتحركة أو المهتزة، وكابلات تحكم مغلفة بين الأجهزة الميدانية ولوحات التحكم. وغالباً ما تحتاج كابلات خرج المحركات متغيرة السرعة إلى تصميم مغلف أو متماثل يوصي به مصنّع المحرك للحد من التداخل. نسعّر كل نوع مقابل جدول الكابلات، ونتحقق من أن ألواح تثبيت الكابلات في اللوحات تناسب الكابلات الموردة فعلاً.",
          ],
        },
        {
          heading: "التوسعات وأعمال التوقف المخطط",
          paragraphs: [
            "كثير من مشاريع المصانع توسعات: خط إنتاج جديد، أو ضاغط إضافي، أو استبدال لوحة MCC أثناء توقف مخطط. وفي هذه الحالات تفرض اللوحة القائمة قيودها غالباً. أرسل صور لوحات البيانات وترتيب قضبان التوزيع الحالي، وسنتحقق من إمكانية مطابقة المخارج الجديدة للعلامة والسلسلة المركبة قبل أن نسعّر بدائل. ونخطط التوريد بحيث تصل المواد قبل موعد التوقف، لأن تأخر بند واحد قد يعني تأجيل التوقف كله.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة مصنع",
        items: [
          "قائمة المحركات مع القدرة والجهد والعدد وطريقة بدء التشغيل",
          "المخطط أحادي الخط ووصف العملية أو التحكم",
          "متطلبات الربط مع PLC وSCADA إن وجدت",
          "جدول الكابلات ووصف المسارات (مدفونة أو حوامل أو مرنة)",
          "صور اللوحات القائمة في أعمال التوسعة",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تصميم لوحة MCC من قائمة المحركات فقط؟", a: "نعم. تكفي قائمة المحركات مع القدرة والجهد وطريقة بدء التشغيل للتسعير. نقترح البادئ والحماية والترتيب، ونذكر كل افتراض في عرض السعر." },
        { q: "هل توردون المحركات متغيرة السرعة منفصلة وكذلك داخل اللوحات؟", a: "نعم. نسعّرها منفصلة ليركبها المقاول، أو مدمجة في لوحات VFD وأقسام MCC مع الحماية ومسار التجاوز الذي تطلبه المواصفات." },
        { q: "متى يحتاج بنك المكثفات إلى ملفات خانقة؟", a: "عندما تشكل المحركات متغيرة السرعة أو أجهزة UPS أو الأحمال غير الخطية الأخرى نسبة كبيرة من حمل الموقع، إذ تحمي الملفات المكثفات من رنين التوافقيات. أرسل قائمة المحركات وسننصحك." },
        { q: "هل يمكنكم مطابقة علامة اللوحة القائمة لدينا؟", a: "في الغالب نعم. أرسل صور لوحات البيانات ونتحقق من ملاءمة السلسلة الحالية لتلك العلامة للوحة القائمة قبل أن نعرض بديلاً." },
      ],
    },
  },
};
