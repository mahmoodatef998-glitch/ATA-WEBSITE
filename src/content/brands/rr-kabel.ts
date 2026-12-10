import type { TopicEntry } from "../types";

export const rrKabel: TopicEntry = {
  slug: "rr-kabel",
  art: "cable",
  brands: ["RR Kabel"],
  siblings: ["schneider-electric", "legrand", "cummins"],
  related: ["/cables", "/cables/lv-power-cables", "/cables/building-wires", "/cables/armoured-cables"],
  content: {
    en: {
      meta: {
        title: "RR Kabel Power Cables and Building Wires in the UAE",
        description:
          "ATA supplies RR Kabel LV power, armoured, control and flexible cables and building wires in the UAE, quoted from your cable schedule by size, cores and run.",
      },
      navLabel: "RR Kabel",
      h1: "RR Kabel Cables We Supply in the UAE",
      intro:
        "ATA supplies RR Kabel cables and wires for building, industrial and infrastructure projects, quoted from your cable schedule by type, size, cores and length, with the standard and construction of each line checked against your specification.",
      summary: "LV power, armoured, control, flexible cables and wires.",
      sections: [
        {
          heading: "RR Kabel cable types we work with",
          paragraphs: [
            "Cable schedules describe cables by construction rather than by product name: conductor, insulation, armour, sheath, cores and size, and the standard they must meet. We work the same way. Each line of your schedule is matched to an RR Kabel cable of that construction, and we confirm in the quotation that the offered cable is made to the standard named.",
          ],
          table: {
            caption: "Cable types and typical use",
            head: ["Cable type", "Typical construction", "Typical use"],
            rows: [
              ["Building wires", "Single-core copper, PVC or low-smoke insulation", "Lighting and small power in conduit and trunking"],
              ["LV power cables", "Copper or aluminium, XLPE insulation, PVC or LSZH sheath", "Feeders and sub-mains in trays and ducts"],
              ["Armoured cables", "XLPE insulation with steel wire or aluminium wire armour", "Buried runs and outdoor trays"],
              ["Control cables", "Multi-core, PVC or XLPE, screened or unscreened", "Starters, interlocks, control circuits"],
              ["Flexible cables", "Fine-stranded copper, rubber or PVC sheath", "Portable equipment and moving machinery"],
              ["Low-smoke and fire-performance cables", "LSZH sheath, fire-resistant constructions where specified", "Escape routes and life-safety circuits"],
            ],
            note: "Availability of each construction and standard is confirmed per line in the quotation.",
          },
        },
        {
          heading: "Matching the standard in your specification",
          paragraphs: [
            "UAE specifications refer to IEC and British standards for cables, for example IEC 60502-1 for LV power cables, BS 5467 or BS 6724 for armoured cables, and BS 6004 or BS 7211 for building wires. The standard sets the construction, the tests and the marking on the sheath. We check each line against the standard your specification names, and where a line asks for a fire-performance cable, we confirm the fire standard and rating before pricing it.",
          ],
        },
        {
          heading: "Quantities, drums and cut lengths",
          bullets: [
            "Quote by metre per cable type and size, with drum lengths stated where they affect the price.",
            "Larger sizes are usually supplied on standard drums; send run lengths if you need cuts.",
            "Drum schedules can be planned so each drum suits a run without wasteful joints.",
            "Deliveries can be phased to follow the cable-pulling programme.",
          ],
        },
        {
          heading: "Cables and panels together",
          paragraphs: [
            "Cable size problems often appear at the panel: a terminal too small for the delivered conductor, or a gland plate without room for an armoured cable. When we supply both RR Kabel cables and the panels they connect to, we check terminal sizes and gland plates against the cable schedule. Our cable size calculator gives a first estimate of size from load, length and installation method before the schedule is final.",
          ],
        },
        {
          heading: "Copper or aluminium",
          paragraphs: [
            "For large feeders, aluminium conductors can reduce cost and weight, but they need a larger size for the same current, compatible lugs and terminals, and careful termination. Where the specification allows either, we can price both so the contractor can compare the full cost, including terminations, before choosing.",
          ],
        },
        {
          heading: "Documents for submittals",
          paragraphs: [
            "For cable submittals we provide the manufacturer's datasheets for each cable type offered and confirm at quotation which further manufacturer documents, such as test reports, are available for the order. Tell us early if the consultant needs a particular document list.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an RR Kabel quotation",
        items: [
          "Cable schedule with type, size, cores and length per line",
          "Standards and fire-performance requirements from the specification",
          "Run lengths if cut lengths are needed",
          "Delivery phases or pulling programme",
          "Panel schedules, if we also supply the panels",
        ],
      },
      faqs: [
        { q: "Can you quote RR Kabel cables from our cable schedule?", a: "Yes. We quote line by line by type, size, cores and length, and confirm the standard and construction of each line." },
        { q: "Do you supply RR Kabel armoured cables?", a: "Yes, in the constructions and standards your specification names, confirmed per line in the quotation." },
        { q: "Can you supply cut lengths instead of full drums?", a: "Send the run lengths; we plan drums and cuts to suit the runs and state the drum arrangement in the quotation." },
        { q: "Can you check that the cables fit the panel terminals?", a: "Yes, when we supply both. We compare the cable schedule with the terminal sizes and gland plates of each panel." },
      ],
    },
    ar: {
      meta: {
        title: "كابلات القدرة وأسلاك المباني من RR Kabel في الإمارات",
        description:
          "تورّد ATA كابلات RR Kabel للجهد المنخفض والمسلحة والتحكم والمرنة وأسلاك المباني في الإمارات، مسعّرة من جدول الكابلات حسب المقاس وعدد الأقطاب والطول.",
      },
      navLabel: "RR Kabel",
      h1: "كابلات RR Kabel التي نوردها في الإمارات",
      intro:
        "تورّد ATA كابلات وأسلاك RR Kabel لمشاريع المباني والمنشآت الصناعية والبنية التحتية، مسعّرة من جدول الكابلات لديك حسب النوع والمقاس وعدد الأقطاب والطول، مع مراجعة المعيار والتركيب لكل بند مقابل المواصفات.",
      summary: "كابلات الجهد المنخفض والمسلحة والتحكم والمرنة والأسلاك.",
      sections: [
        {
          heading: "أنواع كابلات RR Kabel التي نعمل بها",
          paragraphs: [
            "تصف جداول الكابلات الكابل حسب تركيبه لا حسب اسمه التجاري: الموصل والعزل والتسليح والغلاف وعدد الأقطاب والمقاس، والمعيار الذي يجب أن يطابقه. ونعمل بالطريقة نفسها؛ إذ نطابق كل بند في جدولك مع كابل RR Kabel بالتركيب نفسه، ونؤكد في عرض السعر أن الكابل المقدم مصنوع وفق المعيار المذكور.",
          ],
          table: {
            caption: "أنواع الكابلات واستخداماتها المعتادة",
            head: ["نوع الكابل", "التركيب المعتاد", "الاستخدام المعتاد"],
            rows: [
              ["أسلاك المباني", "نحاس أحادي القلب بعزل PVC أو عزل منخفض الدخان", "الإنارة والمقابس داخل المواسير والمجاري"],
              ["كابلات الجهد المنخفض", "نحاس أو ألمنيوم بعزل XLPE وغلاف PVC أو LSZH", "المغذيات واللوحات الفرعية في الحوامل والمجاري"],
              ["الكابلات المسلحة", "عزل XLPE مع تسليح بأسلاك فولاذية أو ألمنيوم", "المسارات المدفونة والحوامل الخارجية"],
              ["كابلات التحكم", "متعددة الأقطاب بعزل PVC أو XLPE مغلفة أو غير مغلفة", "البادئات والتعشيقات ودوائر التحكم"],
              ["الكابلات المرنة", "نحاس بأسلاك دقيقة وغلاف مطاطي أو PVC", "المعدات المتنقلة والآلات المتحركة"],
              ["الكابلات منخفضة الدخان والمقاومة للحريق", "غلاف LSZH وتركيبات مقاومة للحريق عند تحديدها", "مسارات الهروب ودوائر السلامة"],
            ],
            note: "يُؤكَّد توفر كل تركيب ومعيار لكل بند في عرض السعر.",
          },
        },
        {
          heading: "مطابقة المعيار المذكور في مواصفاتك",
          paragraphs: [
            "تشير المواصفات في الإمارات إلى معايير IEC والمعايير البريطانية للكابلات، مثل IEC 60502-1 لكابلات الجهد المنخفض، وBS 5467 أو BS 6724 للكابلات المسلحة، وBS 6004 أو BS 7211 لأسلاك المباني. ويحدد المعيار التركيب والاختبارات والكتابة على الغلاف. ونراجع كل بند مقابل المعيار الذي تذكره مواصفاتك، وعندما يطلب بند ما كابلاً بأداء محدد في الحريق، نؤكد معيار الحريق وتصنيفه قبل تسعيره.",
          ],
        },
        {
          heading: "الكميات والبكرات والأطوال المقطوعة",
          bullets: [
            "التسعير بالمتر لكل نوع ومقاس، مع ذكر أطوال البكرات عندما تؤثر في السعر.",
            "تُورّد المقاسات الكبيرة عادةً على بكرات قياسية؛ أرسل أطوال المسارات إذا احتجت إلى أطوال مقطوعة.",
            "يمكن تخطيط البكرات لتناسب كل بكرة مساراً كاملاً دون وصلات مهدرة.",
            "يمكن تقسيم التوريد ليتبع برنامج سحب الكابلات في الموقع.",
          ],
        },
        {
          heading: "الكابلات واللوحات معاً",
          paragraphs: [
            "كثيراً ما تظهر مشكلات مقاس الكابل عند اللوحة: طرف توصيل أصغر من الموصل المورد، أو لوح تثبيت لا يتسع لكابل مسلح. وعندما نورّد كابلات RR Kabel واللوحات التي تتصل بها معاً، نراجع مقاسات أطراف التوصيل وألواح التثبيت مقابل جدول الكابلات. وتعطي حاسبة مقاس الكابل لدينا تقديراً أولياً للمقاس من الحمل والطول وطريقة التركيب قبل اعتماد الجدول النهائي.",
          ],
        },
        {
          heading: "النحاس أو الألمنيوم",
          paragraphs: [
            "في المغذيات الكبيرة قد تقلل موصلات الألمنيوم التكلفة والوزن، لكنها تحتاج إلى مقاس أكبر للتيار نفسه، وأطراف وكوابس متوافقة، وعناية في التوصيل. وعندما تسمح المواصفات بالخيارين، يمكننا تسعيرهما ليقارن المقاول التكلفة الكاملة، بما فيها التوصيلات، قبل الاختيار. ونذكر في عرض السعر المقاس المكافئ لكل خيار حتى تكون المقارنة عادلة.",
          ],
        },
        {
          heading: "المستندات لملفات الاعتماد",
          paragraphs: [
            "لاعتماد الكابلات نقدم النشرات الفنية من الشركة المصنّعة لكل نوع كابل مقدم، ونؤكد في عرض السعر المستندات الإضافية المتاحة للطلب مثل تقارير الاختبار. أخبرنا مبكراً إذا كان الاستشاري يحتاج إلى قائمة مستندات محددة، لنجهزها مع عرض السعر.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير كابلات RR Kabel",
        items: [
          "جدول الكابلات مع النوع والمقاس وعدد الأقطاب والطول لكل بند",
          "المعايير ومتطلبات الأداء في الحريق من المواصفات",
          "أطوال المسارات إذا احتجت إلى أطوال مقطوعة",
          "مراحل التوريد أو برنامج سحب الكابلات",
          "جداول اللوحات إذا كنا نورّد اللوحات أيضاً",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تسعير كابلات RR Kabel من جدول الكابلات لدينا؟", a: "نعم. نسعّر بنداً بنداً حسب النوع والمقاس وعدد الأقطاب والطول، ونؤكد المعيار والتركيب لكل بند." },
        { q: "هل توردون كابلات RR Kabel المسلحة؟", a: "نعم، بالتركيبات والمعايير التي تذكرها مواصفاتك، مع تأكيد كل بند في عرض السعر." },
        { q: "هل يمكنكم توريد أطوال مقطوعة بدلاً من بكرات كاملة؟", a: "أرسل أطوال المسارات، ونخطط البكرات والقطع لتناسب المسارات ونذكر ترتيب البكرات في عرض السعر." },
        { q: "هل يمكنكم التحقق من ملاءمة الكابلات لأطراف توصيل اللوحات؟", a: "نعم، عندما نورّد الاثنين. نقارن جدول الكابلات بمقاسات أطراف التوصيل وألواح التثبيت في كل لوحة." },
      ],
    },
  },
};
