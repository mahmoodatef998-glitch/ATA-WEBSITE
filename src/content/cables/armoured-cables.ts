import type { TopicEntry } from "../types";

export const armouredCables: TopicEntry = {
  slug: "armoured-cables",
  art: "armour",
  brands: ["LS", "RR Kabel"],
  siblings: ["lv-power-cables", "control-instrumentation-cables", "fire-resistant-lszh-cables"],
  content: {
    en: {
      meta: {
        title: "Armoured Cable Supplier in UAE: XLPE/SWA & AWA Cables",
        description:
          "Steel wire (SWA) and aluminium wire (AWA) armoured XLPE cables for UAE projects: buried feeders, plant rooms and outdoor runs, with PVC or LSZH sheaths.",
      },
      navLabel: "Armoured cables",
      h1: "Armoured Cables: XLPE/SWA and XLPE/AWA",
      intro:
        "Armoured cables have a layer of steel or aluminium wires under the outer sheath that protects them from crushing, impact and digging. ATA supplies SWA and AWA armoured XLPE cables with PVC or LSZH sheaths for buried feeders, plant rooms and outdoor runs across the UAE.",
      summary: "SWA and AWA armoured XLPE cables for buried and exposed runs.",
      sections: [
        {
          heading: "When to specify armoured cable",
          bullets: [
            "Direct burial in the ground, for example feeders to external lighting, gatehouses, pumps or villas in a compound.",
            "Outdoor runs on walls, roofs and cable trays exposed to impact.",
            "Plant rooms, car parks and industrial areas where cables can be hit by equipment.",
            "Where the specification uses the armour as part of the protective earth path, subject to the designer's checks.",
          ],
        },
        {
          heading: "SWA, AWA and other armour types",
          table: {
            caption: "Armour types",
            head: ["Armour", "Used on", "Why"],
            rows: [
              ["SWA (steel wire armour)", "Multicore cables", "Strong mechanical protection; magnetic fields of the cores cancel inside the cable"],
              ["AWA (aluminium wire armour)", "Single-core cables", "Non-magnetic, so it avoids heating from eddy currents around a single conductor"],
              ["STA (steel tape armour)", "Some multicore cables", "Resists crushing; less flexible and less common in UAE schedules"],
            ],
          },
        },
        {
          heading: "Typical construction",
          paragraphs: [
            "A typical UAE armoured power cable is described as Cu/XLPE/PVC/SWA/PVC: copper conductors, XLPE insulation, a PVC bedding layer, galvanised steel wire armour and a PVC outer sheath, rated 0.6/1 kV. Where low smoke and zero halogen are required, for example in public buildings and tunnels, the bedding and sheath are LSZH instead of PVC. Common references are IEC 60502-1, BS 5467 for PVC-sheathed XLPE cables and BS 6724 for LSZH-sheathed cables.",
          ],
        },
        {
          heading: "Installation points",
          bullets: [
            "Use glands that suit the armour and the location, for example outdoor glands with a seal on the outer sheath; the armour must be properly terminated and earthed at the gland.",
            "Respect the minimum bending radius in the manufacturer's data, typically several times the cable diameter.",
            "For buried cables, follow the specification for depth, sand bedding, warning tape and protective tiles or ducts.",
            "Check whether the armour alone is enough as a protective conductor; if not, add a separate earth core or cable.",
            "Derate for ground temperature and grouping where several cables share a trench.",
          ],
        },
        {
          heading: "Brands and supply",
          paragraphs: [
            "We supply armoured cables from LS and RR Kabel and quote other makes from your approved list where available. Tell us the drum lengths you can handle on site; long armoured runs are easier to pull from full drums than from joined cut lengths.",
          ],
        },
        {
          "heading": "Glands and accessories",
          "paragraphs": [
            "Every armoured cable end needs a gland that grips the armour and seals the sheath. Indoor glands (often called BW type) clamp the armour only; outdoor glands (often called CW type) also seal the outer sheath against dust and water; glands for hazardous areas need the right certification. Add earth tags, shrouds and lugs sized to the conductor. Ordering glands together with the cable avoids mismatches between the gland size and the cable's actual outer diameter."
          ]
        },
      ],
      rfq: {
        heading: "What to include in an armoured cable RFQ",
        items: [
          "Full description, for example 4C × 35 mm² Cu/XLPE/SWA/PVC 0.6/1 kV",
          "PVC or LSZH sheath, and the standard in the specification",
          "Length per size and preferred drum lengths",
          "Glands and accessories if you want them quoted together",
        ],
      },
      faqs: [
        {
          q: "Why do single-core cables use aluminium armour instead of steel?",
          a: "A single conductor carrying AC creates a magnetic field around it. Steel armour would carry eddy currents and heat up, so single-core cables use non-magnetic aluminium wire armour.",
        },
        {
          q: "Can the steel armour be used as the earth conductor?",
          a: "Sometimes. The designer must check that the armour's resistance and fault capacity are enough for the circuit. If not, a separate earth core or cable is added. Follow your specification.",
        },
        {
          q: "Do I need armoured cable inside a building?",
          a: "Not always. Cables on trays in electrical shafts are often unarmoured. Use armoured cable where it may be damaged, such as plant rooms, car parks and exposed outdoor runs.",
        },
        {
          q: "What does SWA stand for?",
          a: "Steel wire armour: a layer of galvanised steel wires wound around the cable under the outer sheath to protect it mechanically.",
        },
        {
          "q": "What is the difference between BW and CW glands?",
          "a": "BW glands clamp the armour and are used indoors in dry locations. CW glands also seal the outer sheath, so they are used outdoors and where dust or water can reach the termination."
        },
      ],
    },
    ar: {
      meta: {
        title: "كابلات مسلحة في الإمارات: كابلات XLPE/SWA وAWA",
        description:
          "كابلات XLPE مسلحة بأسلاك صلب SWA أو أسلاك ألمنيوم AWA لمشاريع الإمارات: للمغذيات المدفونة وغرف المعدات والتمديدات الخارجية، بغلاف PVC أو LSZH حسب المواصفة.",
      },
      navLabel: "الكابلات المسلحة",
      h1: "الكابلات المسلحة: XLPE/SWA وXLPE/AWA",
      intro:
        "للكابلات المسلحة طبقة من أسلاك الصلب أو الألمنيوم تحت الغلاف الخارجي تحميها من السحق والصدمات والحفر. تورّد ATA كابلات XLPE مسلحة SWA وAWA بغلاف PVC أو LSZH للمغذيات المدفونة وغرف المعدات والتمديدات الخارجية في كل الإمارات.",
      summary: "كابلات XLPE مسلحة SWA وAWA للتمديدات المدفونة والمكشوفة.",
      sections: [
        {
          heading: "متى تُحدد الكابل المسلح",
          bullets: [
            "الدفن المباشر في الأرض، مثل مغذيات الإنارة الخارجية وغرف الحراسة والمضخات والفلل داخل المجمعات.",
            "التمديدات الخارجية على الجدران والأسطح والحوامل المعرضة للصدمات.",
            "غرف المعدات والمواقف والمناطق الصناعية حيث قد تصطدم المعدات بالكابلات.",
            "حين تستخدم المواصفة التسليح كجزء من مسار التأريض الوقائي، بعد تحقق المصمم.",
          ],
        },
        {
          heading: "تسليح SWA وAWA وأنواع أخرى",
          table: {
            caption: "أنواع التسليح",
            head: ["التسليح", "يُستخدم في", "السبب"],
            rows: [
              ["SWA أسلاك صلب", "الكابلات متعددة الموصلات", "حماية ميكانيكية قوية، والمجالات المغناطيسية للموصلات تلغي بعضها داخل الكابل"],
              ["AWA أسلاك ألمنيوم", "الكابلات المفردة", "غير مغناطيسي، فيتجنب السخونة الناتجة عن التيارات الدوامية حول الموصل المفرد"],
              ["STA شريط صلب", "بعض الكابلات متعددة الموصلات", "يقاوم السحق، أقل مرونة وأقل شيوعاً في جداول الإمارات"],
            ],
          },
        },
        {
          heading: "التركيب المعتاد",
          paragraphs: [
            "يوصف كابل القوى المسلح المعتاد في الإمارات بـ Cu/XLPE/PVC/SWA/PVC: موصلات نحاسية، عزل XLPE، طبقة فرش PVC، تسليح بأسلاك صلب مجلفنة، وغلاف خارجي PVC، بجهد 0.6/1 كيلوفولت. وحين يُطلب كابل منخفض الدخان خالٍ من الهالوجين، كما في المباني العامة والأنفاق، تكون طبقة الفرش والغلاف من LSZH بدلاً من PVC. المراجع الشائعة IEC 60502-1، وBS 5467 لكابلات XLPE بغلاف PVC، وBS 6724 للكابلات بغلاف LSZH.",
          ],
        },
        {
          heading: "نقاط التركيب",
          bullets: [
            "استخدم جلاندات تناسب التسليح والموقع، مثل جلاندات خارجية بمانع تسرب على الغلاف الخارجي، ويجب إنهاء التسليح وتأريضه بشكل صحيح عند الجلاند.",
            "التزم بنصف قطر الانحناء الأدنى في بيانات الشركة المصنعة، وهو عادة عدة أضعاف قطر الكابل.",
            "للكابلات المدفونة، اتبع المواصفة في العمق وفرشة الرمل وشريط التحذير والبلاطات أو المواسير الواقية.",
            "تحقق مما إذا كان التسليح وحده كافياً كموصل وقائي، وإن لم يكن فأضف موصلاً أرضياً منفصلاً.",
            "طبّق معاملات حرارة التربة والتجميع حين تشترك عدة كابلات في خندق واحد.",
          ],
        },
        {
          heading: "العلامات والتوريد",
          paragraphs: [
            "نورد الكابلات المسلحة من LS وRR Kabel ونسعّر علامات أخرى من قائمتك المعتمدة حين تتوفر. أخبرنا بأطوال البكرات التي يمكنك التعامل معها في الموقع، فسحب التمديدات المسلحة الطويلة من بكرات كاملة أسهل من أطوال مقطوعة موصولة.",
          ],
        },
        {
          "heading": "الجلاندات والملحقات",
          "paragraphs": [
            "يحتاج كل طرف من أطراف الكابل المسلح إلى جلاند يمسك التسليح ويحكم إغلاق الغلاف. الجلاندات الداخلية (تُسمى غالباً BW) تثبت التسليح فقط، والجلاندات الخارجية (تُسمى غالباً CW) تحكم أيضاً إغلاق الغلاف الخارجي ضد الغبار والماء، أما جلاندات المناطق الخطرة فتحتاج إلى الشهادات المناسبة. أضف حلقات التأريض والأغطية والأطراف المناسبة لمقاس الموصل. طلب الجلاندات مع الكابل يتجنب عدم التطابق بين مقاس الجلاند والقطر الخارجي الفعلي للكابل."
          ]
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر الكابلات المسلحة",
        items: [
          "الوصف الكامل، مثل 4C × 35 mm² Cu/XLPE/SWA/PVC 0.6/1 kV",
          "غلاف PVC أو LSZH والمواصفة المذكورة في المشروع",
          "الطول لكل مقاس وأطوال البكرات المفضلة",
          "الجلاندات والملحقات إن أردت تسعيرها معاً",
        ],
      },
      faqs: [
        {
          q: "لماذا تستخدم الكابلات المفردة تسليح ألمنيوم بدلاً من الصلب؟",
          a: "يولد الموصل المفرد الذي يحمل تياراً متردداً مجالاً مغناطيسياً حوله. التسليح الصلب سيحمل تيارات دوامية ويسخن، لذلك تستخدم الكابلات المفردة تسليح أسلاك ألمنيوم غير مغناطيسي.",
        },
        {
          q: "هل يمكن استخدام التسليح الصلب كموصل أرضي؟",
          a: "أحياناً. يجب أن يتحقق المصمم من أن مقاومة التسليح وقدرته على تحمل العطل كافية للدائرة، وإلا يُضاف موصل أرضي منفصل. اتبع مواصفتك.",
        },
        {
          q: "هل أحتاج إلى كابل مسلح داخل المبنى؟",
          a: "ليس دائماً. الكابلات على الحوامل داخل الشفتات الكهربائية غالباً غير مسلحة. استخدم الكابل المسلح حيث قد يتعرض للتلف، مثل غرف المعدات والمواقف والتمديدات الخارجية المكشوفة.",
        },
        {
          q: "ماذا يعني SWA؟",
          a: "تسليح بأسلاك الصلب: طبقة من أسلاك الصلب المجلفنة ملفوفة حول الكابل تحت الغلاف الخارجي لحمايته ميكانيكياً.",
        },
        {
          "q": "ما الفرق بين جلاندات BW وCW؟",
          "a": "جلاندات BW تثبت التسليح وتُستخدم داخلياً في الأماكن الجافة. أما جلاندات CW فتحكم أيضاً إغلاق الغلاف الخارجي، لذلك تُستخدم خارجياً وحيث يمكن أن يصل الغبار أو الماء إلى نقطة الإنهاء."
        },
        {
          "q": "كم يجب أن يكون عمق دفن الكابل المسلح؟",
          "a": "تحدد المواصفة وقواعد الهيئة المحلية العمق المطلوب، ويعتمد على الجهد ومكان التمديد، مثل الطرق أو الحدائق أو الممرات. يُوضع الكابل عادة على فرشة رمل ناعم مع شريط تحذير فوقه، وبلاطات أو مواسير واقية عند عبور الطرق."
        },
      ],
    },
  },
};
