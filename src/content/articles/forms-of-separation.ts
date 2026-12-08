import type { Article } from "../types";

export const formsOfSeparation: Article = {
  slug: "forms-of-separation-explained",
  published: "2026-12-08",
  art: "panel",
  related: [
    "/switchgear",
    "/switchgear/mdb",
    "/switchgear/smdb",
    "/switchgear/mcc",
    "/tools/panel-rfq-builder",
  ],
  content: {
    en: {
      meta: {
        title: "Forms of Separation (Form 1–4) Explained for UAE Projects",
        description:
          "Forms 1, 2a, 2b, 3a, 3b, 4a and 4b to IEC 61439-2 in plain terms: what each one separates, what it allows during maintenance and how it changes board size.",
      },
      navLabel: "Forms of separation explained",
      h1: "Forms of separation (Form 1–4) explained for consultants and contractors",
      intro:
        "A form of separation says how a switchboard is divided inside: which barriers keep the busbars, the breakers and the cable terminals apart. The higher the form, the more of the board can be worked on while the rest stays in service, and the larger and costlier the board becomes.",
      summary:
        "What Forms 1–4, a and b, really separate, and when each is worth it.",
      sections: [
        {
          heading: "What a form of separation is",
          paragraphs: [
            "A form of separation describes how the inside of a low-voltage switchboard is divided by barriers or partitions. IEC 61439-2 defines the forms: Form 1, 2, 3 and 4, with a and b variants of Forms 2, 3 and 4. The form tells you which parts of the board are shielded from each other, and therefore what can be touched or worked on while other parts are still live.",
            "Three parts of the board matter here: the busbars, the functional units (an incoming or outgoing device with its control gear), and the terminals where the external cables are connected. Each step up separates more of these parts from each other.",
            "Barriers between compartments must give at least IPXXB, which means a finger cannot reach live parts. They can be metal or insulating sheets, or in some designs the insulated housing of the device itself.",
          ],
        },
        {
          heading: "The forms at a glance",
          table: {
            caption: "Forms of internal separation to IEC 61439-2",
            head: [
              "Form",
              "Busbars from functional units",
              "Functional units from each other",
              "Cable terminals from busbars",
              "Terminals of different units from each other",
            ],
            rows: [
              ["1", "No", "No", "No", "No"],
              ["2a", "Yes", "No", "No", "No"],
              ["2b", "Yes", "No", "Yes", "No"],
              ["3a", "Yes", "Yes", "No", "No"],
              ["3b", "Yes", "Yes", "Yes", "No"],
              ["4a", "Yes", "Yes", "Yes", "Yes, in the unit's own compartment"],
              ["4b", "Yes", "Yes", "Yes", "Yes, in a separate compartment"],
            ],
            note: "In Forms 3 and 4 the terminals are also separated from the functional units. Check the exact wording of IEC 61439-2 and the project specification before ordering.",
          },
        },
        {
          heading: "What each form means in practice",
          bullets: [
            "Form 1: one enclosure with no internal separation. Any work inside needs the whole board switched off. Common for small final distribution boards.",
            "Form 2: the busbars sit behind a barrier, so touching a breaker does not mean touching the busbar. Variant b also shields the busbars from the cable terminals.",
            "Form 3: each functional unit has its own compartment. A faulty outgoing unit can be isolated and worked on while its neighbours stay in service, but the cable terminals share a common space.",
            "Form 4: each outgoing circuit's cable terminals are separated too, so one circuit's cables can be terminated or tested while the others stay energised. In 4a the terminals sit in the same compartment as their unit; in 4b they have a compartment of their own.",
          ],
          outro: [
            "Whatever the form, working near live parts is governed by the site's safe isolation procedure and permit-to-work system. The form makes safe work possible; it does not replace the procedure.",
          ],
        },
        {
          heading: "A form is not arc protection",
          paragraphs: [
            "A higher form is sometimes taken to mean that the board contains an internal arc. It does not. Forms of separation are about protection against contact with live parts in adjacent units and about stopping solid foreign objects passing between compartments.",
            "How a board behaves during an internal arc fault is a separate matter, tested and assessed to IEC TR 61641. If the specification asks for arc fault containment, it has to be stated separately and quoted separately, because it changes the enclosure, the doors and sometimes the room.",
          ],
        },
        {
          heading: "Types of construction",
          paragraphs: [
            "Some specifications, especially those written to British practice, go further than the form and name a type, for example Form 4 Type 2 or Form 4 Type 6. The type describes how the separation is made: whether insulated device housings count as barriers, and where and how the cable terminals are enclosed.",
            "Types come from a national annex, not from the IEC definition of the forms. If your specification names one, send the clause with the enquiry so the board is quoted to exactly that construction and not to the nearest form.",
          ],
        },
        {
          heading: "How the form changes size and cost",
          paragraphs: [
            "Every step up adds barriers, compartments and door work. A Form 4b board usually needs more width or depth than a Form 2 board with the same circuits, because each outgoing unit and its terminals need their own space and every cable has to be routed to its compartment. Extra partitions also affect ventilation, so heat dissipation and device derating are checked again.",
            "That is why the form should match the job. A main board that feeds critical loads and must be maintained without a shutdown justifies Form 3b or Form 4. A final distribution board that can be switched off for an hour rarely needs more than Form 2. Ask for a higher form where operation needs it, and say where it does not, so quotations compare like with like.",
          ],
        },
        {
          heading: "Typical choices on UAE projects",
          paragraphs: [
            "These are patterns seen in specifications, not rules. The specification and the single-line diagram decide, and the [panel RFQ builder](/tools/panel-rfq-builder) lets you state the form for each board in your enquiry.",
          ],
          bullets: [
            "Main distribution boards: Form 3b or Form 4, often Form 4b for large boards.",
            "Sub-main boards: Form 2b to Form 4, depending on the loads and the maintenance plan.",
            "Motor control centres: Form 3b or Form 4, so one starter can be worked on while the rest of the plant runs.",
            "Final distribution boards: Form 1 or Form 2.",
          ],
        },
      ],
      rfq: {
        heading: "What to include so the form is quoted correctly",
        items: [
          "The required form for each board, with a or b, and the type if the specification names one",
          "Whether arc fault containment to IEC TR 61641 is required",
          "Cable sizes, numbers and entry direction (top or bottom) for each outgoing way",
          "Access: front only, or front and rear",
          "Space available in the LV room or plant room",
        ],
      },
      faqs: [
        {
          q: "Is Form 4 always safer than Form 3?",
          a: "It gives more separation, which allows more work with the rest of the board live. Whether that is needed depends on how the board will be maintained. Safety on site still depends on isolation procedures, permits and trained staff.",
        },
        {
          q: "What is the difference between Form 4a and Form 4b?",
          a: "In both, each outgoing unit's cable terminals are separated from other units and from the busbars. In 4a the terminals sit in the same compartment as their functional unit; in 4b they are in a compartment of their own.",
        },
        {
          q: "Does the form affect the IP rating?",
          a: "They are separate requirements. The IP rating describes the enclosure's protection from the outside; the form describes separation inside. Internal barriers must still give at least IPXXB.",
        },
        {
          q: "Can an existing board be upgraded to a higher form?",
          a: "Sometimes, with retrofit barriers, but the board's design verification to IEC 61439 covers the board as originally designed. Changing the internal construction needs the original manufacturer's design data, so it is easier to specify the right form at the start.",
        },
        {
          q: "Which form should I ask for if the specification is silent?",
          a: "Ask the consultant. If there is no answer before tender, state the form you assumed in the RFQ, for example Form 3b for main boards and Form 2 for final boards, so every supplier prices the same thing.",
        },
      ],
    },
    ar: {
      meta: {
        title: "أشكال الفصل الداخلي للوحات من Form 1 إلى Form 4 بشرح مبسط",
        description:
          "شرح أشكال الفصل 1 و2a و2b و3a و3b و4a و4b وفق IEC 61439-2: ما الذي يفصله كل شكل، وما الذي يسمح به أثناء الصيانة، وأثره على حجم اللوحة وتكلفتها.",
      },
      navLabel: "شرح أشكال الفصل الداخلي",
      h1: "أشكال الفصل الداخلي في اللوحات (Form 1 إلى Form 4): شرح للاستشاريين والمقاولين",
      intro:
        "شكل الفصل يحدد كيف تُقسَّم اللوحة من الداخل، أي الحواجز التي تفصل القضبان عن القواطع وعن أطراف الكابلات. كلما ارتفع الشكل زادت الأجزاء التي يمكن العمل عليها بينما يبقى باقي اللوحة في الخدمة، وزاد معه حجم اللوحة وتكلفتها.",
      summary: "ماذا تفصل الأشكال من 1 إلى 4 بحرفيها a وb، ومتى تستحق كل منها.",
      sections: [
        {
          heading: "ما هو شكل الفصل الداخلي",
          paragraphs: [
            "يصف شكل الفصل كيف يُقسَّم داخل لوحة الجهد المنخفض بحواجز أو فواصل. تحدد المواصفة IEC 61439-2 هذه الأشكال، وهي Form 1 و2 و3 و4، وللأشكال 2 و3 و4 نوعان a وb. يخبرك الشكل بالأجزاء المعزولة عن بعضها داخل اللوحة، وبالتالي ما الذي يمكن لمسه أو العمل عليه بينما تبقى أجزاء أخرى مكهربة.",
            "ثلاثة أجزاء هي المهمة هنا: القضبان، والوحدات الوظيفية (جهاز داخل أو خارج مع أجهزة التحكم المرتبطة به)، والأطراف التي تُوصَل بها الكابلات الخارجية. كل درجة أعلى تفصل عدداً أكبر من هذه الأجزاء عن بعضها.",
            "يجب أن توفر الحواجز بين المقصورات درجة حماية IPXXB على الأقل، أي لا يستطيع إصبع أن يصل إلى الأجزاء المكهربة. وقد تكون الحواجز ألواحاً معدنية أو عازلة، وفي بعض التصاميم يُعتمد الغلاف العازل للجهاز نفسه حاجزاً.",
          ],
        },
        {
          heading: "الأشكال في جدول واحد",
          table: {
            caption: "أشكال الفصل الداخلي وفق IEC 61439-2",
            head: [
              "الشكل",
              "القضبان عن الوحدات الوظيفية",
              "الوحدات عن بعضها",
              "أطراف الكابلات عن القضبان",
              "أطراف الوحدات المختلفة عن بعضها",
            ],
            rows: [
              ["1", "لا", "لا", "لا", "لا"],
              ["2a", "نعم", "لا", "لا", "لا"],
              ["2b", "نعم", "لا", "نعم", "لا"],
              ["3a", "نعم", "نعم", "لا", "لا"],
              ["3b", "نعم", "نعم", "نعم", "لا"],
              ["4a", "نعم", "نعم", "نعم", "نعم، داخل مقصورة الوحدة نفسها"],
              ["4b", "نعم", "نعم", "نعم", "نعم، في مقصورة مستقلة"],
            ],
            note: "في الشكلين 3 و4 تُفصل الأطراف أيضاً عن الوحدات الوظيفية. راجع نص IEC 61439-2 ومواصفات المشروع قبل الطلب.",
          },
        },
        {
          heading: "ماذا يعني كل شكل عملياً",
          bullets: [
            "Form 1: غلاف واحد بلا فصل داخلي. أي عمل داخله يتطلب فصل الكهرباء عن اللوحة كلها، وهو شائع في لوحات التوزيع النهائية الصغيرة.",
            "Form 2: القضبان خلف حاجز، فلمس القاطع لا يعني لمس القضبان. والنوع b يعزل القضبان عن أطراف الكابلات أيضاً.",
            "Form 3: لكل وحدة وظيفية مقصورة خاصة. يمكن عزل وحدة خارجة معطلة والعمل عليها بينما تبقى الوحدات المجاورة في الخدمة، لكن أطراف الكابلات تشترك في حيز واحد.",
            "Form 4: أطراف كابلات كل دائرة خارجة مفصولة أيضاً، فيمكن توصيل كابلات دائرة أو اختبارها بينما تبقى الدوائر الأخرى مكهربة. في 4a تقع الأطراف داخل مقصورة الوحدة نفسها، وفي 4b تكون لها مقصورة مستقلة.",
          ],
          outro: [
            "مهما كان الشكل، فالعمل قرب أجزاء مكهربة يخضع لإجراءات العزل الآمن ونظام تصاريح العمل في الموقع. شكل الفصل يجعل العمل الآمن ممكناً، لكنه لا يغني عن هذه الإجراءات.",
          ],
        },
        {
          heading: "شكل الفصل ليس حماية من القوس الكهربائي",
          paragraphs: [
            "يُظن أحياناً أن الشكل الأعلى يعني أن اللوحة تحتوي القوس الكهربائي الداخلي، وهذا غير صحيح. أشكال الفصل تتعلق بالحماية من ملامسة الأجزاء المكهربة في الوحدات المجاورة، ومنع انتقال الأجسام الصلبة الغريبة بين المقصورات.",
            "أما سلوك اللوحة عند حدوث قوس داخلي فمسألة منفصلة لها اختبار يُقيَّم وفق IEC TR 61641. إن كانت المواصفات تطلب احتواء القوس فيجب ذكر ذلك صراحة وتسعيره بشكل منفصل، لأنه يغيّر الغلاف والأبواب وأحياناً الغرفة نفسها.",
          ],
        },
        {
          heading: "أنواع البناء",
          paragraphs: [
            "بعض المواصفات، خاصة المكتوبة على الطريقة البريطانية، تذهب أبعد من الشكل وتحدد «نوعاً»، مثل Form 4 Type 2 أو Form 4 Type 6. يصف النوع طريقة تنفيذ الفصل: هل يُعتبر الغلاف العازل للجهاز حاجزاً، وأين تقع أطراف الكابلات وكيف تُغلَّف.",
            "هذه الأنواع مصدرها ملحق وطني وليست جزءاً من تعريف الأشكال في IEC. فإن ذكرت مواصفاتك نوعاً محدداً، أرسل البند مع الطلب لنسعّر البناء المطلوب نفسه لا أقرب شكل إليه.",
          ],
        },
        {
          heading: "أثر الشكل على الحجم والتكلفة",
          paragraphs: [
            "كل درجة أعلى تضيف حواجز ومقصورات وأعمال أبواب. لوحة Form 4b تحتاج عادة عرضاً أو عمقاً أكبر من لوحة Form 2 بالدوائر نفسها، لأن كل وحدة خارجة وأطرافها تحتاج حيزاً خاصاً، ويجب تمرير كل كابل إلى مقصورته. كما أن الفواصل الإضافية تؤثر على التهوية، فيُعاد التحقق من تبديد الحرارة وتخفيض قيم الأجهزة.",
            "لهذا يجب أن يناسب الشكل الاستخدام. لوحة رئيسية تغذي أحمالاً حرجة وتحتاج صيانة دون إيقاف تبرر Form 3b أو Form 4، أما لوحة توزيع نهائية يمكن فصلها ساعة فنادراً ما تحتاج أكثر من Form 2. اطلب الشكل الأعلى حيث يحتاجه التشغيل، ووضّح أين لا يلزم، لتكون العروض قابلة للمقارنة.",
          ],
        },
        {
          heading: "اختيارات شائعة في مشاريع الإمارات",
          paragraphs: [
            "هذه أنماط تتكرر في المواصفات وليست قواعد؛ المواصفات والمخطط أحادي الخط هما الحكم، و[منشئ طلب عرض سعر اللوحة](/tools/panel-rfq-builder) يتيح لك تحديد الشكل لكل لوحة في طلبك.",
          ],
          bullets: [
            "لوحات التوزيع الرئيسية: Form 3b أو Form 4، وغالباً Form 4b للوحات الكبيرة.",
            "اللوحات الفرعية: من Form 2b إلى Form 4 حسب الأحمال وخطة الصيانة.",
            "مراكز التحكم بالمحركات: Form 3b أو Form 4، ليمكن العمل على بادئ واحد بينما يستمر باقي المصنع.",
            "لوحات التوزيع النهائية: Form 1 أو Form 2.",
          ],
        },
      ],
      rfq: {
        heading: "ما نحتاجه لتسعير شكل الفصل بدقة",
        items: [
          "الشكل المطلوب لكل لوحة مع a أو b، والنوع إن حددته المواصفات",
          "هل يلزم احتواء القوس الداخلي وفق IEC TR 61641",
          "مقاسات الكابلات وعددها واتجاه دخولها (من الأعلى أو الأسفل) لكل مخرج",
          "الوصول: من الأمام فقط أم من الأمام والخلف",
          "المساحة المتاحة في غرفة الجهد المنخفض أو غرفة المعدات",
        ],
      },
      faqs: [
        {
          q: "هل Form 4 أكثر أماناً دائماً من Form 3؟",
          a: "يوفر فصلاً أكبر يسمح بأعمال أكثر بينما يبقى باقي اللوحة مكهرباً، أما الحاجة إليه فتعتمد على طريقة صيانة اللوحة. والسلامة في الموقع تبقى معتمدة على إجراءات العزل والتصاريح وتدريب الفنيين.",
        },
        {
          q: "ما الفرق بين Form 4a وForm 4b؟",
          a: "في الحالتين تُفصل أطراف كابلات كل وحدة خارجة عن الوحدات الأخرى وعن القضبان. في 4a تقع الأطراف داخل مقصورة الوحدة الوظيفية نفسها، وفي 4b تكون في مقصورة خاصة بها.",
        },
        {
          q: "هل يؤثر شكل الفصل على درجة الحماية IP؟",
          a: "هما متطلبان منفصلان. درجة IP تصف حماية الغلاف من الخارج، وشكل الفصل يصف التقسيم من الداخل، والحواجز الداخلية يجب أن توفر IPXXB على الأقل.",
        },
        {
          q: "هل يمكن ترقية لوحة قائمة إلى شكل أعلى؟",
          a: "أحياناً بحواجز إضافية، لكن التحقق من تصميم اللوحة وفق IEC 61439 يغطي اللوحة كما صُممت أصلاً. تغيير البناء الداخلي يحتاج بيانات التصميم الأصلية، لذا الأسهل تحديد الشكل الصحيح من البداية.",
        },
        {
          q: "أي شكل أطلب إذا لم تذكره المواصفات؟",
          a: "اسأل الاستشاري. وإن لم يصل رد قبل المناقصة، فاذكر الشكل الذي افترضته في طلب عرض السعر، مثل Form 3b للوحات الرئيسية وForm 2 للوحات النهائية، ليسعّر جميع الموردين الشيء نفسه.",
        },
      ],
    },
  },
};
