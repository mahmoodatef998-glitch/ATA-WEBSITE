import type { TopicEntry } from "../types";

export const rasAlKhaimah: TopicEntry = {
  slug: "ras-al-khaimah",
  art: "map",
  brands: [],
  siblings: ["umm-al-quwain", "fujairah", "ajman"],
  related: ["/switchgear/mcc", "/switchgear/amf-panels", "/generators", "/industries/factories"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supplier in Ras Al Khaimah, UAE",
        description:
          "ATA supplies MCCs, control panels, generators with AMF panels and armoured cables to factories, quarries, resorts and buildings across Ras Al Khaimah.",
      },
      navLabel: "Ras Al Khaimah",
      h1: "Switchgear and Cable Supplier in Ras Al Khaimah",
      intro:
        "ATA supplies motor control centres, control panels, generators with AMF and changeover panels, and industrial cables to factories, quarries, resorts and buildings in Ras Al Khaimah, quoted from your load list and delivered from our base in SAIF Zone, Sharjah.",
      summary: "Manufacturing, quarries, resorts and remote sites.",
      sections: [
        {
          heading: "What Ras Al Khaimah projects usually need",
          paragraphs: [
            "Ras Al Khaimah has a strong manufacturing base, including building materials, ceramics and other process industries, alongside quarries in the Hajar mountains and a growing hospitality sector on the coast. Industrial sites here run heavy motors such as crushers, mills, kiln fans and conveyors, and many quarry and remote sites depend on generators for some or all of their power.",
          ],
          table: {
            caption: "Areas of Ras Al Khaimah and the work we typically see there",
            head: ["Area", "Typical sites", "Typical requests"],
            rows: [
              ["RAKEZ industrial zones (Al Ghail, Al Hamra, Al Hulaila)", "Factories and process plants", "MCCs, VFD panels, APFC, control panels"],
              ["Quarries and crusher sites", "Crushers, screens, conveyors", "Generators, AMF panels, MCCs, armoured and flexible cables"],
              ["Coastal resort developments", "Hotels and residential", "MDBs, SMDBs, DBs, ATS, LSZH cables"],
              ["Ras Al Khaimah city", "Commercial and residential buildings, workshops", "DBs, SMDBs, replacement breakers and contactors"],
            ],
          },
        },
        {
          heading: "Heavy motors and starting",
          paragraphs: [
            "Crushers, mills and large fans draw very high current when they start, and on a generator-fed site that starting current can pull the voltage down enough to trip other loads. The starting method matters: star-delta, soft starters or drives reduce the starting current and make the generator's job easier. Send the motor list with kW ratings and the supply source, and we propose starters and protection that suit both the motor and the supply.",
          ],
        },
        {
          heading: "Generators for quarries and remote sites",
          bullets: [
            "Prime-rated sets where the generator is the only source of power.",
            "AMF panels for automatic start, monitoring and protection.",
            "Synchronizing panels where two or more sets share the load or cover for maintenance.",
            "Canopies and enclosures suited to dust and high ambient temperature.",
            "Cables from the generator to the main board sized for the route and the temperature.",
          ],
          paragraphs: [
            "We quote sets with Cummins, Perkins, Kubota or Baudouin engines and Stamford or Leroy-Somer alternators, together with the panels, as one package sized from the load list.",
          ],
        },
        {
          heading: "Dust, heat and enclosures",
          paragraphs: [
            "Quarry and plant environments are dusty, and mountain and inland sites can be very hot in summer. Dust gets into breakers and contactors and shortens their life; heat reduces the current that equipment can carry. We select enclosure IP ratings, ventilation and component derating for the actual location, and ask whether panels will sit in an air-conditioned room or out on site.",
          ],
        },
        {
          heading: "Resorts and coastal buildings",
          paragraphs: [
            "Hotel and residential developments on the coast need the full building package: main boards, sub-mains, guest-room DBs, kitchen panels, generator changeover and LSZH and fire-resistant cables. Sea air is corrosive, so outdoor equipment such as landscape lighting boards and pool plant panels need suitable enclosures and finishes.",
          ],
        },
        {
          heading: "Delivery and documents",
          paragraphs: [
            "We supply Ras Al Khaimah projects from Sharjah. Lead times are stated per line and delivery arrangements are confirmed when the order is placed, including access instructions for quarry and remote sites. Authority approvals are handled by the consultant and contractor; we provide datasheets and drawings for the equipment we supply.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Ras Al Khaimah project",
        items: [
          "Motor list with kW, voltage and starting method",
          "Load list and running pattern for generator sizing",
          "SLD or board schedule",
          "Site location and environment (dusty, outdoor, air-conditioned room)",
          "Access instructions for remote sites",
        ],
      },
      faqs: [
        { q: "Can you supply a generator and MCC package for a quarry?", a: "Yes. Send the motor list and running pattern; we size the generator, AMF panel, MCC and cables together so the starting currents suit the set." },
        { q: "Which starting method suits a crusher on generator power?", a: "Usually a soft starter or a drive, to limit the voltage dip when it starts. The right choice depends on the motor size and the generator rating; send both and we propose one." },
        { q: "Do you supply factories in RAKEZ?", a: "Yes. We supply MCCs, control panels, power factor correction and cables to factories in the Ras Al Khaimah industrial zones." },
        { q: "Do you have an office in Ras Al Khaimah?", a: "No. Our only office is in SAIF Zone, Sharjah. Delivery arrangements for Ras Al Khaimah are confirmed on each quotation." },
      ],
    },
    ar: {
      meta: {
        title: "مورد لوحات كهربائية وكابلات في رأس الخيمة، الإمارات",
        description:
          "تورّد ATA لوحات MCC ولوحات التحكم والمولدات مع لوحات AMF والكابلات المسلحة للمصانع والمحاجر والمنتجعات والمباني في أنحاء رأس الخيمة.",
      },
      navLabel: "رأس الخيمة",
      h1: "مورد اللوحات الكهربائية والكابلات في رأس الخيمة",
      intro:
        "تورّد ATA مراكز التحكم في المحركات ولوحات التحكم والمولدات مع لوحات AMF والتحويل والكابلات الصناعية للمصانع والمحاجر والمنتجعات والمباني في رأس الخيمة، وتسعّرها من قائمة الأحمال لديك، وتورّدها من مقرنا في سيف زون بالشارقة.",
      summary: "التصنيع والمحاجر والمنتجعات والمواقع النائية.",
      sections: [
        {
          heading: "ما تحتاجه مشاريع رأس الخيمة عادةً",
          paragraphs: [
            "تمتلك رأس الخيمة قاعدة تصنيع قوية تشمل مواد البناء والسيراميك وصناعات معالجة أخرى، إلى جانب المحاجر في جبال الحجر وقطاع ضيافة متنامٍ على الساحل. وتشغّل المواقع الصناعية هنا محركات ثقيلة مثل الكسارات والمطاحن ومراوح الأفران والسيور الناقلة، وتعتمد كثير من المحاجر والمواقع النائية على المولدات في جزء من تغذيتها أو فيها كلها.",
          ],
          table: {
            caption: "مناطق رأس الخيمة والأعمال التي نراها فيها عادةً",
            head: ["المنطقة", "المواقع المعتادة", "الطلبات المعتادة"],
            rows: [
              ["المناطق الصناعية في راكز (الغيل والحمرا والهليلة)", "المصانع ومحطات المعالجة", "لوحات MCC وVFD وتحسين معامل القدرة ولوحات تحكم"],
              ["المحاجر ومواقع الكسارات", "الكسارات والغرابيل والسيور", "مولدات ولوحات AMF ولوحات MCC وكابلات مسلحة ومرنة"],
              ["المشاريع السياحية الساحلية", "الفنادق والمباني السكنية", "لوحات MDB وSMDB ولوحات توزيع وATS وكابلات LSZH"],
              ["مدينة رأس الخيمة", "المباني التجارية والسكنية والورش", "لوحات توزيع وSMDB وقواطع وكونتاكتورات بديلة"],
            ],
          },
        },
        {
          heading: "المحركات الثقيلة وبدء التشغيل",
          paragraphs: [
            "تسحب الكسارات والمطاحن والمراوح الكبيرة تياراً مرتفعاً جداً عند بدء التشغيل، وفي موقع يتغذى من مولد قد يخفض هذا التيار الجهد بما يكفي لفصل أحمال أخرى. ولذلك تهم طريقة بدء التشغيل: فبادئ نجمة-دلتا أو البادئ الناعم أو المحرك متغير السرعة يقلل تيار البدء ويسهّل مهمة المولد. أرسل قائمة المحركات مع قدراتها ومصدر التغذية، ونقترح البادئات والحماية المناسبة للمحرك وللتغذية معاً.",
          ],
        },
        {
          heading: "المولدات للمحاجر والمواقع النائية",
          bullets: [
            "مولدات بتصنيف رئيسي عندما يكون المولد مصدر التغذية الوحيد.",
            "لوحات AMF للتشغيل الأوتوماتيكي والمراقبة والحماية.",
            "لوحات التزامن عندما يتقاسم مولدان أو أكثر الحمل أو يغطي أحدهما الآخر أثناء الصيانة.",
            "حاويات وأغطية تناسب الغبار وارتفاع درجة الحرارة المحيطة.",
            "كابلات من المولد إلى اللوحة الرئيسية بمقاس يناسب المسار ودرجة الحرارة.",
          ],
          paragraphs: [
            "نسعّر المولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin ومولدات تيار Stamford أو Leroy-Somer، مع اللوحات، كحزمة واحدة بقدرة تُحسب من قائمة الأحمال.",
          ],
        },
        {
          heading: "الغبار والحرارة والصناديق",
          paragraphs: [
            "بيئات المحاجر والمصانع مغبرة، وقد تكون المواقع الجبلية والداخلية شديدة الحرارة في الصيف. ويدخل الغبار إلى القواطع والكونتاكتورات فيقصّر عمرها، بينما تقلل الحرارة التيار الذي تستطيع المعدات حمله. لذلك نختار درجات حماية الصناديق والتهوية وتخفيض قيم المكونات وفق الموقع الفعلي، ونسأل هل ستوضع اللوحات في غرفة مكيفة أو في الموقع المفتوح، لأن الفرق بين الحالتين كبير في اختيار القيم.",
          ],
        },
        {
          heading: "المنتجعات والمباني الساحلية",
          paragraphs: [
            "تحتاج مشاريع الفنادق والمباني السكنية على الساحل إلى حزمة المبنى الكاملة: اللوحات الرئيسية والفرعية ولوحات غرف النزلاء ولوحات المطابخ وتحويل المولد وكابلات LSZH والمقاومة للحريق. وهواء البحر مسبب للتآكل، لذلك تحتاج المعدات الخارجية مثل لوحات الإنارة الخارجية ولوحات معدات المسابح إلى صناديق وتشطيبات مناسبة. وننبّه في عرض السعر إلى أي لوحة خارجية لا تذكر المواصفات درجة حمايتها.",
          ],
        },
        {
          heading: "التسليم والمستندات",
          paragraphs: [
            "نورّد لمشاريع رأس الخيمة من الشارقة. وتُذكر مدد التوريد لكل بند، وتُؤكَّد ترتيبات التسليم عند تأكيد الطلب، بما فيها تعليمات الوصول إلى المحاجر والمواقع النائية. ويتولى الاستشاري والمقاول اعتمادات الجهات المختصة، ونحن نقدم النشرات الفنية والمخططات للمعدات التي نوردها.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مشروع في رأس الخيمة",
        items: [
          "قائمة المحركات مع القدرة والجهد وطريقة بدء التشغيل",
          "قائمة الأحمال ونمط التشغيل لحساب قدرة المولد",
          "المخطط أحادي الخط أو جدول اللوحات",
          "موقع المشروع وبيئته (مغبرة أو خارجية أو غرفة مكيفة)",
          "تعليمات الوصول للمواقع النائية",
        ],
      },
      faqs: [
        { q: "هل يمكنكم توريد حزمة مولد ولوحة MCC لمحجر؟", a: "نعم. أرسل قائمة المحركات ونمط التشغيل، ونحسب قدرة المولد ولوحة AMF ولوحة MCC والكابلات معاً لتناسب تيارات البدء المولد." },
        { q: "ما طريقة بدء التشغيل المناسبة لكسارة تعمل على مولد؟", a: "عادةً بادئ ناعم أو محرك متغير السرعة للحد من هبوط الجهد عند البدء. ويعتمد الاختيار الصحيح على قدرة المحرك وقدرة المولد؛ أرسلهما ونقترح الأنسب." },
        { q: "هل توردون للمصانع في راكز؟", a: "نعم. نورّد لوحات MCC ولوحات التحكم وتحسين معامل القدرة والكابلات للمصانع في المناطق الصناعية برأس الخيمة." },
        { q: "هل لديكم مكتب في رأس الخيمة؟", a: "لا. مكتبنا الوحيد في سيف زون بالشارقة، وتُؤكَّد ترتيبات التسليم لرأس الخيمة في كل عرض سعر." },
      ],
    },
  },
};
