import type { Hub } from "../types";

export const brandsHub: Hub = {
  path: "/brands",
  art: "breaker",
  content: {
    en: {
      meta: {
        title: "Brands We Supply: Switchgear, Cables and Generator Brands",
        description:
          "Schneider Electric, ABB, Eaton, LS, Legrand, EKF, RR Kabel, Cummins, Perkins, Kubota, Baudouin, Stamford and Leroy-Somer products supplied by ATA in the UAE.",
      },
      navLabel: "Brands",
      h1: "Brands We Supply in the UAE",
      intro:
        "ATA supplies switchgear and components, cables, generator engines and alternators from thirteen brands, loose or built into the panels and generator packages we quote. Each brand page lists the product ranges we work with and what to send for a quotation.",
      summary: "Switchgear, cable, engine and alternator brands we supply.",
      sections: [
        {
          heading: "Brands by product group",
          paragraphs: [
            "Most specifications name a brand, an approved list, or a brand family for the protection chain. The table groups the brands we supply by what they are used for, so you can see at a glance which ones can appear together in a panel, a cable schedule or a generator package.",
          ],
          table: {
            caption: "Brands we supply and where they are used",
            head: ["Group", "Brands", "Typical items"],
            rows: [
              ["LV switchgear and components", "Schneider Electric, ABB, Eaton, LS, Legrand, EKF", "ACBs, MCCBs, MCBs, RCDs, contactors, motor protection, meters, enclosures"],
              ["Cables", "RR Kabel", "LV power, armoured, control, flexible and building wires"],
              ["Generator engines", "Cummins, Perkins, Kubota, Baudouin", "Diesel generator sets for standby and prime power"],
              ["Alternators", "Stamford, Leroy-Somer", "Alternators fitted to generator sets, AVRs and spares"],
            ],
            note: "All trademarks belong to their respective owners. Brand names are used only to identify the products we supply.",
          },
        },
        {
          heading: "How we work with brands",
          bullets: [
            "We quote the brand and range your specification names, by part number where you have one.",
            "Where an item is on long lead time, we offer an equivalent from your approved list, priced side by side.",
            "We keep each protection chain within one brand family where selectivity depends on the manufacturer's tables.",
            "For extensions and spares, we match the installed brand and range, or propose the current replacement range.",
          ],
        },
        {
          heading: "Choosing between brands",
          paragraphs: [
            "When the specification leaves the choice open, four questions usually decide it. Is there an installed brand on site that new equipment must match or coordinate with? Which brands are on the consultant's or client's approved list? Which option meets the programme, given the lead time stated on the quotation? And which offers the best value for the ratings required? We set out the options against these questions in the quotation, so the decision is made on facts rather than habit.",
          ],
        },
        {
          heading: "Find a brand",
          paragraphs: [
            "Each brand page lists the ranges we work with, the items we are most often asked for, notes on matching older installations, and what to send for a quotation. If you already have part numbers, send them as they are; we quote line by line and flag any item that has been replaced by a newer range.",
          ],
        },
        {
          heading: "Panels built with branded components",
          paragraphs: [
            "Beyond loose items, we offer design, supply and integration of switchgear and control panels using the components of the brand you choose. The brand of the breakers and contactors inside the panel is stated line by line in the quotation, together with the enclosure system, so the consultant can approve the panel against the specification before it is built.",
          ],
        },
        {
          heading: "Generator packages",
          paragraphs: [
            "For diesel generator sets, the engine and the alternator are usually from different makers. We quote sets with Cummins, Perkins, Kubota or Baudouin engines paired with Stamford or Leroy-Somer alternators, together with the AMF, ATS or synchronizing panel. Tell us if your specification names a particular engine or alternator; otherwise we propose a combination that suits the rating and duty.",
          ],
        },
      ],
      faqs: [
        { q: "Can you supply a brand that is not listed here?", a: "Ask us. We focus on the brands listed, and we confirm case by case whether we can supply another brand your specification names." },
        { q: "Can different brands be mixed in one panel?", a: "It is possible but not always wise. Selectivity and back-up protection are tested within a brand, so we keep each chain within one family unless the consultant approves otherwise." },
        { q: "Do you supply spare parts for existing equipment?", a: "Yes. Send nameplate photos and part numbers; we quote the same item where it is still available or the current replacement range." },
        { q: "Who owns the brand names on this page?", a: "Each brand belongs to its owner. We use the names only to identify the products we supply; all trademarks belong to their respective owners." },
      ],
    },
    ar: {
      meta: {
        title: "العلامات التي نوردها: لوحات وكابلات ومولدات في الإمارات",
        description:
          "منتجات Schneider Electric وABB وEaton وLS وLegrand وEKF وRR Kabel وCummins وPerkins وKubota وBaudouin وStamford وLeroy-Somer التي توردها ATA في الإمارات.",
      },
      navLabel: "العلامات التجارية",
      h1: "العلامات التجارية التي نوردها في الإمارات",
      intro:
        "تورّد ATA اللوحات الكهربائية ومكوناتها والكابلات ومحركات المولدات ومولدات التيار من ثلاث عشرة علامة تجارية، منفصلة أو مركبة داخل اللوحات وحزم المولدات التي نسعّرها. وتوضح صفحة كل علامة السلاسل التي نعمل بها وما الذي ترسله للحصول على عرض سعر.",
      summary: "علامات اللوحات والكابلات والمحركات ومولدات التيار التي نوردها.",
      sections: [
        {
          heading: "العلامات حسب مجموعة المنتجات",
          paragraphs: [
            "تحدد معظم المواصفات علامة معينة، أو قائمة علامات معتمدة، أو عائلة علامة واحدة لسلسلة الحماية. ويجمّع الجدول العلامات التي نوردها حسب استخدامها، لترى بسرعة أيها يمكن أن يجتمع في لوحة واحدة أو في جدول كابلات أو في حزمة مولد.",
          ],
          table: {
            caption: "العلامات التي نوردها وأين تُستخدم",
            head: ["المجموعة", "العلامات", "البنود المعتادة"],
            rows: [
              ["لوحات الجهد المنخفض ومكوناتها", "Schneider Electric وABB وEaton وLS وLegrand وEKF", "قواطع ACB وMCCB وMCB وأجهزة التيار المتبقي والكونتاكتورات وحماية المحركات والعدادات والصناديق"],
              ["الكابلات", "RR Kabel", "كابلات الجهد المنخفض والمسلحة والتحكم والمرنة وأسلاك المباني"],
              ["محركات المولدات", "Cummins وPerkins وKubota وBaudouin", "مولدات ديزل للتشغيل الاحتياطي والرئيسي"],
              ["مولدات التيار", "Stamford وLeroy-Somer", "مولدات التيار المركبة على المولدات ومنظمات الجهد وقطع الغيار"],
            ],
            note: "جميع العلامات التجارية مملوكة لأصحابها، وتُستخدم أسماؤها فقط للتعريف بالمنتجات التي نوردها.",
          },
        },
        {
          heading: "كيف نعمل مع العلامات",
          bullets: [
            "نسعّر العلامة والسلسلة اللتين تحددهما المواصفات، وبرقم القطعة إذا كان متوفراً لديك، ونذكر أي اختلاف بين رقم القطعة والوصف في جدول الكميات.",
            "إذا كان أحد البنود طويل التوريد، نقترح مكافئاً من قائمتك المعتمدة مسعّراً جنباً إلى جنب.",
            "نحافظ على كل سلسلة حماية ضمن عائلة علامة واحدة عندما تعتمد الانتقائية على جداول الشركة المصنّعة.",
            "في التوسعات وقطع الغيار نطابق العلامة والسلسلة المركبتين، أو نقترح سلسلة الاستبدال الحالية عندما تكون السلسلة القديمة قد توقفت.",
          ],
        },
        {
          heading: "الاختيار بين العلامات",
          paragraphs: [
            "عندما تترك المواصفات الاختيار مفتوحاً، تحسمه عادةً أربعة أسئلة. هل توجد في الموقع علامة مركبة يجب أن تطابقها المعدات الجديدة أو تتنسق معها؟ وما العلامات المدرجة في قائمة الاستشاري أو العميل المعتمدة؟ وأي خيار يلبي البرنامج الزمني بحسب مدة التوريد المذكورة في عرض السعر؟ وأيها يقدم أفضل قيمة للقيم المطلوبة؟ ونعرض الخيارات مقابل هذه الأسئلة في عرض السعر، ليُتخذ القرار على أساس الحقائق لا العادة، ويبقى موثقاً لمراجعة الاستشاري لاحقاً.",
          ],
        },
        {
          heading: "ابحث عن علامة",
          paragraphs: [
            "توضح صفحة كل علامة السلاسل التي نعمل بها، والبنود الأكثر طلباً، وملاحظات حول مطابقة التركيبات القديمة، وما الذي ترسله للحصول على عرض سعر. وإذا كانت لديك أرقام قطع فأرسلها كما هي، ونسعّر بنداً بنداً وننبّه إلى أي بند حلت محله سلسلة أحدث. وإذا لم تكن لديك أرقام قطع، فتكفي صور لوحات التعريف أو جدول الكميات لنبدأ.",
          ],
        },
        {
          heading: "لوحات مبنية بمكونات من علامات محددة",
          paragraphs: [
            "إلى جانب البنود المنفصلة، نقدم تصميم وتوريد وتكامل اللوحات الكهربائية ولوحات التحكم باستخدام مكونات العلامة التي تختارها. وتُذكر علامة القواطع والكونتاكتورات داخل اللوحة بنداً بنداً في عرض السعر مع نظام الصناديق، ليعتمد الاستشاري اللوحة مقابل المواصفات قبل تنفيذها. وإذا كانت المواصفات تسمح بأكثر من علامة، نوضح أثر كل خيار على السعر ومدة التوريد.",
          ],
        },
        {
          heading: "حزم المولدات",
          paragraphs: [
            "في مولدات الديزل يكون المحرك ومولد التيار عادةً من شركتين مختلفتين. ونسعّر مولدات بمحركات Cummins أو Perkins أو Kubota أو Baudouin مع مولدات تيار Stamford أو Leroy-Somer، إضافة إلى لوحة AMF أو ATS أو التزامن. أخبرنا إذا كانت مواصفاتك تحدد محركاً أو مولد تيار معيناً، وإلا فنقترح تركيبة تناسب القدرة وطبيعة التشغيل، ونوضح في عرض السعر طراز المحرك ومولد التيار المقترحين.",
          ],
        },
      ],
      faqs: [
        { q: "هل يمكنكم توريد علامة غير مذكورة هنا؟", a: "اسألنا. نركز على العلامات المذكورة، ونؤكد حسب كل حالة إمكانية توريد علامة أخرى تحددها مواصفاتك." },
        { q: "هل يمكن الجمع بين علامات مختلفة في لوحة واحدة؟", a: "ممكن لكنه ليس دائماً الخيار الأفضل، فالانتقائية والحماية الاحتياطية مختبرة ضمن العلامة الواحدة، لذلك نحافظ على كل سلسلة ضمن عائلة واحدة ما لم يوافق الاستشاري على غير ذلك." },
        { q: "هل توردون قطع غيار لمعدات قائمة؟", a: "نعم. أرسل صور لوحات التعريف وأرقام القطع، ونسعّر البند نفسه إذا كان لا يزال متوفراً أو سلسلة الاستبدال الحالية." },
        { q: "لمن تعود أسماء العلامات في هذه الصفحة؟", a: "كل علامة مملوكة لصاحبها، ونستخدم الأسماء فقط للتعريف بالمنتجات التي نوردها. جميع العلامات التجارية مملوكة لأصحابها." },
      ],
    },
  },
};
