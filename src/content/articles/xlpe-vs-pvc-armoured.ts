import type { Article } from "../types";

/** Insulation properties used in the comparison table (conductor temperatures, °C). Unit-tested. */
export const INSULATION = {
  pvc: { continuous: 70, shortCircuit: 160 },
  xlpe: { continuous: 90, shortCircuit: 250 },
} as const;

export const xlpeVsPvc: Article = {
  slug: "xlpe-vs-pvc-armoured-cables",
  published: "2026-12-14",
  art: "armour",
  related: [
    "/cables/armoured-cables",
    "/cables/lv-power-cables",
    "/cables/fire-resistant-lszh-cables",
    "/tools/cable-size-calculator",
    "/news/cable-sizing-uae-guide",
  ],
  content: {
    en: {
      meta: {
        title: "XLPE vs PVC Cables, Armoured vs Unarmoured: Which to Use",
        description:
          "How XLPE and PVC insulation differ in temperature and current rating, when a cable needs steel or aluminium armour, and how to write the cable spec in an RFQ.",
      },
      navLabel: "XLPE vs PVC, armoured vs unarmoured",
      h1: "XLPE vs PVC cables, armoured vs unarmoured: when to use which",
      intro:
        "Choose XLPE insulation when you want more current from the same conductor size and better behaviour under short circuit; PVC still suits many final circuits. Choose armour when the cable is buried, exposed to damage or run outside protected containment; inside trunking or conduit, unarmoured cable is usually enough.",
      summary: "Insulation, armour and sheath: what each choice changes and how to specify it.",
      sections: [
        {
          heading: "The short answer",
          bullets: [
            "Insulation (XLPE or PVC) sets how hot the conductor may run, and therefore how much current a given size can carry.",
            "Armour (steel wire, aluminium wire or steel tape) is mechanical protection. It does not change the current rating much, but it changes where the cable may go and how it is glanded and earthed.",
            "The outer sheath (PVC or LSZH) decides how the cable behaves in a fire and in sunlight, which matters in towers, hospitals, tunnels and on rooftops.",
            "These are three separate choices. A cable described as Cu/XLPE/SWA/PVC has copper conductors, XLPE insulation, steel wire armour and a PVC outer sheath.",
          ],
        },
        {
          heading: "XLPE and PVC insulation compared",
          paragraphs: [
            "PVC is a thermoplastic: it softens as it heats. XLPE (cross-linked polyethylene) is a thermoset: once cross-linked it does not soften in the same way, so it can run hotter in service and survive a higher temperature for the few seconds of a short circuit.",
          ],
          table: {
            caption: "PVC and XLPE insulation for LV power cables (0.6/1 kV)",
            head: ["Property", "PVC", "XLPE"],
            rows: [
              ["Maximum conductor temperature in normal service", "70 °C", "90 °C"],
              ["Maximum conductor temperature during a short circuit", "160 °C", "250 °C"],
              ["Current rating for the same size and installation method", "Lower", "Higher"],
              ["Behaviour in fire", "Contains halogens: dense smoke and acid gas", "Halogen-free insulation; the sheath decides the cable's overall fire behaviour"],
              ["Common cable standards", "IEC 60502-1, IEC 60227 (wiring cables)", "IEC 60502-1, BS 5467, BS 6724 (LSZH sheath)"],
            ],
            note: "The short-circuit limit for PVC is lower for conductors above 300 mm². Use the values in the standard your design follows (for example IEC 60364-4-43 or BS 7671) and the cable maker's data.",
          },
        },
        {
          heading: "Why XLPE often means a smaller cable, and when it does not",
          paragraphs: [
            "Because XLPE may run at 90 °C, its tabulated current ratings are higher than PVC for the same conductor size and installation method. In hot UAE plant rooms and ducts, where correction factors already cut the rating, that margin often saves one conductor size.",
            "Three things can take the saving away. First, voltage drop: on long runs the conductor size is set by voltage drop, and voltage drop does not depend on the insulation. Second, terminals: many breakers and busbar terminals are only rated for conductors at 70 °C, and when they are, the cable has to be sized on the 70 °C ratings whatever its insulation. Third, the earth fault loop: a smaller phase conductor raises loop impedance and can stop the protective device disconnecting in time.",
            "Run the numbers both ways in the [cable size calculator](/tools/cable-size-calculator), and see the [cable sizing guide](/news/cable-sizing-uae-guide) for how correction factors and voltage drop combine.",
          ],
        },
        {
          heading: "What armour is for",
          paragraphs: [
            "Armour is a layer of metal wires or tape laid over the inner sheath. It protects the cores from crushing, impact and digging, and on most multicore cables it is earthed at both ends through the gland.",
          ],
          bullets: [
            "SWA (steel wire armour): the usual choice for multicore LV cables in the ground, in trenches and on open tray.",
            "AWA (aluminium wire armour): used on single-core AC cables. Steel is magnetic, so steel armour around a single core carrying AC would heat up from induced currents.",
            "STA (steel tape armour): found on some IEC-style cable designs; it resists crushing but is less flexible than wire armour.",
          ],
        },
        {
          heading: "When to use armoured cable",
          bullets: [
            "Direct burial in the ground, and cables pulled through underground ducts between buildings.",
            "External runs on walls, rooftops and open cable tray where the cable can be knocked or walked on.",
            "Plant rooms, car parks, workshops and factories where forklifts, tools and maintenance work are near the cable.",
            "Supplies to pumps, chillers, generators and other equipment outdoors, where the last metre of cable is the most exposed.",
            "Wherever the specification or the consultant asks for it, which on many UAE projects covers all sub-main feeders.",
          ],
          outro: [
            "Our [armoured cables page](/cables/armoured-cables) lists the constructions we supply and what to send for a quotation.",
          ],
        },
        {
          heading: "When unarmoured cable is enough",
          paragraphs: [
            "Inside a building, a cable that runs in steel conduit, closed trunking or a protected riser already has mechanical protection, so armour adds weight, bending radius and gland work without much benefit. Unarmoured XLPE or PVC cables are also easier to pull through long conduit runs and to terminate inside crowded distribution boards.",
            "Final circuits for lighting and small power are normally single-core wiring cables in conduit or multicore unarmoured cables on protected routes. Check the specification first: some consultants ask for armour on every cable outside a riser.",
          ],
        },
        {
          heading: "Sheath, fire and sunlight",
          paragraphs: [
            "The outer sheath is what people see and what burns first. A PVC sheath releases dense smoke and hydrogen chloride in a fire. In escape routes, hospitals, towers, tunnels and other enclosed public spaces, specifications usually ask for an LSZH (low smoke, zero halogen) sheath, and for circuits that must keep working during a fire, a fire-resistant cable. Our [fire-resistant and LSZH cables page](/cables/fire-resistant-lszh-cables) covers those types.",
            "For cables in direct sun on rooftops and outdoor tray, ask for a sheath compound that is stated to resist UV, or protect the route with covers. Sun on a cable also raises its temperature, which is one more reason to apply the correction factors properly.",
          ],
        },
        {
          heading: "Glands and earthing the armour",
          paragraphs: [
            "An armoured cable needs a gland that clamps the armour and connects it to the earthed gland plate of the board. Glands are chosen for the cable's outer diameter and armour type and for indoor or outdoor use; outdoor glands have a seal on the outer sheath as well.",
            "Some designs use steel wire armour as the circuit protective conductor; many specifications ask for a separate earth core or an earth conductor run alongside. Either way, the designer verifies that the protective conductor is adequate for the fault current and disconnection time. Do not assume the armour is enough without that check.",
          ],
        },
        {
          heading: "How to write the cable in an enquiry",
          paragraphs: [
            "A complete cable description saves a round of questions. Give each item of the cable schedule in this order: number of cores and size, conductor, insulation, armour, sheath, voltage rating and standard. For example: 4C × 95 mm² Cu/XLPE/SWA/PVC 0.6/1 kV to BS 5467, or 1C × 240 mm² Cu/XLPE/AWA/LSZH 0.6/1 kV.",
            "Add the length of each run, the drum lengths you can accept, and whether the cable is for a submittal with datasheets and test certificates. Lead time is confirmed on request for each item.",
          ],
        },
      ],
      rfq: {
        heading: "Send this with a cable enquiry",
        items: [
          "Cable schedule: cores, size, conductor, insulation, armour, sheath and voltage rating for each run",
          "Standard required (for example IEC 60502-1, BS 5467 or BS 6724) and any approved-make list",
          "Total length per size and acceptable drum lengths",
          "Installation: buried, ducted, on tray, in conduit, or in direct sun",
          "Documents needed for the submittal: datasheets, type test reports, routine test certificates",
        ],
      },
      faqs: [
        {
          q: "Can I always use a smaller XLPE cable instead of PVC?",
          a: "Only if voltage drop, the earth fault loop and the terminal temperature rating of the connected equipment all allow it. Where terminals are rated for 70 °C, size the XLPE cable on the 70 °C ratings.",
        },
        {
          q: "Why is single-core armoured cable aluminium-armoured?",
          a: "Steel is magnetic. Around a single core carrying alternating current, steel armour would carry induced currents and heat up. Aluminium wire armour avoids that.",
        },
        {
          q: "Does armour increase the current a cable can carry?",
          a: "Not in any useful way. The current rating comes from the conductor, the insulation and the installation method. Armour is there for mechanical protection.",
        },
        {
          q: "Is the armour enough as the earth conductor?",
          a: "Sometimes, but it must be checked for the fault current and disconnection time, and many specifications ask for a separate earth conductor anyway. Follow the design and the specification.",
        },
        {
          q: "Do you supply both XLPE and PVC armoured cables?",
          a: "Yes. We supply LV power cables in both insulations, armoured and unarmoured, from the makes listed on our brand pages. Send your cable schedule and we confirm availability and lead time for each size.",
        },
      ],
    },
    ar: {
      meta: {
        title: "كابل XLPE أم PVC، ومسلّح أم غير مسلّح: متى تستخدم كلاً منها",
        description:
          "الفرق بين عزل XLPE وعزل PVC في الحرارة وتحمّل التيار، ومتى يحتاج الكابل إلى تسليح بأسلاك الصلب أو الألمنيوم، وكيف تكتب مواصفة الكابل في طلب عرض السعر.",
      },
      navLabel: "XLPE أم PVC، مسلّح أم غير مسلّح",
      h1: "كابلات XLPE أم PVC، ومسلّحة أم غير مسلّحة: متى تستخدم كلاً منها",
      intro:
        "اختر عزل XLPE عندما تريد تياراً أكبر من المقطع نفسه وتحملاً أفضل لقصر الدائرة، ويبقى PVC مناسباً لكثير من الدوائر النهائية. واختر الكابل المسلّح عندما يُدفن أو يتعرض للصدمات أو يمر خارج مسار محمي، أما داخل المجاري والمواسير فالكابل غير المسلّح يكفي عادة.",
      summary: "العزل والتسليح والغلاف الخارجي: ماذا يغيّر كل اختيار وكيف تكتبه في المواصفة.",
      sections: [
        {
          heading: "الإجابة المختصرة",
          bullets: [
            "العزل (XLPE أو PVC) يحدد أقصى حرارة يعمل عليها الموصل، وبالتالي التيار الذي يتحمله المقطع.",
            "التسليح (أسلاك صلب أو أسلاك ألمنيوم أو شريط صلب) حماية ميكانيكية. لا يغيّر تحمّل التيار تقريباً، لكنه يحدد أين يمكن تمديد الكابل وكيف يُثبّت في الجلاند ويُؤرّض.",
            "الغلاف الخارجي (PVC أو LSZH) يحدد سلوك الكابل في الحريق وتحت الشمس، وهذا مهم في الأبراج والمستشفيات والأنفاق وعلى الأسطح.",
            "هذه ثلاثة اختيارات منفصلة. الكابل الموصوف بـ Cu/XLPE/SWA/PVC موصلاته نحاس وعزله XLPE وتسليحه أسلاك صلب وغلافه الخارجي PVC.",
          ],
        },
        {
          heading: "مقارنة بين عزل XLPE وعزل PVC",
          paragraphs: [
            "مادة PVC لدائن حرارية تلين كلما سخنت. أما XLPE، أي البولي إيثيلين المتشابك، فمادة متصلدة حرارياً لا تلين بالطريقة نفسها بعد التشابك، فتتحمل حرارة تشغيل أعلى، وتتحمل حرارة أعلى خلال الثواني القليلة لقصر الدائرة.",
          ],
          table: {
            caption: "عزل PVC وعزل XLPE في كابلات القوى للجهد المنخفض 0.6/1 كيلوفولت",
            head: ["الخاصية", "PVC", "XLPE"],
            rows: [
              ["أقصى حرارة للموصل في التشغيل العادي", "70 °م", "90 °م"],
              ["أقصى حرارة للموصل أثناء قصر الدائرة", "160 °م", "250 °م"],
              ["تحمّل التيار للمقطع نفسه وطريقة التمديد نفسها", "أقل", "أعلى"],
              ["السلوك في الحريق", "يحتوي على هالوجينات: دخان كثيف وغازات حمضية", "عزل خالٍ من الهالوجين، والغلاف الخارجي هو ما يحدد سلوك الكابل كله في الحريق"],
              ["مواصفات شائعة", "IEC 60502-1 وIEC 60227 لأسلاك التمديدات", "IEC 60502-1 وBS 5467 وBS 6724 للغلاف LSZH"],
            ],
            note: "حد حرارة قصر الدائرة لعزل PVC أقل في الموصلات الأكبر من 300 مم². استخدم القيم الواردة في المواصفة التي يتبعها التصميم، مثل IEC 60364-4-43 أو BS 7671، وبيانات الشركة المصنعة للكابل.",
          },
        },
        {
          heading: "لماذا يعني XLPE غالباً كابلاً أصغر، ومتى لا يعني ذلك",
          paragraphs: [
            "لأن XLPE يعمل حتى 90 °م، فقيم تحمّل التيار في الجداول أعلى من PVC للمقطع نفسه وطريقة التمديد نفسها. وفي غرف المعدات والمجاري الحارة في الإمارات، حيث تخفّض معاملات التصحيح التحمّل أصلاً، يوفّر هذا الهامش في أحيان كثيرة مقطعاً كاملاً.",
            "ثلاثة أمور قد تلغي هذا التوفير. الأول هبوط الجهد: في المسافات الطويلة يحدد هبوط الجهد المقطع، وهبوط الجهد لا يتأثر بنوع العزل. الثاني أطراف التوصيل: كثير من القواطع وأطراف القضبان مصنّفة لموصلات تعمل على 70 °م فقط، وعندها يُحسب الكابل على قيم 70 °م أياً كان عزله. الثالث حلقة عطل الأرضي: الموصل الأصغر يرفع معاوقة الحلقة، وقد يمنع جهاز الحماية من الفصل في الزمن المطلوب.",
            "جرّب الحالتين في [حاسبة مقاس الكابل](/tools/cable-size-calculator)، وراجع [دليل حساب مقاس الكابل](/news/cable-sizing-uae-guide) لترى كيف تجتمع معاملات التصحيح مع هبوط الجهد.",
          ],
        },
        {
          heading: "ما وظيفة التسليح",
          paragraphs: [
            "التسليح طبقة من الأسلاك أو الشريط المعدني فوق الغلاف الداخلي. يحمي الموصلات من السحق والصدمات وأعمال الحفر، ويُؤرّض في معظم الكابلات متعددة الموصلات من الطرفين عبر الجلاند.",
          ],
          bullets: [
            "SWA أي التسليح بأسلاك الصلب: الاختيار المعتاد للكابلات متعددة الموصلات المدفونة في الأرض أو الخنادق أو على الحوامل المكشوفة.",
            "AWA أي التسليح بأسلاك الألمنيوم: يُستخدم في الكابلات أحادية الموصل للتيار المتردد، لأن الصلب مادة مغناطيسية، فلو أحاط بموصل واحد يحمل تياراً متردداً لسخن بفعل التيارات المستحثة.",
            "STA أي التسليح بشريط الصلب: موجود في بعض تصاميم الكابلات وفق مواصفات IEC، يقاوم السحق لكنه أقل مرونة من التسليح بالأسلاك.",
          ],
        },
        {
          heading: "متى تستخدم الكابل المسلّح",
          bullets: [
            "الدفن المباشر في الأرض، والكابلات المسحوبة في مجاري أرضية بين المباني.",
            "التمديدات الخارجية على الجدران والأسطح والحوامل المكشوفة حيث قد يُصدم الكابل أو يُداس.",
            "غرف المعدات ومواقف السيارات والورش والمصانع حيث تعمل الرافعات والعدد وأعمال الصيانة قرب الكابل.",
            "تغذية المضخات والمبردات والمولدات والمعدات الخارجية، حيث يكون المتر الأخير من الكابل أكثر الأجزاء عرضة للضرر.",
            "حيثما تطلبه المواصفة أو الاستشاري، وهذا يشمل في مشاريع كثيرة بالإمارات كل كابلات التغذية الفرعية.",
          ],
          outro: [
            "تعرض [صفحة الكابلات المسلّحة](/cables/armoured-cables) التركيبات التي نوردها وما تحتاج إلى إرساله لعرض السعر.",
          ],
        },
        {
          heading: "متى يكفي الكابل غير المسلّح",
          paragraphs: [
            "داخل المبنى، الكابل الذي يمر في مواسير صلب أو مجارٍ مغلقة أو شافت محمي يتمتع بحماية ميكانيكية أصلاً، فيضيف التسليح وزناً ونصف قطر انحناء أكبر وعمل جلاندات إضافياً دون فائدة تُذكر. كما أن كابلات XLPE وPVC غير المسلّحة أسهل في السحب داخل المواسير الطويلة وفي التوصيل داخل لوحات التوزيع المزدحمة.",
            "دوائر الإنارة والمقابس النهائية تُمدّد عادة بأسلاك أحادية داخل المواسير أو بكابلات متعددة الموصلات غير مسلّحة في مسارات محمية. راجع المواصفة أولاً، فبعض الاستشاريين يطلبون التسليح لكل كابل خارج الشافت.",
          ],
        },
        {
          heading: "الغلاف الخارجي والحريق والشمس",
          paragraphs: [
            "الغلاف الخارجي هو أول ما تراه وأول ما يحترق. غلاف PVC يطلق دخاناً كثيفاً وغاز كلوريد الهيدروجين في الحريق. لذلك تطلب المواصفات عادة غلافاً LSZH قليل الدخان وخالياً من الهالوجين في مسارات الهروب والمستشفيات والأبراج والأنفاق والأماكن العامة المغلقة، وتطلب كابلاً مقاوماً للحريق للدوائر التي يجب أن تستمر في العمل أثناء الحريق. تشرح [صفحة الكابلات المقاومة للحريق وLSZH](/cables/fire-resistant-lszh-cables) هذه الأنواع.",
            "للكابلات المعرضة للشمس المباشرة على الأسطح والحوامل الخارجية، اطلب غلافاً مذكوراً في بياناته أنه مقاوم للأشعة فوق البنفسجية، أو احمِ المسار بأغطية. الشمس ترفع حرارة الكابل أيضاً، وهذا سبب إضافي لتطبيق معاملات التصحيح كما يجب.",
          ],
        },
        {
          heading: "الجلاندات وتأريض التسليح",
          paragraphs: [
            "يحتاج الكابل المسلّح إلى جلاند يثبّت التسليح ويوصله بلوح الجلاندات المؤرّض في اللوحة. يُختار الجلاند حسب القطر الخارجي للكابل ونوع التسليح ومكان التركيب داخلياً أو خارجياً، وللجلاندات الخارجية مانع تسرب إضافي على الغلاف الخارجي.",
            "بعض التصاميم تستخدم تسليح أسلاك الصلب موصلاً للحماية، وكثير من المواصفات تطلب موصل أرضي منفصلاً داخل الكابل أو ممدداً بجانبه. وفي الحالتين يتحقق المصمم من أن موصل الحماية كافٍ لتيار العطل وزمن الفصل. لا تفترض أن التسليح يكفي دون هذا التحقق.",
          ],
        },
        {
          heading: "كيف تكتب الكابل في طلب عرض السعر",
          paragraphs: [
            "الوصف الكامل للكابل يوفّر جولة من الأسئلة. اكتب كل بند في جدول الكابلات بهذا الترتيب: عدد الموصلات والمقطع، ومادة الموصل، والعزل، والتسليح، والغلاف، وجهد التشغيل، والمواصفة. مثال: 4C × 95 مم² Cu/XLPE/SWA/PVC بجهد 0.6/1 كيلوفولت وفق BS 5467، أو 1C × 240 مم² Cu/XLPE/AWA/LSZH بجهد 0.6/1 كيلوفولت.",
            "أضف طول كل مسار وأطوال البكرات المقبولة، وهل الكابل لملف اعتماد يحتاج إلى نشرات فنية وشهادات اختبار. مدة التوريد تُؤكَّد عند الطلب لكل بند.",
          ],
        },
      ],
      rfq: {
        heading: "أرسل هذه البيانات مع طلب الكابلات",
        items: [
          "جدول الكابلات: عدد الموصلات والمقطع ومادة الموصل والعزل والتسليح والغلاف وجهد التشغيل لكل مسار",
          "المواصفة المطلوبة مثل IEC 60502-1 أو BS 5467 أو BS 6724، وأي قائمة علامات معتمدة",
          "الطول الإجمالي لكل مقطع وأطوال البكرات المقبولة",
          "طريقة التمديد: دفن أو مجارٍ أرضية أو حوامل أو مواسير أو تعرض مباشر للشمس",
          "مستندات ملف الاعتماد: النشرات الفنية وتقارير اختبار النوع وشهادات الاختبار الروتيني",
        ],
      },
      faqs: [
        {
          q: "هل يمكنني دائماً استخدام كابل XLPE أصغر بدلاً من PVC؟",
          a: "فقط إذا سمح بذلك هبوط الجهد وحلقة عطل الأرضي وتصنيف حرارة أطراف المعدات الموصولة. إذا كانت الأطراف مصنّفة لـ 70 °م فاحسب كابل XLPE على قيم 70 °م.",
        },
        {
          q: "لماذا يكون تسليح الكابل أحادي الموصل من الألمنيوم؟",
          a: "لأن الصلب مادة مغناطيسية. لو أحاط تسليح صلب بموصل واحد يحمل تياراً متردداً لمرت فيه تيارات مستحثة وسخن. تسليح أسلاك الألمنيوم يتجنب ذلك.",
        },
        {
          q: "هل يزيد التسليح التيار الذي يتحمله الكابل؟",
          a: "ليس بشكل يُعتد به. تحمّل التيار يأتي من الموصل والعزل وطريقة التمديد، أما التسليح فوظيفته الحماية الميكانيكية.",
        },
        {
          q: "هل يكفي التسليح موصلاً للأرضي؟",
          a: "أحياناً، لكن يجب التحقق منه مقابل تيار العطل وزمن الفصل، وكثير من المواصفات تطلب موصل أرضي منفصلاً في كل الأحوال. اتبع التصميم والمواصفة.",
        },
        {
          q: "هل توردون كابلات مسلّحة بعزل XLPE وPVC؟",
          a: "نعم. نورد كابلات القوى للجهد المنخفض بالعزلين، مسلّحة وغير مسلّحة، من العلامات المذكورة في صفحات العلامات التجارية. أرسل جدول الكابلات ونؤكد التوفر ومدة التوريد لكل مقطع.",
        },
      ],
    },
  },
};
