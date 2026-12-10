import type { TopicEntry } from "../types";

export const mdb: TopicEntry = {
  slug: "mdb",
  art: "panel",
  brands: ["Schneider Electric", "ABB", "Eaton", "LS"],
  siblings: ["smdb", "capacitor-banks-apfc", "ats-panels"],
  content: {
    en: {
      meta: {
        title: "MDB Panel Supplier in UAE: Main Distribution Boards",
        description:
          "Main distribution boards (MDB) for UAE buildings and plants: ACB incomers from 800 to 6300 A, Form 3b/4b, metering and bus couplers, designed to your SLD.",
      },
      navLabel: "MDB panels",
      h1: "MDB Panels: Main Distribution Boards in the UAE",
      intro:
        "An MDB is the main low-voltage board fed from the transformer. It protects the building's largest feeders, so its incomer, busbar and fault rating set the limits for everything downstream. ATA designs and supplies MDBs to your SLD and approved brands.",
      summary: "Main boards with ACB incomers, 800–6300 A, Form 3b/4b, built to your SLD.",
      sections: [
        {
          heading: "What an MDB does",
          paragraphs: [
            "The main distribution board sits between the transformer (or the utility's LV intake) and the rest of the installation. It carries the incoming supply, measures it, and splits it into protected outgoing feeders for sub-main boards, chillers, lifts, pumps, the capacitor bank and the generator changeover. A fault on any of those feeders must be cleared by its own breaker without tripping the incomer, which is why MDB design is about discrimination as much as current rating.",
            "In larger buildings the MDB often has two incomers (two transformers, or transformer plus generator) and a bus coupler, with electrical and mechanical interlocks so the sources can never be paralleled by mistake.",
          ],
        },
        {
          heading: "Sizing the incomer from the transformer",
          paragraphs: [
            "The incomer is normally an air circuit breaker (ACB) sized above the transformer's full-load current at 400 V. Full-load current is kVA × 1000 ÷ (√3 × 400), roughly 1.44 A per kVA. The table gives typical pairings; your consultant's design and the utility's requirements take priority.",
          ],
          table: {
            caption: "Typical transformer and MDB incomer pairings at 400 V",
            head: ["Transformer", "Full-load current", "Typical ACB incomer", "Typical fault rating (Icw, 1 s)"],
            rows: [
              ["500 kVA", "722 A", "800 A", "25–36 kA"],
              ["1000 kVA", "1443 A", "1600 A", "36–50 kA"],
              ["1500 kVA", "2165 A", "2500 A", "50 kA"],
              ["2000 kVA", "2887 A", "3200 A", "50–65 kA"],
              ["2500 kVA", "3608 A", "4000 A", "65 kA"],
            ],
            note: "Indicative values. Fault level depends on transformer impedance and upstream network; confirm with the fault study.",
          },
        },
        {
          heading: "Typical MDB configuration",
          bullets: [
            "Incomer: 3- or 4-pole ACB, drawout type, with electronic trip unit (LSI or LSIG protection).",
            "Busbar: copper, rated for the incomer current and the specified Icw, with a full or oversized neutral where harmonics are expected.",
            "Outgoing feeders: MCCBs for most circuits, ACBs for large feeders such as chillers or SMDBs above 1250 A.",
            "Metering: multifunction power meter, CTs, and the utility metering section if the authority requires it in the MDB.",
            "Surge protection: Type 1 or Type 1+2 SPD on the incomer.",
            "Form of separation: usually Form 3b or Form 4b, with front access or front and rear access depending on the room.",
            "Interfaces: breaker status and alarms to the BMS through volt-free contacts or Modbus.",
          ],
        },
        {
          heading: "Design points that are easy to miss",
          bullets: [
            "Selectivity between the incomer, the outgoing MCCBs and the downstream boards, checked against the manufacturer's tables.",
            "Derating for high room temperature. Electrical rooms in the UAE are often specified for 40 °C or more inside the room.",
            "Cable entry: top or bottom entry, gland plates and space for large parallel cables or busduct connections.",
            "Spare ways and space for future feeders, typically 20 % unless the specification says otherwise.",
            "Shipping splits and access routes, so the board fits through the doors and lifts on site.",
          ],
        },
        {
          heading: "Component brands we supply",
          paragraphs: [
            "MDBs are built around the ACB and MCCB range named in your specification. We supply components from Schneider Electric, ABB, Eaton and LS, and we keep each board to one breaker brand where possible so that selectivity tables and spare parts stay simple.",
          ],
        },
      ],
      rfq: {
        heading: "What to include in an MDB RFQ",
        items: [
          "SLD showing transformer size, incomer and every outgoing feeder rating",
          "Fault level (or transformer impedance) and required Icw",
          "Form of separation, IP rating and access (front only or front and rear)",
          "Metering, SPD, ATS or bus coupler requirements",
          "Approved breaker brands and the room layout if space is tight",
        ],
      },
      faqs: [
        {
          q: "What size ACB do I need for a 1500 kVA transformer?",
          a: "A 1500 kVA transformer at 400 V has a full-load current of about 2165 A, so the incomer is commonly a 2500 A ACB. Confirm the rating and fault level with your consultant's design.",
        },
        {
          q: "Is an MDB the same as an LV switchboard?",
          a: "In UAE projects the terms are often used for the same thing: the main LV board fed from the transformer. Some specifications call large boards 'LV switchboards' and keep 'MDB' for smaller main boards.",
        },
        {
          q: "Which form of separation is normal for an MDB?",
          a: "Form 3b or Form 4b is common for MDBs, because it lets one feeder be isolated while the rest of the board stays in service. Smaller main boards are sometimes Form 2b.",
        },
        {
          q: "Can the MDB include the generator changeover?",
          a: "Yes. The changeover can be built into the MDB as two interlocked ACBs, or supplied as a separate ATS panel. The choice depends on room space, rating and how the consultant wants the sources arranged.",
        },
      ],
    },
    ar: {
      meta: {
        title: "لوحة MDB في الإمارات: لوحات التوزيع الرئيسية للمباني",
        description:
          "لوحات التوزيع الرئيسية MDB للمباني والمصانع في الإمارات: قواطع هوائية ACB من 800 حتى 6300 أمبير، فصل Form 3b أو 4b، عدادات وقاطع ربط، بحسب المخطط أحادي الخط.",
      },
      navLabel: "لوحات MDB",
      h1: "لوحات MDB: لوحات التوزيع الرئيسية في الإمارات",
      intro:
        "لوحة MDB هي لوحة الجهد المنخفض الرئيسية المغذاة من المحول. تحمي أكبر المخارج في المبنى، لذا تحدد قيمة القاطع الرئيسي والقضبان وتيار القصر حدود كل ما يأتي بعدها. تصمم ATA وتورّد لوحات MDB وفق مخططك والعلامات المعتمدة.",
      summary: "لوحات رئيسية بقواطع ACB من 800 حتى 6300 أمبير، فصل Form 3b أو 4b، وفق مخططك.",
      sections: [
        {
          heading: "وظيفة لوحة التوزيع الرئيسية",
          paragraphs: [
            "تقع لوحة التوزيع الرئيسية بين المحول (أو مدخل الجهد المنخفض من الهيئة) وبقية التركيبات. تستقبل التغذية وتقيسها وتوزعها على مخارج محمية تغذي اللوحات الفرعية وأجهزة التبريد والمصاعد والمضخات ولوحة المكثفات ولوحة التحويل للمولد. يجب أن يفصل كل قاطع العطل في مخرجه دون أن يفصل القاطع الرئيسي، ولذلك يعتمد تصميم اللوحة على التمييز بين القواطع بقدر ما يعتمد على قيمة التيار.",
            "في المباني الكبيرة تحتوي لوحة MDB غالباً على مدخلين (محولين، أو محول ومولد) مع قاطع ربط، وتعشيق كهربائي وميكانيكي يمنع توصيل المصدرين على التوازي بالخطأ.",
          ],
        },
        {
          heading: "اختيار القاطع الرئيسي حسب قدرة المحول",
          paragraphs: [
            "القاطع الرئيسي عادة قاطع هوائي (ACB) أعلى من تيار الحمل الكامل للمحول عند 400 فولت. تيار الحمل الكامل يساوي القدرة بالكيلوفولت أمبير × 1000 ÷ (√3 × 400)، أي نحو 1.44 أمبير لكل كيلوفولت أمبير. يعرض الجدول قيماً شائعة، والأولوية دائماً لتصميم الاستشاري ومتطلبات الهيئة.",
          ],
          table: {
            caption: "قيم شائعة للمحول والقاطع الرئيسي عند 400 فولت",
            head: ["المحول", "تيار الحمل الكامل", "القاطع الرئيسي المعتاد", "تيار القصر المعتاد (Icw لثانية)"],
            rows: [
              ["500 ك.ف.أ", "722 أمبير", "800 أمبير", "25–36 كيلوأمبير"],
              ["1000 ك.ف.أ", "1443 أمبير", "1600 أمبير", "36–50 كيلوأمبير"],
              ["1500 ك.ف.أ", "2165 أمبير", "2500 أمبير", "50 كيلوأمبير"],
              ["2000 ك.ف.أ", "2887 أمبير", "3200 أمبير", "50–65 كيلوأمبير"],
              ["2500 ك.ف.أ", "3608 أمبير", "4000 أمبير", "65 كيلوأمبير"],
            ],
            note: "قيم استرشادية. يعتمد تيار القصر على ممانعة المحول والشبكة قبله، ويُؤكَّد من دراسة تيار القصر.",
          },
        },
        {
          heading: "الترتيب المعتاد للوحة MDB",
          bullets: [
            "القاطع الرئيسي: قاطع هوائي ACB ثلاثي أو رباعي الأقطاب من النوع القابل للسحب، مع وحدة فصل إلكترونية (حماية LSI أو LSIG).",
            "القضبان: نحاس بقيمة تناسب تيار القاطع الرئيسي وقيمة Icw المحددة، مع تعادل كامل أو أكبر عند وجود توافقيات.",
            "المخارج: قواطع MCCB لمعظم الدوائر، وقواطع ACB للمخارج الكبيرة مثل أجهزة التبريد أو اللوحات الفرعية فوق 1250 أمبير.",
            "القياس: عداد متعدد الوظائف ومحولات تيار، وقسم عدادات الهيئة إذا طلبت الهيئة وضعه في اللوحة الرئيسية.",
            "الحماية من التذبذبات: جهاز SPD من النوع 1 أو 1+2 على المدخل.",
            "شكل الفصل: غالباً Form 3b أو Form 4b، مع وصول أمامي فقط أو أمامي وخلفي بحسب الغرفة.",
            "الربط: حالة القواطع والإنذارات إلى نظام إدارة المبنى عبر نقاط تلامس جافة أو Modbus.",
          ],
        },
        {
          heading: "نقاط تصميم يسهل إغفالها",
          bullets: [
            "التمييز بين القاطع الرئيسي وقواطع المخارج واللوحات التالية، ويُراجع من جداول الشركة المصنعة.",
            "تخفيض القيم بسبب حرارة الغرفة. تُحدد غرف الكهرباء في الإمارات غالباً لدرجة 40 مئوية أو أكثر داخل الغرفة.",
            "دخول الكابلات من الأعلى أو الأسفل، وألواح الجلاندات، والمسافة اللازمة للكابلات المتوازية الكبيرة أو قضبان الباص داكت.",
            "مخارج احتياطية ومساحة لمخارج مستقبلية، عادة 20% ما لم تذكر المواصفة غير ذلك.",
            "تقسيم اللوحة للشحن وطرق الوصول، حتى تمر من أبواب الموقع ومصاعده.",
          ],
        },
        {
          heading: "علامات المكونات التي نوردها",
          paragraphs: [
            "تُبنى لوحات MDB حول مجموعة قواطع ACB وMCCB المذكورة في مواصفتك. نورد مكونات من Schneider Electric وABB وEaton وLS، ونحرص قدر الإمكان على علامة واحدة للقواطع في كل لوحة لتبقى جداول التمييز وقطع الغيار بسيطة.",
          ],
        },
      ],
      rfq: {
        heading: "ماذا تضمّن في طلب عرض سعر لوحة MDB",
        items: [
          "مخطط أحادي الخط يوضح قدرة المحول وقيمة القاطع الرئيسي وكل المخارج",
          "مستوى تيار القصر (أو ممانعة المحول) وقيمة Icw المطلوبة",
          "شكل الفصل ودرجة الحماية وطريقة الوصول (أمامي أو أمامي وخلفي)",
          "متطلبات العدادات وجهاز SPD ولوحة التحويل أو قاطع الربط",
          "علامات القواطع المعتمدة ومخطط الغرفة إن كانت المساحة محدودة",
        ],
      },
      faqs: [
        {
          q: "ما قيمة القاطع الهوائي المناسب لمحول 1500 ك.ف.أ؟",
          a: "تيار الحمل الكامل لمحول 1500 ك.ف.أ عند 400 فولت نحو 2165 أمبير، لذلك يكون القاطع الرئيسي عادة ACB بقيمة 2500 أمبير. أكّد القيمة وتيار القصر من تصميم الاستشاري.",
        },
        {
          q: "هل لوحة MDB هي نفسها لوحة الجهد المنخفض الرئيسية؟",
          a: "في مشاريع الإمارات يُستخدم المصطلحان غالباً للشيء نفسه: لوحة الجهد المنخفض الرئيسية المغذاة من المحول. بعض المواصفات تسمي اللوحات الكبيرة LV Switchboard وتترك اسم MDB للوحات الرئيسية الأصغر.",
        },
        {
          q: "ما شكل الفصل المعتاد للوحة MDB؟",
          a: "الشائع Form 3b أو Form 4b لأنه يسمح بعزل مخرج واحد بينما تبقى بقية اللوحة في الخدمة. وأحياناً تكون اللوحات الرئيسية الصغيرة Form 2b.",
        },
        {
          q: "هل يمكن أن تتضمن لوحة MDB التحويل إلى المولد؟",
          a: "نعم. يمكن بناء التحويل داخل اللوحة الرئيسية بقاطعين ACB معشقين، أو توريده في لوحة ATS مستقلة. يعتمد الاختيار على مساحة الغرفة والقيمة وطريقة ترتيب المصادر التي يريدها الاستشاري.",
        },
      ],
    },
  },
};
