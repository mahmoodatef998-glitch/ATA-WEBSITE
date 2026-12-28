import type { TopicEntry } from "../types";

export const stamford: TopicEntry = {
  slug: "stamford",
  art: "genset",
  brands: ["Stamford"],
  siblings: ["leroy-somer", "ls", "eaton"],
  related: ["/generators", "/generators/cummins", "/generators/perkins", "/switchgear/synchronizing-panels"],
  content: {
    en: {
      meta: {
        title: "Stamford Alternators for Generator Sets in the UAE",
        description:
          "ATA supplies generator sets with Stamford alternators, plus replacement alternators, AVRs and spares in the UAE, matched to the engine, load and paralleling.",
      },
      navLabel: "Stamford",
      h1: "Stamford Alternators We Supply in the UAE",
      intro:
        "ATA supplies Stamford alternators fitted to the diesel generator sets we quote, and replacement alternators, automatic voltage regulators and spares for existing sets, selected for the engine, the load and the way the set will run.",
      summary: "Alternators for gensets, AVRs and spares.",
      sections: [
        {
          heading: "Why the alternator matters",
          paragraphs: [
            "The engine decides how much mechanical power a generator set can deliver; the alternator decides how well it turns that into usable electricity. Alternator size affects how far voltage dips when a large motor starts, how much harmonic current from UPS and drives the set can tolerate, and how much short-circuit current it can sustain for protection to operate. For loads with large motors or non-linear equipment, the alternator is often sized above the engine rating for these reasons.",
          ],
          table: {
            caption: "Alternator choices and what they affect",
            head: ["Choice", "Options", "What it affects"],
            rows: [
              ["Frame size", "Matched to the engine or oversized", "Motor starting, harmonic tolerance, temperature rise"],
              ["Excitation", "Self-excited or PMG", "Voltage recovery, short-circuit current for protection"],
              ["AVR", "Analogue or digital regulators", "Voltage regulation, paralleling functions"],
              ["Winding", "Standard pitch or alternative windings", "Harmonics, neutral current when paralleling"],
              ["Protection and accessories", "Anti-condensation heaters, temperature sensors, air filters", "Reliability in humid or dusty sites"],
            ],
          },
        },
        {
          heading: "PMG excitation",
          paragraphs: [
            "A permanent magnet generator (PMG) supplies the excitation system from a separate source on the alternator shaft rather than from the main output. That keeps excitation available when a large motor start or a short circuit pulls the main voltage down, which improves voltage recovery and helps the set deliver enough fault current for breakers to trip. For sets supplying large motors, or where selective protection depends on sustained fault current, PMG excitation is usually specified.",
          ],
        },
        {
          heading: "Paralleling and winding pitch",
          paragraphs: [
            "When generator sets run in parallel, or in parallel with the grid, differences in their voltage waveforms can drive circulating current through the neutral. Alternators with a two-thirds pitch winding produce very little third-harmonic voltage, which reduces this effect. Stamford alternators commonly use this winding, and the AVR must also support the paralleling functions the synchronizing panel requires. We check both when quoting multi-set systems.",
          ],
        },
        {
          heading: "Replacement alternators and AVRs",
          bullets: [
            "Send the alternator nameplate: frame, serial number, voltage, frequency and rating.",
            "For AVR replacement, a photo of the existing AVR and its connections helps confirm the replacement.",
            "For a full alternator replacement, the engine flywheel and coupling details are needed.",
            "Availability of each item is confirmed in the quotation.",
          ],
        },
        {
          heading: "Humid and dusty locations",
          paragraphs: [
            "Alternators draw cooling air across their windings, so dust and humidity reach the insulation. On coastal sites, anti-condensation heaters keep windings dry when the set is idle; on dusty sites, air filters protect the windings at the cost of some derating. Winding temperature sensors let the controller alarm before overheating. We include these options where the site calls for them, and state any derating they cause in the quotation so the set rating is clear. For sets that stand idle for long periods, a heater supply from the building is worth planning at the same time.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Stamford alternator quotation",
        items: [
          "For new sets: load list with motors, UPS and drives marked",
          "Paralleling requirement and number of sets",
          "For replacements: alternator nameplate photo and engine details",
          "AVR photo for AVR replacement",
          "Site conditions: humidity, dust, indoor or outdoor",
        ],
      },
      faqs: [
        { q: "Do you supply generator sets with Stamford alternators?", a: "Yes. We quote sets on Cummins, Perkins, Kubota or Baudouin engines with Stamford alternators, sized for the load and duty." },
        { q: "Can you supply a replacement Stamford AVR?", a: "Usually. Send a photo of the existing AVR and the alternator nameplate; we confirm the replacement and its availability in the quotation." },
        { q: "When is PMG excitation needed?", a: "Where large motors must start on the set, or where protection relies on sustained fault current. It keeps excitation available when the main voltage dips." },
        { q: "Why is the alternator sometimes larger than the engine rating?", a: "To limit voltage dip on motor starting and to tolerate harmonic current from UPS and drives. We size it from your load list." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات تيار Stamford للمولدات الكهربائية في الإمارات",
        description:
          "تورّد ATA مولدات بمولدات تيار Stamford، ومولدات تيار بديلة ومنظمات جهد وقطع غيار في الإمارات، مختارة وفق المحرك والحمل ومتطلبات التشغيل على التوازي.",
      },
      navLabel: "Stamford",
      h1: "مولدات تيار Stamford التي نوردها في الإمارات",
      intro:
        "تورّد ATA مولدات تيار Stamford المركبة على مولدات الديزل التي نسعّرها، ومولدات تيار بديلة ومنظمات جهد أوتوماتيكية وقطع غيار للمولدات القائمة، مختارة وفق المحرك والحمل وطريقة تشغيل المولد.",
      summary: "مولدات تيار للمولدات ومنظمات الجهد وقطع الغيار.",
      sections: [
        {
          heading: "لماذا يهم مولد التيار",
          paragraphs: [
            "يحدد المحرك مقدار القدرة الميكانيكية التي يقدمها المولد، بينما يحدد مولد التيار مدى جودة تحويلها إلى كهرباء صالحة للاستخدام. فمقاس مولد التيار يؤثر في مقدار هبوط الجهد عند بدء محرك كبير، وفي قدرة المولد على تحمل تيار التوافقيات من أنظمة UPS والمحركات متغيرة السرعة، وفي تيار القصر الذي يستطيع الحفاظ عليه لتعمل الحماية. ولهذه الأسباب يُختار مولد التيار غالباً بقدرة أعلى من قدرة المحرك للأحمال التي تضم محركات كبيرة أو معدات غير خطية.",
          ],
          table: {
            caption: "خيارات مولد التيار وما تؤثر فيه",
            head: ["الخيار", "البدائل", "ما يؤثر فيه"],
            rows: [
              ["مقاس الإطار", "مطابق للمحرك أو أكبر منه", "بدء المحركات وتحمل التوافقيات وارتفاع الحرارة"],
              ["الإثارة", "ذاتية أو بمولد مغناطيس دائم PMG", "استعادة الجهد وتيار القصر اللازم للحماية"],
              ["منظم الجهد", "منظمات تماثلية أو رقمية", "تنظيم الجهد ووظائف التشغيل على التوازي"],
              ["الملفات", "خطوة قياسية أو ملفات بديلة", "التوافقيات وتيار التعادل عند التوازي"],
              ["الحماية والملحقات", "سخانات منع التكثف وحساسات الحرارة وفلاتر الهواء", "الاعتمادية في المواقع الرطبة أو المغبرة"],
            ],
          },
        },
        {
          heading: "الإثارة بمولد المغناطيس الدائم PMG",
          paragraphs: [
            "يغذي مولد المغناطيس الدائم PMG نظام الإثارة من مصدر منفصل على عمود مولد التيار، بدلاً من الخرج الرئيسي. وهذا يبقي الإثارة متاحة عندما يخفض بدء محرك كبير أو قصر في الدائرة الجهد الرئيسي، فتتحسن استعادة الجهد ويستطيع المولد تقديم تيار عطل كافٍ لتفصل القواطع. ولذلك تُحدد الإثارة بمولد المغناطيس الدائم عادةً للمولدات التي تغذي محركات كبيرة، أو عندما تعتمد الحماية الانتقائية على استمرار تيار العطل.",
          ],
        },
        {
          heading: "التشغيل على التوازي وخطوة الملفات",
          paragraphs: [
            "عندما تعمل المولدات على التوازي فيما بينها أو مع الشبكة، قد تؤدي الفروق في أشكال موجات الجهد إلى مرور تيار دوّار عبر موصل التعادل. ومولدات التيار ذات الملفات بخطوة الثلثين تنتج جهداً ضئيلاً جداً من التوافقية الثالثة، ما يقلل هذا الأثر. وتستخدم مولدات Stamford هذا النوع من الملفات عادةً، ويجب أن يدعم منظم الجهد أيضاً وظائف التوازي التي تتطلبها لوحة التزامن. ونتحقق من الأمرين عند تسعير المنظومات متعددة المولدات.",
          ],
        },
        {
          heading: "مولدات التيار ومنظمات الجهد البديلة",
          bullets: [
            "أرسل لوحة بيانات مولد التيار: الإطار والرقم التسلسلي والجهد والتردد والقدرة.",
            "لاستبدال منظم الجهد تساعد صورة المنظم الحالي وتوصيلاته على تأكيد البديل.",
            "لاستبدال مولد التيار كاملاً نحتاج إلى بيانات حدافة المحرك ووصلة الربط.",
            "يُؤكَّد توفر كل بند في عرض السعر.",
          ],
        },
        {
          heading: "المواقع الرطبة والمغبرة",
          paragraphs: [
            "تسحب مولدات التيار هواء التبريد عبر ملفاتها، فيصل الغبار والرطوبة إلى العزل. وفي المواقع الساحلية تبقي سخانات منع التكثف الملفات جافة أثناء توقف المولد، وفي المواقع المغبرة تحمي فلاتر الهواء الملفات مقابل تخفيض بسيط في القدرة. وتتيح حساسات حرارة الملفات لوحدة التحكم إطلاق إنذار قبل ارتفاع الحرارة. ونضيف هذه الخيارات عندما يتطلبها الموقع، ونذكر في عرض السعر أي تخفيض في القدرة ينتج عنها لتبقى قدرة المولد واضحة. وللمولدات التي تبقى متوقفة فترات طويلة، يُستحسن التخطيط في الوقت نفسه لتغذية السخانات من المبنى.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد تيار Stamford",
        items: [
          "للمولدات الجديدة: قائمة الأحمال مع تمييز المحركات وUPS والمحركات متغيرة السرعة",
          "متطلبات التشغيل على التوازي وعدد المولدات",
          "للاستبدال: صورة لوحة بيانات مولد التيار وبيانات المحرك",
          "صورة منظم الجهد عند استبداله",
          "ظروف الموقع: الرطوبة والغبار والتركيب الداخلي أو الخارجي",
        ],
      },
      faqs: [
        { q: "هل توردون مولدات بمولدات تيار Stamford؟", a: "نعم. نسعّر مولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin مع مولدات تيار Stamford، بقدرة تناسب الحمل وطبيعة التشغيل." },
        { q: "هل يمكنكم توريد منظم جهد Stamford بديل؟", a: "في الغالب نعم. أرسل صورة المنظم الحالي ولوحة بيانات مولد التيار، ونؤكد البديل وتوفره في عرض السعر." },
        { q: "متى تلزم الإثارة بمولد المغناطيس الدائم PMG؟", a: "عندما يجب أن تبدأ محركات كبيرة على المولد، أو عندما تعتمد الحماية على استمرار تيار العطل، إذ تبقي الإثارة متاحة عند هبوط الجهد الرئيسي." },
        { q: "لماذا يكون مولد التيار أحياناً أكبر من قدرة المحرك؟", a: "للحد من هبوط الجهد عند بدء المحركات ولتحمل تيار التوافقيات من أنظمة UPS والمحركات متغيرة السرعة. ونحدد مقاسه من قائمة الأحمال لديك." },
      ],
    },
  },
};
