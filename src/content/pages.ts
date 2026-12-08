import type { L, Meta } from "./types";

/** Meta for fixed pages. Hub/child meta lives with their content files. */
export const pageMeta = {
  home: {
    en: {
      title: "Switchgear, Control Panels & Cables Supplier in UAE",
      description:
        "ATA designs and supplies LV switchgear, MDB, SMDB, MCC, ATS and control panels, plus power cables, across the UAE. Send your BOQ for a clear quotation.",
    },
    ar: {
      title: "لوحات كهربائية وكابلات في الإمارات: تصميم وتوريد",
      description:
        "تصمم ATA وتورّد لوحات التوزيع الرئيسية والفرعية ولوحات MCC وATS ولوحات التحكم والكابلات الكهربائية في كل الإمارات. أرسل جدول الكميات واحصل على عرض سعر واضح.",
    },
  },
  about: {
    en: {
      title: "About ATA: SAIF Zone Switchgear & Cable Company",
      description:
        "ATA is a SAIF Zone, Sharjah company (Commercial licence 25442) supplying switchgear, control panels and cables to UAE contractors, consultants and owners.",
    },
    ar: {
      title: "من نحن: ATA للوحات الكهربائية والكابلات في الشارقة",
      description:
        "ATA شركة مرخّصة في المنطقة الحرة لمطار الشارقة الدولي (رخصة تجارية 25442) تورّد اللوحات الكهربائية ولوحات التحكم والكابلات للمقاولين والاستشاريين في الإمارات.",
    },
  },
  contact: {
    en: {
      title: "Contact ATA: Switchgear & Cable Supplier, Sharjah",
      description:
        "Call, WhatsApp or email ATA in SAIF Zone, Sharjah for switchgear, control panels and power cables. Send drawings and BOQs to sales@ataswg.com for a quote.",
    },
    ar: {
      title: "تواصل مع ATA: مورد لوحات كهربائية وكابلات بالشارقة",
      description:
        "اتصل بنا أو راسلنا عبر واتساب أو البريد الإلكتروني في سيف زون بالشارقة للوحات الكهربائية ولوحات التحكم والكابلات. أرسل المخططات وجداول الكميات لعرض سعر.",
    },
  },
  rfq: {
    en: {
      title: "Request a Quote: Send Your Panel or Cable BOQ",
      description:
        "Upload your BOQ, SLD or panel schedule (PDF, XLSX, DWG) and ATA engineers review ratings, brands and quantities, then send a clear quotation for UAE supply.",
    },
    ar: {
      title: "اطلب عرض سعر: أرسل جدول كميات اللوحات أو الكابلات",
      description:
        "ارفع جدول الكميات أو المخطط أحادي الخط أو جدول اللوحات (PDF أو XLSX أو DWG) ليراجع مهندسو ATA القيم والعلامات والكميات ويرسلوا عرض سعر واضحاً للتوريد.",
    },
  },
  cableCalc: {
    en: {
      title: "Cable Size Calculator (UAE): Current & Voltage Drop",
      description:
        "Free cable size calculator for 230/400 V circuits: enter load, length, power factor and installation method to get a suggested Cu or Al size and voltage drop.",
    },
    ar: {
      title: "حاسبة مقاس الكابل الكهربائي: التيار وهبوط الجهد",
      description:
        "حاسبة مجانية لمقاس الكابل لدوائر 230/400 فولت: أدخل الحمل والطول ومعامل القدرة وطريقة التمديد لتحصل على مقاس نحاس أو ألمنيوم مقترح ونسبة هبوط الجهد المتوقعة.",
    },
  },
  panelBuilder: {
    en: {
      title: "Panel RFQ Builder: Specify Your Switchgear Online",
      description:
        "Build a structured RFQ for an MDB, SMDB, MCC, ATS or control panel in a few steps: incomer, feeders, brand, form and IP, then upload your SLD or BOQ.",
    },
    ar: {
      title: "منشئ طلب عرض سعر اللوحة: حدّد مواصفات لوحتك أونلاين",
      description:
        "أنشئ طلب عرض سعر منظماً للوحة MDB أو SMDB أو MCC أو ATS أو لوحة تحكم بخطوات قليلة: القاطع الرئيسي والمخارج والعلامة والحماية، ثم ارفع المخطط أو الكميات.",
    },
  },
  news: {
    en: {
      title: "Switchgear & Cable Articles: Guides for UAE Projects",
      description:
        "Practical guides on LV switchgear, control panels and power cables for UAE consultants, contractors and facility teams: panel types, sizing and RFQs.",
    },
    ar: {
      title: "مقالات اللوحات الكهربائية والكابلات لمشاريع الإمارات",
      description:
        "أدلة عملية عن لوحات الجهد المنخفض ولوحات التحكم وكابلات القوى للاستشاريين والمقاولين وفرق الصيانة في الإمارات: أنواع اللوحات والمقاسات والفصل الداخلي.",
    },
  },
  privacy: {
    en: {
      title: "Privacy Notice: How ATA Handles Your Personal Data",
      description:
        "How ATA collects, uses, stores and protects the personal data you send through our forms, WhatsApp and email, and how to ask us to access or delete it.",
    },
    ar: {
      title: "إشعار الخصوصية: كيف تتعامل ATA مع بياناتك الشخصية",
      description:
        "كيف تجمع ATA البيانات الشخصية التي ترسلها عبر النماذج وواتساب والبريد الإلكتروني وتستخدمها وتخزنها وتحميها، وكيف تطلب الاطلاع عليها أو حذفها في أي وقت.",
    },
  },
  terms: {
    en: {
      title: "Website Terms of Use for ataswg.com and Our Tools",
      description:
        "Terms that apply when you use ataswg.com, our cable size calculator and RFQ tools, including the indicative nature of results and how quotations are issued.",
    },
    ar: {
      title: "شروط استخدام موقع ATA وأدوات الحساب وطلبات الأسعار",
      description:
        "الشروط التي تنطبق عند استخدام موقع ataswg.com وحاسبة مقاس الكابل وأدوات طلب عرض السعر، بما في ذلك الطبيعة الاسترشادية للحسابات وآلية إصدار عروض الأسعار.",
    },
  },
} satisfies Record<string, L<Meta>>;
