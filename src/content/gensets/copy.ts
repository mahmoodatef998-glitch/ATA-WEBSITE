/**
 * Model page copy, written from each model's own figures (EN and AR written separately, not translated word
 * for word). Titles and descriptions pick the first variant that fits the SEO limits (check:seo gates them).
 */
import type { Locale } from "@/i18n/routing";
import type { Faq, Meta } from "../types";
import type { Genset } from "./types";
import { alternatorText, amps400, changeoverFrame, familyInfo, fmt, warrantyText } from "@/lib/gensets";
import { DESC_MAX, DESC_MIN, TITLE_MAX, TITLE_MIN, fitTitle } from "@/lib/seo";

const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);

function pick(cands: string[], ok: (s: string) => boolean, what: string) {
  const hit = cands.find(ok);
  if (!hit) throw new Error(`gensets/copy: no ${what} fits: ${cands[0]}`);
  return hit;
}

const engineOf = (g: Genset) => `${familyInfo(g.family).brand} ${g.engine.model}`;
const elec = (g: Genset, l: Locale) => (g.hz === 50 ? t(l, "400/230 V, 50 Hz", "400/230 فولت، 50 هرتز") : t(l, "60 Hz", "60 هرتز"));

export function modelMeta(g: Genset, l: Locale): Meta {
  const brand = familyInfo(g.family).brand;
  const p = fmt(g.prime.kva);
  const s = fmt(g.standby.kva);
  const title = pick(
    l === "en"
      ? [`${g.code}: ${p} kVA ${brand} Diesel Generator, UAE`, `${g.code}: ${p} kVA ${brand} Diesel Generator`, `${g.code} ${p} kVA ${brand} Generator`]
      : [`${g.code}: مولد ديزل ${brand} بقدرة ${p} ك.ف.أ في الإمارات`, `${g.code}: مولد ديزل ${brand} بقدرة ${p} ك.ف.أ`, `${g.code}: مولد ${brand} ${p} ك.ف.أ`],
    (x) => fitTitle(x).length >= TITLE_MIN && fitTitle(x).length <= TITLE_MAX,
    "title",
  );
  const description = pick(
    l === "en"
      ? [
          `${g.code}: ${p} kVA prime, ${s} kVA standby diesel generator on a ${engineOf(g)} engine. Ratings, fuel use, dimensions and the ATA PDF datasheet.`,
          `${g.code}: ${p} kVA prime / ${s} kVA standby ${engineOf(g)} diesel generator. Ratings, fuel use, dimensions and PDF datasheet.`,
          `${g.code}: ${p} kVA prime / ${s} kVA standby diesel generator, ${brand} engine. Ratings, fuel use, dimensions and PDF datasheet.`,
          `${g.code}: ${p} kVA prime, ${s} kVA standby diesel generator on a ${engineOf(g)} engine. Ratings, fuel use, dimensions, PDF datasheet and ATS panel match.`,
        ]
      : [
          `${g.code}: مولد ديزل بقدرة ${p} ك.ف.أ أساسي و${s} ك.ف.أ احتياطي بمحرك ${engineOf(g)}، مع القدرات واستهلاك الوقود والأبعاد ونشرة بيانات PDF.`,
          `${g.code}: مولد ديزل ${p} ك.ف.أ أساسي / ${s} ك.ف.أ احتياطي بمحرك ${brand}، مع القدرات واستهلاك الوقود والأبعاد ونشرة بيانات PDF.`,
          `${g.code}: مولد ديزل بقدرة ${p} ك.ف.أ أساسي و${s} ك.ف.أ احتياطي بمحرك ${engineOf(g)}، مع القدرات واستهلاك الوقود والأبعاد ونشرة بيانات PDF ولوحة ATS المناسبة.`,
          `${g.code}: مولد ديزل بقدرة ${p} ك.ف.أ أساسي و${s} ك.ف.أ احتياطي بمحرك ${engineOf(g)}، مع القدرات واستهلاك الوقود والأبعاد ونشرة بيانات PDF ولوحة ATS أو AMF المناسبة له.`,
        ],
    (x) => x.length >= DESC_MIN && x.length <= DESC_MAX,
    "description",
  );
  return { title, description };
}

export const modelH1 = (g: Genset, l: Locale) =>
  t(l, `${g.code} Diesel Generator: ${fmt(g.prime.kva)} kVA Prime, ${engineOf(g)}`, `مولد الديزل ${g.code}: ${fmt(g.prime.kva)} ك.ف.أ أساسي بمحرك ${engineOf(g)}`);

/** Answer-first intro: what the set is, in one sentence. */
export function modelIntro(g: Genset, l: Locale) {
  const branded = Boolean(g.alternator.leroySomer || g.alternator.stamford);
  const alt = branded
    ? t(l, `a ${alternatorText(g, l)} alternator`, `مولّد كهربائي ${alternatorText(g, l)}`)
    : t(l, "a brushless, self-excited alternator (make and frame confirmed on the quotation)", "مولّد كهربائي بدون فرش وذاتي الإثارة (تُحدَّد الماركة والإطار في عرض السعر)");
  return t(
    l,
    `${g.code} is an ATA diesel generating set rated ${fmt(g.prime.kva)} kVA prime and ${fmt(g.standby.kva)} kVA standby at ${elec(g, l)}, 0.8 pf, built on a ${engineOf(g)} engine with ${alt}.`,
    `${g.code} مجموعة توليد ديزل من ATA بقدرة ${fmt(g.prime.kva)} ك.ف.أ أساسي و${fmt(g.standby.kva)} ك.ف.أ احتياطي على ${elec(g, l)} ومعامل قدرة 0.8، مبنية على محرك ${engineOf(g)} مع ${alt}.`,
  );
}

/** One line for cards and related links. */
export const modelSummary = (g: Genset, l: Locale) =>
  t(l, `${fmt(g.prime.kva)} kVA prime / ${fmt(g.standby.kva)} kVA standby, ${engineOf(g)}.`, `${fmt(g.prime.kva)} ك.ف.أ أساسي / ${fmt(g.standby.kva)} ك.ف.أ احتياطي، ${engineOf(g)}.`);

export function modelFaqs(g: Genset, l: Locale): Faq[] {
  const c = g.code;
  const f = g.fuelLph;
  const frame = changeoverFrame(g);
  const e = g.enclosed;
  const faqs: Faq[] = [
    {
      q: t(l, `What are the prime and standby ratings of ${c}?`, `ما القدرة الأساسية والاحتياطية للطراز ${c}؟`),
      a: t(
        l,
        `${fmt(g.prime.kva)} kVA / ${fmt(g.prime.kw)} kWe prime and ${fmt(g.standby.kva)} kVA / ${fmt(g.standby.kw)} kWe standby at ${elec(g, l)}, 0.8 pf.${g.hz === 50 ? ` Full-load prime current at 400 V is about ${fmt(amps400(g.prime.kva))} A.` : ""}`,
        `${fmt(g.prime.kva)} ك.ف.أ / ${fmt(g.prime.kw)} كيلوواط أساسي و${fmt(g.standby.kva)} ك.ف.أ / ${fmt(g.standby.kw)} كيلوواط احتياطي على ${elec(g, l)} ومعامل قدرة 0.8.${g.hz === 50 ? ` ويبلغ تيار الحمل الكامل الأساسي على 400 فولت نحو ${fmt(amps400(g.prime.kva))} أمبير.` : ""}`,
      ),
    },
    {
      q: t(l, `How much fuel does ${c} use?`, `كم يستهلك الطراز ${c} من الوقود؟`),
      a: f
        ? t(
            l,
            `About ${fmt(f.p100)} L/h at 100% of the prime rating and ${fmt(f.p75)} L/h at 75%${f.p50 != null ? `, falling to ${fmt(f.p50)} L/h at 50%` : ""}. The datasheet lists the full figures.`,
            `نحو ${fmt(f.p100)} لتر/ساعة عند 100% من القدرة الأساسية و${fmt(f.p75)} لتر/ساعة عند 75%${f.p50 != null ? `، وينخفض إلى ${fmt(f.p50)} لتر/ساعة عند 50%` : ""}. وتعرض نشرة البيانات الأرقام كاملة.`,
          )
        : t(l, "Fuel figures for this model are given with the quotation.", "تُقدَّم أرقام استهلاك الوقود لهذا الطراز مع عرض السعر."),
    },
    {
      q: t(l, `Which changeover panel suits ${c}?`, `ما لوحة التحويل المناسبة للطراز ${c}؟`),
      a: frame
        ? t(
            l,
            `An ATS or AMF panel rated at least ${fmt(frame)} A carries its standby current of about ${fmt(amps400(g.standby.kva))} A at 400 V. We confirm the final rating against your single-line diagram and cable route, and quote the panel with the set.`,
            `لوحة ATS أو AMF بقيمة اسمية لا تقل عن ${fmt(frame)} أمبير تتحمل تيارها الاحتياطي البالغ نحو ${fmt(amps400(g.standby.kva))} أمبير على 400 فولت. ونؤكد القيمة النهائية وفق المخطط أحادي الخط ومسار الكابل، ونسعّر اللوحة مع المجموعة.`,
          )
        : t(l, "An ATS or AMF panel sized to the set's current at the site voltage. We confirm it against your single-line diagram and quote it with the set.", "لوحة ATS أو AMF بقيمة مناسبة لتيار المجموعة على جهد الموقع. ونؤكدها وفق المخطط أحادي الخط ونسعّرها مع المجموعة."),
    },
    {
      q: t(l, `What warranty does ${c} carry?`, `ما الضمان على الطراز ${c}؟`),
      a: t(l, `Like every ATA generating set, ${c} carries a warranty of ${warrantyText(l)}.`, `مثل كل مجموعات التوليد من ATA، يحمل الطراز ${c} ضماناً لمدة ${warrantyText(l)}.`),
    },
  ];
  if (e) {
    const size = e.l && e.w && e.h ? `${fmt(e.l)} × ${fmt(e.w)} × ${fmt(e.h)} mm` : null;
    const parts =
      l === "en"
        ? [size && `measures ${size}`, e.kg && `weighs about ${fmt(e.kg)} kg`, g.noiseDb && `runs at about ${fmt(g.noiseDb)} dB(A) at 7 m`].filter(Boolean)
        : [size && `أبعادها ${size}`, e.kg && `ووزنها نحو ${fmt(e.kg)} كغ`, g.noiseDb && `ومستوى صوتها نحو ${fmt(g.noiseDb)} ديسيبل (A) على 7 م`].filter(Boolean);
    faqs.push({
      q: e.container ? t(l, `How is ${c} housed?`, `كيف يُركَّب الطراز ${c}؟`) : t(l, `Is ${c} available in a silent canopy?`, `هل يتوفر الطراز ${c} بكابينة عازلة للصوت؟`),
      a: e.container
        ? t(l, `It is built into a ${e.container}${parts.length ? ` that ${parts.join(", ")}` : ""}.`, `يُركَّب داخل حاوية (${e.container})${parts.length ? `، ${parts.join(" ")}` : ""}.`)
        : t(l, `Yes. The canopy version ${parts.length ? parts.join(", ") : "is quoted on request"}.`, `نعم. نسخة الكابينة ${parts.length ? parts.join(" ") : "تُسعّر عند الطلب"}.`),
    });
  }
  return faqs;
}
