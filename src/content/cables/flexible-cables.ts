import type { TopicEntry } from "../types";

export const flexibleCables: TopicEntry = {
  slug: "flexible-cables",
  art: "flex",
  brands: ["LS", "RR Kabel"],
  siblings: ["lv-power-cables", "control-instrumentation-cables", "building-wires"],
  content: {
    en: {
      meta: {
        title: "Flexible Cable Supplier in UAE: Rubber & PVC Flexible",
        description:
          "Flexible cables for UAE sites: H07RN-F rubber cables for generators and temporary power, PVC flexible cords, welding and trailing cables with class 5 copper.",
      },
      navLabel: "Flexible cables",
      h1: "Flexible Cables for Generators, Temporary Power and Equipment",
      intro:
        "Flexible cables use fine-stranded copper so they can be bent, coiled and moved repeatedly without breaking. ATA supplies rubber and PVC flexible cables for generator connections, temporary site power, portable equipment and machines that move.",
      summary: "Rubber and PVC flexible cables with class 5 copper.",
      sections: [
        {
          heading: "Where flexible cables are used",
          bullets: [
            "Connections from mobile or temporary generators to distribution boards.",
            "Temporary power on construction sites: feeders to site DBs, tower cranes and hoists.",
            "Portable tools, pumps, lighting towers and welding sets.",
            "Final connections to machines that vibrate or move, and to equipment that is regularly disconnected.",
            "Festoon systems and trailing cables for cranes and moving equipment, using specially designed constructions.",
          ],
        },
        {
          heading: "Common flexible cable types",
          table: {
            caption: "Flexible cable types",
            head: ["Type", "Construction", "Typical use"],
            rows: [
              ["H07RN-F", "Class 5 Cu / rubber insulation / heavy-duty rubber sheath, 450/750 V", "Generators, site power, outdoor and wet locations"],
              ["H05RN-F", "As above, lighter sheath, 300/500 V", "Light portable equipment"],
              ["H05VV-F", "Class 5 Cu / PVC / PVC, 300/500 V", "Indoor appliances and light equipment"],
              ["Welding cable", "Very fine Cu strands / rubber sheath", "Welding leads and earth returns"],
              ["Single-core flexible 0.6/1 kV", "Class 5 Cu / rubber or XLPE-based compounds", "Generator and transformer tails, battery links"],
            ],
            note: "H07RN-F and similar codes follow the harmonised designations of EN 50525.",
          },
        },
        {
          heading: "Why rubber for outdoor and site use",
          paragraphs: [
            "Rubber-sheathed cables such as H07RN-F stay flexible across a wide temperature range, resist abrasion and are suitable for outdoor and wet locations. That makes them the usual choice for generator connections and temporary power in the UAE, where cables lie in the sun, get dragged across sites and are coiled and uncoiled many times. PVC flexible cords are lighter and cheaper but are best kept indoors and away from oil and heavy mechanical stress.",
          ],
        },
        {
          heading: "Selecting the size",
          paragraphs: [
            "Flexible cables have their own current ratings, which are generally lower than fixed-installation cables of the same size because they are often coiled, bundled or laid in hot conditions. Uncoil drums and reels fully when the cable is under load, derate for high ambient temperature, and check voltage drop on long temporary runs. For generator connections, size the cable for the generator's full-load current: about 1.44 A per kVA at 400 V.",
          ],
        },
        {
          heading: "Brands and supply",
          paragraphs: [
            "We supply flexible cables from LS and RR Kabel and quote other approved makes on request. Flexible cables can be supplied in coils or cut lengths, and we can quote matching plugs, sockets and lugs for generator connections.",
          ],
        },
        {
          "heading": "Inspection and replacement",
          "paragraphs": [
            "Flexible cables on sites wear out. Inspect them before use for cuts, crushed sections, exposed inner cores and damaged plugs. Replace damaged cables rather than taping them, protect them where they cross doorways or vehicle routes, and keep spare lengths for generator connections so one damaged cable does not stop the site."
          ]
        },
      ],
      rfq: {
        heading: "What to include in a flexible cable RFQ",
        items: [
          "Cable type or code (for example 4G × 50 mm² H07RN-F)",
          "Application: generator connection, site power, equipment or welding",
          "Length per size and whether you need lugs or connectors fitted",
          "Approved makes and standards",
        ],
      },
      faqs: [
        {
          q: "What does H07RN-F mean?",
          a: "It is a harmonised code: H for harmonised, 07 for 450/750 V, R for rubber insulation, N for a polychloroprene (neoprene-type) sheath, and F for a flexible class 5 conductor.",
        },
        {
          q: "Which cable should I use to connect a generator?",
          a: "Rubber flexible cable such as H07RN-F, or single-core flexible cables for large sets, sized for the generator's full-load current with derating for heat and coiling.",
        },
        {
          q: "Can PVC flexible cable be used outdoors?",
          a: "It is not the best choice. PVC stiffens and cracks with UV, heat and abrasion over time. Rubber-sheathed cables are designed for outdoor and site use.",
        },
        {
          q: "What does 4G mean in a cable code?",
          a: "4G means four cores including a green-and-yellow earth core. 4X means four cores without an earth core.",
        },
        {
          "q": "How long can a generator connection cable be?",
          "a": "There is no fixed limit, but voltage drop and the generator's protection set the practical length. For long runs, increase the size and check that the generator breaker still clears an earth fault at the far end."
        },
      ],
    },
    ar: {
      meta: {
        title: "كابلات مرنة في الإمارات: كابلات مطاطية وPVC للمولدات والمواقع",
        description:
          "كابلات قوى مرنة لمواقع الإمارات: كابلات مطاطية H07RN-F للمولدات والطاقة المؤقتة، وأسلاك PVC مرنة، وكابلات لحام وللمعدات المتحركة بموصلات نحاس من الفئة 5.",
      },
      navLabel: "الكابلات المرنة",
      h1: "الكابلات المرنة للمولدات والطاقة المؤقتة والمعدات",
      intro:
        "تستخدم الكابلات المرنة نحاساً بجدائل دقيقة لتنحني وتُلف وتتحرك مراراً دون أن تنكسر. تورّد ATA كابلات مرنة مطاطية وPVC لتوصيلات المولدات والطاقة المؤقتة في المواقع والمعدات المحمولة والآلات المتحركة.",
      summary: "كابلات مرنة مطاطية وPVC بموصلات نحاس فئة 5.",
      sections: [
        {
          heading: "أين تُستخدم الكابلات المرنة",
          bullets: [
            "توصيلات المولدات المتنقلة أو المؤقتة إلى لوحات التوزيع.",
            "الطاقة المؤقتة في مواقع البناء: مغذيات لوحات الموقع والرافعات البرجية والمصاعد المؤقتة.",
            "العدد المحمولة والمضخات وأبراج الإنارة وماكينات اللحام.",
            "التوصيلات النهائية للآلات التي تهتز أو تتحرك، والمعدات التي تُفصل بانتظام.",
            "أنظمة الكابلات المعلقة والكابلات المسحوبة للرافعات والمعدات المتحركة باستخدام تصاميم خاصة.",
          ],
        },
        {
          heading: "أنواع الكابلات المرنة الشائعة",
          table: {
            caption: "أنواع الكابلات المرنة",
            head: ["النوع", "التركيب", "الاستخدام المعتاد"],
            rows: [
              ["H07RN-F", "نحاس فئة 5 / عزل مطاطي / غلاف مطاطي ثقيل، 450/750 فولت", "المولدات وطاقة المواقع والأماكن الخارجية والرطبة"],
              ["H05RN-F", "مثل السابق بغلاف أخف، 300/500 فولت", "المعدات المحمولة الخفيفة"],
              ["H05VV-F", "نحاس فئة 5 / PVC / PVC، 300/500 فولت", "الأجهزة الداخلية والمعدات الخفيفة"],
              ["كابل لحام", "جدائل نحاس دقيقة جداً / غلاف مطاطي", "أسلاك اللحام ومسارات الأرضي"],
              ["كابل مرن مفرد 0.6/1 كيلوفولت", "نحاس فئة 5 / مطاط أو مركبات XLPE", "أطراف المولدات والمحولات ووصلات البطاريات"],
            ],
            note: "تتبع رموز مثل H07RN-F التسميات الموحدة في EN 50525.",
          },
        },
        {
          heading: "لماذا المطاط للاستخدام الخارجي والمواقع",
          paragraphs: [
            "تبقى الكابلات ذات الغلاف المطاطي مثل H07RN-F مرنة في نطاق واسع من درجات الحرارة، وتقاوم الاحتكاك، وتناسب الأماكن الخارجية والرطبة. ولذلك هي الخيار المعتاد لتوصيلات المولدات والطاقة المؤقتة في الإمارات، حيث تبقى الكابلات تحت الشمس وتُسحب عبر المواقع وتُلف وتُفرد مرات كثيرة. أما أسلاك PVC المرنة فأخف وأرخص، لكن الأفضل إبقاؤها في الأماكن الداخلية وبعيداً عن الزيوت والإجهاد الميكانيكي الشديد.",
          ],
        },
        {
          heading: "اختيار المقاس",
          paragraphs: [
            "للكابلات المرنة قيم تيار خاصة بها، وهي عادة أقل من كابلات التركيب الثابت بالمقاس نفسه لأنها كثيراً ما تكون ملفوفة أو مجمعة أو ممدودة في ظروف حارة. افرد البكرات بالكامل عندما يكون الكابل تحت الحمل، وطبّق معامل التخفيض للحرارة المحيطة العالية، وتحقق من هبوط الجهد في التمديدات المؤقتة الطويلة. ولتوصيلات المولدات، اختر مقاس الكابل حسب تيار الحمل الكامل للمولد: نحو 1.44 أمبير لكل كيلوفولت أمبير عند 400 فولت.",
          ],
        },
        {
          heading: "العلامات والتوريد",
          paragraphs: [
            "نورد الكابلات المرنة من LS وRR Kabel ونسعّر علامات معتمدة أخرى عند الطلب. يمكن توريد الكابلات المرنة في لفات أو أطوال مقطوعة، ويمكننا تسعير القوابس والمقابس والأطراف المناسبة لتوصيلات المولدات.",
          ],
        },
        {
          "heading": "الفحص والاستبدال",
          "paragraphs": [
            "تتآكل الكابلات المرنة في المواقع. افحصها قبل الاستخدام بحثاً عن الجروح والأجزاء المسحوقة والموصلات الداخلية المكشوفة والقوابس التالفة. استبدل الكابلات التالفة بدلاً من لفها بالشريط العازل، واحمها حيث تعبر الأبواب أو مسارات المركبات، واحتفظ بأطوال احتياطية لتوصيلات المولدات حتى لا يوقف كابل تالف واحد العمل في الموقع."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر الكابلات المرنة",
        items: [
          "نوع الكابل أو رمزه (مثل 4G × 50 mm² H07RN-F)",
          "الاستخدام: توصيل مولد أو طاقة موقع أو معدات أو لحام",
          "الطول لكل مقاس وهل تحتاج إلى تركيب أطراف أو موصلات",
          "العلامات والمواصفات المعتمدة",
        ],
      },
      faqs: [
        {
          q: "ماذا يعني الرمز H07RN-F؟",
          a: "رمز موحد: H تعني موحد، و07 تعني 450/750 فولت، وR عزل مطاطي، وN غلاف من البولي كلوروبرين (من نوع النيوبرين)، وF موصل مرن من الفئة 5.",
        },
        {
          q: "أي كابل أستخدم لتوصيل المولد؟",
          a: "كابل مطاطي مرن مثل H07RN-F، أو كابلات مرنة مفردة للمولدات الكبيرة، بمقاس يناسب تيار الحمل الكامل للمولد مع تخفيض بسبب الحرارة واللف.",
        },
        {
          q: "هل يمكن استخدام كابل PVC المرن في الخارج؟",
          a: "ليس الخيار الأفضل. يتصلب PVC ويتشقق مع الوقت بسبب الأشعة فوق البنفسجية والحرارة والاحتكاك. الكابلات ذات الغلاف المطاطي مصممة للاستخدام الخارجي وفي المواقع.",
        },
        {
          q: "ماذا يعني 4G في رمز الكابل؟",
          a: "4G تعني أربعة موصلات منها موصل أرضي أخضر وأصفر. أما 4X فتعني أربعة موصلات بدون موصل أرضي.",
        },
        {
          "q": "ما أقصى طول لكابل توصيل المولد؟",
          "a": "لا يوجد حد ثابت، لكن هبوط الجهد وحماية المولد يحددان الطول العملي. في التمديدات الطويلة، كبّر المقاس وتحقق من أن قاطع المولد ما زال يفصل عطل التسرب الأرضي عند الطرف البعيد."
        },
        {
          "q": "هل تتأثر الكابلات المرنة بأشعة الشمس في الإمارات؟",
          "a": "نعم. الأشعة فوق البنفسجية والحرارة تسرّع تقادم الأغلفة، لذا اختر أغلفة مطاطية مقاومة للعوامل الجوية للاستخدام الخارجي، وأبعد الكابلات عن الأسطح الساخنة قدر الإمكان، واستبدلها عند ظهور التشققات."
        },
      ],
    },
  },
};
