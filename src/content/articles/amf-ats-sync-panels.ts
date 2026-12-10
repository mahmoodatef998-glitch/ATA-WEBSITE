import type { Article } from "../types";

export const amfAtsSync: Article = {
  slug: "amf-vs-ats-vs-synchronizing-panels",
  published: "2026-12-21",
  art: "sync",
  related: [
    "/switchgear/amf-panels",
    "/switchgear/ats-panels",
    "/switchgear/synchronizing-panels",
    "/generators",
    "/news/ats-panel-sizing-for-generators",
  ],
  content: {
    en: {
      meta: {
        title: "AMF vs ATS vs Synchronizing Panels: Which Does Your Site Need?",
        description:
          "What an ATS, an AMF panel and a synchronizing panel each do, how they work with a generator, and which fits a villa, a tower, a factory or a data centre.",
      },
      navLabel: "AMF vs ATS vs synchronizing panels",
      h1: "AMF vs ATS vs synchronizing panels: which one does your site need?",
      intro:
        "An ATS switches the load between mains and generator; an AMF panel also starts and stops the generator when the mains fails and returns; a synchronizing panel runs two or more generators in parallel on one busbar. One standby set usually needs AMF control with an ATS; several sets sharing a load need synchronizing.",
      summary: "What each panel does, how they combine, and which fits your site.",
      sections: [
        {
          heading: "Three panels, three jobs",
          bullets: [
            "ATS (automatic transfer switch) panel: moves the load from one source to another. It watches both supplies and operates a changeover device, usually two interlocked breakers or a transfer switching unit.",
            "AMF (auto mains failure) panel: the logic that runs a standby generator. It detects a mains failure, starts the set, waits for stable voltage and frequency, transfers the load, and on mains return transfers back and stops the set after a cool-down.",
            "Synchronizing panel: brings two or more generators, and sometimes the mains, onto a common busbar at the same voltage, frequency and phase angle, then shares the load between them.",
          ],
          outro: [
            "In UAE enquiries the names overlap. \"AMF panel\" often means generator control and changeover in one enclosure, while \"ATS panel\" may mean only the changeover. Say what you expect each panel to contain, and the quotation will match.",
          ],
        },
        {
          heading: "How an AMF sequence runs",
          paragraphs: [
            "When the mains fails, the AMF controller waits a short, adjustable delay so that a brief dip does not start the set. It then sends the start signal, watches the engine come up to speed and the alternator to voltage, and only then tells the changeover device to transfer the load to the generator.",
            "When the mains comes back, the controller waits again until the supply has been stable for a set time, transfers the load back, and lets the engine run unloaded to cool before it stops. Every delay is adjustable and is set during commissioning to suit the loads and the generator.",
            "Much of this logic can sit in the controller fitted on the generator set itself. In that case the separate panel holds the changeover devices, metering and the wiring between controller and breakers. Decide early where the controller lives, so it is neither duplicated nor missing.",
          ],
        },
        {
          heading: "What sits inside an ATS panel",
          paragraphs: [
            "The changeover itself is either two mechanically and electrically interlocked circuit breakers or contactors, or a transfer switching equipment unit built to IEC 60947-6-1. The panel adds the controller or relays that sense both supplies, indication, metering and, where required, a manual bypass for maintenance.",
            "Most transfers are open transition: the load is disconnected from one source before it is connected to the other, with a short break. A closed transition overlaps the two sources for a moment so the load sees no break, which means the generator briefly runs in parallel with the mains. That needs a suitable controller and the utility's acceptance, so it is never assumed.",
            "Whether the changeover switches the neutral (four-pole) or not (three-pole) depends on the earthing arrangement of the installation and the generator. The designer decides it; state it in the enquiry. For sizing the changeover against the generator rating, see the [ATS sizing guide](/news/ats-panel-sizing-for-generators).",
          ],
        },
        {
          heading: "When you need a synchronizing panel",
          bullets: [
            "The load is larger than one generator, or it grows in stages and sets are added over time.",
            "Redundancy matters: with N+1 sets, one can fail or be serviced while the others carry the load.",
            "Efficiency matters: at light load some sets stop and restart automatically as the load rises (load-dependent start and stop).",
            "Critical sites such as data centres, hospitals and some factories, where the consultant specifies parallel operation.",
          ],
          outro: [
            "A synchronizing panel includes, for each set, a breaker, protection (including reverse power), and a controller that matches voltage, frequency and phase before closing and then shares active and reactive load. Our [synchronizing panels page](/switchgear/synchronizing-panels) lists what to send for a quotation.",
          ],
        },
        {
          heading: "Which one fits your site",
          table: {
            caption: "Typical choices by site (the design and specification decide)",
            head: ["Site", "Typical arrangement", "Why"],
            rows: [
              ["Villa or small building with one standby set", "AMF control and ATS, often in one panel", "One set, one changeover, automatic start and stop"],
              ["Tower with life-safety loads", "AMF control with ATS units per load group", "Essential loads switch separately from normal loads"],
              ["Factory with a large or growing load", "Synchronizing panel for two or more sets", "Capacity added in steps, sets share the load"],
              ["Data centre or hospital", "Synchronizing panel with N+1 sets and ATS units downstream", "Redundancy and maintenance without losing supply"],
              ["Site with no mains (prime power)", "Synchronizing panel or single-set controller, no mains ATS", "Generators are the only source"],
            ],
            note: "These are patterns seen in specifications, not rules. Parallel operation with the utility supply always needs the utility's agreement.",
          },
        },
        {
          heading: "Mistakes that cause problems at commissioning",
          bullets: [
            "No clear split between the generator's own controller and the panel, so start signals, alarms and breaker controls are wired twice or not at all.",
            "A changeover rated for the generator's current but not for the prospective fault current at the board.",
            "Three-pole versus four-pole changeover left undecided until the cables are terminated.",
            "Synchronized sets of different makes or sizes without confirming the controllers can share load between them.",
            "No space or cable entry planned for the generator's control cables, which arrive last.",
          ],
        },
        {
          heading: "Standards worth naming",
          paragraphs: [
            "Assemblies such as ATS, AMF and synchronizing panels are built and verified to IEC 61439-1 and IEC 61439-2. Transfer switching equipment is covered by IEC 60947-6-1. Generating sets and their controlgear are covered by the ISO 8528 series. Naming the ones your project follows in the enquiry keeps quotations comparable.",
            "We handle the design, supply and integration of these panels with generator sets from the makes on our [generators page](/generators), and coordinate the interface with the set's own controller.",
          ],
        },
      ],
      rfq: {
        heading: "Send this with an AMF, ATS or synchronizing panel enquiry",
        items: [
          "Single-line diagram showing sources, changeovers and essential load groups",
          "Generator ratings (kVA, voltage) and the controller fitted on each set, if known",
          "Changeover type (breakers, contactors or transfer switch), three-pole or four-pole, and transition type",
          "Fault level at the panel and the earthing arrangement",
          "For synchronizing: number of sets, N+1 or not, load-dependent start/stop, and whether the mains is paralleled",
        ],
      },
      faqs: [
        {
          q: "Is an AMF panel the same as an ATS panel?",
          a: "Not exactly. An ATS panel switches the load between two sources. An AMF panel adds the logic that starts and stops the generator on mains failure and return. In practice the two are often built into one panel.",
        },
        {
          q: "Can one ATS serve two generators?",
          a: "Yes, if the two generators are first synchronized onto a common busbar; the ATS then sees that busbar as a single source. Two unsynchronized generators cannot simply be connected together.",
        },
        {
          q: "Does the generator's own controller replace the AMF panel?",
          a: "It can replace the AMF logic. You still need the changeover devices, their control wiring and usually metering in a panel. Decide where each function sits before ordering.",
        },
        {
          q: "Do I need the utility's approval for synchronizing?",
          a: "For generators running in parallel with each other only, it is a design matter. For any parallel operation with the mains, including closed-transition transfers, the utility's agreement is needed.",
        },
        {
          q: "What do you need to quote a synchronizing panel?",
          a: "The single-line diagram, the number and rating of the sets, their controllers, the fault level and how the load should be shared. The panel RFQ builder and the quote form both accept drawings.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحة AMF أم ATS أم لوحة تزامن: أيها يحتاجه موقعك؟",
        description:
          "ما وظيفة لوحة ATS ولوحة AMF ولوحة تزامن المولدات، وكيف تعمل مع المولد، وأيها يناسب الفيلا والبرج والمصنع ومركز البيانات، وماذا ترسل لطلب عرض السعر.",
      },
      navLabel: "AMF أم ATS أم لوحة تزامن",
      h1: "لوحة AMF أم ATS أم لوحة تزامن: أيها يحتاجه موقعك؟",
      intro:
        "لوحة ATS تنقل الحمل بين الكهرباء العامة والمولد، ولوحة AMF تشغّل المولد وتوقفه أيضاً عند انقطاع الكهرباء وعودتها، ولوحة التزامن تشغّل مولدين أو أكثر على التوازي على قضبان واحدة. المولد الاحتياطي الواحد يحتاج عادة إلى تحكم AMF مع ATS، والمولدات المتعددة التي تتقاسم الحمل تحتاج إلى تزامن.",
      summary: "وظيفة كل لوحة، وكيف تعمل معاً، وأيها يناسب موقعك.",
      sections: [
        {
          heading: "ثلاث لوحات وثلاث وظائف",
          bullets: [
            "لوحة ATS أي مفتاح التحويل التلقائي: تنقل الحمل من مصدر إلى آخر. تراقب المصدرين وتشغّل جهاز التحويل، وهو عادة قاطعان متشابكان أو وحدة تحويل جاهزة.",
            "لوحة AMF أي التشغيل التلقائي عند انقطاع الكهرباء: المنطق الذي يدير المولد الاحتياطي. تكتشف الانقطاع وتشغّل المولد وتنتظر استقرار الجهد والتردد ثم تنقل الحمل، وعند عودة الكهرباء تعيد الحمل وتوقف المولد بعد فترة تبريد.",
            "لوحة التزامن: تجمع مولدين أو أكثر، وأحياناً الكهرباء العامة، على قضبان مشتركة بالجهد والتردد وزاوية الطور نفسها، ثم توزّع الحمل بينها.",
          ],
          outro: [
            "في طلبات الأسعار بالإمارات تتداخل الأسماء. عبارة \"لوحة AMF\" تعني غالباً التحكم بالمولد مع التحويل في صندوق واحد، بينما قد تعني \"لوحة ATS\" التحويل فقط. اكتب ما تتوقع أن تحتويه كل لوحة ليأتي العرض مطابقاً.",
          ],
        },
        {
          heading: "كيف يعمل تسلسل AMF",
          paragraphs: [
            "عند انقطاع الكهرباء ينتظر متحكم AMF مهلة قصيرة قابلة للضبط حتى لا يبدأ المولد مع كل انخفاض عابر. ثم يرسل أمر التشغيل ويراقب وصول المحرك إلى سرعته والمولد إلى جهده، وبعدها فقط يأمر جهاز التحويل بنقل الحمل إلى المولد.",
            "عند عودة الكهرباء ينتظر المتحكم مرة أخرى حتى تستقر لفترة محددة، ثم يعيد الحمل إليها ويترك المحرك يعمل دون حمل ليبرد قبل أن يتوقف. كل هذه المهل قابلة للضبط، وتُضبط أثناء التشغيل التجريبي بما يناسب الأحمال والمولد.",
            "كثير من هذا المنطق قد يكون في المتحكم المركّب على المولد نفسه. في هذه الحالة تحتوي اللوحة المنفصلة على أجهزة التحويل والقياس والأسلاك بين المتحكم والقواطع. حدّد مبكراً مكان المتحكم حتى لا يتكرر أو يُنسى.",
          ],
        },
        {
          heading: "ماذا تحتوي لوحة ATS",
          paragraphs: [
            "جهاز التحويل نفسه إما قاطعان أو كونتاكتوران متشابكان ميكانيكياً وكهربائياً، أو وحدة تحويل مصنوعة وفق IEC 60947-6-1. وتضيف اللوحة المتحكم أو المرحّلات التي تراقب المصدرين، والإشارات والقياس، وعند الحاجة مسار تجاوز يدوي للصيانة.",
            "معظم عمليات التحويل مفتوحة: يُفصل الحمل عن مصدر قبل وصله بالآخر، مع انقطاع قصير. أما التحويل المغلق فيجمع المصدرين لحظة واحدة فلا يرى الحمل أي انقطاع، وهذا يعني أن المولد يعمل لحظياً على التوازي مع الكهرباء العامة، فيحتاج إلى متحكم مناسب وموافقة شركة الكهرباء، ولذلك لا يُفترض أبداً.",
            "هل يفصل جهاز التحويل الخط المحايد (أربعة أقطاب) أم لا (ثلاثة أقطاب)؟ هذا يعتمد على نظام التأريض في المنشأة وفي المولد، ويقرره المصمم، فاذكره في الطلب. ولاختيار سعة جهاز التحويل مقابل قدرة المولد راجع [دليل تحديد مقاس لوحة ATS](/news/ats-panel-sizing-for-generators).",
          ],
        },
        {
          heading: "متى تحتاج إلى لوحة تزامن",
          bullets: [
            "عندما يكون الحمل أكبر من مولد واحد، أو ينمو على مراحل وتُضاف المولدات مع الوقت.",
            "عندما تهم الاعتمادية: مع ترتيب N+1 يمكن أن يتعطل مولد أو يدخل الصيانة وتحمل البقية الحمل.",
            "عندما تهم الكفاءة: في الأحمال الخفيفة تتوقف بعض المولدات وتعود تلقائياً مع ارتفاع الحمل.",
            "المواقع الحرجة مثل مراكز البيانات والمستشفيات وبعض المصانع، حيث يطلب الاستشاري التشغيل على التوازي.",
          ],
          outro: [
            "تحتوي لوحة التزامن لكل مولد على قاطع وحماية منها حماية القدرة العكسية، ومتحكم يطابق الجهد والتردد والطور قبل الإغلاق ثم يوزع الحمل الفعّال وغير الفعّال. تعرض [صفحة لوحات التزامن](/switchgear/synchronizing-panels) ما تحتاج إلى إرساله لعرض السعر.",
          ],
        },
        {
          heading: "أيها يناسب موقعك",
          table: {
            caption: "اختيارات شائعة حسب نوع الموقع، والتصميم والمواصفة هما الحكم",
            head: ["الموقع", "الترتيب الشائع", "السبب"],
            rows: [
              ["فيلا أو مبنى صغير بمولد احتياطي واحد", "تحكم AMF مع ATS، غالباً في لوحة واحدة", "مولد واحد وتحويل واحد وتشغيل وإيقاف تلقائي"],
              ["برج فيه أحمال سلامة الأرواح", "تحكم AMF مع وحدات ATS لكل مجموعة أحمال", "الأحمال الأساسية تتحول منفصلة عن الأحمال العادية"],
              ["مصنع بحمل كبير أو متزايد", "لوحة تزامن لمولدين أو أكثر", "إضافة السعة على مراحل وتقاسم الحمل"],
              ["مركز بيانات أو مستشفى", "لوحة تزامن بترتيب N+1 مع وحدات ATS بعدها", "اعتمادية وصيانة دون فقدان التغذية"],
              ["موقع دون كهرباء عامة (تشغيل أساسي)", "لوحة تزامن أو متحكم لمولد واحد، دون ATS للكهرباء العامة", "المولدات هي المصدر الوحيد"],
            ],
            note: "هذه أنماط متكررة في المواصفات وليست قواعد. التشغيل على التوازي مع الكهرباء العامة يحتاج دائماً إلى موافقة شركة الكهرباء.",
          },
        },
        {
          heading: "أخطاء تسبب مشاكل عند التشغيل التجريبي",
          bullets: [
            "عدم الفصل الواضح بين متحكم المولد واللوحة، فتُمدّد إشارات التشغيل والإنذارات وأوامر القواطع مرتين أو لا تُمدّد أبداً.",
            "جهاز تحويل مصنّف لتيار المولد لكن ليس لتيار القصر المتوقع عند اللوحة.",
            "ترك اختيار ثلاثة أقطاب أو أربعة دون قرار حتى توصيل الكابلات.",
            "مولدات متزامنة من علامات أو قدرات مختلفة دون التأكد من أن متحكماتها تستطيع تقاسم الحمل.",
            "عدم تخصيص مساحة ومداخل لكابلات التحكم القادمة من المولد، وهي آخر ما يصل إلى الموقع.",
          ],
        },
        {
          heading: "مواصفات يُستحسن ذكرها",
          paragraphs: [
            "تُصنع لوحات ATS وAMF والتزامن وتُتحقق وفق IEC 61439-1 وIEC 61439-2. وتغطي IEC 60947-6-1 معدات التحويل، وتغطي سلسلة ISO 8528 مجموعات التوليد وأجهزة تحكمها. ذكر ما يتبعه مشروعك منها في الطلب يجعل العروض قابلة للمقارنة.",
            "نتولى تصميم هذه اللوحات وتوريدها ودمجها مع المولدات من العلامات المذكورة في [صفحة المولدات](/generators)، وننسق الربط مع متحكم المولد نفسه.",
          ],
        },
      ],
      rfq: {
        heading: "أرسل هذه البيانات مع طلب لوحة AMF أو ATS أو تزامن",
        items: [
          "المخطط أحادي الخط موضحاً عليه المصادر وأجهزة التحويل ومجموعات الأحمال الأساسية",
          "قدرات المولدات بالكيلوفولت أمبير والجهد، والمتحكم المركّب على كل مولد إن كان معروفاً",
          "نوع التحويل (قواطع أو كونتاكتورات أو وحدة تحويل)، وثلاثة أقطاب أو أربعة، ونوع الانتقال",
          "مستوى تيار القصر عند اللوحة ونظام التأريض",
          "للتزامن: عدد المولدات، وهل الترتيب N+1، والتشغيل والإيقاف حسب الحمل، وهل يُربط مع الكهرباء العامة",
        ],
      },
      faqs: [
        {
          q: "هل لوحة AMF هي نفسها لوحة ATS؟",
          a: "ليس تماماً. لوحة ATS تنقل الحمل بين مصدرين، ولوحة AMF تضيف المنطق الذي يشغّل المولد ويوقفه عند انقطاع الكهرباء وعودتها. وفي الواقع تُجمعان غالباً في لوحة واحدة.",
        },
        {
          q: "هل يخدم جهاز ATS واحد مولدين؟",
          a: "نعم، إذا تزامن المولدان أولاً على قضبان مشتركة، فيرى جهاز ATS تلك القضبان مصدراً واحداً. لا يمكن ببساطة توصيل مولدين غير متزامنين معاً.",
        },
        {
          q: "هل يغني متحكم المولد عن لوحة AMF؟",
          a: "قد يغني عن منطق AMF، لكنك تحتاج مع ذلك إلى أجهزة التحويل وأسلاك تحكمها والقياس عادة داخل لوحة. حدّد مكان كل وظيفة قبل الطلب.",
        },
        {
          q: "هل أحتاج إلى موافقة شركة الكهرباء للتزامن؟",
          a: "تشغيل المولدات على التوازي فيما بينها فقط مسألة تصميم. أما أي تشغيل على التوازي مع الكهرباء العامة، بما في ذلك التحويل المغلق، فيحتاج إلى موافقة شركة الكهرباء.",
        },
        {
          q: "ماذا تحتاجون لتسعير لوحة تزامن؟",
          a: "المخطط أحادي الخط، وعدد المولدات وقدراتها، ومتحكماتها، ومستوى تيار القصر، وطريقة توزيع الحمل. منشئ طلب اللوحة ونموذج عرض السعر يقبلان رفع المخططات.",
        },
      ],
    },
  },
};
