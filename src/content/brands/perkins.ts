import type { TopicEntry } from "../types";

export const perkins: TopicEntry = {
  slug: "perkins",
  art: "genset",
  brands: ["Perkins"],
  siblings: ["cummins", "kubota", "leroy-somer"],
  related: ["/generators", "/switchgear/ats-panels", "/switchgear/amf-panels"],
  content: {
    en: {
      meta: {
        title: "Diesel Generator Sets with Perkins Engines in the UAE",
        description:
          "ATA supplies diesel generator sets on Perkins 400, 1100, 2000 and 4000 Series engines in the UAE, with matching alternators and AMF, ATS or sync panels.",
      },
      navLabel: "Perkins",
      h1: "Generator Sets with Perkins Engines in the UAE",
      intro:
        "ATA supplies diesel generator sets built on Perkins engines, from compact 400 Series units to large 4000 Series installations, with Stamford or Leroy-Somer alternators and the AMF, ATS or synchronizing panels that connect them to your distribution.",
      summary: "Gensets on Perkins 400 to 4000 Series engines.",
      sections: [
        {
          heading: "Perkins engine series we work with",
          paragraphs: [
            "Perkins diesel engines are organised in series by size. Each series covers a band of generator ratings, and within a series the exact engine model is chosen from the required kVA, the duty and the site conditions. The table shows where each series typically sits; the quotation always states the exact model offered.",
          ],
          table: {
            caption: "Perkins engine series in generator sets",
            head: ["Series", "Size band", "Typical applications"],
            rows: [
              ["400 Series", "Small", "Villas, shops, telecom sites, small offices"],
              ["1100 Series", "Small to medium", "Buildings, clinics, workshops, camps"],
              ["2000 Series", "Medium to large", "Hotels, factories, larger buildings"],
              ["4000 Series", "Large", "Hospitals, data centres, industrial plants, multi-set systems"],
            ],
            note: "Indicative. Ratings depend on duty (standby or prime) and site conditions.",
          },
        },
        {
          heading: "Governing and load acceptance",
          paragraphs: [
            "How quickly a generator set can accept a large block of load depends on the engine, its turbocharging and its governor. Sets with electronic governing respond more precisely and are normally required where sets run in parallel through a synchronizing panel. Where your load includes large motors or a UPS, tell us the step loads so we can check that the chosen Perkins engine and alternator recover within acceptable voltage and frequency limits.",
          ],
        },
        {
          heading: "Standby or prime",
          bullets: [
            "Standby rating: for sets that run only when the mains fails, with limited annual running hours.",
            "Prime rating: for sets that supply a site as the main source, with a varying load.",
            "Continuous rating: for a constant load without a time limit.",
            "The same engine has different kVA figures under each rating, as defined in ISO 8528-1, so always compare like with like.",
          ],
        },
        {
          heading: "Packages and panels",
          paragraphs: [
            "A complete Perkins-engined package normally includes the engine, the alternator, the base frame with fuel tank, the radiator, the controller and, for outdoor sets, an acoustic canopy. For building backup we add an ATS or AMF panel; for two or more sets, a synchronizing panel. We quote these together with the interconnecting cables, so the package arrives as a working system rather than separate parts.",
          ],
        },
        {
          heading: "Fleet commonality",
          paragraphs: [
            "Sites that already run Perkins-engined sets sometimes prefer to keep the same engine make, so that maintenance staff, procedures and spare parts stay common. If that applies to your site, send the existing engine models and we will propose sets that fit the same family where the rating allows. If the specification is open, we can price more than one engine make so you can compare.",
          ],
        },
        {
          heading: "Fuel and running hours",
          paragraphs: [
            "For prime-power sites, fuel is the largest running cost. Engine datasheets give consumption at quarter, half, three-quarter and full load, so a set that runs mostly at half load should be compared at that point, not at full load. We state the base-tank capacity and running hours at the expected load, and can quote a larger day tank or bulk tank where refuelling is difficult.",
          ],
        },
        {
          heading: "Hot and dusty sites",
          paragraphs: [
            "Engine output and cooling are both affected by high air temperature. For outdoor sets in the UAE, we select radiators for the site's maximum ambient, air filtration for dust, and canopies that keep noise within limits without starving the engine of cooling air. Tell us the site location and noise limit, if any, with the enquiry.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Perkins-engined generator quotation",
        items: [
          "Load list in kW with large motors and UPS loads marked",
          "Duty: standby, prime or continuous",
          "Site location, indoor or outdoor, and any noise limit",
          "Changeover arrangement from the single-line diagram",
          "Existing engine models on site, if fleet commonality matters",
        ],
      },
      faqs: [
        { q: "Which Perkins series suits a villa or small building?", a: "Usually the 400 or 1100 Series, depending on the load. Send the load list and we propose the engine model and set rating." },
        { q: "Can Perkins-engined sets run in parallel?", a: "Yes, with suitable governing and a synchronizing panel. We confirm the engine and controller specification for paralleling in the quotation." },
        { q: "Do you supply canopied sets for outdoor use?", a: "Yes. We quote acoustic canopies selected for the site's temperature and the noise limit you give us." },
        { q: "Can you match the engines we already have on site?", a: "Where the rating allows, yes. Send the existing engine models and we propose sets from the same family." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات ديزل بمحركات Perkins للمباني والمصانع في الإمارات",
        description:
          "تورّد ATA مولدات ديزل بمحركات Perkins من السلاسل 400 و1100 و2000 و4000 في الإمارات، مع مولدات تيار مناسبة ولوحات AMF أو ATS أو التزامن.",
      },
      navLabel: "Perkins",
      h1: "مولدات بمحركات Perkins في الإمارات",
      intro:
        "تورّد ATA مولدات ديزل مبنية على محركات Perkins، من وحدات السلسلة 400 المدمجة إلى منشآت السلسلة 4000 الكبيرة، مع مولدات تيار Stamford أو Leroy-Somer ولوحات AMF أو ATS أو التزامن التي تربطها بمنظومة التوزيع لديك.",
      summary: "مولدات بمحركات Perkins من السلسلة 400 إلى 4000.",
      sections: [
        {
          heading: "سلاسل محركات Perkins التي نعمل بها",
          paragraphs: [
            "تنتظم محركات Perkins للديزل في سلاسل حسب الحجم. وتغطي كل سلسلة نطاقاً من قدرات المولدات، ويُختار طراز المحرك الدقيق ضمن السلسلة وفق القدرة المطلوبة بالكيلوفولت أمبير وطبيعة التشغيل وظروف الموقع. ويوضح الجدول موقع كل سلسلة عادةً، بينما يذكر عرض السعر دائماً الطراز الدقيق المقدم.",
          ],
          table: {
            caption: "سلاسل محركات Perkins في المولدات",
            head: ["السلسلة", "فئة الحجم", "التطبيقات المعتادة"],
            rows: [
              ["السلسلة 400", "صغيرة", "الفلل والمحلات ومواقع الاتصالات والمكاتب الصغيرة"],
              ["السلسلة 1100", "صغيرة إلى متوسطة", "المباني والعيادات والورش والمخيمات"],
              ["السلسلة 2000", "متوسطة إلى كبيرة", "الفنادق والمصانع والمباني الأكبر"],
              ["السلسلة 4000", "كبيرة", "المستشفيات ومراكز البيانات والمنشآت الصناعية والمنظومات متعددة المولدات"],
            ],
            note: "استرشادي. تعتمد القدرات على طبيعة التشغيل (احتياطي أو رئيسي) وظروف الموقع.",
          },
        },
        {
          heading: "منظم السرعة وتقبّل الأحمال",
          paragraphs: [
            "تعتمد سرعة تقبّل المولد لكتلة كبيرة من الحمل على المحرك وشاحنه التوربيني ومنظم سرعته. وتستجيب المولدات ذات المنظم الإلكتروني بدقة أكبر، وتكون مطلوبة عادةً عندما تعمل المولدات على التوازي عبر لوحة تزامن. وإذا كان حملك يتضمن محركات كبيرة أو نظام UPS، فأخبرنا بالأحمال المتدرجة لنتحقق من أن محرك Perkins ومولد التيار المختارين يستعيدان الجهد والتردد ضمن الحدود المقبولة.",
          ],
        },
        {
          heading: "احتياطي أو رئيسي",
          bullets: [
            "التصنيف الاحتياطي: للمولدات التي تعمل فقط عند انقطاع الشبكة، بعدد ساعات تشغيل سنوية محدود.",
            "التصنيف الرئيسي: للمولدات التي تغذي الموقع كمصدر أساسي بحمل متغير.",
            "التصنيف المستمر: لحمل ثابت دون حد زمني.",
            "للمحرك نفسه قيم كيلوفولت أمبير مختلفة في كل تصنيف كما يعرّفها ISO 8528-1، لذلك قارن دائماً المتماثل بالمتماثل.",
          ],
        },
        {
          heading: "الحزم واللوحات",
          paragraphs: [
            "تشمل الحزمة الكاملة بمحرك Perkins عادةً المحرك ومولد التيار والقاعدة مع خزان الوقود والمبرد ووحدة التحكم، وللمولدات الخارجية غطاءً عازلاً للصوت. ولاحتياط المباني نضيف لوحة ATS أو AMF، ولمولدين أو أكثر لوحة تزامن. ونسعّر ذلك كله مع الكابلات الواصلة، لتصل الحزمة منظومة عاملة لا قطعاً منفصلة.",
          ],
        },
        {
          heading: "توحيد المحركات في الموقع",
          paragraphs: [
            "تفضّل المواقع التي تشغّل أصلاً مولدات بمحركات Perkins أحياناً الإبقاء على العلامة نفسها، لتبقى خبرة فريق الصيانة وإجراءاته وقطع الغيار موحدة. وإذا انطبق ذلك على موقعك فأرسل طرازات المحركات القائمة، ونقترح مولدات من العائلة نفسها حيثما تسمح القدرة. وإذا كانت المواصفات مفتوحة، يمكننا تسعير أكثر من علامة محركات للمقارنة.",
          ],
        },
        {
          heading: "الوقود وساعات التشغيل",
          paragraphs: [
            "في مواقع التشغيل الرئيسي يكون الوقود أكبر تكاليف التشغيل. وتذكر نشرات المحركات الاستهلاك عند ربع الحمل ونصفه وثلاثة أرباعه والحمل الكامل، لذلك يجب مقارنة المولد الذي يعمل غالباً عند نصف الحمل عند تلك النقطة لا عند الحمل الكامل. ونذكر سعة خزان القاعدة وساعات التشغيل عند الحمل المتوقع، ويمكننا تسعير خزان يومي أو خزان رئيسي أكبر عندما يكون التزود بالوقود صعباً، كما في المواقع النائية والمحاجر.",
          ],
        },
        {
          heading: "المواقع الحارة والمغبرة",
          paragraphs: [
            "تتأثر قدرة المحرك وتبريده بارتفاع حرارة الهواء. وللمولدات الخارجية في الإمارات نختار المبردات لأقصى درجة حرارة محيطة في الموقع، وفلترة الهواء المناسبة للغبار، وأغطية تبقي الضوضاء ضمن الحدود دون أن تحرم المحرك من هواء التبريد. أخبرنا بموقع المشروع وحد الضوضاء إن وجد عند الطلب، لنختار الغطاء المناسب من البداية.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد بمحرك Perkins",
        items: [
          "قائمة الأحمال بالكيلوواط مع تمييز المحركات الكبيرة وأحمال UPS",
          "طبيعة التشغيل: احتياطي أو رئيسي أو مستمر",
          "موقع المشروع والتركيب الداخلي أو الخارجي وأي حد للضوضاء",
          "ترتيب التحويل من المخطط أحادي الخط",
          "طرازات المحركات القائمة في الموقع إذا كان توحيدها مهماً",
        ],
      },
      faqs: [
        { q: "أي سلسلة Perkins تناسب فيلا أو مبنى صغيراً؟", a: "عادةً السلسلة 400 أو 1100 حسب الحمل. أرسل قائمة الأحمال ونقترح طراز المحرك وقدرة المولد." },
        { q: "هل يمكن تشغيل مولدات Perkins على التوازي؟", a: "نعم، مع منظم سرعة مناسب ولوحة تزامن. ونؤكد مواصفات المحرك ووحدة التحكم اللازمة للتوازي في عرض السعر." },
        { q: "هل توردون مولدات بأغطية للاستخدام الخارجي؟", a: "نعم. نسعّر أغطية عازلة للصوت مختارة لدرجة حرارة الموقع وحد الضوضاء الذي تحدده." },
        { q: "هل يمكنكم مطابقة المحركات الموجودة لدينا في الموقع؟", a: "نعم حيثما تسمح القدرة. أرسل طرازات المحركات القائمة ونقترح مولدات من العائلة نفسها." },
      ],
    },
  },
};
