import type { TopicEntry } from "../types";

export const abb: TopicEntry = {
  slug: "abb",
  art: "breaker",
  brands: ["ABB"],
  siblings: ["schneider-electric", "eaton", "ls"],
  related: ["/components", "/switchgear/mdb", "/switchgear/ats-panels"],
  content: {
    en: {
      meta: {
        title: "ABB Breakers, Contactors, Drives and Meters in the UAE",
        description:
          "ATA supplies ABB System pro M compact, Tmax XT, SACE Emax 2, AF contactors, drives, soft starters and M4M meters in the UAE, loose or built into panels.",
      },
      navLabel: "ABB",
      h1: "ABB Products We Supply in the UAE",
      intro:
        "ATA supplies ABB low-voltage breakers, motor control, drives, transfer switches and metering, as loose items quoted by part number or built into the switchboards, MCCs and changeover panels we design, supply and integrate.",
      summary: "System pro M compact, Tmax XT, Emax 2, AF, drives, M4M.",
      sections: [
        {
          heading: "ABB ranges we work with",
          paragraphs: [
            "ABB covers the full low-voltage chain, from modular devices in final boards to air circuit breakers at the transformer incomer. The table shows the ranges we work with and where each one usually sits. Send the BOQ or part numbers and we confirm every line, including accessories.",
          ],
          table: {
            caption: "ABB ranges and typical use",
            head: ["Range", "Product type", "Typical use"],
            rows: [
              ["System pro M compact (S200, F200, DS201)", "MCBs, RCCBs, RCBOs", "Final distribution boards"],
              ["Tmax XT", "Moulded case circuit breakers", "SMDB incomers and feeders, MCC feeders"],
              ["SACE Emax 2", "Air circuit breakers", "MDB incomers, bus couplers, generator breakers"],
              ["AF contactors and MS manual motor starters", "Contactors and motor protection", "Motor starters in MCCs"],
              ["ACS drives and PS soft starters", "Variable speed drives and soft starters", "Pumps, fans, compressors, conveyors"],
              ["TruONE and OT switches", "Transfer and changeover switches", "ATS panels, manual changeover"],
              ["M4M and EQ meters", "Network analysers and energy meters", "Incomer and tenant metering"],
            ],
          },
        },
        {
          heading: "Emax 2 at the incomer",
          paragraphs: [
            "In many main boards the air circuit breaker is the single most expensive device and the one with the longest lead time. Emax 2 breakers come with different trip units and options, such as metering, communication and protection functions that support generator and load-shedding logic. The options chosen change the price and the delivery, so we list the frame, rating, breaking capacity, trip unit and accessories for each ACB separately, and flag the ACBs as long-lead items so they can be ordered first.",
          ],
        },
        {
          heading: "Changeover with TruONE",
          paragraphs: [
            "For ATS panels, an automatic transfer switch combines the switching device and the controller in one unit, which can simplify the panel compared with two interlocked breakers. Whether a transfer switch or a breaker pair is right depends on the rating, the transfer type and how the consultant wants the system to behave. We quote the arrangement shown on the SLD and point out where the other option would also meet the specification.",
          ],
        },
        {
          heading: "Selectivity within the ABB chain",
          paragraphs: [
            "ABB publishes coordination tables for its breakers that show where an upstream device discriminates with a downstream one and where cascading applies. Those tables only hold when the chain uses the devices they list, so when a specification calls for ABB through the MDB, SMDB and DB chain, we keep each level within the ABB ranges and highlight any BOQ line that would break the chain.",
          ],
        },
        {
          heading: "Replacing older ABB devices",
          bullets: [
            "Older moulded case ranges are usually replaced by the current Tmax XT frames; mounting and terminals are checked first.",
            "Older air circuit breakers can often be updated using the manufacturer's retrofit solutions for Emax 2.",
            "Contactors are matched by rating, utilisation category and coil voltage to the current AF range.",
            "Nameplate photos and panel photos let us confirm the replacement before quoting.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For each ABB item we supply, we provide the manufacturer's datasheets and catalogue references; for panels, GA drawings and SLD mark-ups as well. If your consultant needs a compliance statement against the specification clauses, tell us when you send the enquiry and we prepare it with the quotation.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an ABB quotation",
        items: [
          "Part numbers, or BOQ lines naming ABB ranges",
          "Quantities, trip unit options and accessories",
          "For panels: SLD and panel schedule",
          "For replacements: nameplate and panel photos",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Can you supply ABB Emax 2 breakers loose?", a: "Yes. We quote them by frame, rating, trip unit and accessories, and state the lead time per line so they can be ordered early." },
        { q: "Do you build ATS panels with ABB transfer switches?", a: "Yes, where the SLD calls for a transfer switch. Where it shows two interlocked breakers, we quote that arrangement instead." },
        { q: "Can you match ABB devices in an existing board?", a: "Usually. Send nameplate and panel photos; we check the current range and mounting before quoting." },
        { q: "Do you supply ABB drives and soft starters?", a: "Yes, loose or built into MCC sections and VFD panels, selected from the motor list and the duty." },
      ],
    },
    ar: {
      meta: {
        title: "قواطع وكونتاكتورات ومحركات وعدادات ABB في الإمارات",
        description:
          "تورّد ATA منتجات ABB من System pro M compact وTmax XT وSACE Emax 2 وكونتاكتورات AF والمحركات والبادئات الناعمة وعدادات M4M في الإمارات، منفصلة أو في اللوحات.",
      },
      navLabel: "ABB",
      h1: "منتجات ABB التي نوردها في الإمارات",
      intro:
        "تورّد ATA قواطع ABB للجهد المنخفض ومعدات التحكم في المحركات والمحركات متغيرة السرعة ومفاتيح التحويل والقياس، كبنود منفصلة مسعّرة برقم القطعة أو مركبة داخل اللوحات الرئيسية ولوحات MCC ولوحات التحويل التي نصممها ونوردها وننفذ تكاملها.",
      summary: "System pro M compact وTmax XT وEmax 2 وAF والمحركات وM4M.",
      sections: [
        {
          heading: "سلاسل ABB التي نعمل بها",
          paragraphs: [
            "تغطي ABB سلسلة الجهد المنخفض كاملة، من الأجهزة المعيارية في اللوحات النهائية حتى القواطع الهوائية عند مدخل المحول. ويوضح الجدول السلاسل التي نعمل بها وموقع كل منها عادةً. أرسل جدول الكميات أو أرقام القطع ونؤكد كل بند، بما في ذلك الملحقات.",
          ],
          table: {
            caption: "سلاسل ABB واستخداماتها المعتادة",
            head: ["السلسلة", "نوع المنتج", "الاستخدام المعتاد"],
            rows: [
              ["System pro M compact (S200 وF200 وDS201)", "قواطع MCB وRCCB وRCBO", "لوحات التوزيع النهائية"],
              ["Tmax XT", "قواطع مقولبة", "القواطع الرئيسية ومخارج اللوحات الفرعية ومغذيات MCC"],
              ["SACE Emax 2", "قواطع هوائية", "القواطع الرئيسية للوحات MDB وقواطع الربط وقواطع المولدات"],
              ["كونتاكتورات AF وبادئات MS اليدوية", "كونتاكتورات وحماية المحركات", "بادئات المحركات في لوحات MCC"],
              ["محركات ACS وبادئات PS الناعمة", "محركات متغيرة السرعة وبادئات ناعمة", "المضخات والمراوح والضواغط والسيور"],
              ["مفاتيح TruONE وOT", "مفاتيح التحويل الأوتوماتيكي واليدوي", "لوحات ATS والتحويل اليدوي"],
              ["عدادات M4M وEQ", "محللات الشبكة وعدادات الطاقة", "قياس القواطع الرئيسية والمستأجرين"],
            ],
          },
        },
        {
          heading: "قواطع Emax 2 عند المدخل الرئيسي",
          paragraphs: [
            "في كثير من اللوحات الرئيسية يكون القاطع الهوائي أغلى جهاز منفرد وأطولها توريداً. وتأتي قواطع Emax 2 بوحدات فصل وخيارات مختلفة، مثل القياس والاتصال ووظائف الحماية التي تدعم منطق المولدات وفصل الأحمال. وتغيّر الخيارات المختارة السعر ومدة التوريد، لذلك نذكر الإطار والقيمة وسعة القطع ووحدة الفصل والملحقات لكل قاطع هوائي على حدة، ونميّز القواطع الهوائية كبنود طويلة التوريد لتُطلب أولاً.",
          ],
        },
        {
          heading: "التحويل بأجهزة TruONE",
          paragraphs: [
            "في لوحات ATS يجمع مفتاح التحويل الأوتوماتيكي جهاز الفصل ووحدة التحكم في وحدة واحدة، ما قد يبسّط اللوحة مقارنة بقاطعين مع تعشيق. ويعتمد اختيار مفتاح التحويل أو زوج القواطع على القيمة ونوع التحويل والطريقة التي يريد الاستشاري أن تعمل بها المنظومة. ونسعّر الترتيب الموضح في المخطط أحادي الخط، ونوضح متى يلبي الخيار الآخر المواصفات أيضاً.",
          ],
        },
        {
          heading: "الانتقائية ضمن سلسلة ABB",
          paragraphs: [
            "تنشر ABB جداول تنسيق لقواطعها توضح متى يحقق الجهاز العلوي فصلاً انتقائياً مع الجهاز السفلي ومتى تنطبق الحماية المتتالية. ولا تصح هذه الجداول إلا عندما تستخدم السلسلة الأجهزة المذكورة فيها، لذلك عندما تطلب المواصفات ABB في سلسلة MDB وSMDB وDB، نحافظ على كل مستوى ضمن سلاسل ABB، ونبرز أي بند في جدول الكميات قد يكسر السلسلة.",
          ],
        },
        {
          heading: "استبدال أجهزة ABB القديمة",
          bullets: [
            "تُستبدل سلاسل القواطع المقولبة الأقدم عادةً بأطر Tmax XT الحالية، مع التحقق أولاً من التثبيت وأطراف التوصيل.",
            "يمكن غالباً تحديث القواطع الهوائية الأقدم باستخدام حلول التحديث التي توفرها الشركة المصنّعة لقواطع Emax 2.",
            "تُطابق الكونتاكتورات بالقيمة وفئة الاستخدام وجهد الملف مع سلسلة AF الحالية.",
            "تتيح لنا صور لوحات التعريف وصور اللوحة تأكيد البديل قبل التسعير.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "نقدم لكل بند ABB نورده النشرات الفنية ومراجع الكتالوج من الشركة المصنّعة، ونضيف للوحات مخططات الترتيب العام وتعديلات المخطط أحادي الخط. وإذا كان الاستشاري يحتاج إلى بيان مطابقة مقابل بنود المواصفات، فأخبرنا عند إرسال الطلب ونجهزه مع عرض السعر، ليكتمل ملف الاعتماد من المرة الأولى.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات ABB",
        items: [
          "أرقام القطع، أو بنود جدول الكميات التي تذكر سلاسل ABB",
          "الكميات وخيارات وحدات الفصل والملحقات",
          "للوحات: المخطط أحادي الخط وجدول اللوحات",
          "للاستبدال: صور لوحات التعريف واللوحة",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل يمكنكم توريد قواطع ABB Emax 2 منفصلة؟", a: "نعم. نسعّرها حسب الإطار والقيمة ووحدة الفصل والملحقات، ونذكر مدة التوريد لكل بند لتُطلب مبكراً." },
        { q: "هل تنفذون لوحات ATS بمفاتيح تحويل ABB؟", a: "نعم، عندما يطلب المخطط أحادي الخط مفتاح تحويل. وعندما يوضح قاطعين مع تعشيق، نسعّر ذلك الترتيب بدلاً منه." },
        { q: "هل يمكنكم مطابقة أجهزة ABB في لوحة قائمة؟", a: "في الغالب نعم. أرسل صور لوحات التعريف واللوحة، ونتحقق من السلسلة الحالية وطريقة التثبيت قبل التسعير." },
        { q: "هل توردون محركات ABB متغيرة السرعة وبادئاتها الناعمة؟", a: "نعم، منفصلة أو مركبة داخل أقسام MCC ولوحات VFD، مختارة من قائمة المحركات وطبيعة التشغيل." },
      ],
    },
  },
};
