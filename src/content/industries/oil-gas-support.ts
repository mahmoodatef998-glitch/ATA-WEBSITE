import type { TopicEntry } from "../types";

export const oilGasSupport: TopicEntry = {
  slug: "oil-gas-support",
  art: "armour",
  brands: [],
  siblings: ["factories", "solar-epc", "contractors-mep"],
  related: ["/switchgear/mcc", "/switchgear/control-panels", "/cables/armoured-cables", "/cables/control-instrumentation-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear and Cables for Oil & Gas Support Facilities",
        description:
          "MDBs, MCCs, control panels, generators and armoured and instrumentation cables for safe-area oil and gas support facilities: workshops, camps and yards.",
      },
      navLabel: "Oil & gas support facilities",
      h1: "Switchgear and Cables for Oil and Gas Support Facilities",
      intro:
        "For the facilities that support oil and gas operations, such as fabrication yards, workshops, warehouses, labour camps, offices and utility buildings, ATA supplies safe-area LV switchgear, motor control, generators and industrial cables, quoted to the client's specification and vendor requirements.",
      summary: "Safe-area MDBs, MCCs, generators and armoured cables.",
      sections: [
        {
          heading: "Our scope: safe-area support facilities",
          paragraphs: [
            "This page covers equipment installed in non-hazardous (safe) areas. Equipment for classified hazardous areas must carry certification that matches the area classification, gas group and temperature class, and it is selected by the project's engineers to that classification. If your enquiry includes hazardous-area items, tell us the zone and requirements and we will confirm whether we can source them before quoting; we do not assume it.",
          ],
          table: {
            caption: "Typical support facilities and their electrical needs",
            head: ["Facility", "Typical loads", "Panels and cables"],
            rows: [
              ["Fabrication yards and workshops", "Welding sets, cranes, compressors, machine tools", "MDB, MCC, power outlets, armoured and flexible cables"],
              ["Warehouses and laydown yards", "Lighting, racking, forklift charging", "SMDB, DBs, lighting control, armoured cables"],
              ["Camps and accommodation", "Cooling, kitchens, laundries, water heating", "MDB, SMDB, DBs, generator changeover"],
              ["Offices and control buildings", "IT, cooling, lighting", "MDB, DBs, ATS, LSZH cables"],
              ["Utility buildings", "Pumps, water treatment, firewater", "MCC, control panels, instrumentation cables"],
            ],
          },
        },
        {
          heading: "What client specifications usually add",
          bullets: [
            "Approved vendor lists that limit the brands for breakers, starters and cables.",
            "Higher enclosure IP ratings and corrosion-resistant finishes for coastal and desert sites.",
            "Specific forms of separation, front access and withdrawable starter units in MCCs.",
            "Inspection and test plans, with documentation packages for each panel.",
            "Tagging, labelling and cable marking to the client's numbering system.",
          ],
          paragraphs: [
            "These requirements change cost and lead time, so we read the specification before pricing and quote what it asks for rather than a standard commercial panel.",
          ],
        },
        {
          heading: "Remote and temporary sites",
          paragraphs: [
            "Many support facilities sit far from the grid, or operate on generators until a permanent supply arrives. That makes the generator set, its AMF or synchronizing panel and the distribution downstream one system. We can quote generator sets with Cummins, Perkins, Kubota or Baudouin engines and Stamford or Leroy-Somer alternators together with the panels and cables, sized to the camp or yard load list.",
          ],
        },
        {
          heading: "Cables for industrial and outdoor routes",
          paragraphs: [
            "Long outdoor and buried runs are usually armoured cable, sized for the high ground and air temperatures common in the region and for the voltage drop over the distance. Control and instrumentation cables connect field devices to control panels and are often screened, with individual or overall screens depending on the signal. Flexible cables feed portable equipment such as welding sets. We quote each against the cable schedule and the client's approved-vendor list.",
          ],
        },
        {
          heading: "Documentation and handover",
          paragraphs: [
            "Oil and gas clients typically expect a fuller documentation package than commercial buildings: datasheets, general arrangement and wiring drawings, bills of materials and test records for each panel. Tell us the document list and format at enquiry stage, because it affects both the price and the programme. We confirm which documents we can provide for each item in the quotation. If the client requires witnessed testing or third-party inspection, say so early so it is built into the programme.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a support-facility package",
        items: [
          "Client specification and approved-vendor list",
          "Single-line diagram, load list and panel schedules",
          "Area classification drawing, if any equipment is near hazardous areas",
          "Cable schedule with route lengths",
          "Required documentation list and inspection requirements",
        ],
      },
      faqs: [
        { q: "Do you supply equipment for hazardous areas?", a: "This page covers safe-area equipment. If your enquiry includes hazardous-area items, send the zone, gas group and temperature class and we will confirm whether we can source suitably certified equipment before quoting." },
        { q: "Can you work to a client's approved-vendor list?", a: "Yes. Send the list with the enquiry and we quote within it. Where an item on the list has a long lead time, we tell you so the client can consider an alternative." },
        { q: "Can you supply generators for a remote camp?", a: "Yes. We quote the generator sets, AMF or synchronizing panels, distribution boards and cables together, sized to the camp's load list." },
        { q: "What documents come with the panels?", a: "Typically datasheets, GA and wiring drawings, a bill of materials and test records. Send the client's document requirements at enquiry stage and we confirm what we can provide for each item." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية وكابلات لمنشآت دعم النفط والغاز",
        description:
          "لوحات MDB وMCC ولوحات التحكم والمولدات والكابلات المسلحة وكابلات القياس لمنشآت دعم النفط والغاز في المناطق الآمنة: الورش والسكن والساحات في الإمارات.",
      },
      navLabel: "منشآت دعم النفط والغاز",
      h1: "اللوحات الكهربائية والكابلات لمنشآت دعم النفط والغاز",
      intro:
        "تورّد ATA للمنشآت التي تدعم عمليات النفط والغاز، مثل ساحات التصنيع والورش والمستودعات ومساكن العمال والمكاتب ومباني المرافق، لوحات الجهد المنخفض للمناطق الآمنة ولوحات التحكم في المحركات والمولدات والكابلات الصناعية، وتسعّرها وفق مواصفات العميل ومتطلبات قائمة الموردين لديه.",
      summary: "لوحات MDB وMCC للمناطق الآمنة والمولدات والكابلات المسلحة.",
      sections: [
        {
          heading: "نطاقنا: منشآت الدعم في المناطق الآمنة",
          paragraphs: [
            "تغطي هذه الصفحة المعدات المركبة في المناطق غير الخطرة (الآمنة). أما معدات المناطق الخطرة المصنفة فيجب أن تحمل شهادة تطابق تصنيف المنطقة ومجموعة الغاز وفئة الحرارة، ويختارها مهندسو المشروع وفق هذا التصنيف. وإذا تضمن طلبك بنوداً لمناطق خطرة، فأخبرنا بالمنطقة والمتطلبات وسنؤكد إمكانية توفيرها قبل التسعير، ولا نفترض ذلك مسبقاً.",
          ],
          table: {
            caption: "منشآت الدعم المعتادة واحتياجاتها الكهربائية",
            head: ["المنشأة", "الأحمال المعتادة", "اللوحات والكابلات"],
            rows: [
              ["ساحات التصنيع والورش", "ماكينات اللحام والرافعات والضواغط وآلات التشغيل", "MDB وMCC ومخارج قدرة وكابلات مسلحة ومرنة"],
              ["المستودعات وساحات التخزين", "الإنارة والرفوف وشحن الرافعات الشوكية", "SMDB ولوحات توزيع والتحكم في الإنارة وكابلات مسلحة"],
              ["السكن والمخيمات", "التبريد والمطابخ والمغاسل وتسخين المياه", "MDB وSMDB ولوحات توزيع وتحويل المولد"],
              ["المكاتب ومباني التحكم", "تقنية المعلومات والتبريد والإنارة", "MDB ولوحات توزيع وATS وكابلات LSZH"],
              ["مباني المرافق", "المضخات ومعالجة المياه ومياه الإطفاء", "MCC ولوحات تحكم وكابلات قياس"],
            ],
          },
        },
        {
          heading: "ما تضيفه مواصفات العميل عادةً",
          bullets: [
            "قوائم موردين معتمدين تحدد العلامات المسموح بها للقواطع والبادئات والكابلات.",
            "درجات حماية أعلى للصناديق وتشطيبات مقاومة للتآكل للمواقع الساحلية والصحراوية.",
            "أشكال فصل محددة ووصول أمامي ووحدات بادئ قابلة للسحب في لوحات MCC.",
            "خطط فحص واختبار مع حزمة مستندات لكل لوحة.",
            "ترقيم ووسم وتعليم للكابلات وفق نظام الترقيم لدى العميل.",
          ],
          paragraphs: [
            "تغيّر هذه المتطلبات التكلفة ومدة التوريد، لذلك نقرأ المواصفات قبل التسعير ونسعّر ما تطلبه، لا لوحة تجارية قياسية.",
          ],
        },
        {
          heading: "المواقع النائية والمؤقتة",
          paragraphs: [
            "تقع كثير من منشآت الدعم بعيداً عن الشبكة، أو تعمل على المولدات حتى تصل التغذية الدائمة. وهذا يجعل المولد ولوحة AMF أو التزامن والتوزيع بعدها منظومة واحدة. ويمكننا تسعير المولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin ومولدات تيار Stamford أو Leroy-Somer مع اللوحات والكابلات، بقدرة تناسب قائمة أحمال المخيم أو الساحة. وإذا كان الموقع سينتقل لاحقاً إلى تغذية دائمة، فاذكر ذلك لنصمم لوحة التحويل بحيث تبقى صالحة بعد الربط.",
          ],
        },
        {
          heading: "الكابلات للمسارات الصناعية والخارجية",
          paragraphs: [
            "تكون المسارات الخارجية والمدفونة الطويلة عادةً من الكابلات المسلحة، بمقاس يراعي درجات حرارة الأرض والهواء المرتفعة الشائعة في المنطقة وهبوط الجهد على المسافة. وتربط كابلات التحكم والقياس الأجهزة الميدانية بلوحات التحكم، وتكون غالباً مغلفة بغلاف فردي أو عام حسب نوع الإشارة. وتغذي الكابلات المرنة المعدات المتنقلة مثل ماكينات اللحام. نسعّر كل نوع مقابل جدول الكابلات وقائمة الموردين المعتمدين لدى العميل.",
          ],
        },
        {
          heading: "المستندات والتسليم",
          paragraphs: [
            "يتوقع عملاء النفط والغاز عادةً حزمة مستندات أشمل من المباني التجارية: نشرات فنية ومخططات الترتيب العام والتمديدات وقوائم المواد وسجلات الاختبار لكل لوحة. أخبرنا بقائمة المستندات وصيغتها عند الطلب، لأنها تؤثر في السعر والبرنامج الزمني معاً. ونؤكد في عرض السعر المستندات التي يمكننا تقديمها لكل بند. وإذا كان العميل يطلب حضور اختبار المصنع أو فحصاً من طرف ثالث، فاذكر ذلك مبكراً ليُدرج في البرنامج الزمني ولا يؤخر التسليم.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة منشأة دعم",
        items: [
          "مواصفات العميل وقائمة الموردين المعتمدين",
          "المخطط أحادي الخط وقائمة الأحمال وجداول اللوحات",
          "مخطط تصنيف المناطق إذا كانت أي معدات قريبة من مناطق خطرة",
          "جدول الكابلات مع أطوال المسارات",
          "قائمة المستندات المطلوبة ومتطلبات الفحص",
        ],
      },
      faqs: [
        { q: "هل توردون معدات للمناطق الخطرة؟", a: "تغطي هذه الصفحة معدات المناطق الآمنة. وإذا تضمن طلبك بنوداً لمناطق خطرة، فأرسل المنطقة ومجموعة الغاز وفئة الحرارة وسنؤكد إمكانية توفير معدات بشهادات مناسبة قبل التسعير." },
        { q: "هل يمكنكم العمل وفق قائمة الموردين المعتمدين لدى العميل؟", a: "نعم. أرسل القائمة مع الطلب ونسعّر ضمنها. وإذا كان أحد البنود طويل التوريد نخبرك ليدرس العميل بديلاً." },
        { q: "هل يمكنكم توريد مولدات لمخيم في موقع نائٍ؟", a: "نعم. نسعّر المولدات ولوحات AMF أو التزامن ولوحات التوزيع والكابلات معاً، بقدرة تناسب قائمة أحمال المخيم." },
        { q: "ما المستندات التي تأتي مع اللوحات؟", a: "عادةً النشرات الفنية ومخططات الترتيب العام والتمديدات وقائمة المواد وسجلات الاختبار. أرسل متطلبات العميل من المستندات عند الطلب ونؤكد ما يمكننا تقديمه لكل بند." },
      ],
    },
  },
};
