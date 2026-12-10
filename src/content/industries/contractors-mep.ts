import type { TopicEntry } from "../types";

export const contractorsMep: TopicEntry = {
  slug: "contractors-mep",
  art: "sld",
  brands: [],
  siblings: ["buildings-towers", "factories", "hospitality"],
  related: ["/switchgear", "/cables", "/request-quote"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cable Supply for MEP Contractors in UAE",
        description:
          "Tender pricing, approved-brand alternatives, submittals and phased delivery of switchgear and cables for UAE MEP and electrical contractors from one supplier.",
      },
      navLabel: "MEP & electrical contractors",
      h1: "Switchgear and Cable Supply for MEP and Electrical Contractors",
      intro:
        "For MEP and electrical contractors, ATA prices the LV panels, cables and components in your tender BOQ line by line, offers approved alternatives where lead time or budget demands it, and supports the submittal and delivery stages that follow.",
      summary: "Tender pricing, alternatives, submittals and phased delivery.",
      sections: [
        {
          heading: "What contractors need from a switchgear supplier",
          paragraphs: [
            "At tender stage the priority is a price you can rely on: every BOQ line covered, the specified brand quoted, and exclusions stated rather than hidden. After award, the priority shifts to submittals the consultant approves first time and deliveries that follow the site programme. Our quotations are structured for both stages, so the tender price and the order scope are the same document.",
          ],
          table: {
            caption: "Contract stage and what we provide",
            head: ["Stage", "What you need", "What we provide"],
            rows: [
              ["Tender", "Fast, complete pricing", "Line-by-line quotation against the BOQ, clarifications listed"],
              ["Value engineering", "Budget or lead-time relief", "Approved-brand alternatives priced side by side"],
              ["Submittals", "Consultant approval", "Datasheets, GA drawings and SLD mark-ups for the panels we supply"],
              ["Procurement", "Order matched to site", "Long-lead items flagged so they are ordered first"],
              ["Delivery", "Material when the site is ready", "Phased deliveries coordinated with your programme"],
            ],
          },
        },
        {
          heading: "Common BOQ problems we catch",
          bullets: [
            "Breaking capacity missing or lower than the fault level at the board.",
            "MCCB frames and accessories that do not match the brand's current range.",
            "Busbar ratings not stated, or lower than the incomer.",
            "Cable sizes that do not account for grouping in shared trays or high ambient temperature.",
            "Forms of separation or IP ratings that differ between the BOQ and the specification.",
            "Fire-resistant cable required by the specification but priced as standard LSZH.",
          ],
          paragraphs: [
            "Each of these is cheaper to fix in the quotation than on site. We list them as clarifications so you can raise them with the consultant before the price is fixed.",
          ],
        },
        {
          heading: "Typical scope in an electrical package",
          paragraphs: [
            "Most building and fit-out packages we price contain the same blocks. Quoting them together lets us keep one brand family through the protection chain and one cable specification through the containment, which is what consultants look for at submittal review.",
          ],
          table: {
            caption: "Package blocks and the details that move the price",
            head: ["Block", "What moves the price"],
            rows: [
              ["Main distribution boards", "Incomer type (ACB or MCCB), busbar rating, form of separation, metering"],
              ["Sub-main boards and DBs", "Number of ways, RCBO vs RCCB + MCB, enclosure IP rating"],
              ["MCCs and control panels", "Starter types (DOL, star-delta, soft starter, VFD), PLC and BMS interface"],
              ["ATS / generator panels", "Transfer switch rating, open or closed transition, controller"],
              ["LV power and armoured cables", "Conductor (Cu or Al), size, cores, armour, lengths per drum"],
              ["Fire-resistant and LSZH cables", "Fire performance standard named in the specification"],
            ],
          },
        },
        {
          heading: "One supplier for panels and cables",
          paragraphs: [
            "Buying panels and cables from the same supplier removes a common interface problem: cable glands and terminals that do not suit the cable actually delivered. When we quote both, we check that the outgoing terminals in each panel accept the cable size and type on the schedule, including armoured cable glanding plates.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a tender quotation",
        items: [
          "Electrical BOQ (Excel preferred) and the relevant specification sections",
          "Single-line diagram and panel schedules",
          "Cable schedule or containment drawings, if issued",
          "Approved-brand list and tender closing date",
          "Required delivery window for each phase",
        ],
      },
      faqs: [
        { q: "How do you handle tender deadlines?", a: "Tell us the closing date when you send the BOQ. Complete documents let us price every line; if something is missing, we quote what we can and list the rest as clarifications." },
        { q: "Can you provide submittal documents?", a: "Yes, for the panels and products we supply: manufacturer datasheets, general arrangement drawings and SLD mark-ups for the consultant's review." },
        { q: "Can you price an alternative brand at tender stage?", a: "Yes. We quote the specified brand and, where it helps the budget or the programme, an approved equivalent next to it, so you can decide before submitting the tender." },
        { q: "Do you split deliveries to match the site programme?", a: "Yes. Tell us the phases and dates when ordering and we plan deliveries around them, with long-lead items flagged at quotation stage." },
      ],
    },
    ar: {
      meta: {
        title: "توريد اللوحات والكابلات لمقاولي الكهروميكانيك في الإمارات",
        description:
          "تسعير المناقصات وبدائل العلامات المعتمدة ومستندات الاعتماد والتوريد على مراحل للوحات والكابلات لمقاولي الأعمال الكهروميكانيكية والكهربائية في الإمارات.",
      },
      navLabel: "مقاولو الكهروميكانيك",
      h1: "توريد اللوحات الكهربائية والكابلات لمقاولي الأعمال الكهروميكانيكية والكهربائية",
      intro:
        "تسعّر ATA لمقاولي الأعمال الكهروميكانيكية والكهربائية لوحات الجهد المنخفض والكابلات والمكونات في جدول كميات المناقصة بنداً بنداً، وتقدم بدائل معتمدة عندما تتطلب مدة التوريد أو الميزانية ذلك، وتدعم مرحلتي الاعتماد والتوريد اللاحقتين.",
      summary: "تسعير المناقصات والبدائل ومستندات الاعتماد والتوريد على مراحل.",
      sections: [
        {
          heading: "ما يحتاجه المقاول من مورد اللوحات",
          paragraphs: [
            "في مرحلة المناقصة تكون الأولوية لسعر يمكن الاعتماد عليه: تغطية كل بنود جدول الكميات، وتسعير العلامة المحددة، وذكر الاستثناءات بوضوح بدلاً من إخفائها. وبعد الترسية تنتقل الأولوية إلى مستندات اعتماد يوافق عليها الاستشاري من المرة الأولى، وتوريد يتبع برنامج الموقع. لذلك نُعدّ عروض أسعارنا لتخدم المرحلتين، فيكون سعر المناقصة ونطاق الطلب في المستند نفسه.",
          ],
          table: {
            caption: "مرحلة العقد وما نقدمه فيها",
            head: ["المرحلة", "ما تحتاجه", "ما نقدمه"],
            rows: [
              ["المناقصة", "تسعير سريع وكامل", "عرض سعر لكل بند مقابل جدول الكميات مع قائمة الاستيضاحات"],
              ["الهندسة القيمية", "تخفيف الميزانية أو مدة التوريد", "بدائل من علامات معتمدة مسعّرة جنباً إلى جنب"],
              ["الاعتمادات", "موافقة الاستشاري", "نشرات فنية ومخططات ترتيب عام وتعديلات على المخطط أحادي الخط للوحات التي نوردها"],
              ["الشراء", "طلب مطابق للموقع", "تمييز البنود طويلة التوريد لتُطلب أولاً"],
              ["التسليم", "وصول المواد عند جاهزية الموقع", "توريد على مراحل منسّق مع برنامجك"],
            ],
          },
        },
        {
          heading: "مشكلات شائعة في جداول الكميات ننبّه إليها",
          bullets: [
            "سعة القطع غير مذكورة أو أقل من مستوى العطل عند اللوحة.",
            "أطر القواطع المقولبة وملحقاتها لا تطابق السلسلة الحالية للعلامة.",
            "قيم قضبان التوزيع غير مذكورة أو أقل من القاطع الرئيسي.",
            "مقاسات كابلات لا تراعي التجميع في الحوامل المشتركة أو ارتفاع درجة الحرارة المحيطة.",
            "أشكال فصل أو درجات حماية مختلفة بين جدول الكميات والمواصفات.",
            "كابل مقاوم للحريق مطلوب في المواصفات لكنه مسعّر ككابل LSZH عادي.",
          ],
          paragraphs: [
            "تصحيح أي من هذه المشكلات في عرض السعر أرخص بكثير من تصحيحها في الموقع، لذلك ندرجها كاستيضاحات لتعرضها على الاستشاري قبل تثبيت السعر.",
          ],
        },
        {
          heading: "النطاق المعتاد في حزمة الأعمال الكهربائية",
          paragraphs: [
            "تحتوي معظم حزم المباني والتشطيبات التي نسعّرها على الكتل نفسها. وتسعيرها معاً يتيح لنا الحفاظ على عائلة علامة واحدة في سلسلة الحماية كلها، ومواصفة كابلات واحدة في مسارات الكابلات كلها، وهذا ما يبحث عنه الاستشاري عند مراجعة مستندات الاعتماد.",
          ],
          table: {
            caption: "كتل الحزمة والتفاصيل التي تغيّر السعر",
            head: ["الكتلة", "ما يغيّر السعر"],
            rows: [
              ["لوحات التوزيع الرئيسية", "نوع القاطع الرئيسي (ACB أو MCCB) وقيمة قضبان التوزيع وشكل الفصل والقياس"],
              ["اللوحات الفرعية ولوحات التوزيع", "عدد المخارج واستخدام RCBO أو RCCB مع MCB ودرجة حماية الصندوق"],
              ["لوحات MCC ولوحات التحكم", "أنواع البادئات (مباشر أو نجمة-دلتا أو بادئ ناعم أو VFD) وواجهة PLC ونظام إدارة المبنى"],
              ["لوحات ATS والمولدات", "قيمة مفتاح التحويل والتحويل المفتوح أو المغلق ووحدة التحكم"],
              ["كابلات الجهد المنخفض والمسلحة", "الموصل (نحاس أو ألمنيوم) والمقاس وعدد الأقطاب والتسليح والأطوال لكل بكرة"],
              ["الكابلات المقاومة للحريق وLSZH", "معيار الأداء في الحريق المذكور في المواصفات"],
            ],
          },
        },
        {
          heading: "مورد واحد للوحات والكابلات",
          paragraphs: [
            "شراء اللوحات والكابلات من المورد نفسه يزيل مشكلة شائعة في نقاط الربط: جلب الكابلات (Glands) والأطراف التي لا تناسب الكابل الذي وصل فعلاً إلى الموقع. وعندما نسعّر الاثنين معاً نتحقق من أن أطراف المخارج في كل لوحة تستوعب مقاس الكابل ونوعه الوارد في الجدول، بما في ذلك ألواح تثبيت جلب الكابلات المسلحة.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مناقصة",
        items: [
          "جدول الكميات الكهربائي (يُفضّل Excel) وأقسام المواصفات ذات الصلة",
          "المخطط أحادي الخط وجداول اللوحات",
          "جدول الكابلات أو مخططات مسارات الكابلات إن صدرت",
          "قائمة العلامات المعتمدة وتاريخ إغلاق المناقصة",
          "فترة التسليم المطلوبة لكل مرحلة",
        ],
      },
      faqs: [
        { q: "كيف تتعاملون مع مواعيد إغلاق المناقصات؟", a: "أخبرنا بتاريخ الإغلاق عند إرسال جدول الكميات. المستندات الكاملة تتيح لنا تسعير كل بند، وإذا نقص شيء نسعّر ما يمكن ونُدرج الباقي كاستيضاحات." },
        { q: "هل تقدمون مستندات الاعتماد؟", a: "نعم، للوحات والمنتجات التي نوردها: النشرات الفنية من الشركة المصنّعة ومخططات الترتيب العام وتعديلات المخطط أحادي الخط لمراجعة الاستشاري." },
        { q: "هل يمكنكم تسعير علامة بديلة في مرحلة المناقصة؟", a: "نعم. نسعّر العلامة المحددة، وبجانبها مكافئاً معتمداً عندما يفيد ذلك الميزانية أو البرنامج الزمني، لتقرر قبل تقديم المناقصة." },
        { q: "هل تقسّمون التوريد حسب برنامج الموقع؟", a: "نعم. أخبرنا بالمراحل والتواريخ عند الطلب ونخطط التوريد وفقها، مع تمييز البنود طويلة التوريد في مرحلة التسعير." },
      ],
    },
  },
};
