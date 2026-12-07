import type { TopicEntry } from "../types";

export const schneiderElectric: TopicEntry = {
  slug: "schneider-electric",
  art: "breaker",
  brands: ["Schneider Electric"],
  siblings: ["abb", "eaton", "legrand"],
  related: ["/components", "/switchgear/mdb", "/switchgear/mcc"],
  content: {
    en: {
      meta: {
        title: "Schneider Electric Breakers, Contactors and Meters in the UAE",
        description:
          "ATA supplies Schneider Electric Acti9, ComPacT NSX, MasterPacT MTZ, TeSys and PowerLogic products in the UAE, loose or built into LV switchgear and MCCs.",
      },
      navLabel: "Schneider Electric",
      h1: "Schneider Electric Products We Supply in the UAE",
      intro:
        "ATA supplies Schneider Electric circuit breakers, motor control, metering and enclosure systems, either as loose items quoted by part number or built into the LV switchboards, MCCs and control panels we design, supply and integrate.",
      summary: "Acti9, ComPacT NSX, MasterPacT MTZ, TeSys, PowerLogic.",
      sections: [
        {
          heading: "Schneider Electric ranges we work with",
          paragraphs: [
            "Schneider Electric ranges appear in many UAE building and industrial specifications. The table lists the ranges we work with and where they sit in a typical installation. If your BOQ names a range that is not listed, send it; we confirm each line in the quotation.",
          ],
          table: {
            caption: "Schneider Electric ranges and typical use",
            head: ["Range", "Product type", "Typical use"],
            rows: [
              ["Acti9", "MCBs, RCCBs, RCBOs and modular auxiliaries", "Final distribution boards"],
              ["ComPacT NSX", "Moulded case circuit breakers", "SMDB incomers and outgoing feeders, MCC feeders"],
              ["MasterPacT MTZ", "Air circuit breakers", "MDB incomers, bus couplers, large feeders"],
              ["TeSys", "Contactors, overload relays, motor circuit breakers", "Motor starters in MCCs and control panels"],
              ["Altivar and Altistart", "Variable speed drives and soft starters", "Pumps, fans, conveyors"],
              ["PowerLogic", "Power and energy meters", "Incomer and feeder metering"],
              ["PrismaSeT", "Distribution enclosure systems", "Switchboards built around Schneider devices"],
            ],
          },
        },
        {
          heading: "Loose items or complete panels",
          paragraphs: [
            "Contractors often need both: loose breakers for a site extension and complete boards for a new building. We quote loose Schneider Electric items by part number, with accessories such as shunt trips, auxiliary contacts, motor operators and rotary handles listed as separate lines so nothing is missed. For complete boards, the device list, enclosure system and busbar rating are stated in the quotation so the consultant can approve the panel against the specification.",
          ],
        },
        {
          heading: "Selectivity and coordination",
          paragraphs: [
            "One reason specifications keep a whole protection chain within Schneider Electric is selectivity. The manufacturer publishes tested tables showing which upstream and downstream breaker combinations discriminate, and which give cascading (back-up) protection. Using those tables only works if the devices in the chain are the ones in the table. When we quote an MDB, SMDB and DB chain to a Schneider specification, we keep the ranges consistent and flag any line in the BOQ that breaks the chain.",
          ],
        },
        {
          heading: "Motor control with TeSys and Altivar",
          paragraphs: [
            "In MCCs and control panels, starters are usually built from TeSys contactors and overload relays or motor circuit breakers, with Altivar drives or Altistart soft starters where the process needs speed control or a softer start. We select each starter from the motor rating, the starting method and the coordination type the specification asks for, and list the components per starter so the plant engineer can check them against the motor list.",
          ],
        },
        {
          heading: "Older installations and replacement ranges",
          bullets: [
            "Earlier moulded case ranges in existing boards can usually be replaced with the current ComPacT range; mounting and connections should be checked first.",
            "Earlier air circuit breaker ranges can often be retrofitted with current MasterPacT devices using the manufacturer's retrofit solutions.",
            "Older contactors and overload relays are matched by rating and coil voltage to the current TeSys range.",
            "Send nameplate photos and the panel layout; we confirm the replacement before quoting.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For consultant approval we provide the manufacturer's datasheets and catalogue references for each Schneider Electric item we supply, and for panels we add GA drawings and SLD mark-ups. If your submittal format needs a specific compliance statement or a cross-reference to the BOQ, tell us at enquiry stage and we prepare it with the quotation.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Schneider Electric quotation",
        items: [
          "Part numbers, or the BOQ lines naming Schneider Electric ranges",
          "Quantities and any required accessories",
          "For panels: SLD, panel schedule and enclosure requirements",
          "For replacements: nameplate photos and panel photos",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Can you quote Schneider Electric items by part number?", a: "Yes. Send the list as you have it; we quote line by line and flag any part number that has been replaced by a newer reference." },
        { q: "Do you build panels with Schneider Electric components?", a: "Yes. We offer design, supply and integration of switchboards, MCCs and control panels using Schneider Electric devices, with the device list stated in the quotation." },
        { q: "Can you replace an old Schneider breaker in an existing board?", a: "Usually. Send photos of the nameplate and the panel; we check the current replacement range and its mounting before quoting." },
        { q: "Do you offer alternatives to Schneider Electric?", a: "Only when you ask, or when an item has a long lead time and your approved list includes another brand. The specified brand is always quoted first." },
      ],
    },
    ar: {
      meta: {
        title: "قواطع وكونتاكتورات وعدادات Schneider Electric في الإمارات",
        description:
          "تورّد ATA منتجات Schneider Electric من Acti9 وComPacT NSX وMasterPacT MTZ وTeSys وPowerLogic في الإمارات، منفصلة أو مركبة داخل اللوحات ولوحات MCC.",
      },
      navLabel: "Schneider Electric",
      h1: "منتجات Schneider Electric التي نوردها في الإمارات",
      intro:
        "تورّد ATA قواطع Schneider Electric ومعدات التحكم في المحركات والقياس وأنظمة الصناديق، إما كبنود منفصلة مسعّرة برقم القطعة، أو مركبة داخل لوحات الجهد المنخفض ولوحات MCC ولوحات التحكم التي نصممها ونوردها وننفذ تكاملها.",
      summary: "Acti9 وComPacT NSX وMasterPacT MTZ وTeSys وPowerLogic.",
      sections: [
        {
          heading: "سلاسل Schneider Electric التي نعمل بها",
          paragraphs: [
            "تظهر سلاسل Schneider Electric في كثير من مواصفات المباني والمنشآت الصناعية في الإمارات. ويعرض الجدول السلاسل التي نعمل بها وموقعها في التركيب المعتاد. وإذا كان جدول الكميات لديك يذكر سلسلة غير مدرجة هنا فأرسله، ونؤكد كل بند في عرض السعر.",
          ],
          table: {
            caption: "سلاسل Schneider Electric واستخداماتها المعتادة",
            head: ["السلسلة", "نوع المنتج", "الاستخدام المعتاد"],
            rows: [
              ["Acti9", "قواطع MCB وRCCB وRCBO والملحقات المعيارية", "لوحات التوزيع النهائية"],
              ["ComPacT NSX", "قواطع مقولبة", "القواطع الرئيسية ومخارج اللوحات الفرعية ومغذيات MCC"],
              ["MasterPacT MTZ", "قواطع هوائية", "القواطع الرئيسية للوحات MDB وقواطع الربط والمغذيات الكبيرة"],
              ["TeSys", "كونتاكتورات ومرحلات حمل زائد وقواطع حماية المحركات", "بادئات المحركات في لوحات MCC والتحكم"],
              ["Altivar وAltistart", "محركات متغيرة السرعة وبادئات ناعمة", "المضخات والمراوح والسيور"],
              ["PowerLogic", "عدادات القدرة والطاقة", "قياس القواطع الرئيسية والمغذيات"],
              ["PrismaSeT", "أنظمة صناديق التوزيع", "لوحات مبنية حول أجهزة Schneider"],
            ],
          },
        },
        {
          heading: "بنود منفصلة أو لوحات كاملة",
          paragraphs: [
            "كثيراً ما يحتاج المقاولون إلى الاثنين: قواطع منفصلة لتوسعة في الموقع، ولوحات كاملة لمبنى جديد. ونسعّر بنود Schneider Electric المنفصلة برقم القطعة، مع إدراج الملحقات مثل ملفات الفصل والملامسات المساعدة ومشغلات المحرك والمقابض الدوارة كبنود مستقلة حتى لا يسقط شيء. وفي اللوحات الكاملة نذكر قائمة الأجهزة ونظام الصناديق وقيمة القضبان في عرض السعر، ليعتمد الاستشاري اللوحة مقابل المواصفات.",
          ],
        },
        {
          heading: "الانتقائية والتنسيق",
          paragraphs: [
            "من أسباب إبقاء المواصفات سلسلة الحماية كاملة ضمن Schneider Electric الانتقائية. فالشركة المصنّعة تنشر جداول مختبرة توضح أي تركيبات القواطع العلوية والسفلية تحقق الفصل الانتقائي، وأيها توفر الحماية المتتالية (الاحتياطية). ولا تنفع هذه الجداول إلا إذا كانت الأجهزة في السلسلة هي نفسها الواردة في الجداول. وعندما نسعّر سلسلة MDB وSMDB وDB وفق مواصفات Schneider، نحافظ على تناسق السلاسل وننبّه إلى أي بند في جدول الكميات يكسر هذه السلسلة.",
          ],
        },
        {
          heading: "التحكم في المحركات بأجهزة TeSys وAltivar",
          paragraphs: [
            "في لوحات MCC ولوحات التحكم تُبنى البادئات عادةً من كونتاكتورات TeSys ومرحلات الحمل الزائد أو قواطع حماية المحركات، مع محركات Altivar متغيرة السرعة أو بادئات Altistart الناعمة عندما تحتاج العملية إلى التحكم في السرعة أو بدء تشغيل أنعم. ونختار كل بادئ وفق قدرة المحرك وطريقة بدء التشغيل ونوع التنسيق الذي تطلبه المواصفات، ونذكر المكونات لكل بادئ ليراجعها مهندس المصنع مقابل قائمة المحركات.",
          ],
        },
        {
          heading: "التركيبات القديمة وسلاسل الاستبدال",
          bullets: [
            "يمكن عادةً استبدال سلاسل القواطع المقولبة الأقدم في اللوحات القائمة بسلسلة ComPacT الحالية، مع التحقق أولاً من التثبيت والتوصيلات.",
            "يمكن غالباً تحديث سلاسل القواطع الهوائية الأقدم بأجهزة MasterPacT الحالية باستخدام حلول التحديث التي توفرها الشركة المصنّعة.",
            "تُطابق الكونتاكتورات ومرحلات الحمل الزائد القديمة بالقيمة وجهد الملف مع سلسلة TeSys الحالية.",
            "أرسل صور لوحات التعريف وترتيب اللوحة، ونؤكد البديل قبل التسعير.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "لاعتماد الاستشاري نقدم النشرات الفنية ومراجع الكتالوج من الشركة المصنّعة لكل بند Schneider Electric نورده، ونضيف للوحات مخططات الترتيب العام وتعديلات المخطط أحادي الخط. وإذا كان نموذج الاعتماد لديك يتطلب بيان مطابقة محدداً أو ربطاً مرجعياً بجدول الكميات، فأخبرنا عند الطلب ونجهزه مع عرض السعر، لتقديم ملف الاعتماد كاملاً من المرة الأولى.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات Schneider Electric",
        items: [
          "أرقام القطع، أو بنود جدول الكميات التي تذكر سلاسل Schneider Electric",
          "الكميات وأي ملحقات مطلوبة",
          "للوحات: المخطط أحادي الخط وجدول اللوحات ومتطلبات الصناديق",
          "للاستبدال: صور لوحات التعريف وصور اللوحة",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تسعير بنود Schneider Electric برقم القطعة؟", a: "نعم. أرسل القائمة كما هي، ونسعّر بنداً بنداً وننبّه إلى أي رقم قطعة حل محله مرجع أحدث." },
        { q: "هل تنفذون لوحات بمكونات Schneider Electric؟", a: "نعم. نقدم تصميم وتوريد وتكامل اللوحات الرئيسية ولوحات MCC ولوحات التحكم بأجهزة Schneider Electric، مع ذكر قائمة الأجهزة في عرض السعر." },
        { q: "هل يمكنكم استبدال قاطع Schneider قديم في لوحة قائمة؟", a: "في الغالب نعم. أرسل صور لوحة التعريف واللوحة، ونتحقق من سلسلة الاستبدال الحالية وطريقة تثبيتها قبل التسعير." },
        { q: "هل تقدمون بدائل لـ Schneider Electric؟", a: "فقط عندما تطلب ذلك، أو عندما يكون أحد البنود طويل التوريد وتتضمن قائمتك المعتمدة علامة أخرى. ونسعّر العلامة المحددة أولاً دائماً." },
      ],
    },
  },
};
