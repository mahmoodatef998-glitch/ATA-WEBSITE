import type { TopicEntry } from "../types";

export const leroySomer: TopicEntry = {
  slug: "leroy-somer",
  art: "genset",
  brands: ["Leroy-Somer"],
  siblings: ["stamford", "ls", "schneider-electric"],
  related: ["/generators", "/generators/baudouin", "/generators/perkins", "/switchgear/ats-panels"],
  content: {
    en: {
      meta: {
        title: "Leroy-Somer Alternators for Generator Sets in the UAE",
        description:
          "ATA supplies generator sets with Leroy-Somer TAL and LSA alternators, plus replacement alternators, AVRs and spares in the UAE, sized for load and duty.",
      },
      navLabel: "Leroy-Somer",
      h1: "Leroy-Somer Alternators We Supply in the UAE",
      intro:
        "ATA supplies Leroy-Somer alternators fitted to the diesel generator sets we quote, as well as replacement alternators, voltage regulators and spares for existing sets, selected for the engine, the load profile and how the set is operated.",
      summary: "TAL and LSA alternators, AVRs and spares.",
      sections: [
        {
          heading: "Leroy-Somer ranges in generator sets",
          paragraphs: [
            "Leroy-Somer alternators for generator sets are grouped in two main ranges. The TAL range covers small and medium sets with a compact design, and the LSA range extends from medium sets to large industrial machines. Within each range, the frame is selected from the required kVA, the power factor, the temperature rise allowed and the starting demands of the load.",
          ],
          table: {
            caption: "Leroy-Somer alternator ranges and typical use",
            head: ["Range", "Size band", "Typical applications"],
            rows: [
              ["TAL", "Small to medium", "Villas, shops, telecom sites, buildings"],
              ["LSA", "Medium to large", "Hotels, factories, hospitals, data centres, multi-set systems"],
            ],
            note: "The quotation states the exact alternator model and its rating at the site's conditions.",
          },
        },
        {
          heading: "Excitation systems: SHUNT, AREP and PMG",
          paragraphs: [
            "Leroy-Somer alternators can be supplied with different excitation systems. With SHUNT excitation, the regulator takes power from the main output, which is simple and suits general loads. AREP excitation uses auxiliary windings to keep excitation available during voltage dips, improving motor starting and short-circuit performance. A permanent magnet generator (PMG) gives a fully independent excitation supply. For sets feeding large motors, or where protection depends on sustained fault current, AREP or PMG is usually the better choice.",
          ],
        },
        {
          heading: "Voltage regulators",
          bullets: [
            "Analogue regulators for straightforward single-set applications.",
            "Digital regulators with configurable settings, monitoring and paralleling functions.",
            "Regulators for paralleled sets must support the load-sharing functions the synchronizing panel requires.",
            "For replacements, a photo of the existing regulator and its wiring helps confirm the right model.",
          ],
        },
        {
          heading: "Sizing for motors and non-linear loads",
          paragraphs: [
            "An alternator that is adequate for a steady load may struggle when a large motor starts or when much of the load is UPS or drives. Starting current causes a voltage dip that depends on the alternator's size and excitation; harmonic current heats the windings and distorts the voltage. We size the Leroy-Somer alternator from your load list, marking motors and non-linear loads, and choose a larger frame where the dip or heating would otherwise be too high.",
          ],
        },
        {
          heading: "Paralleling sets with Leroy-Somer alternators",
          paragraphs: [
            "Where two or more sets share a busbar, or a set runs in parallel with the grid, the alternators need matched voltage settings, compatible winding pitch and regulators that share reactive load. Mixing alternator makes or windings in one system is possible but needs checking for circulating neutral current. We confirm these points with the synchronizing panel design so the sets share load evenly from the first commissioning run.",
          ],
        },
        {
          heading: "Replacement alternators and spares",
          paragraphs: [
            "For existing sets with Leroy-Somer alternators, send the nameplate (type, serial number, voltage, frequency and rating) and photos of the regulator and terminal box. We quote a replacement regulator, diode set or complete alternator as needed, and confirm availability and coupling details in the quotation.",
          ],
        },
        {
          heading: "Site conditions",
          paragraphs: [
            "High ambient temperature reduces the output an alternator can deliver within its insulation class, and humidity and dust affect the windings. For UAE sites we take the maximum ambient into account when selecting the frame, and add anti-condensation heaters, winding temperature sensors or air filters where the location calls for them.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Leroy-Somer alternator quotation",
        items: [
          "For new sets: load list with motors and non-linear loads marked",
          "Duty, number of sets and paralleling requirement",
          "For replacements: nameplate and regulator photos",
          "Engine model and coupling details for a full alternator replacement",
          "Site conditions: maximum ambient, humidity, dust",
        ],
      },
      faqs: [
        { q: "Do you supply generator sets with Leroy-Somer alternators?", a: "Yes. We quote sets on Cummins, Perkins, Kubota or Baudouin engines with Leroy-Somer alternators, sized for the load and duty." },
        { q: "What is AREP excitation?", a: "A Leroy-Somer excitation system that uses auxiliary windings to keep excitation available during voltage dips, which helps motor starting and fault current." },
        { q: "Can you replace a Leroy-Somer voltage regulator?", a: "Usually. Send photos of the existing regulator and the alternator nameplate; we confirm the replacement model and availability." },
        { q: "Is Leroy-Somer or Stamford better?", a: "Both are established alternator makes. The right choice depends on the specification, the engine pairing and the excitation and regulator options needed; we can price both." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات تيار Leroy-Somer للمولدات الكهربائية في الإمارات",
        description:
          "تورّد ATA مولدات بمولدات تيار Leroy-Somer من سلسلتي TAL وLSA، ومولدات تيار بديلة ومنظمات جهد وقطع غيار في الإمارات، بقدرة تناسب الحمل وطبيعة التشغيل.",
      },
      navLabel: "Leroy-Somer",
      h1: "مولدات تيار Leroy-Somer التي نوردها في الإمارات",
      intro:
        "تورّد ATA مولدات تيار Leroy-Somer المركبة على مولدات الديزل التي نسعّرها، إضافة إلى مولدات تيار بديلة ومنظمات جهد وقطع غيار للمولدات القائمة، مختارة وفق المحرك وشكل الحمل وطريقة تشغيل المولد.",
      summary: "مولدات تيار TAL وLSA ومنظمات الجهد وقطع الغيار.",
      sections: [
        {
          heading: "سلاسل Leroy-Somer في المولدات",
          paragraphs: [
            "تنقسم مولدات تيار Leroy-Somer للمولدات إلى سلسلتين رئيسيتين. تغطي سلسلة TAL المولدات الصغيرة والمتوسطة بتصميم مدمج، بينما تمتد سلسلة LSA من المولدات المتوسطة إلى الآلات الصناعية الكبيرة. وضمن كل سلسلة يُختار الإطار وفق القدرة المطلوبة بالكيلوفولت أمبير ومعامل القدرة وارتفاع الحرارة المسموح ومتطلبات بدء التشغيل في الحمل.",
          ],
          table: {
            caption: "سلاسل مولدات تيار Leroy-Somer واستخداماتها المعتادة",
            head: ["السلسلة", "فئة الحجم", "التطبيقات المعتادة"],
            rows: [
              ["TAL", "صغيرة إلى متوسطة", "الفلل والمحلات ومواقع الاتصالات والمباني"],
              ["LSA", "متوسطة إلى كبيرة", "الفنادق والمصانع والمستشفيات ومراكز البيانات والمنظومات متعددة المولدات"],
            ],
            note: "يذكر عرض السعر طراز مولد التيار الدقيق وقدرته في ظروف الموقع.",
          },
        },
        {
          heading: "أنظمة الإثارة: SHUNT وAREP وPMG",
          paragraphs: [
            "يمكن توريد مولدات تيار Leroy-Somer بأنظمة إثارة مختلفة. ففي إثارة SHUNT يأخذ المنظم القدرة من الخرج الرئيسي، وهي بسيطة وتناسب الأحمال العامة. وتستخدم إثارة AREP ملفات مساعدة تبقي الإثارة متاحة أثناء هبوط الجهد، ما يحسن بدء المحركات والأداء عند القصر. أما مولد المغناطيس الدائم PMG فيوفر تغذية إثارة مستقلة تماماً. وللمولدات التي تغذي محركات كبيرة، أو عندما تعتمد الحماية على استمرار تيار العطل، تكون AREP أو PMG عادةً الخيار الأفضل.",
          ],
        },
        {
          heading: "منظمات الجهد",
          bullets: [
            "منظمات تماثلية للتطبيقات البسيطة بمولد واحد.",
            "منظمات رقمية بإعدادات قابلة للضبط ومراقبة ووظائف للتشغيل على التوازي.",
            "يجب أن تدعم منظمات المولدات العاملة على التوازي وظائف توزيع الحمل التي تتطلبها لوحة التزامن.",
            "في أعمال الاستبدال تساعد صورة المنظم الحالي وتوصيلاته على تأكيد الطراز الصحيح.",
          ],
        },
        {
          heading: "تحديد المقاس للمحركات والأحمال غير الخطية",
          paragraphs: [
            "قد يكون مولد التيار كافياً لحمل ثابت لكنه يعاني عند بدء محرك كبير أو عندما يكون جزء كبير من الحمل أنظمة UPS أو محركات متغيرة السرعة. فتيار البدء يسبب هبوطاً في الجهد يعتمد على مقاس مولد التيار ونظام إثارته، وتيار التوافقيات يسخّن الملفات ويشوّه الجهد. ونحدد مقاس مولد تيار Leroy-Somer من قائمة الأحمال لديك مع تمييز المحركات والأحمال غير الخطية، ونختار إطاراً أكبر عندما يكون الهبوط أو التسخين مرتفعاً أكثر من اللازم.",
          ],
        },
        {
          heading: "تشغيل المولدات بمولدات تيار Leroy-Somer على التوازي",
          paragraphs: [
            "عندما يتشارك مولدان أو أكثر قضيب توزيع واحداً، أو يعمل المولد على التوازي مع الشبكة، تحتاج مولدات التيار إلى إعدادات جهد متطابقة وخطوة ملفات متوافقة ومنظمات تتقاسم الحمل غير الفعال. ويمكن الجمع بين علامات أو ملفات مختلفة في منظومة واحدة، لكن ذلك يتطلب التحقق من التيار الدوّار في موصل التعادل. ونؤكد هذه النقاط مع تصميم لوحة التزامن لتتقاسم المولدات الحمل بالتساوي منذ أول تشغيل تجريبي.",
          ],
        },
        {
          heading: "مولدات التيار وقطع الغيار البديلة",
          paragraphs: [
            "للمولدات القائمة بمولدات تيار Leroy-Somer أرسل لوحة البيانات (النوع والرقم التسلسلي والجهد والتردد والقدرة) وصور المنظم وصندوق التوصيل. ونسعّر منظماً بديلاً أو طقم ثنائيات أو مولد تيار كاملاً حسب الحاجة، ونؤكد التوفر وتفاصيل الربط مع المحرك في عرض السعر.",
          ],
        },
        {
          heading: "ظروف الموقع",
          paragraphs: [
            "تقلل درجة الحرارة المحيطة المرتفعة القدرة التي يقدمها مولد التيار ضمن فئة عزله، وتؤثر الرطوبة والغبار في الملفات. ولمواقع الإمارات نأخذ أقصى درجة حرارة محيطة في الحسبان عند اختيار الإطار، ونضيف سخانات منع التكثف أو حساسات حرارة الملفات أو فلاتر الهواء عندما يتطلبها الموقع، ونذكر أثرها على القدرة في عرض السعر.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد تيار Leroy-Somer",
        items: [
          "للمولدات الجديدة: قائمة الأحمال مع تمييز المحركات والأحمال غير الخطية",
          "طبيعة التشغيل وعدد المولدات ومتطلبات التوازي",
          "للاستبدال: صور لوحة البيانات والمنظم",
          "طراز المحرك وتفاصيل الربط لاستبدال مولد التيار كاملاً",
          "ظروف الموقع: أقصى حرارة محيطة والرطوبة والغبار",
        ],
      },
      faqs: [
        { q: "هل توردون مولدات بمولدات تيار Leroy-Somer؟", a: "نعم. نسعّر مولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin مع مولدات تيار Leroy-Somer، بقدرة تناسب الحمل وطبيعة التشغيل." },
        { q: "ما إثارة AREP؟", a: "نظام إثارة من Leroy-Somer يستخدم ملفات مساعدة لإبقاء الإثارة متاحة أثناء هبوط الجهد، ما يساعد في بدء المحركات وتوفير تيار العطل." },
        { q: "هل يمكنكم استبدال منظم جهد Leroy-Somer؟", a: "في الغالب نعم. أرسل صور المنظم الحالي ولوحة بيانات مولد التيار، ونؤكد الطراز البديل وتوفره." },
        { q: "أيهما أفضل: Leroy-Somer أم Stamford؟", a: "كلاهما من الشركات الراسخة في مولدات التيار. ويعتمد الاختيار الصحيح على المواصفات والمحرك المقترن وخيارات الإثارة والمنظم المطلوبة، ويمكننا تسعير الاثنين." },
      ],
    },
  },
};
