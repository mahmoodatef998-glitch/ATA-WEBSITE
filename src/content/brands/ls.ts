import type { TopicEntry } from "../types";

export const ls: TopicEntry = {
  slug: "ls",
  art: "breaker",
  brands: ["LS"],
  siblings: ["eaton", "ekf", "abb"],
  related: ["/components", "/switchgear/mcc", "/switchgear/smdb"],
  content: {
    en: {
      meta: {
        title: "LS Electric Metasol and Susol Breakers and Contactors in UAE",
        description:
          "ATA supplies LS Electric Metasol and Susol breakers, MC contactors, MT overload relays, MCBs and LSLV drives in the UAE, loose or built into LV panels.",
      },
      navLabel: "LS",
      h1: "LS Electric Products We Supply in the UAE",
      intro:
        "ATA supplies LS Electric moulded case and air circuit breakers, contactors, overload relays, modular devices and drives, quoted by part number or built into the switchboards, MCCs and control panels we design, supply and integrate.",
      summary: "Metasol and Susol breakers, MC contactors, LSLV drives.",
      sections: [
        {
          heading: "LS Electric ranges we work with",
          paragraphs: [
            "LS Electric's low-voltage ranges are organised in two main families. Metasol covers the everyday ratings used in most sub-main boards and motor starters, while Susol covers higher-performance moulded case and air circuit breakers for incomers and large feeders. Together with modular devices and drives, they let a whole board be built within one brand.",
          ],
          table: {
            caption: "LS Electric ranges and typical use",
            head: ["Range", "Product type", "Typical use"],
            rows: [
              ["Metasol MCCB", "Moulded case circuit breakers", "SMDB feeders, MCC feeders, DB incomers"],
              ["Susol MCCB", "Higher-performance moulded case breakers", "Feeders at high fault levels"],
              ["Susol and Metasol ACB", "Air circuit breakers", "MDB incomers and bus couplers"],
              ["Metasol MC and MT", "Contactors and thermal overload relays", "Motor starters in MCCs"],
              ["Metasol MMS", "Manual motor starters", "Small motor starters"],
              ["BKN series", "MCBs and residual current devices", "Final distribution boards"],
              ["LSLV drives (S100, G100, H100, iS7)", "Variable speed drives", "Pumps, fans, HVAC, conveyors"],
            ],
          },
        },
        {
          heading: "Where LS Electric fits a project",
          paragraphs: [
            "LS Electric is used in factories, workshops, pumping stations and commercial buildings, typically where it is named in the specification or included on the consultant's or client's approved-brand list. In MCCs it is a practical choice because Metasol contactors, overload relays and MCCBs come from the same family and are designed to work together. We quote the ranges your specification names, and if LS Electric is on your approved list as an alternative, we can price it side by side with the specified brand.",
          ],
        },
        {
          heading: "Breaking capacity and fault level",
          paragraphs: [
            "Both Metasol and Susol MCCBs are offered in several breaking-capacity versions within the same frame. Choosing the right one depends on the prospective short-circuit current at the board, which should be on the SLD. A lower version may look cheaper in a BOQ but can be unsuitable at a board close to the transformer. We state the breaking capacity of each breaker against the fault level shown, and ask for the figure when it is missing.",
          ],
        },
        {
          heading: "Motor starters built from Metasol",
          bullets: [
            "Direct-on-line starters: MCCB or MMS, MC contactor and MT overload relay.",
            "Star-delta starters: three MC contactors with timer and MT overload relay.",
            "Drive starters: LSLV drive with upstream protection and line choke where required.",
            "Each starter is listed in the quotation with its components and settings range.",
          ],
        },
        {
          heading: "Replacements and spares",
          paragraphs: [
            "In existing LS Electric boards, worn contactors, overload relays and breakers are usually replaced with the current Metasol or Susol equivalent of the same rating. Send a photo of the nameplate and the panel; we confirm the replacement, check that the mounting and terminals suit, and quote accessories such as auxiliary contacts or shunt trips where the original had them.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For each LS Electric item we supply, we provide the manufacturer's datasheets and catalogue references, and for panels the GA drawings and SLD mark-ups the consultant needs. Compliance statements against specification clauses are prepared on request.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an LS Electric quotation",
        items: [
          "Part numbers or BOQ lines naming LS Electric ranges",
          "Fault level at each board, from the SLD",
          "Motor list for MCCs and starter panels",
          "Nameplate photos for replacements",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Can LS Electric be offered as an alternative to the specified brand?", a: "Yes, where it is on the approved list or the consultant agrees. We price it side by side with the specified brand so the choice is clear." },
        { q: "Which LS Electric breakers suit high fault levels?", a: "Susol MCCBs and the higher breaking-capacity versions of Metasol. The right choice depends on the fault level at the board; send the SLD and we select accordingly." },
        { q: "Do you build MCCs with LS Electric components?", a: "Yes. We offer design, supply and integration of MCCs using Metasol MCCBs, MC contactors, MT relays and LSLV drives." },
        { q: "Can you supply LS Electric spares for an existing panel?", a: "Yes. Send nameplate photos and we quote the current equivalent of the same rating, with matching accessories." },
      ],
    },
    ar: {
      meta: {
        title: "قواطع وكونتاكتورات LS Electric من Metasol وSusol في الإمارات",
        description:
          "تورّد ATA قواطع LS Electric من Metasol وSusol وكونتاكتورات MC ومرحلات MT وقواطع MCB ومحركات LSLV في الإمارات، منفصلة أو مركبة داخل لوحات الجهد المنخفض.",
      },
      navLabel: "LS",
      h1: "منتجات LS Electric التي نوردها في الإمارات",
      intro:
        "تورّد ATA قواطع LS Electric المقولبة والهوائية والكونتاكتورات ومرحلات الحمل الزائد والأجهزة المعيارية والمحركات متغيرة السرعة، مسعّرة برقم القطعة أو مركبة داخل اللوحات الرئيسية ولوحات MCC ولوحات التحكم التي نصممها ونوردها وننفذ تكاملها.",
      summary: "قواطع Metasol وSusol وكونتاكتورات MC ومحركات LSLV.",
      sections: [
        {
          heading: "سلاسل LS Electric التي نعمل بها",
          paragraphs: [
            "تنتظم سلاسل الجهد المنخفض لدى LS Electric في عائلتين رئيسيتين. تغطي Metasol القيم اليومية المستخدمة في معظم اللوحات الفرعية وبادئات المحركات، بينما تغطي Susol القواطع المقولبة والهوائية ذات الأداء الأعلى للمداخل الرئيسية والمغذيات الكبيرة. ومع الأجهزة المعيارية والمحركات متغيرة السرعة يمكن بناء لوحة كاملة ضمن علامة واحدة.",
          ],
          table: {
            caption: "سلاسل LS Electric واستخداماتها المعتادة",
            head: ["السلسلة", "نوع المنتج", "الاستخدام المعتاد"],
            rows: [
              ["Metasol MCCB", "قواطع مقولبة", "مخارج اللوحات الفرعية ومغذيات MCC والقواطع الرئيسية للوحات التوزيع"],
              ["Susol MCCB", "قواطع مقولبة بأداء أعلى", "المغذيات عند مستويات عطل مرتفعة"],
              ["Susol وMetasol ACB", "قواطع هوائية", "القواطع الرئيسية للوحات MDB وقواطع الربط"],
              ["Metasol MC وMT", "كونتاكتورات ومرحلات حمل زائد حرارية", "بادئات المحركات في لوحات MCC"],
              ["Metasol MMS", "بادئات محركات يدوية", "بادئات المحركات الصغيرة"],
              ["سلسلة BKN", "قواطع MCB وأجهزة التيار المتبقي", "لوحات التوزيع النهائية"],
              ["محركات LSLV (S100 وG100 وH100 وiS7)", "محركات متغيرة السرعة", "المضخات والمراوح والتكييف والسيور"],
            ],
          },
        },
        {
          heading: "أين تناسب LS Electric المشروع",
          paragraphs: [
            "تُستخدم LS Electric في المصانع والورش ومحطات الضخ والمباني التجارية، وعادةً عندما تذكرها المواصفات صراحةً أو تدرجها قائمة العلامات المعتمدة لدى الاستشاري أو العميل إلى جانب علامات أخرى. وفي لوحات MCC تُعد خياراً عملياً لأن كونتاكتورات Metasol ومرحلاتها وقواطعها المقولبة من العائلة نفسها ومصممة لتعمل معاً. ونسعّر السلاسل التي تذكرها مواصفاتك، وإذا كانت LS Electric مدرجة في قائمتك المعتمدة كبديل، يمكننا تسعيرها جنباً إلى جنب مع العلامة المحددة.",
          ],
        },
        {
          heading: "سعة القطع ومستوى العطل",
          paragraphs: [
            "تُقدَّم قواطع Metasol وSusol المقولبة بعدة إصدارات لسعة القطع ضمن الإطار نفسه. ويعتمد اختيار الإصدار الصحيح على تيار القصر المتوقع عند اللوحة، والذي يجب أن يكون مذكوراً في المخطط أحادي الخط. وقد يبدو الإصدار الأقل أرخص في جدول الكميات، لكنه قد لا يناسب لوحة قريبة من المحول. لذلك نذكر سعة القطع لكل قاطع مقابل مستوى العطل الموضح، ونطلب الرقم عندما يكون غير مذكور.",
          ],
        },
        {
          heading: "بادئات محركات مبنية من Metasol",
          bullets: [
            "بادئات التشغيل المباشر: قاطع مقولب أو MMS وكونتاكتور MC ومرحل حمل زائد MT.",
            "بادئات نجمة-دلتا: ثلاثة كونتاكتورات MC مع مؤقت ومرحل حمل زائد MT.",
            "بادئات المحركات متغيرة السرعة: محرك LSLV مع حماية علوية وملف خط عند الحاجة.",
            "يُذكر كل بادئ في عرض السعر بمكوناته ونطاق ضبطه.",
          ],
        },
        {
          heading: "الاستبدال وقطع الغيار",
          paragraphs: [
            "في لوحات LS Electric القائمة تُستبدل الكونتاكتورات ومرحلات الحمل الزائد والقواطع المتآكلة عادةً بالمكافئ الحالي من Metasol أو Susol بالقيمة نفسها. أرسل صورة لوحة التعريف واللوحة، ونؤكد البديل ونتحقق من ملاءمة التثبيت وأطراف التوصيل، ونسعّر الملحقات مثل الملامسات المساعدة أو ملفات الفصل إذا كانت موجودة في الجهاز الأصلي.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "نقدم لكل بند LS Electric نورده النشرات الفنية ومراجع الكتالوج من الشركة المصنّعة، وللوحات مخططات الترتيب العام وتعديلات المخطط أحادي الخط التي يحتاجها الاستشاري. وتُجهز بيانات المطابقة مقابل بنود المواصفات عند الطلب.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات LS Electric",
        items: [
          "أرقام القطع أو بنود جدول الكميات التي تذكر سلاسل LS Electric",
          "مستوى العطل عند كل لوحة من المخطط أحادي الخط",
          "قائمة المحركات للوحات MCC ولوحات البادئات",
          "صور لوحات التعريف لأعمال الاستبدال",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل يمكن تقديم LS Electric كبديل للعلامة المحددة؟", a: "نعم، عندما تكون مدرجة في القائمة المعتمدة أو يوافق الاستشاري. ونسعّرها جنباً إلى جنب مع العلامة المحددة ليكون الاختيار واضحاً." },
        { q: "أي قواطع LS Electric تناسب مستويات العطل المرتفعة؟", a: "قواطع Susol المقولبة وإصدارات Metasol ذات سعة القطع الأعلى. ويعتمد الاختيار الصحيح على مستوى العطل عند اللوحة؛ أرسل المخطط أحادي الخط ونختار وفقه." },
        { q: "هل تنفذون لوحات MCC بمكونات LS Electric؟", a: "نعم. نقدم تصميم وتوريد وتكامل لوحات MCC بقواطع Metasol المقولبة وكونتاكتورات MC ومرحلات MT ومحركات LSLV." },
        { q: "هل يمكنكم توريد قطع غيار LS Electric للوحة قائمة؟", a: "نعم. أرسل صور لوحات التعريف ونسعّر المكافئ الحالي بالقيمة نفسها مع الملحقات المطابقة." },
      ],
    },
  },
};
