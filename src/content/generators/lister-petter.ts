import type { TopicEntry } from "../types";
import { familyTitle } from "./range";
import { warrantyText } from "@/lib/gensets";

export const listerPetter: TopicEntry = {
  slug: "lister-petter",
  art: "genset",
  brands: ["Lister Petter", "Leroy-Somer"],
  siblings: ["perkins", "kubota", "cummins"],
  related: ["/switchgear/ats-panels", "/switchgear/amf-panels", "/industries/data-centres-telecom", "/brands/leroy-somer"],
  content: {
    en: {
      meta: {
        title: familyTitle("lister-petter", "en"),
        description:
          "ATA-L diesel generating sets on Lister Petter engines, air-cooled or water-cooled, from small site sets to large prime units, with ATS or AMF panels.",
      },
      navLabel: "Lister Petter",
      h1: "Generator Sets with Lister Petter Engines in the UAE",
      intro:
        "ATA supplies the ATA-L range of diesel generating sets on Lister Petter engines, with water-cooled sets for buildings and industry and air-cooled sets for remote and telecom sites, each matched to an ATS or AMF panel and sized from your load list.",
      summary: "ATA-L sets on Lister Petter engines, air-cooled or water-cooled.",
      sections: [
        {
          heading: "Three engine lines in one range",
          paragraphs: [
            "The ATA-L range is built on three Lister Petter diesel engine lines. The compact SA engines, with three or four cylinders and water cooling, power the smaller sets used for villas, shops and site offices. The LP engines, in four- and six-cylinder versions, carry the range from medium commercial sets up to large prime-power units. The TR engines are air-cooled and appear at a few points in the lower half of the range, where a set without a radiator or coolant is the better fit.",
            "Because all three lines sit under one code system, you can compare a water-cooled and an air-cooled set at a similar rating on the same page layout, with the same rating basis, before choosing.",
          ],
        },
        {
          heading: "Air-cooled or water-cooled",
          paragraphs: [
            "The choice is less about output and more about where the set will live and who will look after it. A water-cooled set rejects heat through a radiator and needs its coolant level, mixture and hoses checked. An air-cooled set blows air directly over the engine fins, so there is no coolant to top up or freeze and no radiator core to clog, but it needs a free path for a large volume of hot air and is usually louder at the same rating.",
          ],
          table: {
            caption: "Air-cooled and water-cooled Lister Petter sets compared",
            head: ["Point", "Air-cooled (TR)", "Water-cooled (SA, LP)"],
            rows: [
              ["Routine checks", "Air path, fins and belts", "Coolant level, mixture, hoses and radiator"],
              ["Suited to", "Remote, telecom and unattended sites", "Buildings, plant rooms and larger loads"],
              ["Ratings in the range", "Small and lower-medium sets", "Small sets up to large prime units"],
              ["Installation", "Generous ventilation for hot air", "Radiator airflow and exhaust routing"],
            ],
            note: "Which engine each model uses is stated on its model page and datasheet.",
          },
        },
        {
          heading: "Sizing a Lister Petter-engined set",
          paragraphs: [
            "Size the set for what it must actually carry. Send a list of the loads with their kW, mark motors, pumps, lifts and UPS systems, and say whether they start together or in stages. The largest motor start often decides the alternator frame rather than the engine, so we check both together and, where it helps, suggest staggered starting to keep the set smaller.",
          ],
          bullets: [
            "Duty: standby for mains failures, or prime where the set is the main supply.",
            "Site ambient temperature and whether the set stands in sun, shade or a plant room.",
            "Fuel autonomy: the running hours you need before refuelling.",
            "Noise limit at the boundary, which decides the canopy.",
          ],
        },
        {
          heading: "Changeover and control",
          paragraphs: [
            "Each ATA-L set is offered with a Deep Sea Electronics controller, and most building installations add an ATS or AMF panel that senses a mains failure, starts the set, transfers the load and returns it once the mains is stable. We quote the panel with the set so the transfer switch rating, controller signals and cable size are checked as one system. For telecom shelters and remote sites, remote monitoring through the controller can be added so a fault is seen before a site visit.",
          ],
        },
        {
          heading: "Running in UAE conditions",
          paragraphs: [
            "Heat, dust and coastal salt all shorten the life of a poorly specified set. For water-cooled models the datasheet gives the radiator design ambient, which should not be lower than the hottest air the set will breathe. Air-cooled models need their cooling air kept clean, so heavy-duty air filtration and a canopy placed away from walls matter more. Tell us where the set will stand and we select the canopy, filtration and fuel tank to suit.",
          ],
        },
      ],
      rfq: {
        heading: "What to send for an ATA-L quotation",
        items: [
          "Load list in kW with motor and UPS loads marked",
          "Standby or prime duty, and air-cooled or water-cooled preference",
          "Site: ambient temperature, indoor or outdoor, noise limit",
          "Changeover: ATS or AMF panel, and the single-line diagram",
          "Required fuel autonomy in hours",
        ],
      },
      faqs: [
        { q: "What does the ATA-L code mean?", a: "L marks a Lister Petter engine and the number is the prime rating in kVA. ATA-L100, for example, is a 100 kVA prime set." },
        { q: "Should I choose an air-cooled or a water-cooled set?", a: "Air-cooled sets suit remote or unattended sites with no coolant to maintain; water-cooled sets suit buildings and larger loads. Tell us the site and we recommend one." },
        { q: "Do you supply the ATS or AMF panel with the set?", a: "Yes. We quote the changeover panel with the set so the controller, transfer switch and cable are checked together." },
        { q: "Is there a datasheet for each model?", a: "Yes. Every ATA-L model page has an ATA datasheet in PDF with ratings, engine, alternator, fuel use and dimensions." },
        { q: "What warranty comes with the set?", a: `Every ATA generating set carries a warranty of ${warrantyText("en")}.` },
      ],
    },
    ar: {
      meta: {
        title: familyTitle("lister-petter", "ar"),
        description:
          "مجموعات توليد ديزل ATA-L بمحركات Lister Petter بتبريد هوائي أو مائي، من مولدات المواقع الصغيرة إلى وحدات التشغيل الرئيسي الكبيرة، مع لوحات ATS أو AMF.",
      },
      navLabel: "Lister Petter",
      h1: "مولدات بمحركات Lister Petter في الإمارات",
      intro:
        "تورّد ATA فئة ATA-L من مجموعات توليد الديزل بمحركات Lister Petter، منها مجموعات بتبريد مائي للمباني والمصانع ومجموعات بتبريد هوائي للمواقع النائية ومواقع الاتصالات، ولكل منها لوحة ATS أو AMF مناسبة وقدرة تُحسب من قائمة الأحمال.",
      summary: "مجموعات ATA-L بمحركات Lister Petter بتبريد هوائي أو مائي.",
      sections: [
        {
          heading: "ثلاث سلاسل محركات في فئة واحدة",
          paragraphs: [
            "تقوم فئة ATA-L على ثلاث سلاسل من محركات الديزل من Lister Petter. فمحركات SA المدمجة، بثلاث أو أربع أسطوانات وتبريد مائي، تشغّل المجموعات الصغيرة المستخدمة في الفلل والمحلات ومكاتب المواقع. ومحركات LP، بنسخ رباعية وسداسية الأسطوانات، تغطي الفئة من المجموعات التجارية المتوسطة حتى وحدات التشغيل الرئيسي الكبيرة. أما محركات TR فتبريدها هوائي، وتظهر في عدة نقاط من النصف الأدنى للفئة حيث تكون المجموعة التي لا تحتاج إلى مشعّ أو سائل تبريد هي الخيار الأنسب.",
            "ولأن السلاسل الثلاث تندرج تحت نظام رموز واحد، يمكنك المقارنة بين مجموعة بتبريد مائي وأخرى بتبريد هوائي بقدرة متقاربة على تخطيط الصفحة نفسه وبأساس التصنيف نفسه قبل أن تختار.",
          ],
        },
        {
          heading: "تبريد هوائي أم تبريد مائي",
          paragraphs: [
            "لا يتعلق الاختيار بالقدرة بقدر ما يتعلق بمكان تركيب المجموعة ومن سيتولى متابعتها. فالمجموعة ذات التبريد المائي تطرد الحرارة عبر مشعّ، ويلزم فحص مستوى سائل التبريد ونسبة خلطه وخراطيمه. أما المجموعة ذات التبريد الهوائي فتدفع الهواء مباشرة فوق زعانف المحرك، فلا يوجد سائل تبريد يحتاج إلى إضافة أو يتجمد ولا قلب مشعّ ينسد، لكنها تحتاج إلى مسار حر لكمية كبيرة من الهواء الساخن، وتكون عادةً أعلى صوتاً عند القدرة نفسها.",
          ],
          table: {
            caption: "مقارنة مجموعات Lister Petter بالتبريد الهوائي والمائي",
            head: ["البند", "تبريد هوائي (TR)", "تبريد مائي (SA وLP)"],
            rows: [
              ["الفحوص الدورية", "مسار الهواء والزعانف والسيور", "مستوى سائل التبريد ونسبته والخراطيم والمشعّ"],
              ["الاستخدام المناسب", "المواقع النائية ومواقع الاتصالات والمواقع غير المأهولة", "المباني وغرف المعدات والأحمال الأكبر"],
              ["القدرات في الفئة", "المجموعات الصغيرة والمتوسطة الدنيا", "من المجموعات الصغيرة حتى وحدات التشغيل الرئيسي الكبيرة"],
              ["التركيب", "تهوية واسعة لخروج الهواء الساخن", "تدفق هواء المشعّ ومسار العادم"],
            ],
            note: "تذكر صفحة كل طراز ونشرة بياناته المحرك الذي يستخدمه.",
          },
        },
        {
          heading: "حساب قدرة مجموعة بمحرك Lister Petter",
          paragraphs: [
            "احسب قدرة المجموعة على ما يجب أن تحمله فعلاً. أرسل قائمة الأحمال بقدرتها بالكيلوواط، وميّز المحركات الكهربائية والمضخات والمصاعد وأنظمة UPS، ووضّح هل تبدأ معاً أم على مراحل. فبدء أكبر محرك كهربائي يحدد غالباً إطار المولّد الكهربائي لا المحرك، لذلك نتحقق من الاثنين معاً، ونقترح البدء المتدرج عندما يساعد ذلك على تصغير المجموعة.",
          ],
          bullets: [
            "طبيعة التشغيل: احتياطي لانقطاع الشبكة، أو أساسي عندما تكون المجموعة مصدر التغذية الرئيسي.",
            "درجة الحرارة المحيطة في الموقع، وهل تقف المجموعة في الشمس أم الظل أم داخل غرفة معدات.",
            "مدة التشغيل بالوقود: عدد الساعات المطلوبة قبل إعادة التزود.",
            "حد الضوضاء عند حدود الموقع، وهو ما يحدد نوع الكابينة.",
          ],
        },
        {
          heading: "التحويل والتحكم",
          paragraphs: [
            "تُعرض كل مجموعة ATA-L مع وحدة تحكم من Deep Sea Electronics، وتضيف معظم تركيبات المباني لوحة ATS أو AMF تستشعر انقطاع الشبكة وتشغّل المجموعة وتنقل الحمل إليها ثم تعيده عندما تستقر الشبكة. ونسعّر اللوحة مع المجموعة لتُراجع القيمة الاسمية لمفتاح التحويل وإشارات وحدة التحكم ومقاس الكابل كمنظومة واحدة. ولغرف الاتصالات والمواقع النائية يمكن إضافة المراقبة عن بُعد عبر وحدة التحكم ليظهر العطل قبل زيارة الموقع.",
          ],
        },
        {
          heading: "التشغيل في ظروف الإمارات",
          paragraphs: [
            "الحرارة والغبار والأملاح الساحلية كلها تقصّر عمر المجموعة غير المحددة جيداً. وفي الطرازات ذات التبريد المائي تذكر نشرة البيانات حرارة التصميم المحيطة للمشعّ، ويجب ألا تقل عن أعلى حرارة للهواء الذي ستتنفسه المجموعة. أما الطرازات ذات التبريد الهوائي فتحتاج إلى هواء تبريد نظيف، لذلك يزداد دور فلاتر الهواء الثقيلة ووضع الكابينة بعيداً عن الجدران. أخبرنا أين ستقف المجموعة ونختار الكابينة والفلترة وخزان الوقود المناسبة.",
          ],
        },
      ],
      rfq: {
        heading: "ما ترسله لتسعير مجموعة ATA-L",
        items: [
          "قائمة الأحمال بالكيلوواط مع تمييز أحمال المحركات وUPS",
          "طبيعة التشغيل احتياطي أم أساسي، وتفضيل التبريد الهوائي أو المائي",
          "الموقع: الحرارة المحيطة والتركيب الداخلي أو الخارجي وحد الضوضاء",
          "التحويل: لوحة ATS أو AMF مع المخطط أحادي الخط",
          "مدة التشغيل المطلوبة بالوقود بالساعات",
        ],
      },
      faqs: [
        { q: "ماذا يعني رمز ATA-L؟", a: "يدل الحرف L على محرك Lister Petter، والرقم هو القدرة الأساسية بالكيلوفولت أمبير. فالطراز ATA-L100 مثلاً مجموعة بقدرة أساسية 100 ك.ف.أ." },
        { q: "هل أختار مجموعة بتبريد هوائي أم مائي؟", a: "المجموعات ذات التبريد الهوائي تناسب المواقع النائية وغير المأهولة لعدم وجود سائل تبريد يحتاج إلى صيانة، وذات التبريد المائي تناسب المباني والأحمال الأكبر. أخبرنا بالموقع ونوصي بالأنسب." },
        { q: "هل توردون لوحة ATS أو AMF مع المجموعة؟", a: "نعم. نسعّر لوحة التحويل مع المجموعة لتُراجع وحدة التحكم ومفتاح التحويل والكابل معاً." },
        { q: "هل توجد نشرة بيانات لكل طراز؟", a: "نعم. في صفحة كل طراز من ATA-L نشرة بيانات ATA بصيغة PDF تشمل القدرات والمحرك والمولّد الكهربائي واستهلاك الوقود والأبعاد." },
        { q: "ما الضمان المقدم مع المجموعة؟", a: `تحمل كل مجموعة توليد من ATA ضماناً لمدة ${warrantyText("ar")}.` },
      ],
    },
  },
};
