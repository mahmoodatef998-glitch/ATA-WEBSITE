import type { TopicEntry } from "../types";

export const hospitality: TopicEntry = {
  slug: "hospitality",
  art: "db",
  brands: [],
  siblings: ["buildings-towers", "hospitals", "contractors-mep"],
  related: ["/switchgear/distribution-boards", "/switchgear/smdb", "/cables/building-wires", "/cables/flexible-cables"],
  content: {
    en: {
      meta: {
        title: "Switchgear and Cables for Hotels, Resorts and Restaurants",
        description:
          "Distribution boards, SMDBs, kitchen and laundry panels, generator changeover and LSZH cables for UAE hotels, resorts, restaurants and serviced apartments.",
      },
      navLabel: "Hotels & hospitality",
      h1: "Switchgear and Cables for Hotels, Resorts and Restaurants",
      intro:
        "For hotels, resorts, restaurants and serviced apartments, ATA supplies the distribution boards, sub-mains, kitchen and laundry panels, generator changeover and cables that keep guest areas and back-of-house running, including refurbishments carried out while the property stays open.",
      summary: "Guest-room DBs, kitchen panels, changeover and LSZH cables.",
      sections: [
        {
          heading: "What a hotel asks of its electrical system",
          paragraphs: [
            "A hotel combines very different loads under one roof: hundreds of similar guest rooms, commercial kitchens, laundries, pools and spas, ballrooms with temporary event power, landscape lighting and a large cooling plant. Guests notice any interruption immediately, and the back-of-house runs around the clock. The switchgear has to handle repetitive room loads efficiently while giving the heavy, specialised areas their own protected supply.",
          ],
          table: {
            caption: "Hotel areas and what their boards need",
            head: ["Area", "Typical loads", "What the boards need"],
            rows: [
              ["Guest rooms and suites", "Lighting, sockets, fan coil units, minibar", "Compact DBs, RCD protection, room-control interface"],
              ["Kitchens", "Ovens, fryers, dishwashers, extract hoods", "High-current outgoing ways, RCD protection, emergency stop"],
              ["Laundry", "Washers, dryers, ironers", "Motor and heater circuits, isolators at each machine"],
              ["Pools and spas", "Pumps, heaters, underwater lighting", "RCD protection, separate boards for wet areas"],
              ["Ballrooms and events", "Stage lighting, AV, temporary power", "Spare capacity and event power outlets"],
              ["Central plant", "Chillers, pumps, AHUs", "MCC or plant SMDB, drives"],
            ],
          },
        },
        {
          heading: "Common gaps in hospitality BOQs",
          bullets: [
            "Kitchen equipment loads taken from early estimates, not the final kitchen consultant's schedule.",
            "No spare ways in guest-room DBs for later upgrades such as EV charging in parking or added room controls.",
            "Wet-area boards placed without the RCD protection or IP rating the location needs.",
            "Event power for ballrooms and meeting rooms left out of the board schedule.",
            "Generator changeover covering life safety only, when the operator also expects kitchens, cold rooms or lifts to stay on.",
          ],
          paragraphs: [
            "We raise these as clarifications before pricing, because each is expensive to fix once the hotel is fitted out.",
          ],
        },
        {
          heading: "Standby power for guest comfort",
          paragraphs: [
            "Life-safety loads always need standby power, but many operators also want cold rooms, selected lifts, the front desk, IT and part of the cooling to stay on during an outage. That decision sets the generator size and the changeover arrangement. We can quote the generator set, the AMF or ATS panels and the essential-load boards together, so the load list and the panel design agree.",
          ],
        },
        {
          heading: "Refurbishments in operating properties",
          paragraphs: [
            "Hotel refurbishments are usually phased floor by floor or wing by wing while the rest of the property remains open. That calls for boards that fit existing rooms and risers, connection points planned around short shutdowns, and deliveries timed to each phase. Send the existing SLD and photos of the boards being replaced, and we will match the brand and dimensions where possible.",
          ],
        },
        {
          heading: "Cables in hotels",
          paragraphs: [
            "Corridors, guest floors and public areas are escape routes, so LSZH cables are commonly specified to keep smoke and toxic gas low. Life-safety circuits use fire-resistant cables to the fire strategy. Kitchens and laundries often need flexible cables to equipment that is moved for cleaning, and pool areas need cables suited to wet conditions. We quote each type against the schedule.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a hospitality package",
        items: [
          "Electrical BOQ and specification sections",
          "Single-line diagram and typical guest-room DB schedule",
          "Kitchen and laundry equipment schedules with electrical loads",
          "Essential-load list for the generator",
          "For refurbishments, the phasing plan and photos of existing boards",
        ],
      },
      faqs: [
        { q: "Can you quote a typical guest-room DB and multiply it?", a: "Yes. Send the typical room schedule and the room count by type; we quote each typical board once and price the suites and non-typical rooms separately." },
        { q: "Do you supply kitchen and laundry panels?", a: "Yes. We quote the distribution boards and control panels for kitchens and laundries from the equipment schedule, with the isolation and RCD protection the design calls for." },
        { q: "Can you support a refurbishment while the hotel is open?", a: "Yes. We plan deliveries around your phasing and match existing boards where possible, so each area can be changed over in a short shutdown." },
        { q: "Which loads should be on the generator in a hotel?", a: "That is the operator's and consultant's decision. Life safety always; many hotels add cold rooms, selected lifts, IT and part of the cooling. Send the list and we size the changeover panels to it." },
      ],
    },
    ar: {
      meta: {
        title: "لوحات كهربائية وكابلات للفنادق والمنتجعات والمطاعم",
        description:
          "لوحات التوزيع واللوحات الفرعية ولوحات المطابخ والمغاسل وتحويل المولدات وكابلات LSZH للفنادق والمنتجعات والمطاعم والشقق الفندقية في الإمارات.",
      },
      navLabel: "الفنادق والضيافة",
      h1: "اللوحات الكهربائية والكابلات للفنادق والمنتجعات والمطاعم",
      intro:
        "تورّد ATA للفنادق والمنتجعات والمطاعم والشقق الفندقية لوحات التوزيع واللوحات الفرعية ولوحات المطابخ والمغاسل ولوحات تحويل المولدات والكابلات التي تحافظ على عمل مناطق النزلاء ومناطق الخدمة، بما في ذلك أعمال التجديد التي تُنفذ والمنشأة مفتوحة.",
      summary: "لوحات غرف النزلاء ولوحات المطابخ والتحويل وكابلات LSZH.",
      sections: [
        {
          heading: "ما يطلبه الفندق من منظومته الكهربائية",
          paragraphs: [
            "يجمع الفندق أحمالاً مختلفة جداً تحت سقف واحد: مئات الغرف المتشابهة، ومطابخ تجارية، ومغاسل، ومسابح ومنتجعات صحية، وقاعات احتفالات بتغذية مؤقتة للفعاليات، وإنارة خارجية، ومحطة تبريد كبيرة. ويلاحظ النزلاء أي انقطاع فوراً، بينما تعمل مناطق الخدمة على مدار الساعة. لذلك يجب أن تتعامل اللوحات مع أحمال الغرف المتكررة بكفاءة، وأن تمنح المناطق الثقيلة والمتخصصة تغذية محمية خاصة بها.",
          ],
          table: {
            caption: "مناطق الفندق وما تحتاجه لوحاتها",
            head: ["المنطقة", "الأحمال المعتادة", "ما تحتاجه اللوحات"],
            rows: [
              ["غرف وأجنحة النزلاء", "الإنارة والمقابس ووحدات ملفات المراوح والثلاجة الصغيرة", "لوحات صغيرة وحماية بأجهزة التيار المتبقي وربط مع نظام التحكم في الغرفة"],
              ["المطابخ", "الأفران والقلايات وغسالات الصحون وشفاطات العادم", "مخارج بتيار عالٍ وحماية بأجهزة التيار المتبقي وزر إيقاف طارئ"],
              ["المغسلة", "الغسالات والمجففات وآلات الكي", "دوائر محركات وسخانات ومفاتيح عزل عند كل آلة"],
              ["المسابح والمنتجعات الصحية", "المضخات والسخانات والإنارة تحت الماء", "حماية بأجهزة التيار المتبقي ولوحات منفصلة للمناطق الرطبة"],
              ["القاعات والفعاليات", "إنارة المسرح والصوتيات والتغذية المؤقتة", "سعة احتياطية ومخارج تغذية للفعاليات"],
              ["المحطة المركزية", "المبردات والمضخات ووحدات مناولة الهواء", "MCC أو لوحة فرعية للمحطة ومحركات متغيرة السرعة"],
            ],
          },
        },
        {
          heading: "نواقص شائعة في جداول كميات الضيافة",
          bullets: [
            "أحمال معدات المطبخ مأخوذة من تقديرات أولية وليس من الجدول النهائي لاستشاري المطابخ.",
            "لا توجد مخارج احتياطية في لوحات الغرف لتحديثات لاحقة مثل شحن السيارات الكهربائية في المواقف أو إضافة أنظمة تحكم.",
            "لوحات في مناطق رطبة دون الحماية بأجهزة التيار المتبقي أو درجة الحماية التي يحتاجها الموقع.",
            "تغذية الفعاليات في القاعات وغرف الاجتماعات غير مذكورة في جدول اللوحات.",
            "تحويل المولد يغطي أحمال السلامة فقط، بينما يتوقع المشغّل استمرار المطابخ أو غرف التبريد أو المصاعد.",
          ],
          paragraphs: [
            "نطرح هذه النقاط كاستيضاحات قبل التسعير، لأن إصلاح أي منها بعد تشطيب الفندق مكلف جداً.",
          ],
        },
        {
          heading: "الطاقة الاحتياطية لراحة النزلاء",
          paragraphs: [
            "تحتاج أحمال السلامة دائماً إلى طاقة احتياطية، لكن كثيراً من المشغّلين يريدون أيضاً استمرار غرف التبريد وبعض المصاعد ومكتب الاستقبال وتقنية المعلومات وجزء من التبريد أثناء الانقطاع. وهذا القرار يحدد قدرة المولد وترتيب التحويل. ويمكننا تسعير المولد ولوحات AMF أو ATS ولوحات الأحمال الأساسية معاً، لتتفق قائمة الأحمال مع تصميم اللوحات.",
          ],
        },
        {
          heading: "التجديد في منشآت قيد التشغيل",
          paragraphs: [
            "تُنفذ أعمال تجديد الفنادق عادةً على مراحل طابقاً بطابق أو جناحاً بجناح، بينما يبقى باقي الفندق مفتوحاً. ويتطلب ذلك لوحات تناسب الغرف والصواعد القائمة، ونقاط ربط مخططة حول فترات فصل قصيرة، وتوريداً مجدولاً لكل مرحلة. أرسل المخطط أحادي الخط الحالي وصور اللوحات التي ستُستبدل، وسنطابق العلامة والأبعاد حيثما أمكن.",
          ],
        },
        {
          heading: "الكابلات في الفنادق",
          paragraphs: [
            "الممرات وطوابق النزلاء والمناطق العامة مسارات هروب، لذلك تُحدد عادةً كابلات LSZH للحد من الدخان والغازات السامة. وتستخدم دوائر السلامة كابلات مقاومة للحريق حسب استراتيجية الحريق. وغالباً ما تحتاج المطابخ والمغاسل إلى كابلات مرنة للمعدات التي تُحرك للتنظيف، بينما تحتاج مناطق المسابح إلى كابلات تناسب الظروف الرطبة. نسعّر كل نوع مقابل جدول الكابلات، وننبّه إلى أي بند لا يناسب المنطقة التي سيُركّب فيها.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير حزمة ضيافة",
        items: [
          "جدول الكميات الكهربائي وأقسام المواصفات",
          "المخطط أحادي الخط وجدول لوحة الغرفة النموذجية",
          "جداول معدات المطابخ والمغاسل مع أحمالها الكهربائية",
          "قائمة الأحمال الأساسية على المولد",
          "في أعمال التجديد: خطة المراحل وصور اللوحات القائمة",
        ],
      },
      faqs: [
        { q: "هل يمكنكم تسعير لوحة الغرفة النموذجية وضربها في عدد الغرف؟", a: "نعم. أرسل جدول الغرفة النموذجية وعدد الغرف حسب النوع، ونسعّر كل لوحة نموذجية مرة واحدة ونسعّر الأجنحة والغرف غير النموذجية على حدة." },
        { q: "هل توردون لوحات المطابخ والمغاسل؟", a: "نعم. نسعّر لوحات التوزيع والتحكم للمطابخ والمغاسل من جدول المعدات، مع العزل والحماية بأجهزة التيار المتبقي التي يطلبها التصميم." },
        { q: "هل يمكنكم دعم التجديد والفندق مفتوح؟", a: "نعم. نخطط التوريد حسب مراحل العمل ونطابق اللوحات القائمة حيثما أمكن، ليُنفذ التحويل في كل منطقة خلال فترة فصل قصيرة." },
        { q: "ما الأحمال التي يجب أن تكون على المولد في الفندق؟", a: "القرار للمشغّل والاستشاري. أحمال السلامة دائماً، وتضيف فنادق كثيرة غرف التبريد وبعض المصاعد وتقنية المعلومات وجزءاً من التبريد. أرسل القائمة ونصمم لوحات التحويل وفقها." },
      ],
    },
  },
};
