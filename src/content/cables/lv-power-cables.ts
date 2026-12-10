import type { TopicEntry } from "../types";

export const lvPowerCables: TopicEntry = {
  slug: "lv-power-cables",
  art: "cable",
  brands: ["LS", "RR Kabel"],
  siblings: ["armoured-cables", "fire-resistant-lszh-cables", "building-wires"],
  content: {
    en: {
      meta: {
        title: "LV Power Cable Supplier in UAE: XLPE & PVC, Cu & Al",
        description:
          "0.6/1 kV LV power cables for UAE projects: copper or aluminium, XLPE or PVC insulated, single-core and multicore from 1.5 to 630 mm², to IEC 60502-1.",
      },
      navLabel: "LV power cables",
      h1: "LV Power Cables: XLPE and PVC, Copper and Aluminium",
      intro:
        "LV power cables carry power from boards to equipment and between boards at up to 1 kV. ATA supplies 0.6/1 kV copper and aluminium power cables with XLPE or PVC insulation, single-core and multicore, to the descriptions in your cable schedule.",
      summary: "0.6/1 kV Cu and Al cables, XLPE or PVC, single and multicore.",
      sections: [
        {
          heading: "XLPE or PVC insulation",
          paragraphs: [
            "Cross-linked polyethylene (XLPE) has largely replaced PVC as the insulation for power feeders in the UAE because it tolerates higher temperatures. That matters in a hot climate: a higher conductor temperature limit means more current for the same size, or a smaller cable for the same load.",
          ],
          table: {
            caption: "XLPE and PVC insulation compared",
            head: ["Property", "XLPE", "PVC"],
            rows: [
              ["Maximum conductor temperature, normal service", "90 °C", "70 °C"],
              ["Maximum conductor temperature, short circuit", "250 °C", "160 °C (up to 300 mm²)"],
              ["Current rating, same size", "Higher", "Lower"],
              ["Typical use", "Main and sub-main feeders", "Small power, older designs, some control circuits"],
            ],
          },
        },
        {
          heading: "Copper or aluminium conductors",
          paragraphs: [
            "Copper conducts better, so a copper cable carries roughly 1.3 times the current of an aluminium cable of the same size, and needs smaller terminations. Aluminium is much lighter and usually cheaper for large feeders, which is why it is used for long, heavy runs from transformers to main boards. Aluminium needs bimetallic or aluminium lugs and correct torque on terminations; most projects specify copper below about 25 mm².",
          ],
        },
        {
          heading: "Cores, sizes and arrangements",
          bullets: [
            "Multicore cables: 2, 3, 3½, 4 and 5 cores for single-phase and three-phase circuits with or without a separate earth core.",
            "Single-core cables for large feeders, run in trefoil or flat formation, often several in parallel per phase.",
            "Sizes from 1.5 mm² to 630 mm² for copper, and from 16 mm² upwards for aluminium in most ranges.",
            "Conductors to IEC 60228: class 2 stranded for fixed installation; solid or sector-shaped in some larger sizes.",
            "Unarmoured cables on trays and ladders in electrical shafts and ceiling voids; armoured versions where mechanical protection is needed.",
          ],
        },
        {
          heading: "Sizing a power cable",
          paragraphs: [
            "A power cable must carry the design current after derating for ambient temperature and grouping, keep the voltage drop within the design limit, and withstand the fault current until the protective device clears it. In the UAE, high ambient temperatures and crowded cable trays often make the derated current the deciding factor on short runs, while voltage drop decides on long runs. Our cable size calculator gives an indicative size for both checks.",
          ],
        },
        {
          heading: "Brands and supply",
          paragraphs: [
            "We supply LV power cables from LS and RR Kabel, and quote other makes from your approved list where we can source them. Cables are supplied on drums or in cut lengths as confirmed in the quotation, with the manufacturer's test certificates when the specification requires them.",
          ],
        },
        {
          "heading": "Common mistakes in cable schedules",
          "bullets": [
            "The same feeder described as 3½-core in one document and 4-core in another.",
            "Aluminium specified below 16 mm², where most ranges only offer copper.",
            "Voltage rating missing, so it is unclear whether 0.6/1 kV or 450/750 V cable is meant.",
            "LSZH required in the specification but PVC written in the BOQ.",
            "No separate earth conductor for unarmoured multicore feeders."
          ]
        },
      ],
      rfq: {
        heading: "What to include in a power cable RFQ",
        items: [
          "Full cable description: cores, size, conductor, insulation, sheath and voltage",
          "Length per size and drum or cut-length requirements",
          "Approved makes and the standard named in the specification",
          "Test certificate or third-party inspection requirements",
        ],
      },
      faqs: [
        {
          q: "What does 0.6/1 kV mean on a cable?",
          a: "It is the voltage rating: 0.6 kV between a conductor and earth and 1 kV between conductors. It is the standard rating for LV power cables on 400/230 V systems.",
        },
        {
          q: "Is XLPE cable better than PVC?",
          a: "For power feeders, usually yes. XLPE allows a conductor temperature of 90 °C against 70 °C for PVC, so it carries more current for the same size and handles short circuits better.",
        },
        {
          q: "What does 3½ core mean?",
          a: "A 3½ core cable has three full-size phase conductors and a reduced-size neutral. It was common in older designs; most current specifications ask for four equal cores because of harmonic currents in the neutral.",
        },
        {
          q: "Can you supply aluminium cables for transformer feeders?",
          a: "Yes. Aluminium single-core and multicore XLPE cables are often used for long transformer-to-MDB feeders. Send the schedule and we will quote sizes and makes.",
        },
      ],
    },
    ar: {
      meta: {
        title: "كابلات قوى منخفضة الجهد في الإمارات: XLPE وPVC نحاس وألمنيوم",
        description:
          "كابلات قوى منخفضة الجهد 0.6/1 كيلوفولت لمشاريع الإمارات: نحاس أو ألمنيوم، بعزل XLPE أو PVC، مفردة ومتعددة الموصلات من 1.5 حتى 630 ملم² وفق IEC 60502-1.",
      },
      navLabel: "كابلات القوى منخفضة الجهد",
      h1: "كابلات القوى منخفضة الجهد: XLPE وPVC ونحاس وألمنيوم",
      intro:
        "تنقل كابلات القوى منخفضة الجهد الكهرباء من اللوحات إلى المعدات وبين اللوحات حتى 1 كيلوفولت. تورّد ATA كابلات قوى نحاسية وألمنيوم بجهد 0.6/1 كيلوفولت وعزل XLPE أو PVC، مفردة ومتعددة الموصلات، وفق الأوصاف الواردة في جدول الكابلات لديك.",
      summary: "كابلات نحاس وألمنيوم 0.6/1 كيلوفولت بعزل XLPE أو PVC.",
      sections: [
        {
          heading: "عزل XLPE أم PVC",
          paragraphs: [
            "حلّ البولي إيثيلين المتشابك (XLPE) إلى حد كبير محل PVC كعزل لمغذيات القوى في الإمارات لأنه يتحمل حرارة أعلى. وهذا مهم في المناخ الحار: حد حرارة أعلى للموصل يعني تياراً أكبر للمقاس نفسه، أو كابلاً أصغر للحمل نفسه.",
          ],
          table: {
            caption: "مقارنة بين عزل XLPE وعزل PVC",
            head: ["الخاصية", "XLPE", "PVC"],
            rows: [
              ["أقصى حرارة للموصل في التشغيل العادي", "90 درجة مئوية", "70 درجة مئوية"],
              ["أقصى حرارة للموصل عند تيار القصر", "250 درجة مئوية", "160 درجة مئوية (حتى 300 ملم²)"],
              ["قيمة التيار للمقاس نفسه", "أعلى", "أقل"],
              ["الاستخدام المعتاد", "المغذيات الرئيسية والفرعية", "الأحمال الصغيرة والتصاميم القديمة وبعض دوائر التحكم"],
            ],
          },
        },
        {
          heading: "موصلات نحاس أم ألمنيوم",
          paragraphs: [
            "النحاس أفضل توصيلاً، فيحمل الكابل النحاسي نحو 1.3 ضعف تيار كابل الألمنيوم بالمقاس نفسه ويحتاج أطرافاً أصغر. أما الألمنيوم فأخف كثيراً وأرخص عادة للمغذيات الكبيرة، ولذلك يُستخدم للتمديدات الطويلة الثقيلة من المحولات إلى اللوحات الرئيسية. يحتاج الألمنيوم إلى أطراف ثنائية المعدن أو أطراف ألمنيوم وعزم شد صحيح، وتحدد معظم المشاريع النحاس للمقاسات الأقل من نحو 25 ملم².",
          ],
        },
        {
          heading: "عدد الموصلات والمقاسات والترتيب",
          bullets: [
            "كابلات متعددة الموصلات: 2 و3 و3½ و4 و5 موصلات لدوائر أحادية وثلاثية الطور مع أو بدون موصل أرضي منفصل.",
            "كابلات مفردة للمغذيات الكبيرة، تُمدّ بترتيب مثلثي أو مسطح، وغالباً عدة كابلات على التوازي لكل طور.",
            "مقاسات من 1.5 حتى 630 ملم² للنحاس، ومن 16 ملم² فما فوق للألمنيوم في معظم المجموعات.",
            "موصلات وفق IEC 60228: فئة 2 مجدولة للتركيب الثابت، ومصمتة أو قطاعية في بعض المقاسات الكبيرة.",
            "كابلات غير مسلحة على الحوامل والسلالم في الشفتات الكهربائية والأسقف المعلقة، ونسخ مسلحة حيث تلزم الحماية الميكانيكية.",
          ],
        },
        {
          heading: "اختيار مقاس كابل القوى",
          paragraphs: [
            "يجب أن يحمل كابل القوى تيار التصميم بعد تطبيق معاملات الحرارة المحيطة والتجميع، وأن يبقي هبوط الجهد ضمن حد التصميم، وأن يتحمل تيار القصر حتى يفصله جهاز الحماية. في الإمارات تجعل الحرارة المحيطة العالية والحوامل المزدحمة التيارَ بعد التخفيض هو العامل الحاسم في التمديدات القصيرة، بينما يحسم هبوط الجهد التمديدات الطويلة. تعطيك حاسبة مقاس الكابل لدينا مقاساً استرشادياً يراعي الشرطين.",
          ],
        },
        {
          heading: "العلامات والتوريد",
          paragraphs: [
            "نورد كابلات القوى منخفضة الجهد من LS وRR Kabel، ونسعّر علامات أخرى من قائمتك المعتمدة حين يتاح لنا توفيرها. تُورّد الكابلات على بكرات أو بأطوال مقطوعة كما يُؤكَّد في عرض السعر، مع شهادات اختبار الشركة المصنعة حين تطلبها المواصفة.",
          ],
        },
        {
          "heading": "أخطاء شائعة في جداول الكابلات",
          "bullets": [
            "وصف المغذي نفسه بأنه 3½ موصل في مستند و4 موصلات في مستند آخر.",
            "تحديد الألمنيوم بمقاسات أقل من 16 ملم²، بينما معظم المجموعات لا توفرها إلا بالنحاس.",
            "غياب الجهد المقنن، فلا يتضح إن كان المقصود كابل 0.6/1 كيلوفولت أم 450/750 فولت.",
            "طلب LSZH في المواصفة بينما يذكر جدول الكميات PVC.",
            "عدم وجود موصل أرضي منفصل للمغذيات متعددة الموصلات غير المسلحة."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر كابلات القوى",
        items: [
          "الوصف الكامل للكابل: عدد الموصلات والمقاس والموصل والعزل والغلاف والجهد",
          "الطول لكل مقاس ومتطلبات البكرات أو الأطوال المقطوعة",
          "العلامات المعتمدة والمواصفة المذكورة في المشروع",
          "متطلبات شهادات الاختبار أو الفحص من طرف ثالث",
        ],
      },
      faqs: [
        {
          q: "ماذا يعني 0.6/1 كيلوفولت على الكابل؟",
          a: "هو الجهد المقنن: 0.6 كيلوفولت بين الموصل والأرض و1 كيلوفولت بين الموصلات. وهو التصنيف المعتاد لكابلات القوى منخفضة الجهد في أنظمة 400/230 فولت.",
        },
        {
          q: "هل كابل XLPE أفضل من PVC؟",
          a: "لمغذيات القوى غالباً نعم. يسمح XLPE بحرارة موصل 90 درجة مقابل 70 درجة لـ PVC، فيحمل تياراً أكبر للمقاس نفسه ويتحمل تيار القصر بشكل أفضل.",
        },
        {
          q: "ماذا يعني كابل 3½ موصل؟",
          a: "كابل 3½ موصل فيه ثلاثة موصلات أطوار بالمقاس الكامل وموصل تعادل بمقاس أصغر. كان شائعاً في التصاميم القديمة، أما معظم المواصفات الحالية فتطلب أربعة موصلات متساوية بسبب التيارات التوافقية في التعادل.",
        },
        {
          q: "هل توردون كابلات ألمنيوم لمغذيات المحولات؟",
          a: "نعم. تُستخدم كابلات الألمنيوم المفردة ومتعددة الموصلات بعزل XLPE كثيراً للمغذيات الطويلة من المحول إلى اللوحة الرئيسية. أرسل الجدول وسنسعّر المقاسات والعلامات.",
        },
      ],
    },
  },
};
