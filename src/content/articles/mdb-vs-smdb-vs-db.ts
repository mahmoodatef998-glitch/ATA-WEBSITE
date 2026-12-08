import type { Article } from "../types";

export const mdbVsSmdbVsDb: Article = {
  slug: "mdb-vs-smdb-vs-db",
  published: "2026-12-08",
  art: "sld",
  related: [
    "/switchgear/mdb",
    "/switchgear/smdb",
    "/switchgear/distribution-boards",
    "/switchgear/ats-panels",
    "/tools/panel-rfq-builder",
  ],
  content: {
    en: {
      meta: {
        title: "MDB vs SMDB vs DB: What Each Panel Does in a UAE Building",
        description:
          "How main, sub-main and final distribution boards differ in a UAE building: what feeds what, typical devices, emergency boards and naming on drawings.",
      },
      navLabel: "MDB vs SMDB vs DB",
      h1: "MDB vs SMDB vs DB: what each panel does in a UAE building",
      intro:
        "An MDB takes power from the transformer and feeds the building's large circuits, an SMDB takes one of those circuits and spreads it over a floor, plant room or tenant, and a DB feeds the final circuits for lights, sockets and small power. Together they form a tree, and each level is sized and protected for the one below it.",
      summary:
        "How main, sub-main and final boards split the job in a UAE building.",
      sections: [
        {
          heading: "The short answer",
          paragraphs: [
            "Think of the low-voltage system as a tree. The MDB is the trunk: it sits next to the transformer, carries the whole building load and sees the highest fault current. SMDBs are the main branches: each one takes an outgoing feeder from the MDB and serves one area or one system. DBs are the twigs: they feed the final circuits that people actually switch on or plug into.",
            "The names describe position, not size. A large mall can have sub-main boards bigger than the main board of a small villa compound. What makes a board the main board is that it is the first one after the supply; what makes it a final board is that its outgoing ways are final circuits.",
          ],
        },
        {
          heading: "Side-by-side comparison",
          table: {
            caption: "MDB, SMDB and DB compared (typical, not a rule)",
            head: ["", "MDB", "SMDB", "DB"],
            rows: [
              [
                "Fed from",
                "Transformer or utility intake",
                "An outgoing feeder of the MDB",
                "An SMDB, or the MDB directly in small buildings",
              ],
              [
                "Feeds",
                "SMDBs, MCCs, chillers and large plant",
                "DBs and local plant: pumps, AHUs, lifts",
                "Final circuits: lighting, sockets, split AC units, small power",
              ],
              [
                "Incomer",
                "ACB sized to the transformer",
                "MCCB or switch-disconnector",
                "Main switch, MCCB or RCCB",
              ],
              [
                "Outgoing devices",
                "ACBs and MCCBs",
                "MCCBs, sometimes MCBs for small ways",
                "MCBs and RCBOs",
              ],
              [
                "Fault level",
                "Highest in the building",
                "Lower, limited by the feeder cable",
                "Lowest",
              ],
              [
                "Common form of separation",
                "Form 3b or Form 4",
                "Form 2 to Form 4, per specification",
                "Form 1 or Form 2",
              ],
              [
                "Metering",
                "Main metering to the utility's rules, plus an analyser",
                "Sub-meters per tenant or system",
                "Usually none",
              ],
            ],
            note: "Ratings and forms come from the project specification and the single-line diagram.",
          },
        },
        {
          heading: "How the three fit together: an example",
          paragraphs: [
            "This example shows the hierarchy only; it is not a design. A residential tower above a podium car park might be arranged like this:",
          ],
          bullets: [
            "Transformer → main board in the LV room at podium level.",
            "Main board feeders → one sub-main board per group of floors on a rising busduct or cable riser, one for the car park, a mechanical board for pumps and fans, and a feeder for the chiller plant or its motor control centre.",
            "Each floor board → one final board per apartment, plus a landlord board for corridor lighting and sockets.",
            "Life-safety and essential loads → a separate emergency board fed through an ATS panel from the standby generator.",
          ],
        },
        {
          heading: "Why each level is chosen against the one above",
          paragraphs: [
            "Every board on the tree is selected against its parent. The upstream breaker protects the cable that feeds the board. The board's busbar and devices are rated for the fault current that can reach them through that cable. And the breaker settings are coordinated, so a fault inside an apartment trips the apartment's breaker and not the whole floor.",
            "That is why a single-line diagram matters more than the board names. The diagram shows the ratings, the cable sizes between boards and the fault level at each point, which is what a supplier needs to select busbars, breakers and enclosures that work together.",
          ],
        },
        {
          heading: "Emergency and essential boards",
          paragraphs: [
            "Most UAE buildings with a standby generator have a second, smaller tree: EMDB, ESMDB and EDB, although the names vary. These boards carry the loads that must keep running on the generator, such as fire pumps, smoke extract fans, emergency lighting, evacuation lifts and IT or security systems. Which loads go on them is set by the consultant's design and the authority's requirements, not by the panel supplier.",
            "The changeover usually sits at the head of that tree, where an automatic transfer switch moves the emergency main board between the mains feeder and the generator. Specifications commonly ask for fire-resistant cables and separate routes for these circuits, which affects cable entries and gland plates on the boards.",
          ],
        },
        {
          heading: "Naming on drawings and nameplates",
          paragraphs: [
            "There is no single naming convention, so always read the drawing legend. Common patterns:",
          ],
          bullets: [
            "MDB-01, MDB-02: main boards, usually one per transformer.",
            "SMDB-GF-01, SMDB-MECH, SMDB-CP: sub-main boards by floor or by system.",
            "DB-101, DB-A-12, LP or PP: final boards; some drawings use LP for lighting panels and PP for power panels.",
            "EMDB, ESMDB, EDB: the emergency equivalents fed from the generator through the transfer switch.",
            "MCC: a motor control centre, which sits at sub-main level but feeds motors through starters.",
          ],
        },
        {
          heading: "Keep one tag across every document",
          paragraphs: [
            "Use the same tag on the single-line diagram, the panel schedules, the cable schedule and the nameplate. When tags differ between documents, quotations get priced against the wrong board and site queries pile up during installation and testing.",
          ],
        },
        {
          heading: "What changes the board you need",
          bullets: [
            "Fault level at the board's location, in kA for 1 second. It sets the busbar rating and the breaking capacity of every device.",
            "Number of outgoing ways, their ratings, and the spare ways or space you want for future loads.",
            "Form of separation, which sets how much of the board stays live during maintenance; see [forms of separation explained](/news/forms-of-separation-explained).",
            "Metering and monitoring: utility metering, sub-meters and signals to the building management system.",
            "IP rating and location: indoor LV room, plant room, car park or outdoor kiosk.",
            "Cable entry from the top or bottom, and whether the room allows front-only or rear access.",
          ],
          paragraphs: [
            "These inputs change the board more than its name does, so settle them before asking for prices. If the specification is not complete yet, the [panel RFQ builder](/tools/panel-rfq-builder) takes you through the main choices one step at a time.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for MDB, SMDB or DB quotations",
        items: [
          "Single-line diagram with board tags and ratings",
          "Panel schedules with outgoing ways and device ratings",
          "Fault level, form of separation and IP rating from the specification",
          "Approved brands and any metering or BMS requirements",
          "Quantities, delivery location in the UAE and required date",
        ],
      },
      faqs: [
        {
          q: "Is an SMDB just a smaller MDB?",
          a: "The construction can look similar, but the job is different: an SMDB is fed from the main board, not from the transformer, so its fault level and incomer are lower. Its busbar and devices are still checked against the fault current that reaches it through the feeder cable.",
        },
        {
          q: "Can a small building skip the SMDB level?",
          a: "Yes. A villa or a small shop is often fed from a main or meter board straight to its final boards. Extra levels appear when a building has several floors, systems or tenants to separate.",
        },
        {
          q: "What is the difference between a DB and a consumer unit?",
          a: "They do the same job. Consumer unit is the UK term for a small domestic board; on UAE drawings you will usually see DB for any final board, residential or commercial.",
        },
        {
          q: "Does every MDB need an ACB incomer?",
          a: "Most main boards fed from a distribution transformer use an ACB incomer because of the current and fault rating involved. Smaller supplies can use an MCCB incomer; the consultant's single-line diagram decides.",
        },
        {
          q: "Where does an MCC fit in this hierarchy?",
          a: "At the same level as a sub-main board: it is fed from the main board, but it feeds motors through starters or drives instead of feeding final distribution boards.",
        },
      ],
    },
    ar: {
      meta: {
        title: "الفرق بين لوحات MDB وSMDB وDB في مباني الإمارات",
        description:
          "ما الفرق بين لوحة التوزيع الرئيسية والفرعية والنهائية في مبنى بالإمارات: من يغذي من، والقواطع المعتادة، ولوحات الطوارئ، وطريقة تسميتها في المخططات.",
      },
      navLabel: "الفرق بين MDB وSMDB وDB",
      h1: "الفرق بين MDB وSMDB وDB: دور كل لوحة في مبنى بالإمارات",
      intro:
        "لوحة MDB تستقبل الكهرباء من المحول وتغذي الدوائر الكبيرة في المبنى، ولوحة SMDB تأخذ إحدى هذه الدوائر وتوزعها على طابق أو غرفة معدات أو مستأجر، ولوحة DB تغذي الدوائر النهائية للإنارة والمقابس والأحمال الصغيرة. تشكّل الثلاث شجرة واحدة، وكل مستوى يُختار ويُحمى بما يناسب المستوى الذي يليه.",
      summary:
        "كيف تتوزع المهام بين اللوحة الرئيسية والفرعية والنهائية في المبنى.",
      sections: [
        {
          heading: "الإجابة المختصرة",
          paragraphs: [
            "تخيّل منظومة الجهد المنخفض كشجرة. لوحة MDB هي الجذع: تقع بجوار المحول، وتحمل حمل المبنى كله، وعندها أعلى تيار قصر في المنظومة. لوحات SMDB هي الفروع الرئيسية: تأخذ كل واحدة منها مخرجاً من اللوحة الرئيسية وتخدم منطقة واحدة أو نظاماً واحداً. أما لوحات DB فهي الأغصان الأخيرة التي تغذي الدوائر النهائية التي يستخدمها الناس مباشرة، مثل الإنارة والمقابس ووحدات التكييف.",
            "الأسماء تصف موقع اللوحة في الشجرة لا حجمها. في مركز تجاري كبير قد تكون اللوحة الفرعية أكبر من اللوحة الرئيسية لمجمّع فلل صغير. ما يجعل اللوحة رئيسية أنها أول لوحة بعد مصدر التغذية، وما يجعلها لوحة نهائية أن مخارجها دوائر نهائية.",
          ],
        },
        {
          heading: "مقارنة سريعة بين اللوحات الثلاث",
          table: {
            caption: "مقارنة بين MDB وSMDB وDB (قيم معتادة وليست قاعدة)",
            head: ["", "MDB", "SMDB", "DB"],
            rows: [
              [
                "مصدر التغذية",
                "المحول أو نقطة استلام التغذية من الهيئة",
                "أحد مخارج اللوحة الرئيسية",
                "لوحة SMDB، أو اللوحة الرئيسية مباشرة في المباني الصغيرة",
              ],
              [
                "ما تغذيه",
                "اللوحات الفرعية ولوحات MCC والتشيلرات والمعدات الكبيرة",
                "لوحات التوزيع النهائية والمعدات المحلية مثل المضخات ووحدات مناولة الهواء والمصاعد",
                "الدوائر النهائية: الإنارة والمقابس ومكيفات السبليت والأحمال الصغيرة",
              ],
              [
                "القاطع الرئيسي",
                "ACB بمقاس يناسب المحول",
                "MCCB أو مفتاح فصل",
                "مفتاح رئيسي أو MCCB أو RCCB",
              ],
              [
                "قواطع المخارج",
                "ACB وMCCB",
                "MCCB، وأحياناً MCB للمخارج الصغيرة",
                "MCB وRCBO",
              ],
              [
                "تيار القصر",
                "الأعلى في المبنى",
                "أقل، ويحدّه كابل التغذية",
                "الأقل",
              ],
              [
                "شكل الفصل الشائع",
                "Form 3b أو Form 4",
                "من Form 2 إلى Form 4 حسب المواصفات",
                "Form 1 أو Form 2",
              ],
              [
                "القياس",
                "عداد رئيسي وفق متطلبات الهيئة ومحلل طاقة",
                "عدادات فرعية لكل مستأجر أو نظام",
                "غالباً بدون عداد",
              ],
            ],
            note: "القيم وأشكال الفصل تحددها مواصفات المشروع والمخطط أحادي الخط.",
          },
        },
        {
          heading: "كيف تترابط اللوحات الثلاث: مثال توضيحي",
          paragraphs: [
            "هذا المثال يوضح التسلسل فقط وليس تصميماً. برج سكني فوق منصة مواقف سيارات قد يُوزَّع على النحو التالي:",
          ],
          bullets: [
            "المحول ← اللوحة الرئيسية في غرفة الجهد المنخفض بمستوى المنصة.",
            "مخارج اللوحة الرئيسية ← لوحة فرعية لكل مجموعة طوابق عبر مجرى قضبان صاعد أو كابلات في الشافت، ولوحة للمواقف، ولوحة ميكانيكية للمضخات والمراوح، ومخرج لمحطة التبريد أو لمركز التحكم بمحركاتها.",
            "كل لوحة طابق ← لوحة نهائية لكل شقة، ولوحة للخدمات العامة تغذي إنارة الممرات ومقابسها.",
            "أحمال السلامة والأحمال الأساسية ← لوحة طوارئ منفصلة تتغذى عبر لوحة ATS من المولد الاحتياطي.",
          ],
        },
        {
          heading: "لماذا تُختار كل لوحة بناءً على اللوحة التي فوقها",
          paragraphs: [
            "كل لوحة في هذه الشجرة تُختار مقابل اللوحة الأم. القاطع في الأعلى يحمي الكابل الذي يغذي اللوحة، وقضبان اللوحة وأجهزتها مصممة لتيار القصر الذي يمكن أن يصلها عبر هذا الكابل، وإعدادات القواطع منسّقة بحيث يفصل عطلٌ داخل شقة قاطعَ الشقة فقط لا الطابق كله.",
            "لهذا يهم المخطط أحادي الخط أكثر من أسماء اللوحات. فهو يبين القيم ومقاسات الكابلات بين اللوحات وتيار القصر عند كل نقطة، وهذا ما يحتاجه المورد لاختيار قضبان وقواطع وأغلفة تعمل معاً بشكل صحيح.",
          ],
        },
        {
          heading: "لوحات الطوارئ والأحمال الأساسية",
          paragraphs: [
            "معظم المباني في الإمارات التي لديها مولد احتياطي تضم شجرة ثانية أصغر: EMDB وESMDB وEDB، وقد تختلف التسميات. تحمل هذه اللوحات الأحمال التي يجب أن تستمر على المولد، مثل مضخات الحريق ومراوح شفط الدخان وإنارة الطوارئ ومصاعد الإخلاء وأنظمة تقنية المعلومات والأمن. وتحديد الأحمال التي توضع عليها يعود إلى تصميم الاستشاري ومتطلبات الجهة المختصة، لا إلى مورد اللوحات.",
            "يكون التحويل عادة في رأس هذه الشجرة، حيث ينقل مفتاح التحويل التلقائي لوحة الطوارئ الرئيسية بين تغذية الشبكة والمولد. وكثيراً ما تشترط المواصفات كابلات مقاومة للحريق ومسارات منفصلة لهذه الدوائر، وهذا يؤثر على مداخل الكابلات وألواح الجلندات في اللوحات.",
          ],
        },
        {
          heading: "التسمية في المخططات ولوحات البيانات",
          paragraphs: [
            "لا توجد تسمية موحدة، لذا راجع مفتاح المخطط دائماً. من الأنماط الشائعة:",
          ],
          bullets: [
            "MDB-01 وMDB-02: لوحات رئيسية، وغالباً لوحة لكل محول.",
            "SMDB-GF-01 وSMDB-MECH وSMDB-CP: لوحات فرعية حسب الطابق أو حسب النظام.",
            "DB-101 وDB-A-12، أو LP وPP: لوحات نهائية؛ بعض المخططات تستخدم LP للوحات الإنارة وPP للوحات القوى.",
            "EMDB وESMDB وEDB: ما يقابلها في نظام الطوارئ المغذى من المولد عبر مفتاح التحويل.",
            "MCC: مركز التحكم بالمحركات، يقع في مستوى اللوحة الفرعية لكنه يغذي المحركات عبر بادئات.",
          ],
        },
        {
          heading: "رمز واحد للوحة في كل المستندات",
          paragraphs: [
            "استخدم الرمز نفسه في المخطط أحادي الخط وجداول اللوحات وجدول الكابلات ولوحة البيانات على اللوحة. عندما تختلف الرموز بين المستندات تُسعَّر العروض على لوحة خاطئة، وتكثر الاستفسارات في الموقع أثناء التركيب والاختبار.",
          ],
        },
        {
          heading: "ما الذي يغيّر اللوحة المطلوبة",
          bullets: [
            "تيار القصر في موقع اللوحة بالكيلو أمبير لمدة ثانية واحدة، فهو يحدد قيمة القضبان وقدرة القطع لكل جهاز.",
            "عدد المخارج وقيمها، والمخارج الاحتياطية أو المساحة المطلوبة للأحمال المستقبلية.",
            "شكل الفصل الداخلي الذي يحدد ما يبقى مكهرباً أثناء الصيانة؛ اقرأ [شرح أشكال الفصل الداخلي](/news/forms-of-separation-explained).",
            "القياس والمراقبة: عدادات الهيئة والعدادات الفرعية والإشارات إلى نظام إدارة المبنى.",
            "درجة الحماية IP والموقع: غرفة جهد منخفض داخلية أو غرفة معدات أو مواقف أو كشك خارجي.",
            "دخول الكابلات من الأعلى أو الأسفل، وهل تسمح الغرفة بالوصول من الأمام فقط أم من الخلف أيضاً.",
          ],
          paragraphs: [
            "هذه المدخلات تغيّر اللوحة أكثر مما يغيّرها اسمها، فحدّدها قبل طلب الأسعار. وإن لم تكتمل المواصفات بعد، يأخذك [منشئ طلب عرض سعر اللوحة](/tools/panel-rfq-builder) عبر الخيارات الأساسية خطوة بخطوة.",
          ],
        },
      ],
      rfq: {
        heading: "ما نحتاجه لتسعير لوحات MDB أو SMDB أو DB",
        items: [
          "المخطط أحادي الخط برموز اللوحات وقيمها",
          "جداول اللوحات بالمخارج وقيم القواطع",
          "تيار القصر وشكل الفصل ودرجة الحماية IP من المواصفات",
          "العلامات التجارية المعتمدة ومتطلبات القياس أو نظام إدارة المبنى",
          "الكميات وموقع التسليم في الإمارات والتاريخ المطلوب",
        ],
      },
      faqs: [
        {
          q: "هل لوحة SMDB مجرد لوحة رئيسية أصغر؟",
          a: "قد يتشابه البناء، لكن الوظيفة مختلفة: تتغذى اللوحة الفرعية من اللوحة الرئيسية لا من المحول، فيكون تيار القصر عندها وقاطعها الرئيسي أقل. ومع ذلك يُتحقق من قضبانها وأجهزتها مقابل تيار القصر الذي يصلها عبر كابل التغذية.",
        },
        {
          q: "هل يمكن الاستغناء عن مستوى SMDB في مبنى صغير؟",
          a: "نعم. الفيلا أو المحل الصغير يتغذى غالباً من لوحة رئيسية أو لوحة عدادات إلى اللوحات النهائية مباشرة. تظهر المستويات الإضافية عندما يضم المبنى طوابق أو أنظمة أو مستأجرين يجب الفصل بينهم.",
        },
        {
          q: "ما الفرق بين لوحة DB ووحدة المستهلك؟",
          a: "تؤديان الوظيفة نفسها. وحدة المستهلك مصطلح بريطاني للوحة المنزلية الصغيرة، أما في مخططات الإمارات فستجد غالباً DB لأي لوحة نهائية، سكنية كانت أو تجارية.",
        },
        {
          q: "هل تحتاج كل لوحة رئيسية إلى قاطع ACB؟",
          a: "معظم اللوحات الرئيسية المغذاة من محول توزيع تستخدم قاطع ACB بسبب قيم التيار وتيار القصر الكبيرة. التغذيات الأصغر قد تستخدم قاطع MCCB، والمخطط أحادي الخط من الاستشاري هو الذي يحدد.",
        },
        {
          q: "أين تقع لوحة MCC في هذا التسلسل؟",
          a: "في مستوى اللوحة الفرعية نفسه: تتغذى من اللوحة الرئيسية، لكنها تغذي المحركات عبر بادئات أو محولات سرعة بدلاً من تغذية لوحات التوزيع النهائية.",
        },
      ],
    },
  },
};
