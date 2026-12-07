import type { TopicEntry } from "../types";

export const dataCentresTelecom: TopicEntry = {
  slug: "data-centres-telecom",
  art: "sync",
  brands: [],
  siblings: ["hospitals", "factories", "buildings-towers"],
  related: ["/switchgear/mdb", "/switchgear/ats-panels", "/switchgear/capacitor-banks-apfc", "/generators"],
  content: {
    en: {
      meta: {
        title: "Switchgear, ATS and Cables for Data Centres and Telecom Sites",
        description:
          "Dual-feed MDBs, ATS and generator panels, detuned power factor correction and LSZH cables for UAE data centres, server rooms and telecom sites.",
      },
      navLabel: "Data centres & telecom",
      h1: "Switchgear, Changeover Panels and Cables for Data Centres and Telecom",
      intro:
        "For data centres, server rooms and telecom sites, ATA supplies the main boards, changeover and generator panels, power factor correction and cables that sit upstream of the UPS, quoted to the redundancy level the design sets and with harmonics taken into account.",
      summary: "Dual-feed MDBs, ATS and generator panels, detuned APFC.",
      sections: [
        {
          heading: "Where our scope sits in a data centre",
          paragraphs: [
            "A data centre power chain runs from the utility supply and standby generators, through LV main boards and changeover panels, into the UPS systems, and from there through power distribution units to the racks. ATA's scope is the LV switchgear, generator and cable part of that chain up to the UPS input, plus the boards for cooling, lighting and building services. UPS systems, rack PDUs and IT equipment are normally supplied by specialist vendors and are outside our quotations unless agreed.",
          ],
          table: {
            caption: "Data centre power chain and typical ATA scope",
            head: ["Part of the chain", "Typical equipment", "In ATA scope"],
            rows: [
              ["Supply and standby", "Generators, AMF and synchronizing panels", "Yes"],
              ["Main distribution", "A and B MDBs, bus couplers, metering", "Yes"],
              ["Changeover", "ATS panels between utility and generator", "Yes"],
              ["Power factor and harmonics", "Detuned APFC panels", "Yes"],
              ["UPS and battery systems", "UPS modules, batteries, bypass", "Usually no"],
              ["IT distribution", "PDUs, rack power strips", "No"],
              ["Mechanical services", "Cooling, pumps, fans", "Boards and MCCs, yes"],
            ],
          },
        },
        {
          heading: "Redundancy changes the switchgear",
          paragraphs: [
            "Most data centre designs feed critical loads from two independent paths, often called A and B, so that maintenance or a fault on one path does not drop the load. That doubles the main boards and changeover panels, and makes bus couplers, interlocks and metering on each path important. When we quote, we follow the redundancy level shown on the SLD and list the interlocking scheme so the consultant can check it matches the intended operation.",
          ],
        },
        {
          heading: "Harmonics and power factor",
          bullets: [
            "UPS rectifiers and IT power supplies draw non-linear current that distorts the voltage.",
            "Standard capacitor banks can resonate with that distortion and fail early, so detuned banks with reactors are the normal choice.",
            "Neutral conductors can carry significant harmonic current; neutral sizing in boards and cables should follow the design.",
            "Metering that records harmonics helps operators see problems before equipment trips.",
          ],
        },
        {
          heading: "Telecom and edge sites",
          paragraphs: [
            "Telecom shelters, rooftop sites and small edge rooms are simpler but numerous. They typically need a compact distribution board, a small generator with an AMF panel or a connection point for a mobile set, surge protection and a short run of power cable. Because the same design repeats across many sites, we can quote a standard kit once and price it per site, with options for different supply arrangements.",
          ],
        },
        {
          heading: "Cables",
          paragraphs: [
            "Inside the white space and in enclosed plant rooms, LSZH cables are commonly specified to limit smoke and corrosive gas that could damage IT equipment. Generator and main feeders are usually armoured or single-core power cables sized for the full rating of the path, because each path must carry the whole load when the other is out of service. We quote to the cable schedule and check that each path is sized for that case.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a data centre or telecom package",
        items: [
          "Single-line diagram showing the A and B paths and redundancy level",
          "Panel schedules for MDBs, ATS and generator panels",
          "UPS and IT load figures, with the expected harmonic content if known",
          "Generator sizing and the number of sets",
          "For telecom roll-outs, the standard site design and the number of sites",
        ],
      },
      faqs: [
        { q: "Do you supply UPS systems?", a: "Not as standard. Our scope is the LV switchgear, generators and cables up to the UPS input. If the UPS is needed in the same package, tell us and we will confirm case by case." },
        { q: "Can you build A and B main boards to the same design?", a: "Yes. We quote both paths to the SLD, including bus couplers and interlocks, and set out the interlocking scheme in the quotation." },
        { q: "Why do data centres use detuned capacitor banks?", a: "Because UPS and IT loads produce harmonics that can resonate with plain capacitors. Detuning reactors shift that resonance away from the harmonic frequencies and protect the capacitors." },
        { q: "Can you price a standard telecom site kit for a roll-out?", a: "Yes. Send the standard site design and the number of sites; we quote the kit once and price it per site, with options for different supply arrangements." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية وATS وكابلات لمراكز البيانات ومواقع الاتصالات",
        description:
          "لوحات MDB بتغذية مزدوجة ولوحات ATS والمولدات وتحسين معامل القدرة مع ملفات خانقة وكابلات LSZH لمراكز البيانات وغرف الخوادم ومواقع الاتصالات في الإمارات.",
      },
      navLabel: "مراكز البيانات والاتصالات",
      h1: "اللوحات الكهربائية ولوحات التحويل والكابلات لمراكز البيانات والاتصالات",
      intro:
        "تورّد ATA لمراكز البيانات وغرف الخوادم ومواقع الاتصالات اللوحات الرئيسية ولوحات التحويل والمولدات وتحسين معامل القدرة والكابلات الواقعة قبل أنظمة UPS، وتسعّرها وفق مستوى الاحتياط الذي يحدده التصميم مع مراعاة التوافقيات.",
      summary: "لوحات MDB بتغذية مزدوجة ولوحات ATS والمولدات ومكثفات مع ملفات خانقة.",
      sections: [
        {
          heading: "أين يقع نطاقنا في مركز البيانات",
          paragraphs: [
            "تمتد سلسلة التغذية في مركز البيانات من تغذية الشبكة والمولدات الاحتياطية، عبر لوحات الجهد المنخفض الرئيسية ولوحات التحويل، إلى أنظمة UPS، ثم عبر وحدات توزيع الطاقة إلى الخزائن. ويشمل نطاق ATA لوحات الجهد المنخفض والمولدات والكابلات في هذه السلسلة حتى مدخل UPS، إضافة إلى لوحات التبريد والإنارة وخدمات المبنى. أما أنظمة UPS ووحدات توزيع الخزائن ومعدات تقنية المعلومات فيوردها عادةً موردون متخصصون، وهي خارج عروضنا ما لم يُتفق على غير ذلك.",
          ],
          table: {
            caption: "سلسلة التغذية في مركز البيانات ونطاق ATA المعتاد",
            head: ["جزء السلسلة", "المعدات المعتادة", "ضمن نطاق ATA"],
            rows: [
              ["التغذية والاحتياط", "المولدات ولوحات AMF والتزامن", "نعم"],
              ["التوزيع الرئيسي", "لوحات MDB للمسارين A وB وقواطع الربط والقياس", "نعم"],
              ["التحويل", "لوحات ATS بين الشبكة والمولد", "نعم"],
              ["معامل القدرة والتوافقيات", "لوحات APFC مع ملفات خانقة", "نعم"],
              ["أنظمة UPS والبطاريات", "وحدات UPS والبطاريات ومسار التجاوز", "عادةً لا"],
              ["توزيع تقنية المعلومات", "وحدات PDU وموزعات الخزائن", "لا"],
              ["الخدمات الميكانيكية", "التبريد والمضخات والمراوح", "اللوحات وMCC نعم"],
            ],
          },
        },
        {
          heading: "الاحتياط يغيّر تصميم اللوحات",
          paragraphs: [
            "تغذي معظم تصاميم مراكز البيانات الأحمال الحرجة من مسارين مستقلين يُسميان غالباً A وB، حتى لا تؤدي الصيانة أو العطل في أحدهما إلى انقطاع الحمل. وهذا يضاعف اللوحات الرئيسية ولوحات التحويل، ويجعل قواطع الربط والتعشيقات والقياس في كل مسار عناصر مهمة. وعند التسعير نتبع مستوى الاحتياط الموضح في المخطط أحادي الخط، ونذكر نظام التعشيق ليتحقق الاستشاري من مطابقته لطريقة التشغيل المقصودة.",
          ],
        },
        {
          heading: "التوافقيات ومعامل القدرة",
          bullets: [
            "تسحب مقومات UPS ومزودات طاقة الخوادم تياراً غير خطي يشوّه الجهد.",
            "قد تدخل بنوك المكثفات العادية في رنين مع هذا التشوه وتتلف مبكراً، لذلك تكون البنوك المزودة بملفات خانقة هي الخيار المعتاد.",
            "قد تحمل موصلات التعادل تيار توافقيات كبيراً، ويجب أن يتبع مقاس التعادل في اللوحات والكابلات ما يحدده التصميم.",
            "يساعد القياس الذي يسجل التوافقيات المشغّلين على رؤية المشكلات قبل أن تفصل المعدات.",
          ],
        },
        {
          heading: "مواقع الاتصالات والمواقع الطرفية",
          paragraphs: [
            "غرف الاتصالات ومواقع الأسطح والغرف الطرفية الصغيرة أبسط لكنها كثيرة العدد. وتحتاج عادةً إلى لوحة توزيع مدمجة، ومولد صغير مع لوحة AMF أو نقطة توصيل لمولد متنقل، وحماية من التيارات العابرة، ومسافة قصيرة من كابلات القدرة. ولأن التصميم نفسه يتكرر في مواقع كثيرة، يمكننا تسعير طقم قياسي مرة واحدة ثم تسعيره لكل موقع، مع خيارات لترتيبات التغذية المختلفة. ويسهّل ذلك على المشغّل التخطيط للتوريد على دفعات مع تقدم أعمال النشر.",
          ],
        },
        {
          heading: "الكابلات",
          paragraphs: [
            "داخل قاعات الخوادم وغرف المعدات المغلقة تُحدد عادةً كابلات LSZH للحد من الدخان والغازات المسببة للتآكل التي قد تضر بمعدات تقنية المعلومات. أما مغذيات المولدات والمغذيات الرئيسية فتكون عادةً كابلات قدرة مسلحة أو أحادية القلب بمقاس يناسب القيمة الكاملة للمسار، لأن كل مسار يجب أن يحمل الحمل كله عندما يكون الآخر خارج الخدمة. نسعّر وفق جدول الكابلات ونتحقق من أن مقاس كل مسار يغطي هذه الحالة.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة مركز بيانات أو اتصالات",
        items: [
          "المخطط أحادي الخط موضحاً المسارين A وB ومستوى الاحتياط",
          "جداول لوحات MDB وATS والمولدات",
          "أرقام أحمال UPS وتقنية المعلومات مع محتوى التوافقيات المتوقع إن كان معروفاً",
          "حسابات المولدات وعددها",
          "لمشاريع نشر الاتصالات: التصميم القياسي للموقع وعدد المواقع",
        ],
      },
      faqs: [
        { q: "هل توردون أنظمة UPS؟", a: "ليس بشكل قياسي. نطاقنا لوحات الجهد المنخفض والمولدات والكابلات حتى مدخل UPS. وإذا احتجت UPS في الحزمة نفسها فأخبرنا ونؤكد ذلك حسب كل حالة." },
        { q: "هل يمكنكم تنفيذ لوحتي A وB بالتصميم نفسه؟", a: "نعم. نسعّر المسارين وفق المخطط أحادي الخط، بما في ذلك قواطع الربط والتعشيقات، ونوضح نظام التعشيق في عرض السعر." },
        { q: "لماذا تستخدم مراكز البيانات بنوك مكثفات مع ملفات خانقة؟", a: "لأن أحمال UPS وتقنية المعلومات تنتج توافقيات قد تدخل في رنين مع المكثفات العادية. وتنقل الملفات الخانقة تردد الرنين بعيداً عن ترددات التوافقيات فتحمي المكثفات." },
        { q: "هل يمكنكم تسعير طقم قياسي لمواقع الاتصالات؟", a: "نعم. أرسل التصميم القياسي للموقع وعدد المواقع، ونسعّر الطقم مرة واحدة ثم لكل موقع، مع خيارات لترتيبات التغذية المختلفة." },
      ],
    },
  },
};
