import type { TopicEntry } from "../types";

export const kubota: TopicEntry = {
  slug: "kubota",
  art: "genset",
  brands: ["Kubota"],
  siblings: ["perkins", "cummins", "stamford"],
  related: ["/generators", "/switchgear/amf-panels", "/industries/data-centres-telecom"],
  content: {
    en: {
      meta: {
        title: "Compact Generator Sets with Kubota Engines in the UAE",
        description:
          "ATA supplies compact diesel generator sets on Kubota engines for villas, shops, telecom sites and small facilities in the UAE, with AMF panels and canopies.",
      },
      navLabel: "Kubota",
      h1: "Compact Generator Sets with Kubota Engines in the UAE",
      intro:
        "ATA supplies compact diesel generator sets built on Kubota engines for villas, shops, telecom and edge sites, small clinics and workshops, with silent canopies, AMF control and the changeover arrangement each site needs.",
      summary: "Compact gensets for villas, shops and telecom sites.",
      sections: [
        {
          heading: "Where Kubota-engined sets fit",
          paragraphs: [
            "Kubota is known for compact, water-cooled diesel engines with three and four cylinders, widely used in the small end of the generator market. Sets built on these engines suit sites where the load is modest, space is tight and noise matters: a villa, a shop or showroom, a telecom shelter, a small clinic or a workshop. For larger loads, sets on bigger engines from other makers are the better fit, and we propose them instead.",
          ],
          table: {
            caption: "Typical sites for Kubota-engined generator sets",
            head: ["Site", "Typical role of the set", "Panel and options"],
            rows: [
              ["Villas and residences", "Backup for essential circuits or the whole house", "AMF panel or ATS, silent canopy"],
              ["Shops and showrooms", "Backup for lighting, tills and cooling", "ATS, canopy for pavement or roof"],
              ["Telecom and edge sites", "Backup or prime power for equipment", "AMF with remote monitoring, extended fuel tank"],
              ["Small clinics and offices", "Backup for essential loads", "ATS, essential-load DB"],
              ["Workshops and site cabins", "Prime power before a grid connection", "AMF or manual changeover, rugged canopy"],
            ],
          },
        },
        {
          heading: "Single-phase or three-phase",
          paragraphs: [
            "Small sets are available as single-phase or three-phase. Most villas and shops in the UAE have a three-phase supply, but some essential-load arrangements use only single-phase circuits. The choice affects the alternator, the panel and how the load is balanced. Tell us the supply type and list the circuits to be backed up, and we propose the set and changeover that match.",
          ],
        },
        {
          heading: "Noise and placement",
          bullets: [
            "Residential and retail sites usually need a silent canopy, sometimes with a stated noise level at a set distance.",
            "Placement must leave room for cooling air in and hot air out, and for service access.",
            "Exhaust should be directed away from windows, doors and air intakes.",
            "Rooftop sets need the roof load and access route checked before ordering.",
          ],
        },
        {
          heading: "Changeover for small sites",
          paragraphs: [
            "A small set is only useful if it takes over the right circuits automatically. An AMF panel starts the set on mains failure, waits for stable voltage and frequency, and transfers the load; when mains returns, it transfers back and runs the set down to cool. For sites that need only some circuits on backup, we can quote a small essential-load distribution board fed through the changeover, so the set is not oversized for loads that can wait.",
          ],
        },
        {
          heading: "Telecom and remote sites",
          paragraphs: [
            "Telecom and edge sites often run unattended. For these, controllers with remote monitoring, extended fuel tanks for longer intervals between refuelling, and canopies built for heat and dust matter more than low noise. Where a design is repeated across many sites, we can quote a standard package and price it per site.",
          ],
        },
        {
          heading: "Heat and output",
          paragraphs: [
            "Small engines are as sensitive to heat as large ones. On a sun-exposed roof or in a hot courtyard, the air reaching the radiator can be well above the shade temperature. We select the set rating and cooling for the site's real conditions, and ask whether the set will stand in sun or shade.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for a Kubota-engined generator quotation",
        items: [
          "Circuits or loads to be backed up, with kW where known",
          "Supply type: single-phase or three-phase",
          "Location: ground, roof or enclosure, and any noise requirement",
          "Changeover preference: automatic (AMF or ATS) or manual",
          "For telecom roll-outs: the standard site design and number of sites",
        ],
      },
      faqs: [
        { q: "Is a Kubota-engined set suitable for a villa?", a: "Often, yes, for backup of essential circuits or a whole house with modest load. Send the load or circuit list and we propose the rating." },
        { q: "Can the set switch on automatically when the power fails?", a: "Yes, with an AMF panel or an ATS. It starts the set, transfers the load and transfers back when mains returns." },
        { q: "Do you supply silent canopies?", a: "Yes. Tell us the noise requirement and the distance it applies at, and we select the canopy accordingly." },
        { q: "What if our load is too large for a Kubota-engined set?", a: "Then we propose a set on a larger engine from another maker in our range, with the same changeover arrangement." },
      ],
    },
    ar: {
      meta: {
        title: "مولدات مدمجة بمحركات Kubota للفلل والمحلات في الإمارات",
        description:
          "تورّد ATA مولدات ديزل مدمجة بمحركات Kubota للفلل والمحلات ومواقع الاتصالات والمنشآت الصغيرة في الإمارات، مع لوحات AMF وأغطية عازلة للصوت.",
      },
      navLabel: "Kubota",
      h1: "مولدات مدمجة بمحركات Kubota في الإمارات",
      intro:
        "تورّد ATA مولدات ديزل مدمجة مبنية على محركات Kubota للفلل والمحلات ومواقع الاتصالات والمواقع الطرفية والعيادات الصغيرة والورش، مع أغطية عازلة للصوت وتحكم AMF وترتيب التحويل الذي يحتاجه كل موقع.",
      summary: "مولدات مدمجة للفلل والمحلات ومواقع الاتصالات.",
      sections: [
        {
          heading: "أين تناسب المولدات بمحركات Kubota",
          paragraphs: [
            "تُعرف Kubota بمحركات الديزل المدمجة المبردة بالماء ذات الثلاث والأربع أسطوانات، والمستخدمة على نطاق واسع في الفئة الصغيرة من سوق المولدات. وتناسب المولدات المبنية على هذه المحركات المواقع ذات الحمل المحدود والمساحة الضيقة والتي تهمها الضوضاء: فيلا، أو محل أو صالة عرض، أو غرفة اتصالات، أو عيادة صغيرة، أو ورشة. أما للأحمال الأكبر فالمولدات بمحركات أكبر من شركات أخرى هي الأنسب، ونقترحها بدلاً منها.",
          ],
          table: {
            caption: "المواقع المعتادة للمولدات بمحركات Kubota",
            head: ["الموقع", "دور المولد المعتاد", "اللوحة والخيارات"],
            rows: [
              ["الفلل والمساكن", "احتياط للدوائر الأساسية أو للمنزل كله", "لوحة AMF أو ATS وغطاء عازل للصوت"],
              ["المحلات وصالات العرض", "احتياط للإنارة وأجهزة البيع والتبريد", "ATS وغطاء مناسب للرصيف أو السطح"],
              ["مواقع الاتصالات والمواقع الطرفية", "تغذية احتياطية أو رئيسية للمعدات", "AMF مع مراقبة عن بعد وخزان وقود ممتد"],
              ["العيادات والمكاتب الصغيرة", "احتياط للأحمال الأساسية", "ATS ولوحة توزيع للأحمال الأساسية"],
              ["الورش وكبائن المواقع", "تغذية رئيسية قبل التوصيل بالشبكة", "AMF أو تحويل يدوي وغطاء متين"],
            ],
          },
        },
        {
          heading: "أحادي الطور أو ثلاثي الأطوار",
          paragraphs: [
            "تتوفر المولدات الصغيرة بطور واحد أو بثلاثة أطوار. ومعظم الفلل والمحلات في الإمارات لديها تغذية ثلاثية الأطوار، لكن بعض ترتيبات الأحمال الأساسية تستخدم دوائر أحادية الطور فقط. ويؤثر الاختيار في مولد التيار واللوحة وطريقة توزيع الحمل على الأطوار. أخبرنا بنوع التغذية واذكر الدوائر المطلوب احتياطها، ونقترح المولد وترتيب التحويل المطابقين.",
          ],
        },
        {
          heading: "الضوضاء ومكان التركيب",
          bullets: [
            "تحتاج المواقع السكنية والتجارية عادةً إلى غطاء عازل للصوت، وأحياناً بمستوى ضوضاء محدد على مسافة معينة.",
            "يجب أن يترك مكان التركيب مساحة لدخول هواء التبريد وخروج الهواء الساخن وللوصول للصيانة.",
            "يجب توجيه العادم بعيداً عن النوافذ والأبواب ومداخل الهواء.",
            "تحتاج المولدات على الأسطح إلى التحقق من حمل السطح ومسار الوصول قبل الطلب.",
          ],
        },
        {
          heading: "التحويل في المواقع الصغيرة",
          paragraphs: [
            "لا يفيد المولد الصغير إلا إذا تولى الدوائر الصحيحة تلقائياً. فلوحة AMF تشغّل المولد عند انقطاع الشبكة، وتنتظر استقرار الجهد والتردد، ثم تنقل الحمل، وعند عودة الشبكة تعيد الحمل إليها وتترك المولد يعمل قليلاً ليبرد. وللمواقع التي تحتاج بعض الدوائر فقط على الاحتياط، يمكننا تسعير لوحة توزيع صغيرة للأحمال الأساسية تتغذى عبر التحويل، حتى لا يُضخّم المولد لأحمال يمكنها الانتظار.",
          ],
        },
        {
          heading: "مواقع الاتصالات والمواقع النائية",
          paragraphs: [
            "كثيراً ما تعمل مواقع الاتصالات والمواقع الطرفية دون حضور أحد. ولهذه المواقع تهم وحدات التحكم ذات المراقبة عن بعد، وخزانات الوقود الممتدة لإطالة الفترة بين مرات التزود بالوقود، والأغطية المصممة للحرارة والغبار، أكثر من انخفاض الضوضاء. وعندما يتكرر التصميم في مواقع كثيرة، يمكننا تسعير حزمة قياسية ثم تسعيرها لكل موقع.",
          ],
        },
        {
          heading: "الحرارة والقدرة",
          paragraphs: [
            "المحركات الصغيرة حساسة للحرارة مثل الكبيرة. فعلى سطح معرض للشمس أو في فناء حار قد يكون الهواء الواصل إلى المبرد أعلى بكثير من درجة الحرارة في الظل. ونختار قدرة المولد وتبريده وفق الظروف الفعلية للموقع، ونسأل هل سيقف المولد في الشمس أم في الظل، لأن ذلك يغيّر القدرة المتاحة فعلياً في الصيف.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مولد بمحرك Kubota",
        items: [
          "الدوائر أو الأحمال المطلوب احتياطها، مع القدرة بالكيلوواط إن كانت معروفة",
          "نوع التغذية: أحادية الطور أو ثلاثية الأطوار",
          "مكان التركيب: الأرض أو السطح أو حاوية، وأي متطلب للضوضاء",
          "طريقة التحويل المفضلة: أوتوماتيكي (AMF أو ATS) أو يدوي",
          "لمشاريع الاتصالات: التصميم القياسي للموقع وعدد المواقع",
        ],
      },
      faqs: [
        { q: "هل يناسب مولد بمحرك Kubota فيلا؟", a: "في الغالب نعم، لاحتياط الدوائر الأساسية أو المنزل كله عندما يكون الحمل محدوداً. أرسل قائمة الأحمال أو الدوائر ونقترح القدرة." },
        { q: "هل يمكن أن يعمل المولد تلقائياً عند انقطاع الكهرباء؟", a: "نعم، مع لوحة AMF أو ATS، إذ تشغّل المولد وتنقل الحمل إليه وتعيده إلى الشبكة عند عودتها." },
        { q: "هل توردون أغطية عازلة للصوت؟", a: "نعم. أخبرنا بمتطلب الضوضاء والمسافة التي ينطبق عليها، ونختار الغطاء وفقه." },
        { q: "ماذا لو كان حملنا أكبر من قدرة مولد بمحرك Kubota؟", a: "عندها نقترح مولداً بمحرك أكبر من شركة أخرى ضمن العلامات التي نوردها، بترتيب التحويل نفسه." },
      ],
    },
  },
};
