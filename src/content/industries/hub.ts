import type { Hub } from "../types";

export const industriesHub: Hub = {
  path: "/industries",
  art: "building",
  content: {
    en: {
      meta: {
        title: "Industries We Serve: Switchgear and Cables by Sector",
        description:
          "How ATA supplies switchgear, panels, generators and cables for UAE contractors, towers, factories, hospitals, data centres, hotels, oil & gas and solar.",
      },
      navLabel: "Industries",
      h1: "Switchgear, Panels and Cables by Industry",
      intro:
        "Every sector loads a power system differently. A hospital cares most about the changeover to standby power, a factory about motor starting, a data centre about dual feeds and harmonics. This section explains what each industry typically needs from LV switchgear and cables, and what to send us to get it quoted correctly.",
      summary: "What each sector needs from switchgear, generators and cables.",
      sections: [
        {
          heading: "How needs differ by sector",
          paragraphs: [
            "The table is a starting point, not a design. It shows the loads that shape the electrical system in each sector, the panels that usually carry the most risk in the BOQ, and the cable types that most often need attention.",
          ],
          table: {
            caption: "Typical priorities by industry",
            head: ["Industry", "Loads that shape the design", "Panels to watch", "Cables to watch"],
            rows: [
              ["MEP & electrical contractors", "Whatever the consultant designed", "MDB, SMDB, DB schedules", "LV power, armoured, building wires"],
              ["Residential & commercial towers", "Lifts, pumps, chillers, tenant DBs", "MDB, SMDB per floor, ATS for life safety", "Fire-resistant, LSZH, building wires"],
              ["Factories & industrial plants", "Motors, process lines, compressors", "MCC, VFD and control panels, APFC", "Armoured, flexible, control"],
              ["Hospitals & healthcare", "Life-safety and critical care loads", "ATS, AMF, synchronizing", "Fire-resistant, LSZH"],
              ["Data centres & telecom", "UPS, cooling, dual A/B feeds", "MDB, ATS, APFC with detuning", "LV power, LSZH, control"],
              ["Hotels & hospitality", "Kitchens, laundries, HVAC, guest rooms", "SMDB, DB, ATS, generator panels", "LSZH, building wires, flexible"],
              ["Oil & gas support facilities", "Workshops, camps, utilities", "MDB, MCC, control panels", "Armoured, control and instrumentation"],
              ["Solar & EPC contractors", "PV inverters, export to the grid", "AC combiner and LV interconnection boards", "Armoured, LV power, DC solar cable"],
            ],
            note: "Indicative. The project specification and the consultant's design decide the scope.",
          },
        },
        {
          heading: "What stays the same everywhere",
          paragraphs: [
            "Whatever the sector, a good LV package starts with three numbers: the transformer or generator rating feeding the system, the prospective short-circuit current at each board, and the ambient temperature the equipment will see. Breaking capacity, busbar ratings and cable sizes all follow from them. If the BOQ does not state them, we ask before we quote, because a cheaper offer built on a guessed fault level is not a saving.",
            "The second constant is coordination between the panels in a chain. The MDB, the SMDBs below it and the final DBs should be selected so that a fault trips the nearest breaker, not the whole building. Keeping each chain within one manufacturer's tested selectivity tables is the simplest way to achieve that.",
          ],
        },
        {
          heading: "How we work with each sector",
          bullets: [
            "We quote from your BOQ, SLD or panel schedule and flag gaps before pricing, not after.",
            "We price the brand the specification names and, where it helps, an approved equivalent side by side.",
            "Lead times are stated per line on the quotation, so long-lead items can be ordered first.",
            "Panels, cables, generators and loose components can be quoted together, so one supplier owns the interfaces.",
          ],
        },
        {
          heading: "Find your sector",
          paragraphs: [
            "Each sector page covers the loads that shape the design, the panels and cables it usually needs, the BOQ mistakes we see most, and what to send for an accurate quotation. If your project mixes sectors, such as a tower with a hotel and retail podium, start with the sector that carries the critical loads and send the full BOQ so we can review it as one system. If your sector is not listed, send a short description of the loads and the specification and we will tell you what we need to price it.",
          ],
        },
      ],
      faqs: [
        { q: "Do you only work with large projects?", a: "No. We quote single panels, small cable orders and spares as well as full building packages. Send what you have and we will tell you what else we need." },
        { q: "Can you work to a consultant's approved-brand list?", a: "Yes. Tell us the approved list and we quote within it. If an item is on long lead time, we offer an approved alternative for the consultant to accept." },
        { q: "Which sectors need fire-resistant cables?", a: "Any building with life-safety circuits: fire alarm, emergency lighting, smoke extract and firefighting lifts. Towers, hospitals and hotels are the most common. The fire safety specification sets the cable standard." },
        { q: "Do you supply outside the UAE?", a: "We supply projects across the UAE. Export to other markets is confirmed case by case; ask us about your project." },
      ],
    },
    ar: {
      meta: {
        title: "القطاعات التي نخدمها: لوحات كهربائية وكابلات حسب القطاع",
        description:
          "كيف تورّد ATA اللوحات الكهربائية والمولدات والكابلات للمقاولين والأبراج والمصانع والمستشفيات ومراكز البيانات والفنادق ومنشآت النفط والغاز والطاقة الشمسية.",
      },
      navLabel: "القطاعات",
      h1: "اللوحات الكهربائية والكابلات حسب القطاع",
      intro:
        "كل قطاع يحمّل منظومة الكهرباء بطريقة مختلفة؛ فالمستشفى يهمه أولاً التحويل إلى الطاقة الاحتياطية، والمصنع يهمه بدء تشغيل المحركات، ومركز البيانات تهمه التغذية المزدوجة والتوافقيات. يشرح هذا القسم ما يحتاجه كل قطاع عادةً من لوحات الجهد المنخفض والكابلات، وما الذي ترسله إلينا ليُسعَّر بشكل صحيح.",
      summary: "ما يحتاجه كل قطاع من اللوحات والمولدات والكابلات.",
      sections: [
        {
          heading: "كيف تختلف الاحتياجات حسب القطاع",
          paragraphs: [
            "الجدول نقطة بداية وليس تصميماً. يوضح الأحمال التي تشكّل المنظومة الكهربائية في كل قطاع، واللوحات التي تحمل عادةً أكبر قدر من المخاطر في جدول الكميات، وأنواع الكابلات التي تحتاج اهتماماً أكبر في الغالب.",
          ],
          table: {
            caption: "الأولويات المعتادة حسب القطاع",
            head: ["القطاع", "الأحمال التي تشكّل التصميم", "لوحات تحتاج انتباهاً", "كابلات تحتاج انتباهاً"],
            rows: [
              ["مقاولو الأعمال الكهروميكانيكية", "ما صممه الاستشاري", "جداول لوحات MDB وSMDB وDB", "كابلات الجهد المنخفض والمسلحة وأسلاك المباني"],
              ["الأبراج السكنية والتجارية", "المصاعد والمضخات والمبردات ولوحات المستأجرين", "MDB وSMDB لكل طابق وATS لأحمال السلامة", "المقاومة للحريق وLSZH وأسلاك المباني"],
              ["المصانع والمنشآت الصناعية", "المحركات وخطوط الإنتاج والضواغط", "MCC ولوحات VFD والتحكم وتحسين معامل القدرة", "المسلحة والمرنة وكابلات التحكم"],
              ["المستشفيات والرعاية الصحية", "أحمال السلامة والرعاية الحرجة", "ATS وAMF والتزامن", "المقاومة للحريق وLSZH"],
              ["مراكز البيانات والاتصالات", "أنظمة UPS والتبريد والتغذية المزدوجة A/B", "MDB وATS ومكثفات مع ملفات خانقة", "الجهد المنخفض وLSZH والتحكم"],
              ["الفنادق والضيافة", "المطابخ والمغاسل والتكييف وغرف النزلاء", "SMDB وDB وATS ولوحات المولدات", "LSZH وأسلاك المباني والمرنة"],
              ["منشآت دعم النفط والغاز", "الورش والسكن والمرافق", "MDB وMCC ولوحات التحكم", "المسلحة وكابلات التحكم والقياس"],
              ["الطاقة الشمسية ومقاولو EPC", "العواكس وتصدير الطاقة إلى الشبكة", "لوحات تجميع التيار المتردد ولوحات الربط", "المسلحة والجهد المنخفض وكابلات الطاقة الشمسية المستمرة"],
            ],
            note: "استرشادي. مواصفات المشروع وتصميم الاستشاري هما ما يحدد النطاق.",
          },
        },
        {
          heading: "ما يبقى ثابتاً في كل القطاعات",
          paragraphs: [
            "أياً كان القطاع، تبدأ حزمة الجهد المنخفض الجيدة بثلاثة أرقام: قدرة المحول أو المولد الذي يغذي المنظومة، وتيار القصر المتوقع عند كل لوحة، ودرجة الحرارة المحيطة التي ستعمل فيها المعدات. ومن هذه الأرقام تُشتق سعة القطع وقيم قضبان التوزيع ومقاسات الكابلات. وإذا لم يذكرها جدول الكميات نسأل عنها قبل التسعير، لأن العرض الأرخص المبني على مستوى عطل مُخمَّن ليس توفيراً حقيقياً.",
            "والثابت الثاني هو التنسيق بين اللوحات في السلسلة الواحدة؛ إذ يجب اختيار لوحة MDB واللوحات الفرعية تحتها ولوحات التوزيع النهائية بحيث يفصل العطلَ أقربُ قاطع إليه وليس المبنى كله. وأبسط طريقة لتحقيق ذلك أن تبقى كل سلسلة ضمن جداول الانتقائية المختبرة لدى شركة مصنّعة واحدة.",
          ],
        },
        {
          heading: "كيف نعمل مع كل قطاع",
          bullets: [
            "نسعّر من جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات، وننبّه إلى النواقص قبل التسعير لا بعده.",
            "نسعّر العلامة التي تحددها المواصفات، ونضع بجانبها بديلاً معتمداً مكافئاً عندما يفيد ذلك.",
            "تُذكر مدة التوريد لكل بند في عرض السعر، لتُطلب البنود طويلة التوريد أولاً.",
            "يمكن تسعير اللوحات والكابلات والمولدات والمكونات المنفصلة معاً، ليتحمل مورد واحد مسؤولية نقاط الربط بينها.",
          ],
        },
        {
          heading: "اختر قطاعك",
          paragraphs: [
            "لكل قطاع صفحة تشرح الأحمال التي تشكّل التصميم فيه، واللوحات والكابلات التي يحتاجها عادةً، والأخطاء الشائعة في جداول الكميات، وما الذي ترسله إلينا للحصول على عرض سعر دقيق. وإذا كان مشروعك يجمع أكثر من قطاع، مثل برج فيه فندق ومحلات، فابدأ بالقطاع الذي يحمل الأحمال الحرجة، ثم أرسل لنا جدول الكميات كاملاً لنراجعه كمنظومة واحدة. وإذا لم تجد قطاعك في القائمة فأرسل وصفاً مختصراً للأحمال والمواصفات، وسنخبرك بما نحتاجه لنسعّر.",
          ],
        },
      ],
      faqs: [
        { q: "هل تعملون مع المشاريع الكبيرة فقط؟", a: "لا. نسعّر لوحة واحدة أو طلبية كابلات صغيرة أو قطع غيار، كما نسعّر حزم المباني الكاملة. أرسل ما لديك وسنخبرك بما نحتاجه أيضاً." },
        { q: "هل يمكنكم العمل وفق قائمة العلامات المعتمدة لدى الاستشاري؟", a: "نعم. أرسل القائمة المعتمدة ونسعّر ضمنها، وإذا كان أحد البنود طويل التوريد نقترح بديلاً معتمداً ليوافق عليه الاستشاري." },
        { q: "ما القطاعات التي تحتاج كابلات مقاومة للحريق؟", a: "أي مبنى فيه دوائر سلامة: إنذار الحريق وإنارة الطوارئ وسحب الدخان ومصاعد الإطفاء. والأبراج والمستشفيات والفنادق هي الأكثر شيوعاً، وتحدد مواصفات السلامة من الحريق معيار الكابل." },
        { q: "هل توردون خارج الإمارات؟", a: "نورّد للمشاريع في كل الإمارات، ويُؤكَّد التصدير إلى الأسواق الأخرى حسب كل حالة. اسألنا عن مشروعك." },
      ],
    },
  },
};
