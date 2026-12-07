import type { TopicEntry } from "../types";

export const buildingsTowers: TopicEntry = {
  slug: "buildings-towers",
  art: "building",
  brands: [],
  siblings: ["contractors-mep", "hospitality", "hospitals"],
  related: ["/switchgear/mdb", "/switchgear/smdb", "/cables/fire-resistant-lszh-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear & Cables for Residential and Commercial Towers",
        description:
          "MDBs, floor SMDBs, tenant DBs, ATS panels and fire-resistant cables for UAE residential and commercial towers, quoted per riser from your BOQ and SLD.",
      },
      navLabel: "Residential & commercial towers",
      h1: "Switchgear and Cables for Residential and Commercial Towers",
      intro:
        "For towers and mid-rise buildings, ATA supplies the main distribution boards, floor sub-mains, tenant DBs, life-safety changeover panels and the cables between them, quoted riser by riser so the package matches how the building is actually fed.",
      summary: "MDBs, floor SMDBs, tenant DBs, ATS and fire-resistant risers.",
      sections: [
        {
          heading: "How a tower is usually fed",
          paragraphs: [
            "A typical tower takes supply at one or more transformer rooms, distributes through main boards in the basement or podium, and climbs through risers to sub-main boards on each floor or group of floors. Landlord services such as lifts, pumps, chillers and car-park ventilation are fed separately from tenant loads, and life-safety services sit on their own changeover so they stay on when normal power fails.",
            "That structure repeats floor after floor, which is why small errors in a typical-floor board become expensive. A missing spare way or an undersized busbar is multiplied by the number of floors.",
          ],
          table: {
            caption: "Tower boards and what drives their design",
            head: ["Board", "Feeds", "What drives the design"],
            rows: [
              ["MDB", "Risers, landlord services, chillers", "Transformer rating, fault level, metering"],
              ["Floor SMDB", "Tenant DBs, floor services", "Number of tenants, diversity, spare ways"],
              ["Tenant DB", "Lighting, small power, AC units", "Fit-out design, RCD protection"],
              ["Landlord / services boards", "Lifts, pumps, car-park fans", "Motor starting, essential supply"],
              ["Life-safety ATS", "Fire pumps, smoke extract, firefighting lifts", "Changeover from generator, cable survival"],
            ],
          },
        },
        {
          heading: "Where tower packages go wrong",
          bullets: [
            "Typical-floor SMDBs with no spare ways for later tenant changes.",
            "Busbar risers or cable risers sized for the first design load, not the final one.",
            "Life-safety circuits quoted with standard LSZH cable instead of a fire-resistant cable.",
            "Breaking capacity specified for the MDB but not checked at upper-floor boards.",
            "Metering requirements for tenants and common areas left out of the board schedule.",
          ],
          paragraphs: [
            "We check each of these against the SLD before pricing and list any gap as a clarification, so the consultant can confirm it before the price is fixed.",
          ],
        },
        {
          heading: "Cables in a tower",
          paragraphs: [
            "Most cable in a tower runs in shared trays and risers, so grouping and ambient temperature matter more than run length. Life-safety circuits need cables that keep working during a fire for the time the fire strategy requires; everything else in escape routes and enclosed spaces is commonly specified as LSZH to limit smoke. We quote both against the cable schedule and flag any line where the specified type does not match the circuit it feeds.",
          ],
        },
        {
          heading: "Mixed-use and podium buildings",
          paragraphs: [
            "Where a tower combines apartments, offices, retail and a hotel, each part often has its own metering, its own essential loads and sometimes its own approved-brand list. We can quote each block separately and as one package, so the contractor can split the order by phase or by tenant while keeping one supplier for the whole building.",
          ],
        },
        {
          heading: "Standby power and essential loads",
          paragraphs: [
            "Most towers carry a standby generator for life-safety and selected landlord loads, and some add essential tenant circuits. The generator, its control panel and the changeover panels need to agree on the load list, the start signals and the transfer sequence. We can quote the generator set, the ATS or AMF panels and the interconnecting cables together, so one supplier is responsible for making them work as a system.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a tower package",
        items: [
          "Electrical BOQ and specification sections",
          "Single-line diagram and riser diagram",
          "Typical-floor and podium panel schedules",
          "Cable schedule, including life-safety circuits",
          "Approved-brand list and delivery phases",
        ],
      },
      faqs: [
        { q: "Can you quote the typical floor once and multiply it?", a: "Yes. Send the typical-floor schedule and the number of floors; we quote the typical board once and price each non-typical floor separately." },
        { q: "Do you supply the life-safety changeover panels?", a: "Yes. We quote ATS panels for life-safety loads to your SLD, with the transfer rating, controller and generator start signals set out in the quotation." },
        { q: "Which cables do life-safety circuits need?", a: "Fire-resistant cables to the standard your fire strategy names. We quote exactly what the specification lists and flag any circuit where it appears to be missing." },
        { q: "Can you deliver floor by floor?", a: "Yes. Give us the floor sequence and dates when ordering and we plan phased deliveries around them. Lead times are stated per line in the quotation." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية وكابلات للأبراج السكنية والتجارية في الإمارات",
        description:
          "لوحات MDB ولوحات الطوابق الفرعية ولوحات المستأجرين ولوحات ATS والكابلات المقاومة للحريق للأبراج السكنية والتجارية في الإمارات، مسعّرة لكل صاعد من جدول الكميات",
      },
      navLabel: "الأبراج السكنية والتجارية",
      h1: "اللوحات الكهربائية والكابلات للأبراج السكنية والتجارية",
      intro:
        "تورّد ATA للأبراج والمباني متوسطة الارتفاع لوحات التوزيع الرئيسية ولوحات الطوابق الفرعية ولوحات المستأجرين ولوحات تحويل أحمال السلامة والكابلات بينها، وتسعّرها صاعداً صاعداً لتطابق الحزمةُ طريقةَ تغذية المبنى فعلياً.",
      summary: "لوحات MDB ولوحات الطوابق ولوحات المستأجرين وATS وصواعد مقاومة للحريق.",
      sections: [
        {
          heading: "كيف يُغذّى البرج عادةً",
          paragraphs: [
            "يستقبل البرج المعتاد التغذية في غرفة محولات واحدة أو أكثر، ويوزعها عبر لوحات رئيسية في القبو أو المنصة، ثم تصعد التغذية عبر الصواعد إلى لوحات فرعية في كل طابق أو مجموعة طوابق. وتُغذّى خدمات المالك مثل المصاعد والمضخات والمبردات وتهوية المواقف بشكل منفصل عن أحمال المستأجرين، بينما تعمل خدمات السلامة على نظام تحويل خاص بها لتبقى تعمل عند انقطاع التغذية العادية.",
            "ويتكرر هذا الهيكل طابقاً بعد طابق، ولهذا تصبح الأخطاء الصغيرة في لوحة الطابق النموذجي مكلفة؛ فنقص مخرج احتياطي أو قضيب توزيع أصغر من اللازم يتضاعف بعدد الطوابق.",
          ],
          table: {
            caption: "لوحات البرج وما يحدد تصميمها",
            head: ["اللوحة", "ما تغذيه", "ما يحدد التصميم"],
            rows: [
              ["MDB", "الصواعد وخدمات المالك والمبردات", "قدرة المحول ومستوى العطل والقياس"],
              ["لوحة الطابق الفرعية SMDB", "لوحات المستأجرين وخدمات الطابق", "عدد المستأجرين ومعامل التباين والمخارج الاحتياطية"],
              ["لوحة المستأجر DB", "الإنارة والمقابس ووحدات التكييف", "تصميم التشطيبات والحماية بأجهزة التيار المتبقي"],
              ["لوحات المالك والخدمات", "المصاعد والمضخات ومراوح المواقف", "بدء تشغيل المحركات والتغذية الأساسية"],
              ["ATS لأحمال السلامة", "مضخات الحريق وسحب الدخان ومصاعد الإطفاء", "التحويل من المولد واستمرار عمل الكابلات"],
            ],
          },
        },
        {
          heading: "أين تخطئ حزم الأبراج",
          bullets: [
            "لوحات طوابق نموذجية بلا مخارج احتياطية لتغييرات المستأجرين لاحقاً.",
            "صواعد قضبان أو كابلات مصممة لحمل التصميم الأول وليس الحمل النهائي.",
            "دوائر السلامة مسعّرة بكابل LSZH عادي بدلاً من كابل مقاوم للحريق.",
            "سعة القطع محددة للوحة الرئيسية دون التحقق منها في لوحات الطوابق العليا.",
            "متطلبات قياس استهلاك المستأجرين والمناطق المشتركة غير مذكورة في جدول اللوحات.",
          ],
          paragraphs: [
            "نراجع كل نقطة من هذه مقابل المخطط أحادي الخط قبل التسعير، وندرج أي نقص كاستيضاح ليؤكده الاستشاري قبل تثبيت السعر.",
          ],
        },
        {
          heading: "الكابلات في البرج",
          paragraphs: [
            "معظم كابلات البرج تمر في حوامل وصواعد مشتركة، لذلك يهم التجميع ودرجة الحرارة المحيطة أكثر من طول المسار. وتحتاج دوائر السلامة إلى كابلات تستمر في العمل أثناء الحريق للمدة التي تحددها استراتيجية الحريق، أما بقية الكابلات في مسارات الهروب والأماكن المغلقة فتُحدد عادةً من نوع LSZH للحد من الدخان. نسعّر النوعين مقابل جدول الكابلات، وننبّه إلى أي بند لا يطابق نوعه الدائرةَ التي يغذيها.",
          ],
        },
        {
          heading: "المباني متعددة الاستخدام والمنصات",
          paragraphs: [
            "عندما يجمع البرج بين الشقق والمكاتب والمحلات والفندق، يكون لكل جزء غالباً قياسه الخاص وأحماله الأساسية الخاصة، وأحياناً قائمة علامات معتمدة خاصة به. ويمكننا تسعير كل جزء منفصلاً وتسعير الحزمة كاملة معاً، ليقسّم المقاول الطلب حسب المرحلة أو المستأجر مع الإبقاء على مورد واحد للمبنى كله.",
          ],
        },
        {
          heading: "الطاقة الاحتياطية والأحمال الأساسية",
          paragraphs: [
            "تحتوي معظم الأبراج على مولد احتياطي لأحمال السلامة وبعض أحمال المالك المختارة، وتضيف بعضها دوائر أساسية للمستأجرين. ويجب أن يتفق المولد ولوحة تحكمه ولوحات التحويل على قائمة الأحمال وإشارات التشغيل وتسلسل التحويل. ويمكننا تسعير المولد ولوحات ATS أو AMF والكابلات الواصلة بينها معاً، ليكون مورد واحد مسؤولاً عن عملها كمنظومة واحدة متكاملة. وإذا كان الحمل الاحتياطي سيزيد في مرحلة لاحقة من المشروع، فاذكر ذلك عند الطلب لنراعيه في قيمة لوحة التحويل وقضبانها.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة برج",
        items: [
          "جدول الكميات الكهربائي وأقسام المواصفات",
          "المخطط أحادي الخط ومخطط الصواعد",
          "جداول لوحات الطابق النموذجي والمنصة",
          "جدول الكابلات بما فيه دوائر السلامة",
          "قائمة العلامات المعتمدة ومراحل التوريد",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تسعير الطابق النموذجي مرة واحدة وضربه في عدد الطوابق؟", a: "نعم. أرسل جدول الطابق النموذجي وعدد الطوابق، ونسعّر اللوحة النموذجية مرة واحدة ونسعّر كل طابق غير نموذجي على حدة." },
        { q: "هل توردون لوحات التحويل لأحمال السلامة؟", a: "نعم. نسعّر لوحات ATS لأحمال السلامة حسب المخطط أحادي الخط، مع توضيح قيمة التحويل ووحدة التحكم وإشارات تشغيل المولد في عرض السعر." },
        { q: "ما الكابلات التي تحتاجها دوائر السلامة؟", a: "كابلات مقاومة للحريق حسب المعيار الذي تذكره استراتيجية الحريق. نسعّر ما تذكره المواصفات تماماً، وننبّه إلى أي دائرة يبدو أنه غير مذكور لها." },
        { q: "هل يمكنكم التوريد طابقاً بطابق؟", a: "نعم. أرسل تسلسل الطوابق والتواريخ عند الطلب ونخطط التوريد على مراحل وفقها، مع ذكر مدة التوريد لكل بند في عرض السعر." },
      ],
    },
  },
};
