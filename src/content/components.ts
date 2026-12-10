import type { Standalone } from "./types";

export const components: Standalone = {
  path: "/components",
  art: "breaker",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS", "Legrand", "EKF"],
  related: ["/switchgear", "/brands", "/switchgear/mdb", "/switchgear/mcc", "/tools/panel-rfq-builder", "/request-quote"],
  content: {
    en: {
      meta: {
        title: "Switchgear Components: Breakers, Contactors, Meters",
        description:
          "ACB, MCCB, MCB and RCCB breakers, contactors, relays, meters and enclosures from Schneider, ABB, Eaton, LS, Legrand and EKF, supplied loose for UAE panels.",
      },
      navLabel: "Components",
      h1: "Switchgear Components: Breakers, Contactors, Relays, Meters and Enclosures",
      intro:
        "Need loose components for a panel build, a retrofit or a spare? ATA supplies circuit breakers, contactors, relays, meters and enclosures from the major switchgear brands, quoted per part number against your BOQ.",
      summary: "ACB, MCCB, MCB, RCCB, contactors, relays, meters and enclosures by type and brand.",
      sections: [
        {
          heading: "Components by type",
          paragraphs: [
            "Most panel BOQs break down into the same families of devices. Knowing which family a line belongs to, and the rating that matters for it, makes the difference between a quotation that can be ordered and one that goes back for clarification.",
          ],
          table: {
            caption: "Common LV components and what to specify",
            head: ["Device", "What it does", "Typical range", "Specify"],
            rows: [
              ["Air circuit breaker (ACB)", "Main incomer or bus coupler protection", "630–6300 A", "Rating, Icu/Ics, fixed or draw-out, trip unit, accessories"],
              ["Moulded-case breaker (MCCB)", "Feeder protection in MDB, SMDB and MCC", "16–1600 A", "Frame, In, Icu, poles, thermal-magnetic or electronic trip"],
              ["Miniature breaker (MCB)", "Final circuit protection in DBs", "0.5–125 A", "Curve (B/C/D), In, kA rating, poles"],
              ["RCCB / RCBO", "Earth-leakage (residual current) protection", "25–100 A, 30–300 mA", "Sensitivity, type (AC/A), poles"],
              ["Contactor", "Switches motors, heaters and lighting loads", "9–800 A (AC-3)", "Utilisation category, coil voltage, auxiliary contacts"],
              ["Overload / motor protection relay", "Protects a motor against overcurrent", "To match the motor FLC", "Setting range, trip class"],
              ["Control and timer relays", "Interlocks, sequencing and alarms", "Coil 24 V DC to 230 V AC", "Coil voltage, contacts, mounting"],
              ["Multifunction meter + CTs", "Measures V, A, kW, kWh, PF, harmonics", "CT secondary 1 A or 5 A", "Accuracy class, comms (Modbus), CT ratio"],
              ["Enclosure", "Houses and protects the assembly", "Wall or floor, IP31–IP65", "Size, IP rating, material, form of separation"],
            ],
            note: "Indicative ranges. Exact ratings depend on the brand and range.",
          },
        },
        {
          heading: "Components by brand",
          paragraphs: [
            "We quote the range your specification names. If a range is on long lead time or has been replaced by a newer generation, we say so and offer the current equivalent for the consultant to approve.",
          ],
          table: {
            caption: "Ranges commonly specified in UAE projects",
            head: ["Brand", "Breakers", "Motor control and metering", "Enclosures"],
            rows: [
              ["Schneider Electric", "Acti9 (MCB/RCCB), ComPacT NSX (MCCB), MasterPacT MTZ (ACB)", "TeSys contactors and overloads, PowerLogic meters", "PrismaSeT"],
              ["ABB", "S200 MCB, F200 RCCB, Tmax XT (MCCB), SACE Emax 2 (ACB)", "AF contactors, M4M meters", "On request"],
              ["Eaton", "xEffect and Memshield MCBs, NZM (MCCB), IZMX (ACB)", "DILM contactors, PKZ motor protection", "xEnergy"],
              ["LS", "Metasol and Susol MCCBs and ACBs", "Metasol contactors and overload relays", "On request"],
              ["Legrand", "DX³ (MCB/RCCB/RCBO), DPX³ (MCCB), DMX³ (ACB)", "Contactors and modular control devices", "XL³"],
              ["EKF", "Modular breakers, RCCBs and MCCBs", "Contactors and relays", "Wall and floor enclosures"],
            ],
            note: "Range names are trademarks of their owners. All trademarks belong to their respective owners.",
          },
        },
        {
          heading: "Why mixing brands in one panel needs care",
          paragraphs: [
            "Breakers from one manufacturer are tested together for selectivity (discrimination) and cascading (back-up protection). Those tables do not carry across brands. If an MDB uses one brand of ACB and the SMDB below it uses another brand of MCCB, selectivity has to be checked from the time-current curves rather than read from a table. The same applies to motor starters, where type 2 coordination is declared for specific breaker and contactor combinations.",
            "When a BOQ mixes brands, we flag it and suggest keeping each panel, or at least each protection chain, within one manufacturer's tested combinations.",
          ],
        },
        {
          heading: "Retrofits and spares",
          bullets: [
            "Send a photo of the nameplate and the existing part number. Older ranges are often replaced by a newer generation with different mounting or accessories.",
            "For draw-out ACBs, give the cradle details as well as the breaker, so the replacement fits the existing chassis.",
            "For MCC buckets, list the contactor coil voltage and the overload setting range, not just the motor kW.",
            "Ask for the matching accessories at the same time: shunt trips, undervoltage releases, auxiliary contacts, motor operators, rotary handles and terminal shields.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in a components RFQ",
        items: [
          "Manufacturer part numbers, or the rating, poles, breaking capacity and curve for each line",
          "Quantities and any approved-brand list from the consultant",
          "Accessories per device (aux contacts, shunt trip, motor operator)",
          "Coil voltage for contactors and relays",
          "Required delivery date and site emirate",
        ],
      },
      faqs: [
        { q: "Do you supply single components or only complete panels?", a: "Both. We quote loose breakers, contactors, relays, meters and enclosures for panel builders, contractors and maintenance teams, as well as complete assemblies." },
        { q: "Can you match an obsolete breaker?", a: "Usually. Send the nameplate photo and part number and we will propose the current equivalent, noting any change in dimensions, mounting or accessories." },
        { q: "Can you provide documents with the components?", a: "Tell us which documents your project needs, such as manufacturer certificates or test reports, when you request the quotation. We confirm what can be provided for each order before you place it." },
        { q: "What breaking capacity do I need?", a: "At least the prospective short-circuit current at the point of installation. Your consultant's fault-level calculation gives this; without it we can only quote what the BOQ states." },
      ],
    },
    ar: {
      meta: {
        title: "مكونات اللوحات الكهربائية: قواطع وكونتاكتورات وعدادات",
        description:
          "قواطع ACB وMCCB وMCB وRCCB وكونتاكتورات ومرحلات وعدادات وصناديق من Schneider وABB وEaton وLS وLegrand وEKF، تُورَّد منفصلة للوحات في الإمارات.",
      },
      navLabel: "المكونات",
      h1: "مكونات اللوحات الكهربائية: قواطع وكونتاكتورات ومرحلات وعدادات وصناديق",
      intro:
        "تحتاج مكونات منفصلة لتجميع لوحة أو لتحديث لوحة قائمة أو كقطع غيار؟ تورّد ATA القواطع والكونتاكتورات والمرحلات وعدادات القياس والصناديق من أشهر العلامات التجارية، وتسعّرها حسب رقم القطعة في جدول الكميات.",
      summary: "قواطع ACB وMCCB وMCB وRCCB وكونتاكتورات ومرحلات وعدادات وصناديق حسب النوع والعلامة.",
      sections: [
        {
          heading: "المكونات حسب النوع",
          paragraphs: [
            "تنقسم معظم جداول كميات اللوحات إلى العائلات نفسها من الأجهزة. ومعرفة العائلة التي ينتمي إليها كل بند والقيمة التي تهم فيه هي ما يجعل عرض السعر قابلاً للطلب مباشرة بدلاً من أن يعود للاستيضاح.",
          ],
          table: {
            caption: "مكونات الجهد المنخفض الشائعة وما يجب تحديده",
            head: ["الجهاز", "وظيفته", "النطاق المعتاد", "ما يجب تحديده"],
            rows: [
              ["قاطع هوائي (ACB)", "حماية القاطع الرئيسي أو قاطع الربط بين القضبان", "630 إلى 6300 أمبير", "القيمة الاسمية وIcu/Ics وثابت أو قابل للسحب ووحدة الفصل والملحقات"],
              ["قاطع مقولب (MCCB)", "حماية المخارج في لوحات MDB وSMDB وMCC", "16 إلى 1600 أمبير", "الإطار وIn وIcu وعدد الأقطاب ونوع وحدة الفصل حرارية مغناطيسية أو إلكترونية"],
              ["قاطع صغير (MCB)", "حماية الدوائر النهائية في لوحات التوزيع", "0.5 إلى 125 أمبير", "المنحنى (B/C/D) وIn وسعة القطع بالكيلو أمبير وعدد الأقطاب"],
              ["قاطع تيار متبقٍ RCCB / RCBO", "الحماية من التسرب الأرضي", "25 إلى 100 أمبير، 30 إلى 300 ملي أمبير", "الحساسية والنوع (AC/A) وعدد الأقطاب"],
              ["كونتاكتور", "تشغيل وإيقاف المحركات والسخانات وأحمال الإنارة", "9 إلى 800 أمبير (AC-3)", "فئة الاستخدام وجهد الملف والملامسات المساعدة"],
              ["مرحل الحمل الزائد / حماية المحرك", "حماية المحرك من زيادة التيار", "بما يناسب تيار الحمل الكامل للمحرك", "نطاق الضبط وفئة الفصل"],
              ["مرحلات التحكم والمؤقتات", "التعشيق والتتابع والإنذارات", "ملف من 24 فولت مستمر إلى 230 فولت متردد", "جهد الملف والملامسات وطريقة التثبيت"],
              ["عداد متعدد الوظائف مع محولات تيار", "قياس الجهد والتيار والقدرة والطاقة ومعامل القدرة والتوافقيات", "ثانوي محول التيار 1 أو 5 أمبير", "فئة الدقة والاتصال (Modbus) ونسبة محول التيار"],
              ["صندوق اللوحة", "يحتوي التجميعة ويحميها", "جداري أو أرضي، من IP31 إلى IP65", "المقاس ودرجة الحماية والمادة وشكل الفصل"],
            ],
            note: "نطاقات استرشادية، وتختلف القيم الدقيقة حسب العلامة والسلسلة.",
          },
        },
        {
          heading: "المكونات حسب العلامة التجارية",
          paragraphs: [
            "نسعّر السلسلة التي تنص عليها مواصفاتك. وإذا كانت السلسلة طويلة التوريد أو حلّ محلها جيل أحدث، نوضح ذلك ونقترح المكافئ الحالي ليعتمده الاستشاري.",
          ],
          table: {
            caption: "سلاسل شائعة في مواصفات مشاريع الإمارات",
            head: ["العلامة", "القواطع", "التحكم بالمحركات والقياس", "الصناديق"],
            rows: [
              ["Schneider Electric", "Acti9 (MCB/RCCB) وComPacT NSX (MCCB) وMasterPacT MTZ (ACB)", "كونتاكتورات ومرحلات TeSys وعدادات PowerLogic", "PrismaSeT"],
              ["ABB", "S200 (MCB) وF200 (RCCB) وTmax XT (MCCB) وSACE Emax 2 (ACB)", "كونتاكتورات AF وعدادات M4M", "عند الطلب"],
              ["Eaton", "قواطع xEffect وMemshield الصغيرة وNZM (MCCB) وIZMX (ACB)", "كونتاكتورات DILM وحماية المحركات PKZ", "xEnergy"],
              ["LS", "قواطع Metasol وSusol المقولبة والهوائية", "كونتاكتورات ومرحلات حمل زائد Metasol", "عند الطلب"],
              ["Legrand", "DX³ (MCB/RCCB/RCBO) وDPX³ (MCCB) وDMX³ (ACB)", "كونتاكتورات وأجهزة تحكم معيارية", "XL³"],
              ["EKF", "قواطع معيارية وRCCB وMCCB", "كونتاكتورات ومرحلات", "صناديق جدارية وأرضية"],
            ],
            note: "أسماء السلاسل علامات تجارية لأصحابها. جميع العلامات التجارية مملوكة لأصحابها.",
          },
        },
        {
          heading: "لماذا يحتاج خلط العلامات في لوحة واحدة إلى عناية",
          paragraphs: [
            "تُختبر قواطع الشركة المصنّعة الواحدة معاً من حيث الانتقائية (التمييز) والحماية المتتالية (Cascading)، ولا تنطبق هذه الجداول بين علامتين مختلفتين. فإذا استخدمت لوحة MDB قاطعاً هوائياً من علامة واستخدمت لوحة SMDB التي تليها قواطع مقولبة من علامة أخرى، فيجب التحقق من الانتقائية من منحنيات الزمن والتيار بدلاً من قراءتها من جدول جاهز. والأمر نفسه في بادئات المحركات، حيث يُعلَن التنسيق من النوع 2 لتركيبات محددة من القاطع والكونتاكتور.",
            "عندما يخلط جدول الكميات بين العلامات ننبّه إلى ذلك، ونقترح أن تبقى كل لوحة، أو على الأقل كل سلسلة حماية، ضمن تركيبات مختبرة من شركة مصنّعة واحدة.",
          ],
        },
        {
          heading: "التحديث وقطع الغيار",
          bullets: [
            "أرسل صورة لوحة البيانات ورقم القطعة الحالي، فكثير من السلاسل القديمة حلّ محلها جيل أحدث بتثبيت أو ملحقات مختلفة.",
            "في القواطع الهوائية القابلة للسحب، أرسل تفاصيل الحامل (Cradle) مع القاطع ليناسب البديل الهيكل القائم.",
            "في وحدات لوحات MCC، اذكر جهد ملف الكونتاكتور ونطاق ضبط مرحل الحمل الزائد، وليس قدرة المحرك فقط.",
            "اطلب الملحقات المطابقة في الوقت نفسه: ملف الفصل وملف انخفاض الجهد والملامسات المساعدة ومحرك التشغيل والمقابض الدوارة وأغطية الأطراف.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر المكونات",
        items: [
          "أرقام القطع من الشركة المصنّعة، أو القيمة الاسمية وعدد الأقطاب وسعة القطع والمنحنى لكل بند",
          "الكميات وأي قائمة علامات معتمدة من الاستشاري",
          "الملحقات لكل جهاز (ملامسات مساعدة وملف فصل ومحرك تشغيل)",
          "جهد الملف للكونتاكتورات والمرحلات",
          "تاريخ التسليم المطلوب والإمارة التي يقع فيها الموقع",
        ],
      },
      faqs: [
        { q: "هل توردون مكونات منفصلة أم لوحات كاملة فقط؟", a: "كلاهما. نسعّر القواطع والكونتاكتورات والمرحلات والعدادات والصناديق منفصلة لمجمّعي اللوحات والمقاولين وفرق الصيانة، إضافة إلى اللوحات الكاملة." },
        { q: "هل يمكنكم توفير بديل لقاطع متوقف إنتاجه؟", a: "غالباً نعم. أرسل صورة لوحة البيانات ورقم القطعة وسنقترح المكافئ الحالي مع توضيح أي تغيير في الأبعاد أو التثبيت أو الملحقات." },
        { q: "هل يمكنكم تقديم مستندات مع المكونات؟", a: "أخبرنا بالمستندات التي يحتاجها مشروعك، مثل شهادات الشركة المصنّعة أو تقارير الاختبار، عند طلب عرض السعر، وسنؤكد ما يمكن تقديمه لكل طلب قبل تأكيده." },
        { q: "ما سعة القطع التي أحتاجها؟", a: "على الأقل تيار القصر المتوقع عند نقطة التركيب، ويحدده حساب مستوى العطل لدى الاستشاري. وبدونه لا يمكننا إلا تسعير ما ينص عليه جدول الكميات." },
      ],
    },
  },
};
