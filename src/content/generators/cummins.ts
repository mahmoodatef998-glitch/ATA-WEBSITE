import type { TopicEntry } from "../types";
import { familyTitle } from "./range";

export const cummins: TopicEntry = {
  slug: "cummins",
  art: "genset",
  brands: ["Cummins"],
  siblings: ["perkins", "baudouin", "lister-petter"],
  related: ["/switchgear/ats-panels", "/switchgear/amf-panels", "/switchgear/synchronizing-panels", "/brands/stamford"],
  content: {
    en: {
      meta: {
        title: familyTitle("cummins", "en"),
        description:
          "ATA supplies diesel generator sets built on Cummins engines in the UAE, from small standby sets to large prime-power units, with AMF, ATS and sync panels.",
      },
      navLabel: "Cummins",
      h1: "Generator Sets with Cummins Engines in the UAE",
      intro:
        "ATA supplies diesel generator sets built on Cummins engines, paired with Stamford or Leroy-Somer alternators and the AMF, ATS or synchronizing panels that control them, sized from your load list and duty for buildings, industry and remote sites.",
      summary: "Gensets on Cummins engines, with matching control panels.",
      sections: [
        {
          heading: "What we supply with Cummins engines",
          paragraphs: [
            "Cummins diesel engines are used in generator sets across a very wide power range, from compact engines in small standby sets to large high-horsepower engines in multi-megawatt installations. We quote complete sets: engine, alternator, base frame, cooling system, controller and, where needed, a canopy, together with the changeover or synchronizing panel that connects the set to your distribution.",
          ],
          table: {
            caption: "Typical Cummins-engined generator sets by size",
            head: ["Size band", "Typical engine families", "Typical applications"],
            rows: [
              ["Small", "Compact B-series and similar engines", "Villas, shops, telecom sites, small clinics"],
              ["Medium", "C, QSB, QSL and QSM families", "Buildings, hotels, factories, camps"],
              ["Large", "QSX and QSK families", "Hospitals, data centres, industrial plants, multi-set installations"],
            ],
            note: "Engine selection depends on the rating, duty, emissions requirement and site conditions; the quotation states the exact engine model.",
          },
        },
        {
          heading: "Standby, prime and continuous ratings",
          paragraphs: [
            "Generator sets are rated for how they will be used, following ISO 8528-1. A standby rating applies to sets that run only when the mains fails; a prime rating applies to sets that are the main source of power with a varying load; a continuous rating applies to a constant load for unlimited hours. The same engine carries different kVA figures under each rating, so a quotation is only comparable if the rating basis is stated. Tell us whether the set is for backup or the main supply and we quote the right rating.",
          ],
        },
        {
          heading: "Sizing from the load list",
          bullets: [
            "List each load with its kW, and mark motors, UPS systems and other loads that draw high starting or distorted current.",
            "State whether loads start together or in steps; stepped starting can reduce the set size.",
            "Give the site ambient temperature and any altitude; output falls as air gets hotter.",
            "Say whether future load growth must be included now.",
          ],
          paragraphs: [
            "From this we size the engine and alternator together, because a large motor start often decides the alternator rather than the engine.",
          ],
        },
        {
          heading: "Panels and multi-set systems",
          paragraphs: [
            "A single set protecting a building usually needs an AMF panel or an ATS panel that starts the set on mains failure and transfers the load. Where two or more Cummins-engined sets run together, for redundancy or capacity, a synchronizing panel shares the load between them and manages starting, stopping and load shedding. We quote the panels with the sets so the controller, breakers and protection are chosen as one system.",
          ],
        },
        {
          heading: "Gulf site conditions",
          paragraphs: [
            "High ambient temperatures, dust and, near the coast, salt-laden air all affect generator sets. Radiators are selected for the site's maximum temperature, air filters for dusty locations, and canopies and enclosures for corrosion and noise. We ask where the set will stand, indoors in a plant room or outdoors, and select the cooling, canopy and fuel tank arrangement accordingly.",
          ],
        },
        {
          heading: "Existing Cummins-engined sets",
          paragraphs: [
            "For sets already installed, send the engine model and serial plate, the alternator details and photos of the control panel. We can quote a replacement controller, a new AMF or ATS panel, or a synchronizing upgrade, and we confirm parts availability case by case.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Cummins-engined generator quotation",
        items: [
          "Load list with kW and motor or UPS loads marked",
          "Duty: standby, prime or continuous",
          "Site conditions: ambient temperature, indoor or outdoor, noise limit",
          "Single-line diagram showing the changeover arrangement",
          "Number of sets and any redundancy requirement",
        ],
      },
      faqs: [
        { q: "Do you supply generator sets with Cummins engines?", a: "Yes. We quote complete sets built on Cummins engines with Stamford or Leroy-Somer alternators, and the AMF, ATS or synchronizing panels that control them." },
        { q: "What is the difference between standby and prime rating?", a: "Standby is for sets that run only during mains failures; prime is for sets that are the main power source with a varying load. The same engine has a lower prime kVA than standby kVA." },
        { q: "Can you size the generator for us?", a: "Yes, from your load list. Mark large motors and UPS loads and tell us the site temperature, and we size the engine and alternator together." },
        { q: "Can you add a synchronizing panel to existing Cummins-engined sets?", a: "Often. Send the engine, alternator and controller details; we check compatibility and quote the synchronizing upgrade." },
      ],
    },
    ar: {
      meta: {
        title: familyTitle("cummins", "ar"),
        description:
          "تورّد ATA مولدات ديزل مبنية على محركات Cummins في الإمارات، من مولدات احتياطية صغيرة إلى وحدات كبيرة للتشغيل الرئيسي، مع لوحات AMF وATS والتزامن.",
      },
      navLabel: "Cummins",
      h1: "مولدات بمحركات Cummins في الإمارات",
      intro:
        "تورّد ATA مولدات ديزل مبنية على محركات Cummins، مع مولدات تيار Stamford أو Leroy-Somer ولوحات AMF أو ATS أو التزامن التي تتحكم فيها، بقدرة تُحسب من قائمة الأحمال وطبيعة التشغيل للمباني والمنشآت الصناعية والمواقع النائية.",
      summary: "مولدات بمحركات Cummins مع لوحات التحكم المناسبة.",
      sections: [
        {
          heading: "ما نورّده بمحركات Cummins",
          paragraphs: [
            "تُستخدم محركات Cummins للديزل في المولدات على نطاق قدرات واسع جداً، من المحركات المدمجة في المولدات الاحتياطية الصغيرة إلى المحركات الكبيرة عالية القدرة في المنشآت التي تبلغ عدة ميغاواط. ونسعّر المولد كاملاً: المحرك ومولد التيار والقاعدة ونظام التبريد ووحدة التحكم، والغطاء العازل عند الحاجة، مع لوحة التحويل أو التزامن التي تربط المولد بمنظومة التوزيع لديك.",
          ],
          table: {
            caption: "المولدات المعتادة بمحركات Cummins حسب الحجم",
            head: ["فئة الحجم", "عائلات المحركات المعتادة", "التطبيقات المعتادة"],
            rows: [
              ["صغيرة", "محركات B المدمجة وما يماثلها", "الفلل والمحلات ومواقع الاتصالات والعيادات الصغيرة"],
              ["متوسطة", "عائلات C وQSB وQSL وQSM", "المباني والفنادق والمصانع والمخيمات"],
              ["كبيرة", "عائلتا QSX وQSK", "المستشفيات ومراكز البيانات والمنشآت الصناعية والمنشآت متعددة المولدات"],
            ],
            note: "يعتمد اختيار المحرك على القدرة وطبيعة التشغيل ومتطلبات الانبعاثات وظروف الموقع، ويذكر عرض السعر طراز المحرك بدقة.",
          },
        },
        {
          heading: "التصنيف الاحتياطي والرئيسي والمستمر",
          paragraphs: [
            "تُصنّف المولدات حسب طريقة استخدامها وفق ISO 8528-1. فالتصنيف الاحتياطي ينطبق على المولدات التي تعمل فقط عند انقطاع الشبكة، والتصنيف الرئيسي على المولدات التي تمثل مصدر التغذية الأساسي بحمل متغير، والتصنيف المستمر على حمل ثابت لساعات غير محدودة. ويحمل المحرك نفسه قيم كيلوفولت أمبير مختلفة في كل تصنيف، لذلك لا تكون عروض الأسعار قابلة للمقارنة إلا إذا ذُكر أساس التصنيف. أخبرنا هل المولد للاحتياط أم للتغذية الرئيسية، ونسعّر التصنيف الصحيح.",
          ],
        },
        {
          heading: "حساب القدرة من قائمة الأحمال",
          bullets: [
            "اذكر كل حمل بقدرته بالكيلوواط، وميّز المحركات وأنظمة UPS والأحمال الأخرى ذات تيار البدء المرتفع أو التيار المشوه.",
            "وضّح هل تبدأ الأحمال معاً أم على مراحل، فالبدء على مراحل قد يقلل قدرة المولد المطلوبة.",
            "اذكر درجة الحرارة المحيطة في الموقع والارتفاع إن وجد، فالقدرة تنخفض كلما ارتفعت حرارة الهواء.",
            "وضّح هل يجب إدراج زيادة الأحمال المستقبلية الآن.",
          ],
          paragraphs: [
            "ومن هذه المعلومات نحسب المحرك ومولد التيار معاً، لأن بدء محرك كهربائي كبير يحدد غالباً قدرة مولد التيار لا المحرك.",
          ],
        },
        {
          heading: "اللوحات والمنظومات متعددة المولدات",
          paragraphs: [
            "يحتاج المولد الواحد الذي يحمي مبنى عادةً إلى لوحة AMF أو لوحة ATS تشغّل المولد عند انقطاع الشبكة وتنقل الحمل إليه. وعندما يعمل مولدان أو أكثر بمحركات Cummins معاً، للاحتياط أو لزيادة القدرة، توزع لوحة التزامن الحمل بينها وتدير التشغيل والإيقاف وفصل الأحمال. ونسعّر اللوحات مع المولدات لتُختار وحدة التحكم والقواطع والحماية كمنظومة واحدة.",
          ],
        },
        {
          heading: "ظروف المواقع في الخليج",
          paragraphs: [
            "تؤثر درجات الحرارة المرتفعة والغبار، والهواء المحمّل بالأملاح قرب الساحل، في المولدات. لذلك تُختار المبردات لأقصى درجة حرارة في الموقع، وفلاتر الهواء للمواقع المغبرة، والأغطية والحاويات لمقاومة التآكل وخفض الضوضاء. ونسأل أين سيوضع المولد، داخل غرفة معدات أو في الخارج، ونختار التبريد والغطاء وترتيب خزان الوقود وفق ذلك.",
          ],
        },
        {
          heading: "المولدات القائمة بمحركات Cummins",
          paragraphs: [
            "للمولدات المركبة أصلاً أرسل طراز المحرك ولوحة الرقم التسلسلي وبيانات مولد التيار وصور لوحة التحكم. ويمكننا تسعير وحدة تحكم بديلة أو لوحة AMF أو ATS جديدة أو تحديث للتزامن، ونؤكد توفر القطع حسب كل حالة.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد بمحرك Cummins",
        items: [
          "قائمة الأحمال بالكيلوواط مع تمييز أحمال المحركات وUPS",
          "طبيعة التشغيل: احتياطي أو رئيسي أو مستمر",
          "ظروف الموقع: درجة الحرارة المحيطة والتركيب الداخلي أو الخارجي وحد الضوضاء",
          "المخطط أحادي الخط موضحاً ترتيب التحويل",
          "عدد المولدات وأي متطلبات للاحتياط",
        ],
      },
      faqs: [
        { q: "هل توردون مولدات بمحركات Cummins؟", a: "نعم. نسعّر مولدات كاملة مبنية على محركات Cummins مع مولدات تيار Stamford أو Leroy-Somer، ولوحات AMF أو ATS أو التزامن التي تتحكم فيها." },
        { q: "ما الفرق بين التصنيف الاحتياطي والرئيسي؟", a: "الاحتياطي للمولدات التي تعمل فقط أثناء انقطاع الشبكة، والرئيسي للمولدات التي تمثل مصدر التغذية الأساسي بحمل متغير. ويكون للمحرك نفسه قيمة رئيسية أقل من قيمته الاحتياطية." },
        { q: "هل يمكنكم حساب قدرة المولد لنا؟", a: "نعم، من قائمة الأحمال لديك. ميّز المحركات الكبيرة وأحمال UPS وأخبرنا بدرجة حرارة الموقع، ونحسب المحرك ومولد التيار معاً." },
        { q: "هل يمكنكم إضافة لوحة تزامن لمولدات قائمة بمحركات Cummins؟", a: "في كثير من الأحيان نعم. أرسل بيانات المحرك ومولد التيار ووحدة التحكم، ونتحقق من التوافق ونسعّر تحديث التزامن." },
      ],
    },
  },
};
