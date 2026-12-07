import type { TopicEntry } from "../types";

export const ekf: TopicEntry = {
  slug: "ekf",
  art: "db",
  brands: ["EKF"],
  siblings: ["ls", "legrand", "eaton"],
  related: ["/components", "/switchgear/distribution-boards", "/switchgear/control-panels"],
  content: {
    en: {
      meta: {
        title: "EKF Modular Devices, Breakers and Enclosures in the UAE",
        description:
          "ATA supplies EKF modular devices, moulded case breakers, contactors, motor protection and distribution enclosures in the UAE, quoted by part number or BOQ.",
      },
      navLabel: "EKF",
      h1: "EKF Products We Supply in the UAE",
      intro:
        "ATA supplies EKF low-voltage equipment, including modular protection devices, moulded case breakers, contactors, motor protection and distribution enclosures, quoted by part number or from your BOQ and checked against the ratings and standards your specification sets.",
      summary: "Modular devices, MCCBs, contactors and enclosures.",
      sections: [
        {
          heading: "EKF products we work with",
          paragraphs: [
            "EKF offers a broad low-voltage range covering most of what a distribution board or small control panel needs. Because product names and series vary by market, we work from part numbers or from a clear description of the device, its rating and the standard it must meet, and confirm each line in the quotation rather than assuming a series.",
          ],
          table: {
            caption: "EKF product groups and typical use",
            head: ["Product group", "Examples", "Typical use"],
            rows: [
              ["Modular protection", "MCBs, RCCBs, RCBOs, isolators", "Final distribution boards"],
              ["Moulded case breakers", "Fixed-trip and adjustable MCCBs", "Sub-main feeders and board incomers"],
              ["Motor control", "Contactors, thermal overload relays, motor protection breakers", "Starter panels and small MCCs"],
              ["Enclosures", "Metal and plastic distribution boxes and cabinets", "DBs, control panels, site boxes"],
              ["Panel accessories", "Busbars, terminals, DIN rail, pilot lights, push buttons", "Panel assembly and control circuits"],
            ],
          },
        },
        {
          heading: "Checking ratings and standards",
          paragraphs: [
            "For any brand, the quotation should prove that each device meets the specification, not just that it has the right current rating. For modular breakers that means the breaking capacity and tripping curve to IEC 60898-1; for moulded case breakers, the ultimate and service breaking capacities to IEC 60947-2; for contactors, the utilisation category and coil voltage. We take these values from the manufacturer's datasheet for each EKF item and list them next to the BOQ requirement, so the consultant can approve the substitution or the specified item on facts.",
          ],
        },
        {
          heading: "Where EKF fits a project",
          bullets: [
            "Projects where EKF is named in the specification or on the approved-brand list.",
            "Small control panels and site distribution boxes where the client has chosen the brand.",
            "Spares and extensions for installations that already use EKF devices.",
            "Value-engineering options, priced side by side with the specified brand where the consultant allows alternatives.",
          ],
        },
        {
          heading: "Mixing EKF with other brands",
          paragraphs: [
            "Mixing brands within one protection chain is possible but needs care. Selectivity and cascading tables are published by each manufacturer for its own devices; once the upstream and downstream breakers come from different makers, coordination has to be shown another way, usually by comparing time-current curves and let-through energy. Where a BOQ mixes EKF with another brand in the same chain, we point it out and ask the consultant how coordination is to be demonstrated.",
          ],
        },
        {
          heading: "Enclosures and panel assembly",
          paragraphs: [
            "EKF enclosures are a practical choice for small distribution boards, control boxes and temporary site boards. When we assemble a panel in an EKF enclosure, the enclosure size, IP rating, mounting plate and cable entry are chosen for the devices inside and the installation location, and the heat produced by the devices is checked against the enclosure's capacity to dissipate it, especially for outdoor boards in direct sun.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For each EKF item we supply, we provide the manufacturer's datasheet and catalogue reference. For panels we add GA drawings and wiring diagrams. If your submittal needs a comparison table against the specified brand, ask at enquiry stage and we prepare it with the quotation.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an EKF quotation",
        items: [
          "EKF part numbers, or device descriptions with rating and standard",
          "Quantities and accessories",
          "For panels: schematic or board schedule and enclosure requirements",
          "Approved-brand list, if EKF is offered as an alternative",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Can you quote EKF items without part numbers?", a: "Yes. Describe each device with its rating, number of poles, curve or breaking capacity and standard, and we propose the matching EKF item for you to confirm." },
        { q: "Can EKF replace the brand named in our specification?", a: "Only with the consultant's approval. We price EKF side by side with the specified brand and list the datasheet values against each requirement." },
        { q: "Do you assemble panels in EKF enclosures?", a: "Yes. We offer design, supply and integration of small distribution and control panels in EKF enclosures, sized for the devices and the location." },
        { q: "Is it safe to mix EKF and another brand in one board?", a: "It can be, but coordination has to be demonstrated because published selectivity tables cover a single brand. We flag mixed chains so the consultant can decide." },
      ],
    },
    ar: {
      meta: {
        title: "أجهزة EKF المعيارية والقواطع والصناديق في الإمارات",
        description:
          "تورّد ATA أجهزة EKF المعيارية والقواطع المقولبة والكونتاكتورات وحماية المحركات وصناديق التوزيع في الإمارات، مسعّرة برقم القطعة أو من جدول الكميات.",
      },
      navLabel: "EKF",
      h1: "منتجات EKF التي نوردها في الإمارات",
      intro:
        "تورّد ATA معدات EKF للجهد المنخفض، ومنها أجهزة الحماية المعيارية والقواطع المقولبة والكونتاكتورات وحماية المحركات وصناديق التوزيع، مسعّرة برقم القطعة أو من جدول الكميات، ومراجعة مقابل القيم والمعايير التي تحددها مواصفاتك.",
      summary: "الأجهزة المعيارية والقواطع المقولبة والكونتاكتورات والصناديق.",
      sections: [
        {
          heading: "منتجات EKF التي نعمل بها",
          paragraphs: [
            "تقدم EKF مجموعة واسعة للجهد المنخفض تغطي معظم ما تحتاجه لوحة توزيع أو لوحة تحكم صغيرة. ولأن أسماء المنتجات وسلاسلها تختلف من سوق إلى آخر، نعمل من أرقام القطع أو من وصف واضح للجهاز وقيمته والمعيار الذي يجب أن يطابقه، ونؤكد كل بند في عرض السعر بدلاً من افتراض سلسلة معينة.",
          ],
          table: {
            caption: "مجموعات منتجات EKF واستخداماتها المعتادة",
            head: ["المجموعة", "أمثلة", "الاستخدام المعتاد"],
            rows: [
              ["الحماية المعيارية", "قواطع MCB وRCCB وRCBO ومفاتيح العزل", "لوحات التوزيع النهائية"],
              ["القواطع المقولبة", "قواطع مقولبة ثابتة أو قابلة للضبط", "المغذيات الفرعية والقواطع الرئيسية للوحات"],
              ["التحكم في المحركات", "كونتاكتورات ومرحلات حمل زائد حرارية وقواطع حماية المحركات", "لوحات البادئات ولوحات MCC الصغيرة"],
              ["الصناديق", "صناديق وخزائن توزيع معدنية وبلاستيكية", "لوحات التوزيع ولوحات التحكم وصناديق المواقع"],
              ["ملحقات اللوحات", "قضبان وأطراف توصيل وقضبان DIN ولمبات بيان وأزرار", "تجميع اللوحات ودوائر التحكم"],
            ],
          },
        },
        {
          heading: "التحقق من القيم والمعايير",
          paragraphs: [
            "مع أي علامة، يجب أن يثبت عرض السعر أن كل جهاز يطابق المواصفات، لا أن قيمة تياره صحيحة فقط. ففي القواطع المعيارية يعني ذلك سعة القطع ومنحنى الفصل وفق IEC 60898-1، وفي القواطع المقولبة سعتي القطع القصوى والتشغيلية وفق IEC 60947-2، وفي الكونتاكتورات فئة الاستخدام وجهد الملف. ونأخذ هذه القيم من النشرة الفنية للشركة المصنّعة لكل بند EKF، ونذكرها بجانب متطلب جدول الكميات، ليعتمد الاستشاري البديل أو البند المحدد على أساس الحقائق.",
          ],
        },
        {
          heading: "أين تناسب EKF المشروع",
          bullets: [
            "المشاريع التي تذكر EKF في مواصفاتها أو في قائمة العلامات المعتمدة.",
            "لوحات التحكم الصغيرة وصناديق التوزيع في المواقع عندما يختار العميل هذه العلامة.",
            "قطع الغيار والتوسعات في التركيبات التي تستخدم أجهزة EKF أصلاً.",
            "خيارات الهندسة القيمية، مسعّرة جنباً إلى جنب مع العلامة المحددة عندما يسمح الاستشاري بالبدائل.",
          ],
        },
        {
          heading: "الجمع بين EKF وعلامات أخرى",
          paragraphs: [
            "الجمع بين علامات مختلفة في سلسلة حماية واحدة ممكن لكنه يحتاج إلى عناية. فكل شركة مصنّعة تنشر جداول الانتقائية والحماية المتتالية لأجهزتها هي، وعندما يكون القاطع العلوي والسفلي من شركتين مختلفتين يجب إثبات التنسيق بطريقة أخرى، عادةً بمقارنة منحنيات الزمن والتيار وطاقة التمرير. وعندما يجمع جدول الكميات بين EKF وعلامة أخرى في السلسلة نفسها، ننبّه إلى ذلك ونسأل الاستشاري عن طريقة إثبات التنسيق.",
          ],
        },
        {
          heading: "الصناديق وتجميع اللوحات",
          paragraphs: [
            "تُعد صناديق EKF خياراً عملياً للوحات التوزيع الصغيرة وصناديق التحكم ولوحات المواقع المؤقتة. وعندما نجمّع لوحة في صندوق EKF نختار مقاس الصندوق ودرجة حمايته ولوح التثبيت ومداخل الكابلات وفق الأجهزة داخله وموقع التركيب، ونتحقق من أن الحرارة الناتجة عن الأجهزة لا تتجاوز قدرة الصندوق على تبديدها، خاصة في اللوحات الخارجية المعرضة للشمس.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "نقدم لكل بند EKF نورده النشرة الفنية ومرجع الكتالوج من الشركة المصنّعة، ونضيف للوحات مخططات الترتيب العام ومخططات التمديدات. وإذا كان ملف الاعتماد يحتاج إلى جدول مقارنة مع العلامة المحددة، فاطلبه عند الاستفسار ونجهزه مع عرض السعر.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات EKF",
        items: [
          "أرقام قطع EKF، أو وصف الأجهزة مع القيمة والمعيار",
          "الكميات والملحقات",
          "للوحات: المخطط التفصيلي أو جدول اللوحة ومتطلبات الصندوق",
          "قائمة العلامات المعتمدة إذا قُدمت EKF كبديل",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تسعير بنود EKF دون أرقام قطع؟", a: "نعم. صف كل جهاز بقيمته وعدد أقطابه ومنحنى الفصل أو سعة القطع والمعيار، ونقترح بند EKF المطابق لتؤكده قبل تثبيت السعر." },
        { q: "هل يمكن أن تحل EKF محل العلامة المذكورة في مواصفاتنا؟", a: "فقط بموافقة الاستشاري. نسعّر EKF جنباً إلى جنب مع العلامة المحددة ونذكر قيم النشرة الفنية مقابل كل متطلب." },
        { q: "هل تجمّعون لوحات في صناديق EKF؟", a: "نعم. نقدم تصميم وتوريد وتكامل لوحات التوزيع والتحكم الصغيرة في صناديق EKF، بمقاسات تناسب الأجهزة والموقع." },
        { q: "هل من الآمن الجمع بين EKF وعلامة أخرى في لوحة واحدة؟", a: "قد يكون ذلك ممكناً، لكن يجب إثبات التنسيق لأن جداول الانتقائية المنشورة تغطي علامة واحدة. وننبّه إلى السلاسل المختلطة ليقرر الاستشاري." },
      ],
    },
  },
};
