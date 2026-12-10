import type { TopicEntry } from "../types";

export const capacitorBanks: TopicEntry = {
  slug: "capacitor-banks-apfc",
  art: "capacitor",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS", "EKF"],
  siblings: ["mdb", "mcc", "smdb"],
  content: {
    en: {
      meta: {
        title: "Capacitor Bank & APFC Panel Supplier in the UAE",
        description:
          "APFC panels for UAE buildings and plants: stepped capacitor banks, detuned reactors for harmonics, power factor controllers and protection, sized to the load.",
      },
      navLabel: "Capacitor banks (APFC)",
      h1: "Capacitor Banks and APFC Panels for Power Factor Correction",
      intro:
        "An APFC panel switches capacitor steps in and out to keep the power factor near its target as the load changes. That lowers the current drawn through transformers and cables. ATA designs and supplies standard and detuned APFC panels sized from your load data.",
      summary: "Stepped capacitor banks with controllers and detuned reactors.",
      sections: [
        {
          heading: "Why power factor matters",
          paragraphs: [
            "Motors, transformers and many electronic loads draw reactive power as well as real power. Reactive power does no useful work, but it still flows through the transformer, cables and switchgear, adding current, losses and voltage drop. Raising the power factor from, say, 0.80 to 0.95 reduces the current for the same real load by about 16 %, which frees capacity in the transformer and feeders.",
            "Some utility tariffs and connection rules also include a power factor requirement. Check the current rules with your utility; we size the bank to the target your consultant sets.",
          ],
        },
        {
          heading: "Sizing the capacitor bank",
          paragraphs: [
            "The required reactive power is the real load in kW multiplied by a factor that depends on the existing and target power factor: kVAr = kW × (tan φ1 − tan φ2). The table gives the multiplier for a target of 0.95. For example, 500 kW at 0.80 needs about 0.421 × 500 ≈ 211 kVAr, so a 225 or 250 kVAr bank in steps would be a typical choice.",
          ],
          table: {
            caption: "kVAr per kW to reach a power factor of 0.95",
            head: ["Existing power factor", "Multiplier (kVAr per kW)"],
            rows: [
              ["0.70", "0.691"],
              ["0.75", "0.553"],
              ["0.80", "0.421"],
              ["0.85", "0.291"],
              ["0.90", "0.156"],
            ],
            note: "Calculated from tan φ1 − tan φ2. Base the design on measured load data where possible.",
          },
        },
        {
          heading: "Standard or detuned bank",
          paragraphs: [
            "Drives, LED lighting, UPS systems and IT loads create harmonic currents. Plain capacitors can resonate with the transformer at one of those harmonics, which overheats capacitors and distorts the voltage. A detuned bank puts a reactor in series with each step so the combination is tuned below the 5th harmonic, commonly with 7 % reactors (tuned near 189 Hz on a 50 Hz system) or 14 % reactors where third harmonics are high. If more than about 15–20 % of the load is non-linear, a detuned bank is usually the safer choice; a harmonic measurement confirms it.",
          ],
        },
        {
          heading: "Inside an APFC panel",
          bullets: [
            "Power factor controller that measures the load through a CT and switches steps in sequence.",
            "Capacitor-duty contactors with pre-charge resistors to limit inrush current.",
            "Capacitors rated above the system voltage to allow for harmonics and high temperature.",
            "Detuning reactors per step where specified.",
            "Protection per step with MCCBs or HRC fuses, plus a main incomer or isolator.",
            "Discharge resistors, cooling fans with thermostats and over-temperature cut-out, important in hot UAE plant rooms.",
            "Step sizes chosen for fine control, for example 25 + 50 + 50 + 50 + 75 kVAr.",
          ],
        },
        {
          heading: "Brands we supply for APFC panels",
          paragraphs: [
            "We supply power factor controllers, capacitors, reactors and switching devices from Schneider Electric, ABB, Eaton, LS and EKF, matched to the specification and the harmonic conditions on site.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an APFC RFQ",
        items: [
          "Transformer rating and the load in kW, or a power quality log",
          "Existing and target power factor",
          "Share of drives, UPS and LED loads, or a harmonic measurement",
          "Standard or detuned bank and reactor percentage if specified",
          "Where the bank connects (MDB section or separate panel) and the room conditions",
        ],
      },
      faqs: [
        {
          q: "How do I calculate the kVAr needed for power factor correction?",
          a: "Multiply the real load in kW by tan φ1 − tan φ2 for the existing and target power factor. For 0.80 to 0.95 the multiplier is about 0.421, so 500 kW needs roughly 211 kVAr.",
        },
        {
          q: "When do I need a detuned capacitor bank?",
          a: "When a significant part of the load is non-linear, such as drives, UPS systems or LED lighting. Detuning reactors stop the capacitors resonating with harmonics. A harmonic survey gives the definite answer.",
        },
        {
          q: "What is the difference between 7 % and 14 % reactors?",
          a: "A 7 % reactor tunes each step to about 189 Hz on a 50 Hz system, which suits networks dominated by 5th and higher harmonics. A 14 % reactor tunes lower, near 134 Hz, for networks with significant third harmonics.",
        },
        {
          q: "Can the APFC be built into the MDB?",
          a: "Yes, as a dedicated section of the main board, or as a separate panel fed from an MDB feeder. A separate panel is easier to ventilate and to extend later.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحات مكثفات وتحسين معامل القدرة APFC في الإمارات",
        description:
          "لوحات تحسين معامل القدرة APFC للمباني والمصانع في الإمارات: مكثفات على مراحل، وملفات إعاقة للتوافقيات، ومتحكمات وحماية، بمقاس محسوب من بيانات أحمالك.",
      },
      navLabel: "لوحات المكثفات APFC",
      h1: "لوحات المكثفات وتحسين معامل القدرة APFC",
      intro:
        "تُدخل لوحة APFC مراحل المكثفات وتُخرجها لتحافظ على معامل القدرة قرب القيمة المستهدفة مع تغير الحمل، فينخفض التيار المار عبر المحولات والكابلات. تصمم ATA وتورّد لوحات APFC قياسية ومعاقة بمقاس محسوب من بيانات أحمالك.",
      summary: "مكثفات على مراحل مع متحكمات وملفات معاقة.",
      sections: [
        {
          heading: "أهمية معامل القدرة",
          paragraphs: [
            "تسحب المحركات والمحولات وكثير من الأحمال الإلكترونية قدرة غير فعالة إلى جانب القدرة الفعالة. القدرة غير الفعالة لا تؤدي عملاً مفيداً، لكنها تمر عبر المحول والكابلات واللوحات فتزيد التيار والفقد وهبوط الجهد. رفع معامل القدرة مثلاً من 0.80 إلى 0.95 يخفض التيار للحمل الفعال نفسه بنحو 16%، مما يحرر سعة في المحول والمغذيات.",
            "وقد تتضمن بعض تعرفات الهيئات وقواعد التوصيل متطلبات لمعامل القدرة. تحقق من القواعد الحالية لدى هيئة الكهرباء، ونحن نحدد مقاس اللوحة حسب القيمة المستهدفة التي يضعها الاستشاري.",
          ],
        },
        {
          heading: "حساب قدرة المكثفات",
          paragraphs: [
            "القدرة غير الفعالة المطلوبة تساوي الحمل الفعال بالكيلوواط مضروباً في معامل يعتمد على معامل القدرة الحالي والمستهدف: كيلوفار = كيلوواط × (ظا φ1 − ظا φ2). يعرض الجدول المعامل للوصول إلى 0.95. مثلاً، حمل 500 كيلوواط عند 0.80 يحتاج نحو 0.421 × 500 ≈ 211 كيلوفار، فيكون الاختيار المعتاد لوحة 225 أو 250 كيلوفار على مراحل.",
          ],
          table: {
            caption: "كيلوفار لكل كيلوواط للوصول إلى معامل قدرة 0.95",
            head: ["معامل القدرة الحالي", "المعامل (كيلوفار لكل كيلوواط)"],
            rows: [
              ["0.70", "0.691"],
              ["0.75", "0.553"],
              ["0.80", "0.421"],
              ["0.85", "0.291"],
              ["0.90", "0.156"],
            ],
            note: "محسوبة من ظا φ1 − ظا φ2. اعتمد في التصميم على بيانات أحمال مقاسة كلما أمكن.",
          },
        },
        {
          heading: "لوحة قياسية أم معاقة",
          paragraphs: [
            "تولد مغيرات السرعة والإنارة LED وأنظمة UPS وأحمال تقنية المعلومات تيارات توافقية. وقد تدخل المكثفات العادية في رنين مع المحول عند إحدى هذه التوافقيات، فترتفع حرارة المكثفات ويتشوه الجهد. اللوحة المعاقة تضع ملفاً على التوالي مع كل مرحلة لتكون نقطة الرنين أقل من التوافقية الخامسة، غالباً بملفات 7% (رنين قرب 189 هرتز في نظام 50 هرتز)، أو بملفات 14% حين تكون التوافقية الثالثة مرتفعة. إذا تجاوزت الأحمال غير الخطية نحو 15–20% من الحمل، تكون اللوحة المعاقة عادة الخيار الأكثر أماناً، وقياس التوافقيات يؤكد ذلك.",
          ],
        },
        {
          heading: "مكونات لوحة APFC",
          bullets: [
            "متحكم معامل القدرة يقيس الحمل عبر محول تيار ويُدخل المراحل بالتتابع.",
            "كونتاكتورات مخصصة للمكثفات بمقاومات شحن مسبق للحد من تيار الاندفاع.",
            "مكثفات بجهد مقنن أعلى من جهد النظام لتتحمل التوافقيات والحرارة العالية.",
            "ملفات إعاقة لكل مرحلة عند الطلب.",
            "حماية لكل مرحلة بقواطع MCCB أو فيوزات HRC، مع قاطع أو مفتاح عزل رئيسي.",
            "مقاومات تفريغ ومراوح تبريد بثرموستات وفاصل عند ارتفاع الحرارة، وهي مهمة في غرف المعدات الحارة بالإمارات.",
            "أحجام مراحل تسمح بتحكم دقيق، مثل 25 + 50 + 50 + 50 + 75 كيلوفار.",
          ],
        },
        {
          heading: "علامات نوردها للوحات APFC",
          paragraphs: [
            "نورد متحكمات معامل القدرة والمكثفات والملفات وأجهزة التوصيل من Schneider Electric وABB وEaton وLS وEKF، بما يطابق المواصفة وظروف التوافقيات في الموقع.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة APFC",
        items: [
          "قدرة المحول والحمل بالكيلوواط، أو سجل جودة الطاقة",
          "معامل القدرة الحالي والمستهدف",
          "نسبة مغيرات السرعة وأنظمة UPS والإنارة LED، أو قياس التوافقيات",
          "لوحة قياسية أو معاقة ونسبة الملف إن كانت محددة",
          "نقطة التوصيل (قسم في اللوحة الرئيسية أو لوحة منفصلة) وظروف الغرفة",
        ],
      },
      faqs: [
        {
          q: "كيف أحسب الكيلوفار المطلوب لتحسين معامل القدرة؟",
          a: "اضرب الحمل الفعال بالكيلوواط في ظا φ1 − ظا φ2 لمعامل القدرة الحالي والمستهدف. من 0.80 إلى 0.95 يكون المعامل نحو 0.421، فيحتاج حمل 500 كيلوواط نحو 211 كيلوفار.",
        },
        {
          q: "متى أحتاج إلى لوحة مكثفات معاقة؟",
          a: "حين يكون جزء كبير من الحمل غير خطي، مثل مغيرات السرعة وأنظمة UPS والإنارة LED. تمنع ملفات الإعاقة رنين المكثفات مع التوافقيات، ومسح التوافقيات يعطي الإجابة القاطعة.",
        },
        {
          q: "ما الفرق بين ملفات 7% و14%؟",
          a: "ملف 7% يضبط رنين كل مرحلة عند نحو 189 هرتز في نظام 50 هرتز، وهو مناسب للشبكات التي تغلب فيها التوافقية الخامسة وما فوقها. أما ملف 14% فيضبطه أقل، قرب 134 هرتز، للشبكات ذات التوافقية الثالثة المرتفعة.",
        },
        {
          q: "هل يمكن بناء لوحة APFC داخل اللوحة الرئيسية؟",
          a: "نعم، كقسم مخصص في اللوحة الرئيسية، أو كلوحة منفصلة تتغذى من مخرج في اللوحة الرئيسية. اللوحة المنفصلة أسهل في التهوية والتوسعة لاحقاً.",
        },
      ],
    },
  },
};
