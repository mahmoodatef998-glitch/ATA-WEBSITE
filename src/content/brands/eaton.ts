import type { TopicEntry } from "../types";

export const eaton: TopicEntry = {
  slug: "eaton",
  art: "breaker",
  brands: ["Eaton"],
  siblings: ["schneider-electric", "abb", "ls"],
  related: ["/components", "/switchgear/distribution-boards", "/switchgear/mcc"],
  content: {
    en: {
      meta: {
        title: "Eaton Breakers, Distribution Boards and Motor Control in UAE",
        description:
          "ATA supplies Eaton xEffect and Memshield 3 devices, NZM and IZMX breakers, DILM contactors, PKZ motor protection and xEnergy systems in the UAE.",
      },
      navLabel: "Eaton",
      h1: "Eaton Products We Supply in the UAE",
      intro:
        "ATA supplies Eaton modular devices, moulded case and air circuit breakers, contactors, motor protection and drives, as loose items by part number or built into the distribution boards, switchboards and MCCs we design, supply and integrate.",
      summary: "xEffect, Memshield 3, NZM, IZMX, DILM, PKZ, xEnergy.",
      sections: [
        {
          heading: "Eaton ranges we work with",
          paragraphs: [
            "Eaton ranges cover both the IEC-style modular devices used in DIN-rail boards and the BS-style plug-in devices found in many UAE apartment and villa distribution boards. Further up the chain, NZM moulded case and IZMX air circuit breakers protect sub-mains and incomers, and the DILM and PKZ families handle motor control.",
          ],
          table: {
            caption: "Eaton ranges and typical use",
            head: ["Range", "Product type", "Typical use"],
            rows: [
              ["xEffect", "MCBs, RCCBs and RCBOs on DIN rail", "Final distribution boards"],
              ["Memshield 3", "BS-style MCBs, RCBOs and distribution boards", "Apartment, villa and fit-out DBs"],
              ["NZM", "Moulded case circuit breakers", "SMDB incomers, feeders, MCC feeders"],
              ["IZMX", "Air circuit breakers", "MDB incomers and large feeders"],
              ["DILM and ZB", "Contactors and overload relays", "Motor starters"],
              ["PKZ and PKE", "Motor protective circuit breakers", "Compact motor starters"],
              ["PowerXL and DS7", "Variable speed drives and soft starters", "Pumps, fans, compressors"],
              ["xEnergy", "Switchboard and enclosure system", "Main and sub-main boards"],
            ],
          },
        },
        {
          heading: "BS-style distribution boards",
          paragraphs: [
            "Many residential and commercial buildings in the UAE use distribution boards in the BS style, with plug-in or bolt-on MCBs and RCBOs in a pre-wired board. Replacing or extending these boards usually means staying with the same system, because devices from one system rarely fit another's busbar. Memshield 3 boards and devices are quoted by way count and device rating, and for replacements we ask for a photo of the board so the busbar type can be confirmed.",
          ],
        },
        {
          heading: "Motor control with DILM and PKZ",
          paragraphs: [
            "For motor starters, Eaton combines DILM contactors with either ZB overload relays or PKZ/PKE motor protective circuit breakers. The PKZ approach gives short-circuit and overload protection in one device, which saves space in compact MCCs and control panels. We select the combination for each starter from the motor rating, starting method and the coordination type the specification asks for, and list it per starter in the quotation.",
          ],
        },
        {
          heading: "Selectivity and the NZM–IZMX chain",
          paragraphs: [
            "When an MDB is built with an IZMX incomer and NZM outgoing feeders, the selectivity between them should come from the manufacturer's tables, not assumptions. We keep each chain inside the Eaton ranges where the specification calls for it, state the breaking capacity of each device against the fault level on the SLD, and flag any BOQ line that would leave a level unprotected or uncoordinated.",
          ],
        },
        {
          heading: "Older Eaton and Moeller equipment",
          bullets: [
            "Older moulded case breakers in existing boards are matched to the current NZM frames after checking mounting and terminals.",
            "Contactors and overload relays are matched by rating and coil voltage to the current DILM range.",
            "For BS-style boards, the board type is confirmed from photos before devices are quoted.",
            "Where a device has no direct current replacement, we propose a compatible solution and explain the change.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For each Eaton item we supply, we provide the manufacturer's datasheets and catalogue references; for panels, GA drawings and SLD mark-ups. Compliance statements against the specification are prepared on request at enquiry stage.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an Eaton quotation",
        items: [
          "Part numbers or BOQ lines naming Eaton ranges",
          "For DBs: way count, device ratings and board type",
          "For panels: SLD, panel schedule or motor list",
          "For replacements: nameplate and board photos",
          "Required delivery date",
        ],
      },
      faqs: [
        { q: "Do you supply Eaton Memshield 3 distribution boards?", a: "Yes, boards and devices. Send the way count and device ratings; for replacements, a photo of the existing board helps us confirm the busbar type." },
        { q: "Can you build an MCC with Eaton components?", a: "Yes. We offer design, supply and integration of MCCs using DILM contactors, ZB relays or PKZ motor protection, and PowerXL drives where needed." },
        { q: "Can you replace an old Eaton or Moeller breaker?", a: "Usually. Send nameplate and panel photos; we confirm the current replacement and its mounting before quoting." },
        { q: "Do you supply Eaton air circuit breakers?", a: "Yes. IZMX breakers are quoted by frame, rating, trip unit and accessories, with lead time stated per line." },
      ],
    },
    ar: {
      meta: {
        title: "قواطع ولوحات توزيع وتحكم في المحركات من Eaton في الإمارات",
        description:
          "تورّد ATA أجهزة Eaton من xEffect وMemshield 3 وقواطع NZM وIZMX وكونتاكتورات DILM وحماية المحركات PKZ وأنظمة xEnergy في الإمارات، منفصلة أو في اللوحات.",
      },
      navLabel: "Eaton",
      h1: "منتجات Eaton التي نوردها في الإمارات",
      intro:
        "تورّد ATA أجهزة Eaton المعيارية والقواطع المقولبة والهوائية والكونتاكتورات وحماية المحركات والمحركات متغيرة السرعة، كبنود منفصلة برقم القطعة أو مركبة داخل لوحات التوزيع واللوحات الرئيسية ولوحات MCC التي نصممها ونوردها وننفذ تكاملها.",
      summary: "xEffect وMemshield 3 وNZM وIZMX وDILM وPKZ وxEnergy.",
      sections: [
        {
          heading: "سلاسل Eaton التي نعمل بها",
          paragraphs: [
            "تغطي سلاسل Eaton الأجهزة المعيارية على قضبان DIN وفق النمط الأوروبي، وكذلك أجهزة النمط البريطاني القابلة للتركيب بالضغط الموجودة في كثير من لوحات توزيع الشقق والفلل في الإمارات. وفي المستويات الأعلى من السلسلة تحمي قواطع NZM المقولبة وقواطع IZMX الهوائية المغذيات الفرعية والمداخل الرئيسية، بينما تتولى عائلتا DILM وPKZ التحكم في المحركات.",
          ],
          table: {
            caption: "سلاسل Eaton واستخداماتها المعتادة",
            head: ["السلسلة", "نوع المنتج", "الاستخدام المعتاد"],
            rows: [
              ["xEffect", "قواطع MCB وRCCB وRCBO على قضبان DIN", "لوحات التوزيع النهائية"],
              ["Memshield 3", "قواطع MCB وRCBO ولوحات توزيع بالنمط البريطاني", "لوحات الشقق والفلل والتشطيبات"],
              ["NZM", "قواطع مقولبة", "القواطع الرئيسية للوحات الفرعية والمغذيات ومغذيات MCC"],
              ["IZMX", "قواطع هوائية", "القواطع الرئيسية للوحات MDB والمغذيات الكبيرة"],
              ["DILM وZB", "كونتاكتورات ومرحلات حمل زائد", "بادئات المحركات"],
              ["PKZ وPKE", "قواطع حماية المحركات", "بادئات المحركات المدمجة"],
              ["PowerXL وDS7", "محركات متغيرة السرعة وبادئات ناعمة", "المضخات والمراوح والضواغط"],
              ["xEnergy", "نظام لوحات وصناديق", "اللوحات الرئيسية والفرعية"],
            ],
          },
        },
        {
          heading: "لوحات التوزيع بالنمط البريطاني",
          paragraphs: [
            "تستخدم مبانٍ سكنية وتجارية كثيرة في الإمارات لوحات توزيع بالنمط البريطاني، بقواطع MCB وRCBO تُركّب بالضغط أو بالمسامير في لوحة مجهزة مسبقاً. واستبدال هذه اللوحات أو توسعتها يعني عادةً البقاء على النظام نفسه، لأن أجهزة نظام ما نادراً ما تناسب قضبان نظام آخر. ونسعّر لوحات وأجهزة Memshield 3 حسب عدد المخارج وقيم الأجهزة، ونطلب في أعمال الاستبدال صورة للوحة لنتأكد من نوع القضبان.",
          ],
        },
        {
          heading: "التحكم في المحركات بأجهزة DILM وPKZ",
          paragraphs: [
            "في بادئات المحركات تجمع Eaton كونتاكتورات DILM مع مرحلات الحمل الزائد ZB أو قواطع حماية المحركات PKZ/PKE. ويوفر نهج PKZ الحماية من القصر والحمل الزائد في جهاز واحد، ما يوفر المساحة في لوحات MCC ولوحات التحكم المدمجة. ونختار التركيبة لكل بادئ وفق قدرة المحرك وطريقة بدء التشغيل ونوع التنسيق الذي تطلبه المواصفات، ونذكرها لكل بادئ في عرض السعر.",
          ],
        },
        {
          heading: "الانتقائية في سلسلة NZM وIZMX",
          paragraphs: [
            "عندما تُبنى لوحة MDB بقاطع رئيسي IZMX ومخارج NZM، يجب أن تأتي الانتقائية بينها من جداول الشركة المصنّعة لا من الافتراضات. ونحافظ على كل سلسلة ضمن سلاسل Eaton عندما تطلب المواصفات ذلك، ونذكر سعة القطع لكل جهاز مقابل مستوى العطل في المخطط أحادي الخط، وننبّه إلى أي بند في جدول الكميات قد يترك مستوى غير محمي أو غير منسق.",
          ],
        },
        {
          heading: "معدات Eaton وMoeller الأقدم",
          bullets: [
            "تُطابق القواطع المقولبة الأقدم في اللوحات القائمة مع أطر NZM الحالية بعد التحقق من التثبيت وأطراف التوصيل.",
            "تُطابق الكونتاكتورات ومرحلات الحمل الزائد بالقيمة وجهد الملف مع سلسلة DILM الحالية.",
            "في لوحات النمط البريطاني يُؤكد نوع اللوحة من الصور قبل تسعير الأجهزة.",
            "عندما لا يوجد بديل حالي مباشر لجهاز ما، نقترح حلاً متوافقاً ونشرح التغيير.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "نقدم لكل بند Eaton نورده النشرات الفنية ومراجع الكتالوج من الشركة المصنّعة، ونضيف للوحات مخططات الترتيب العام وتعديلات المخطط أحادي الخط. وتُجهز بيانات المطابقة مقابل المواصفات عند الطلب في مرحلة الاستفسار، لتقديم ملف الاعتماد كاملاً إلى الاستشاري من المرة الأولى.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير منتجات Eaton",
        items: [
          "أرقام القطع أو بنود جدول الكميات التي تذكر سلاسل Eaton",
          "للوحات التوزيع: عدد المخارج وقيم الأجهزة ونوع اللوحة",
          "للوحات: المخطط أحادي الخط أو جدول اللوحات أو قائمة المحركات",
          "للاستبدال: صور لوحات التعريف واللوحة",
          "تاريخ التسليم المطلوب",
        ],
      },
      faqs: [
        { q: "هل توردون لوحات توزيع Eaton Memshield 3؟", a: "نعم، اللوحات والأجهزة. أرسل عدد المخارج وقيم الأجهزة، وفي أعمال الاستبدال تساعدنا صورة اللوحة القائمة على تأكيد نوع القضبان." },
        { q: "هل يمكنكم تنفيذ لوحة MCC بمكونات Eaton؟", a: "نعم. نقدم تصميم وتوريد وتكامل لوحات MCC بكونتاكتورات DILM ومرحلات ZB أو حماية المحركات PKZ، ومحركات PowerXL عند الحاجة." },
        { q: "هل يمكنكم استبدال قاطع Eaton أو Moeller قديم؟", a: "في الغالب نعم. أرسل صور لوحة التعريف واللوحة، ونؤكد البديل الحالي وطريقة تثبيته قبل التسعير." },
        { q: "هل توردون قواطع Eaton الهوائية؟", a: "نعم. نسعّر قواطع IZMX حسب الإطار والقيمة ووحدة الفصل والملحقات، مع ذكر مدة التوريد لكل بند." },
      ],
    },
  },
};
