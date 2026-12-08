import type { Article } from "../types";

/**
 * Worked example inputs. The numbers in the copy are unit-tested against src/lib/cable-calc.ts,
 * so changing the calculator's tables without updating this article fails `npm test`.
 */
export const CABLE_EXAMPLE = {
  phases: 3 as const,
  load: 60,
  loadUnit: "kW" as const,
  powerFactor: 0.85,
  lengthM: 80,
  longLengthM: 300,
  method: "E" as const,
  conductor: "cu" as const,
  ambientC: 50,
  grouped: 4,
  maxVdPct: 4,
};

export const cableSizing: Article = {
  slug: "cable-sizing-uae-guide",
  published: "2026-12-08",
  art: "cable",
  related: [
    "/tools/cable-size-calculator",
    "/cables/lv-power-cables",
    "/cables/armoured-cables",
    "/cables",
    "/cables/fire-resistant-lszh-cables",
  ],
  content: {
    en: {
      meta: {
        title: "Cable Sizing in the UAE: Current, Voltage Drop, Installation",
        description:
          "Size LV cables for UAE conditions: design current, breaker, ambient and grouping factors, voltage drop and fault checks, with a worked 60 kW example.",
      },
      navLabel: "Cable sizing in the UAE",
      h1: "Cable sizing in the UAE: current, voltage drop and installation method",
      intro:
        "A cable is the right size when the design current is no more than the breaker rating, the breaker rating is no more than the cable's capacity after correction for heat and grouping, and the voltage drop stays within the limit. Then you check that the cable survives a fault and lets the protection disconnect in time.",
      summary:
        "Ib ≤ In ≤ Iz, voltage drop and fault checks, with a worked 60 kW example.",
      sections: [
        {
          heading: "The rule in one line",
          paragraphs: [
            "Three conditions make a cable big enough: the design current Ib is no more than the protective device rating In; In is no more than the cable's current-carrying capacity Iz after correction for how and where it is installed; and the voltage drop at the far end stays inside the limit. Two more checks confirm that the cable survives a short circuit and that the protection disconnects an earth fault in time.",
            "In short: Ib ≤ In ≤ Iz, voltage drop within the limit, fault withstand and disconnection checked.",
          ],
        },
        {
          heading: "Step 1: design current and protective device",
          paragraphs: [
            "For a three-phase load at 400 V, Ib = P ÷ (√3 × 400 × power factor). For a single-phase load at 230 V, Ib = P ÷ (230 × power factor). Then choose the protective device rating In at or just above Ib.",
            "Motors, welders and loads with high inrush need a closer look at the device's characteristic, but the cable is still sized against In, not against the load alone.",
          ],
        },
        {
          heading: "Step 2: correct the rating for UAE conditions",
          paragraphs: [
            "Current ratings are published for a reference condition: 30 °C air for cables in air. Real installations are hotter and more crowded, so the tabulated rating It is reduced by correction factors: Iz = It × Ca × Cg. The cable you need therefore has a tabulated rating of at least In ÷ (Ca × Cg).",
          ],
          bullets: [
            "Ca, ambient temperature. UAE project specifications usually set a design ambient for cables in air well above the 30 °C reference, often between 40 °C and 50 °C. For 90 °C XLPE insulation at 50 °C, IEC 60364-5-52 gives a factor of 0.82.",
            "Cg, grouping. Cables run together heat each other. Four multicore circuits touching in a single layer on a perforated tray have a factor of 0.77.",
            "Other factors where they apply: thermal insulation around the cable, soil thermal resistivity and ground temperature for buried cables, and harmonic currents in the neutral.",
          ],
        },
        {
          heading: "Step 3: installation method",
          paragraphs: [
            "The same cable carries a different current depending on how it is installed, because heat escapes more easily in open air than through a wall or a conduit. IEC 60364-5-52 uses reference installation methods, including these:",
          ],
          bullets: [
            "Method C: clipped direct to a wall or on a non-perforated tray.",
            "Method E: multicore cable on a perforated tray or ladder, or in free air.",
            "Method D: in the ground, direct or in ducts; ratings depend on soil conditions.",
            "Methods A and B: in conduit or trunking, with lower ratings.",
          ],
          outro: [
            "Our [cable size calculator](/tools/cable-size-calculator) covers methods C and E for multicore armoured XLPE cables. For buried runs, send the route details and soil data with your enquiry.",
          ],
        },
        {
          heading: "Step 4: voltage drop",
          paragraphs: [
            "For a three-phase circuit the drop is approximately √3 × Ib × L × (R cos φ + X sin φ), with R and X per unit length at operating temperature. Long runs to pumps, car park lighting or outdoor equipment are where voltage drop, not current, sets the size.",
            "IEC 60364-5-52 Annex G and BS 7671 Appendix 4 suggest 3 % for lighting and 5 % for other uses, from the origin of an installation supplied from a public low-voltage network. The project specification and the local authority's regulations set the limit you must meet, so use theirs.",
          ],
        },
        {
          heading: "Step 5: fault and earth-fault checks",
          paragraphs: [
            "The cable must survive the short-circuit energy until the protection clears it. The adiabatic check is S ≥ √(I²t) ÷ k, where S is the conductor size in mm², I the fault current in amps, t the disconnection time in seconds, and k a constant for the conductor and insulation:",
          ],
          bullets: [
            "Copper, XLPE: k = 143",
            "Copper, PVC: k = 115",
            "Aluminium, XLPE: k = 94",
            "Aluminium, PVC: k = 76",
          ],
          outro: [
            "For example, 10 kA cleared in 0.1 s needs S ≥ √(10,000² × 0.1) ÷ 143 ≈ 22 mm² of copper with XLPE insulation. Where the breaker limits the let-through energy, use the manufacturer's I²t value instead. Finally, the earth fault loop impedance must be low enough for the device to disconnect within the time IEC 60364-4-41 or BS 7671 requires for that circuit.",
          ],
        },
        {
          heading: "Worked example: a 60 kW load on a tray at 50 °C",
          paragraphs: [
            "A 60 kW three-phase load at power factor 0.85, 80 m from its board, on a perforated tray with three other circuits, design ambient 50 °C, copper armoured XLPE cable, voltage drop limit 4 %.",
          ],
          bullets: [
            "Design current: 60,000 ÷ (√3 × 400 × 0.85) ≈ 102 A, so the breaker is 125 A.",
            "Correction factors: ambient 0.82, grouping 0.77 for four circuits on a perforated tray.",
            "Required tabulated rating: 125 ÷ (0.82 × 0.77) ≈ 198 A.",
            "50 mm² is rated 197 A for method E, just short, so the next size up is needed: 70 mm² at 251 A. Its corrected capacity is about 158 A, above the 125 A breaker.",
            "Voltage drop on 70 mm² over 80 m is about 4.7 V, or 1.2 %.",
          ],
          outro: [
            "If the same load were 300 m away, 70 mm² would drop about 4.4 %, above the 4 % limit, so voltage drop would push the size to 95 mm² at about 3.3 %. That is why long runs are checked twice. You can repeat these numbers in the calculator.",
          ],
        },
        {
          heading: "Copper or aluminium",
          paragraphs: [
            "Aluminium conductors are lighter but carry less current for the same size, so they usually come out one or two sizes larger, and their terminations need lugs and jointing compound made for aluminium. They are common on large feeders from 16 mm² upwards, which is also where the calculator starts for aluminium.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a cable quotation",
        items: [
          "Cable schedule with sizes, cores, conductor (copper or aluminium) and insulation",
          "Armour, sheath and any LSZH or fire-resistance requirement",
          "Lengths per circuit and preferred drum lengths",
          "Approved brands and the standard each cable must meet",
          "Delivery location in the UAE and required date",
        ],
      },
      faqs: [
        {
          q: "Why does the calculator pick a bigger cable than the current alone suggests?",
          a: "Because the cable must carry the breaker rating, not just the load, after correction for ambient temperature and grouping, and the voltage drop must stay within the limit. Each of these can push the size up.",
        },
        {
          q: "What ambient temperature should I use in the UAE?",
          a: "Use the design ambient in the project specification. If none is given, agree one with the consultant before sizing; it has a large effect on the result.",
        },
        {
          q: "Is an armoured cable rated differently from an unarmoured one?",
          a: "Ratings differ slightly with construction, and the armour can serve as the protective conductor if its cross-section is checked. The tables in the calculator are for armoured multicore XLPE cables.",
        },
        {
          q: "Can I size a buried cable with the calculator?",
          a: "Not yet. Buried cables depend on soil thermal resistivity, depth and ground temperature. Send the route and soil data and we will help with the selection.",
        },
        {
          q: "Do these results replace a design calculation?",
          a: "No. They help you check a size and prepare an enquiry. The project's design engineer signs off cable sizes, protection settings and fault checks.",
        },
      ],
    },
    ar: {
      meta: {
        title: "حساب مقاس الكابل في الإمارات: التيار وهبوط الجهد والتمديد",
        description:
          "احسب مقاس كابلات الجهد المنخفض لظروف الإمارات خطوة بخطوة: تيار التصميم والقاطع ومعاملات الحرارة والتجميع وهبوط الجهد والقصر، مع مثال محلول لحمل 60 كيلوواط.",
      },
      navLabel: "حساب مقاس الكابل في الإمارات",
      h1: "حساب مقاس الكابل في الإمارات: التيار وهبوط الجهد وطريقة التمديد",
      intro:
        "يكون مقاس الكابل صحيحاً عندما لا يتجاوز تيار التصميم قيمة القاطع، ولا تتجاوز قيمة القاطع سعة الكابل بعد تصحيحها للحرارة والتجميع، ويبقى هبوط الجهد ضمن الحد. بعدها تتحقق من أن الكابل يتحمل تيار العطل وأن الحماية تفصل في الوقت المطلوب.",
      summary:
        "Ib ≤ In ≤ Iz، وهبوط الجهد وفحص القصر، مع مثال محلول لحمل 60 كيلوواط.",
      sections: [
        {
          heading: "القاعدة في سطر واحد",
          paragraphs: [
            "يكفي مقاس الكابل عندما تتحقق ثلاثة شروط: تيار التصميم Ib لا يتجاوز قيمة جهاز الحماية In، وIn لا تتجاوز سعة الكابل Iz بعد تصحيحها لطريقة التمديد ومكانه، وهبوط الجهد عند نهاية الكابل يبقى ضمن الحد المسموح. ثم يؤكد فحصان إضافيان أن الكابل يتحمل تيار القصر وأن الحماية تفصل عطل الأرضي في الوقت المطلوب.",
            "باختصار: Ib ≤ In ≤ Iz، وهبوط الجهد ضمن الحد، والتحقق من تحمل القصر وزمن الفصل.",
          ],
        },
        {
          heading: "الخطوة 1: تيار التصميم وجهاز الحماية",
          paragraphs: [
            "لحمل ثلاثي الطور عند 400 فولت: Ib = P ÷ (√3 × 400 × معامل القدرة). ولحمل أحادي الطور عند 230 فولت: Ib = P ÷ (230 × معامل القدرة). ثم اختر قيمة جهاز الحماية In المساوية لـIb أو الأعلى منها مباشرة.",
            "المحركات وآلات اللحام والأحمال ذات تيار البدء العالي تحتاج نظرة أدق في منحنى جهاز الحماية، لكن الكابل يبقى محسوباً على أساس In لا على أساس الحمل وحده.",
          ],
        },
        {
          heading: "الخطوة 2: تصحيح السعة لظروف الإمارات",
          paragraphs: [
            "جداول سعة التيار منشورة لظرف مرجعي هو هواء بحرارة 30 درجة مئوية للكابلات الممددة في الهواء. التركيبات الحقيقية أسخن وأكثر ازدحاماً، لذا تُخفَّض القيمة الجدولية It بمعاملات تصحيح: Iz = It × Ca × Cg. وبالتالي يجب ألا تقل القيمة الجدولية للكابل المطلوب عن In ÷ (Ca × Cg).",
          ],
          bullets: [
            "Ca، معامل حرارة المحيط. تحدد مواصفات المشاريع في الإمارات عادة حرارة تصميم للكابلات في الهواء أعلى بكثير من 30 درجة، وكثيراً ما تكون بين 40 و50 درجة. لعزل XLPE بحرارة تشغيل 90 درجة وعند 50 درجة، تعطي IEC 60364-5-52 معاملاً قدره 0.82.",
            "Cg، معامل التجميع. الكابلات الممددة معاً يسخّن بعضها بعضاً، وأربع دوائر متعددة القلوب متلامسة في طبقة واحدة على حامل مثقب معاملها 0.77.",
            "معاملات أخرى عند الحاجة: العزل الحراري حول الكابل، والمقاومة الحرارية للتربة وحرارة الأرض للكابلات المدفونة، والتيارات التوافقية في المحايد.",
          ],
        },
        {
          heading: "الخطوة 3: طريقة التمديد",
          paragraphs: [
            "الكابل نفسه يحمل تياراً مختلفاً حسب طريقة تمديده، لأن الحرارة تتبدد في الهواء الطلق أسهل منها عبر جدار أو داخل أنبوب. وتستخدم IEC 60364-5-52 طرق تمديد مرجعية، منها:",
          ],
          bullets: [
            "الطريقة C: مثبت مباشرة على جدار أو على حامل غير مثقب.",
            "الطريقة E: كابل متعدد القلوب على حامل مثقب أو سلّم كابلات أو في الهواء الطلق.",
            "الطريقة D: في الأرض مباشرة أو داخل مجارٍ، وتعتمد القيم على ظروف التربة.",
            "الطريقتان A وB: داخل أنابيب أو مجاري كابلات، وقيمها أقل.",
          ],
          outro: [
            "تغطي [حاسبة مقاس الكابل](/tools/cable-size-calculator) الطريقتين C وE للكابلات المسلحة متعددة القلوب بعزل XLPE. أما الكابلات المدفونة فأرسل تفاصيل مسارها وبيانات التربة مع طلبك.",
          ],
        },
        {
          heading: "الخطوة 4: هبوط الجهد",
          paragraphs: [
            "في الدائرة ثلاثية الطور يساوي الهبوط تقريباً √3 × Ib × L × (R cos φ + X sin φ)، حيث R وX لكل وحدة طول عند حرارة التشغيل. المسافات الطويلة إلى المضخات أو إنارة المواقف أو المعدات الخارجية هي المواضع التي يحدد فيها هبوط الجهد المقاس، لا التيار.",
            "يقترح الملحق G في IEC 60364-5-52 والملحق 4 في BS 7671 حدوداً قدرها 3 % للإنارة و5 % للاستخدامات الأخرى، تُقاس من بداية التركيب المغذى من شبكة عامة منخفضة الجهد. لكن مواصفات المشروع ولوائح الجهة المختصة هي التي تحدد الحد الملزم لك، فاعتمد عليها.",
          ],
        },
        {
          heading: "الخطوة 5: فحص القصر وعطل الأرضي",
          paragraphs: [
            "يجب أن يتحمل الكابل طاقة القصر حتى تفصلها الحماية. والفحص الأديباتي هو S ≥ √(I²t) ÷ k، حيث S مقطع الموصل بالملليمتر المربع، وI تيار العطل بالأمبير، وt زمن الفصل بالثانية، وk ثابت يعتمد على الموصل والعزل:",
          ],
          bullets: [
            "نحاس بعزل XLPE: k = 143",
            "نحاس بعزل PVC: k = 115",
            "ألمنيوم بعزل XLPE: k = 94",
            "ألمنيوم بعزل PVC: k = 76",
          ],
          outro: [
            "مثلاً، تيار عطل 10 كيلو أمبير يُفصل خلال 0.1 ثانية يحتاج S ≥ √(10000² × 0.1) ÷ 143 ≈ 22 ملم² من النحاس بعزل XLPE. وعندما يحدّ القاطع من الطاقة المارة، استخدم قيمة I²t من بيانات الشركة المصنعة. وأخيراً يجب أن تكون معاوقة حلقة عطل الأرضي منخفضة بما يكفي ليفصل الجهاز خلال الزمن الذي تحدده IEC 60364-4-41 أو BS 7671 لنوع الدائرة.",
          ],
        },
        {
          heading: "مثال محلول: حمل 60 كيلوواط على حامل عند 50 درجة",
          paragraphs: [
            "حمل ثلاثي الطور 60 كيلوواط بمعامل قدرة 0.85، على بعد 80 متراً من لوحته، على حامل مثقب مع ثلاث دوائر أخرى، وحرارة التصميم 50 درجة، والكابل نحاسي مسلح بعزل XLPE، وحد هبوط الجهد 4 %.",
          ],
          bullets: [
            "تيار التصميم: 60000 ÷ (√3 × 400 × 0.85) ≈ 102 أمبير، فيكون القاطع 125 أمبير.",
            "معاملات التصحيح: الحرارة 0.82، والتجميع 0.77 لأربع دوائر على حامل مثقب.",
            "القيمة الجدولية المطلوبة: 125 ÷ (0.82 × 0.77) ≈ 198 أمبير.",
            "مقاس 50 ملم² قيمته 197 أمبير بالطريقة E، أي أقل بقليل من المطلوب، فنحتاج المقاس التالي 70 ملم² بقيمة 251 أمبير. وسعته بعد التصحيح نحو 158 أمبير، وهي أعلى من القاطع 125 أمبير.",
            "هبوط الجهد في كابل 70 ملم² لمسافة 80 متراً نحو 4.7 فولت، أي 1.2 %.",
          ],
          outro: [
            "لو كان الحمل نفسه على بعد 300 متر، لكان هبوط الجهد في كابل 70 ملم² نحو 4.4 %، أي فوق حد 4 %، فيرفع هبوط الجهد المقاس إلى 95 ملم² بهبوط نحو 3.3 %. لهذا تُفحص المسافات الطويلة مرتين، ويمكنك إعادة هذه الأرقام في الحاسبة.",
          ],
        },
        {
          heading: "نحاس أم ألمنيوم",
          paragraphs: [
            "موصلات الألمنيوم أخف وزناً، لكنها تحمل تياراً أقل للمقاس نفسه، فتأتي عادة أكبر بمقاس أو مقاسين، وتحتاج نهاياتها أطرافاً ومواد توصيل مصنوعة للألمنيوم. وتُستخدم كثيراً في المغذيات الكبيرة من 16 ملم² فما فوق، وهو أيضاً المقاس الذي تبدأ منه الحاسبة للألمنيوم.",
          ],
        },
      ],
      rfq: {
        heading: "ما نحتاجه لتسعير الكابلات",
        items: [
          "جدول الكابلات بالمقاسات وعدد القلوب ونوع الموصل (نحاس أو ألمنيوم) والعزل",
          "التسليح والغلاف وأي متطلب LSZH أو مقاومة للحريق",
          "الأطوال لكل دائرة وأطوال البكرات المفضلة",
          "العلامات المعتمدة والمواصفة المطلوبة لكل كابل",
          "موقع التسليم في الإمارات والتاريخ المطلوب",
        ],
      },
      faqs: [
        {
          q: "لماذا تختار الحاسبة كابلاً أكبر مما يوحي به التيار وحده؟",
          a: "لأن الكابل يجب أن يحمل قيمة القاطع لا الحمل فقط، بعد تصحيحها للحرارة والتجميع، ويجب أن يبقى هبوط الجهد ضمن الحد. وكل واحد من هذه العوامل قد يرفع المقاس.",
        },
        {
          q: "ما حرارة المحيط التي أستخدمها في الإمارات؟",
          a: "استخدم حرارة التصميم الواردة في مواصفات المشروع. وإن لم تُذكر، فاتفق عليها مع الاستشاري قبل الحساب، فأثرها على النتيجة كبير.",
        },
        {
          q: "هل تختلف سعة الكابل المسلح عن غير المسلح؟",
          a: "تختلف القيم قليلاً حسب البناء، ويمكن أن يعمل التسليح موصلاً للحماية إذا تم التحقق من مقطعه. والجداول في الحاسبة للكابلات المسلحة متعددة القلوب بعزل XLPE.",
        },
        {
          q: "هل يمكنني حساب كابل مدفون بالحاسبة؟",
          a: "ليس بعد. الكابلات المدفونة تعتمد على المقاومة الحرارية للتربة والعمق وحرارة الأرض. أرسل المسار وبيانات التربة وسنساعدك في الاختيار.",
        },
        {
          q: "هل تغني هذه النتائج عن حسابات التصميم؟",
          a: "لا. هي تساعدك على مراجعة المقاس وتجهيز الطلب، أما اعتماد مقاسات الكابلات وإعدادات الحماية وفحوص القصر فمسؤولية مهندس التصميم في المشروع.",
        },
      ],
    },
  },
};
