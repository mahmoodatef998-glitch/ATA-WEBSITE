import type { Hub } from "../types";
import { quickTableRows } from "@/lib/cable-calc";

export const cablesHub: Hub = {
  path: "/cables",
  art: "cable",
  content: {
    en: {
      meta: {
        title: "LV Power Cables & Wires Supplier in the UAE",
        description:
          "LV power, armoured XLPE/SWA, flexible, control and fire-resistant LSZH cables plus building wires, supplied across the UAE from LS, RR Kabel and other makes.",
      },
      navLabel: "Cables & wires",
      h1: "LV Power Cables and Building Wires in the UAE",
      intro:
        "ATA supplies low-voltage power cables, armoured cables, flexible cables, control and instrumentation cables, fire-resistant LSZH cables and building wires for UAE projects, matched to your cable schedule, standards and approved makes.",
      summary: "Power, armoured, flexible, control, fire-resistant and building wires.",
      sections: [
        {
          heading: "Cable types we supply",
          table: {
            caption: "LV cable families and where they are used",
            head: ["Cable type", "Typical construction", "Typical use"],
            rows: [
              ["LV power cable", "Cu or Al / XLPE or PVC / PVC, 0.6/1 kV", "Feeders on trays and in trunking inside buildings"],
              ["Armoured cable", "Cu or Al / XLPE / SWA or AWA / PVC or LSZH", "Buried feeders, plant rooms, external runs"],
              ["Flexible cable", "Class 5 Cu / rubber or PVC", "Generators, temporary power, moving equipment"],
              ["Control and instrumentation", "Multicore or paired, screened, optional armour", "Motor control, PLC I/O, sensors, BMS"],
              ["Fire-resistant and LSZH", "Cu / mica tape / XLPE / LSZH sheath", "Life-safety circuits, public buildings, tunnels"],
              ["Building wires", "Single-core Cu / PVC or LSZH, 450/750 V", "Final circuits in conduit and trunking"],
            ],
          },
        },
        {
          heading: "How to read a cable description",
          paragraphs: [
            "A BOQ line such as \"4C × 95 mm² Cu/XLPE/SWA/PVC 0.6/1 kV\" describes the cable from the inside out: four cores of 95 mm² copper conductor, XLPE insulation, steel wire armour, a PVC outer sheath, and a voltage rating of 0.6 kV to earth and 1 kV between conductors. Changing any part of that description changes the price, the current rating or the standard that applies, so we quote exactly the description in your schedule and flag any line that looks inconsistent.",
          ],
        },
        {
          heading: "Cable size quick table",
          paragraphs: [
            "The table shows typical current ratings for copper, XLPE-insulated, multicore armoured cables on a three-phase 400 V circuit at 30 °C ambient. UAE installations are often hotter and cables are grouped on trays, so the usable current is lower; use the cable size calculator to apply those factors and check voltage drop.",
          ],
          table: {
            caption: "Indicative current ratings, copper XLPE multicore armoured, three-phase",
            head: ["Size (mm²)", "Clipped direct (A)", "On perforated tray (A)"],
            rows: quickTableRows(),
            note: "Indicative only, based on IEC 60364-5-52 / BS 7671 tabulated values at 30 °C. Actual ratings depend on installation method, ambient temperature, grouping and the manufacturer's data.",
          },
        },
        {
          heading: "Standards you will see in cable schedules",
          bullets: [
            "IEC 60502-1: power cables with extruded insulation for 0.6/1 kV.",
            "BS 5467 and BS 6724: XLPE armoured cables, with PVC or low-smoke zero-halogen sheath.",
            "BS 6004 and BS 7211: PVC and LSZH single-core building wires.",
            "IEC 60228: conductor classes and resistance (class 2 stranded, class 5 flexible).",
            "IEC 60331 and BS 7846: fire resistance and circuit integrity during a fire.",
            "IEC 60332, IEC 61034 and IEC 60754: flame spread, smoke density and halogen acid gas tests.",
          ],
        },
        {
          heading: "Brands and sourcing",
          paragraphs: [
            "Brands we supply include LS and RR Kabel. Where your project has a different approved list, send it with the schedule and we will quote the makes on that list that we can source. Drum lengths, cut lengths and delivery dates are confirmed with each quotation.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a cable quotation",
        items: [
          "Cable schedule or BOQ with the full description of each cable",
          "Length per size, and whether you need full drums or cut lengths",
          "Approved makes and any test certificate requirements",
          "Delivery location and the dates you need material on site",
        ],
      },
      faqs: [
        {
          q: "What is the difference between XLPE and PVC insulated cables?",
          a: "XLPE runs at up to 90 °C in normal service against 70 °C for PVC, so an XLPE cable of the same size carries more current and handles short circuits better. Most UAE power feeders now use XLPE.",
        },
        {
          q: "When do I need an armoured cable?",
          a: "Use armoured cable when it is buried, run outdoors or exposed to mechanical damage, for example in plant rooms and car parks. Cables on trays inside electrical shafts are often unarmoured.",
        },
        {
          q: "Copper or aluminium cable?",
          a: "Copper carries more current per mm² and needs smaller terminations. Aluminium is lighter and cheaper for large feeders but needs a larger size for the same current and suitable lugs. The cable schedule usually decides.",
        },
        {
          q: "Do you supply cut lengths?",
          a: "Yes, cut lengths and full drums can both be quoted. Send the length per size and we will confirm what is available with the quotation.",
        },
        {
          q: "Which cables are needed for fire alarm and emergency circuits?",
          a: "Life-safety circuits normally need fire-resistant cables that keep working during a fire, usually with an LSZH sheath. The fire consultant's specification and the local Civil Defence requirements decide the exact category.",
        },
      ],
    },
    ar: {
      meta: {
        title: "كابلات كهرباء وأسلاك في الإمارات: توريد كابلات الجهد المنخفض",
        description:
          "توريد كابلات الجهد المنخفض والمسلحة XLPE/SWA والمرنة وكابلات التحكم والمقاومة للحريق LSZH وأسلاك المباني في الإمارات من LS وRR Kabel وعلامات معتمدة.",
      },
      navLabel: "الكابلات والأسلاك",
      h1: "كابلات الجهد المنخفض وأسلاك المباني في الإمارات",
      intro:
        "تورّد ATA كابلات القوى منخفضة الجهد والكابلات المسلحة والمرنة وكابلات التحكم والقياس والكابلات المقاومة للحريق LSZH وأسلاك المباني لمشاريع الإمارات، بما يطابق جدول الكابلات والمواصفات والعلامات المعتمدة في مشروعك.",
      summary: "كابلات قوى ومسلحة ومرنة وتحكم ومقاومة للحريق وأسلاك مبانٍ.",
      sections: [
        {
          heading: "أنواع الكابلات التي نوردها",
          table: {
            caption: "عائلات كابلات الجهد المنخفض واستخداماتها",
            head: ["نوع الكابل", "التركيب المعتاد", "الاستخدام المعتاد"],
            rows: [
              ["كابل قوى منخفض الجهد", "نحاس أو ألمنيوم / XLPE أو PVC / PVC، 0.6/1 كيلوفولت", "المغذيات على الحوامل وفي المجاري داخل المباني"],
              ["كابل مسلح", "نحاس أو ألمنيوم / XLPE / تسليح SWA أو AWA / غلاف PVC أو LSZH", "المغذيات المدفونة وغرف المعدات والتمديدات الخارجية"],
              ["كابل مرن", "نحاس فئة 5 / مطاط أو PVC", "المولدات والطاقة المؤقتة والمعدات المتحركة"],
              ["كابلات التحكم والقياس", "متعددة الموصلات أو أزواج، بحجب، مع تسليح اختياري", "التحكم في المحركات ومداخل PLC والحساسات ونظام إدارة المبنى"],
              ["كابلات مقاومة للحريق وLSZH", "نحاس / شريط ميكا / XLPE / غلاف LSZH", "دوائر السلامة والمباني العامة والأنفاق"],
              ["أسلاك المباني", "نحاس مفرد / PVC أو LSZH، 450/750 فولت", "الدوائر النهائية داخل المواسير والمجاري"],
            ],
          },
        },
        {
          heading: "كيف تقرأ وصف الكابل",
          paragraphs: [
            "سطر في جدول الكميات مثل \"4C × 95 mm² Cu/XLPE/SWA/PVC 0.6/1 kV\" يصف الكابل من الداخل إلى الخارج: أربعة موصلات نحاسية بمقطع 95 ملم²، عزل XLPE، تسليح بأسلاك صلب، غلاف خارجي PVC، وجهد مقنن 0.6 كيلوفولت إلى الأرض و1 كيلوفولت بين الموصلات. أي تغيير في هذا الوصف يغيّر السعر أو قيمة التيار أو المواصفة المنطبقة، لذلك نسعّر الوصف الوارد في جدولك تماماً وننبهك إلى أي سطر يبدو غير متسق.",
          ],
        },
        {
          heading: "جدول سريع لمقاسات الكابلات",
          paragraphs: [
            "يعرض الجدول قيم التيار المعتادة لكابلات نحاسية بعزل XLPE متعددة الموصلات ومسلحة على دائرة ثلاثية الطور 400 فولت عند حرارة محيطة 30 درجة مئوية. التركيبات في الإمارات غالباً أكثر حرارة والكابلات مجمّعة على الحوامل، لذا يكون التيار المسموح أقل. استخدم حاسبة مقاس الكابل لتطبيق هذه المعاملات والتحقق من هبوط الجهد.",
          ],
          table: {
            caption: "قيم تيار استرشادية لكابلات نحاس XLPE متعددة الموصلات مسلحة ثلاثية الطور",
            head: ["المقاس (ملم²)", "مثبت مباشرة على الجدار (أمبير)", "على حامل مثقب (أمبير)"],
            rows: quickTableRows(),
            note: "قيم استرشادية فقط مبنية على جداول IEC 60364-5-52 وBS 7671 عند 30 درجة. تعتمد القيم الفعلية على طريقة التمديد والحرارة المحيطة والتجميع وبيانات الشركة المصنعة.",
          },
        },
        {
          heading: "مواصفات ستجدها في جداول الكابلات",
          bullets: [
            "IEC 60502-1: كابلات القوى ذات العزل المبثوق لجهد 0.6/1 كيلوفولت.",
            "BS 5467 وBS 6724: كابلات XLPE مسلحة بغلاف PVC أو غلاف منخفض الدخان خالٍ من الهالوجين.",
            "BS 6004 وBS 7211: أسلاك المباني المفردة بعزل PVC أو LSZH.",
            "IEC 60228: فئات الموصلات ومقاومتها (فئة 2 مجدول، فئة 5 مرن).",
            "IEC 60331 وBS 7846: مقاومة الحريق واستمرارية الدائرة أثناء الحريق.",
            "IEC 60332 وIEC 61034 وIEC 60754: اختبارات انتشار اللهب وكثافة الدخان وغازات الأحماض الهالوجينية.",
          ],
        },
        {
          heading: "العلامات والتوريد",
          paragraphs: [
            "من العلامات التي نوردها LS وRR Kabel. وإذا كانت لمشروعك قائمة معتمدة مختلفة، أرسلها مع الجدول وسنسعّر العلامات المتاحة لنا من تلك القائمة. تُؤكَّد أطوال البكرات والأطوال المقطوعة ومواعيد التسليم مع كل عرض سعر.",
          ],
        },
      ],
      rfq: {
        heading: "ما الذي ترسله لعرض سعر الكابلات",
        items: [
          "جدول الكابلات أو جدول الكميات مع الوصف الكامل لكل كابل",
          "الطول لكل مقاس، وهل تحتاج بكرات كاملة أم أطوالاً مقطوعة",
          "العلامات المعتمدة ومتطلبات شهادات الاختبار إن وجدت",
          "موقع التسليم والمواعيد المطلوبة لوصول المواد إلى الموقع",
        ],
      },
      faqs: [
        {
          q: "ما الفرق بين الكابلات المعزولة بـ XLPE والمعزولة بـ PVC؟",
          a: "يعمل XLPE حتى 90 درجة مئوية في الخدمة العادية مقابل 70 درجة لـ PVC، لذلك يحمل كابل XLPE بالمقاس نفسه تياراً أعلى ويتحمل تيار القصر بشكل أفضل. تستخدم معظم مغذيات القوى في الإمارات اليوم عزل XLPE.",
        },
        {
          q: "متى أحتاج إلى كابل مسلح؟",
          a: "استخدم الكابل المسلح عند الدفن أو التمديد الخارجي أو التعرض لأضرار ميكانيكية، كما في غرف المعدات والمواقف. أما الكابلات على الحوامل داخل الشفتات الكهربائية فغالباً غير مسلحة.",
        },
        {
          q: "كابل نحاس أم ألمنيوم؟",
          a: "يحمل النحاس تياراً أكبر لكل ملم² ويحتاج أطرافاً أصغر. أما الألمنيوم فأخف وأرخص للمغذيات الكبيرة لكنه يحتاج مقاساً أكبر للتيار نفسه وأطرافاً مناسبة. جدول الكابلات هو الذي يحدد عادة.",
        },
        {
          q: "هل توردون أطوالاً مقطوعة؟",
          a: "نعم، يمكن تسعير الأطوال المقطوعة والبكرات الكاملة. أرسل الطول لكل مقاس وسنؤكد المتاح مع عرض السعر.",
        },
        {
          q: "ما الكابلات المطلوبة لدوائر إنذار الحريق والطوارئ؟",
          a: "تحتاج دوائر السلامة عادة إلى كابلات مقاومة للحريق تستمر في العمل أثناء الحريق، وغالباً بغلاف LSZH. تحدد مواصفة استشاري الحريق ومتطلبات الدفاع المدني المحلية الفئة الدقيقة.",
        },
      ],
    },
  },
};
