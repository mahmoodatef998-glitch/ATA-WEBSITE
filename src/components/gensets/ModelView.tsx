import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container, Eyebrow, Words, buttonClass, vars } from "@/components/ui/primitives";
import { CheckIcon, ShieldIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/blocks/Breadcrumbs";
import { TrustStrip } from "@/components/blocks/TrustStrip";
import { FaqBlock } from "@/components/blocks/FaqBlock";
import { RelatedLinks } from "@/components/blocks/RelatedLinks";
import { CtaBand } from "@/components/blocks/CtaBand";
import { JsonLd } from "@/components/blocks/JsonLd";
import { urlFor, webPageLd } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { modelPhoto } from "@/lib/photos";
import { ModelVisual } from "./ModelVisual";
import { labelFor, summaryFor } from "@/lib/nav";
import {
  GENERATORS_PATH,
  amps400,
  changeoverFrame,
  datasheetPath,
  detailOf,
  familyInfo,
  familyPath,
  fmt,
  modelPath,
  nearestModels,
  specGroups,
  warrantyText,
  type Genset,
} from "@/lib/gensets";
import { modelFaqs, modelH1, modelIntro, modelMeta } from "@/content/gensets/copy";

const t = (l: Locale, en: string, ar: string) => (l === "en" ? en : ar);

/** Generator model page: answer-first intro, key figures, spec tables, datasheet, matching panels, FAQ. */
export async function ModelView({ locale: l, g }: { locale: Locale; g: Genset }) {
  const tn = await getTranslations({ locale: l, namespace: "nav" });
  const tc = await getTranslations({ locale: l, namespace: "common" });
  const tcta = await getTranslations({ locale: l, namespace: "cta" });
  const fam = familyInfo(g.family);
  const photo = modelPhoto(g);
  const path = modelPath(g);
  const famLabel = labelFor(familyPath(g.family), l);
  const genLabel = labelFor(GENERATORS_PATH, l);
  const groups = specGroups(g, l);
  const detail = detailOf(g);
  const frame = changeoverFrame(g);
  const faqs = modelFaqs(g, l);
  const meta = modelMeta(g, l);
  const h1 = modelH1(g, l);
  const link = (href: string) => ({ href, label: labelFor(href, l), summary: summaryFor(href, l) });
  const related = [
    ...nearestModels(g, 2).map((x) => link(modelPath(x))),
    link(familyPath(g.family)),
    link("/switchgear/ats-panels"),
    link("/switchgear/amf-panels"),
    link("/request-quote"),
  ];
  const e = g.enclosed;
  const figures: [string, string, boolean?][] = [
    [t(l, "Prime", "أساسي"), `${fmt(g.prime.kva)} kVA`],
    [t(l, "Standby", "احتياطي"), `${fmt(g.standby.kva)} kVA`],
    g.hz === 50 ? [t(l, "Current at 400 V", "التيار على 400 فولت"), `${fmt(amps400(g.prime.kva))} A`] : [t(l, "Frequency", "التردد"), "60 Hz"],
    [t(l, "Engine", "المحرك"), `${fam.brand} ${g.engine.model}`],
  ];
  if (e?.l && e.w && e.h) figures.push([t(l, "Canopy L × W × H", "الكابينة: طول × عرض × ارتفاع"), `${fmt(e.l)} × ${fmt(e.w)} × ${fmt(e.h)} mm`, true]);
  if (e?.kg) figures.push([t(l, "Weight with canopy", "الوزن بالكابينة"), `${fmt(e.kg)} kg`]);
  if (e?.tankL) figures.push([t(l, "Base fuel tank", "خزان القاعدة"), `${fmt(e.tankL)} L`]);
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${g.code} ${t(l, "diesel generating set", "مجموعة توليد ديزل")}`,
    sku: g.code,
    description: meta.description,
    url: urlFor(l, path),
    category: t(l, "Diesel generating sets", "مجموعات توليد الديزل"),
    brand: { "@type": "Brand", name: "ATA" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Prime power", value: g.prime.kva, unitText: "kVA" },
      { "@type": "PropertyValue", name: "Standby power", value: g.standby.kva, unitText: "kVA" },
      { "@type": "PropertyValue", name: "Engine", value: `${fam.brand} ${g.engine.model}` },
      { "@type": "PropertyValue", name: "Frequency", value: g.hz, unitText: "Hz" },
    ],
  };

  return (
    <>
      <div data-scene="hero" className="relative -mt-16 overflow-hidden border-b border-border bg-surface pt-16">
        <div data-part="grid" className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid items-center gap-8 py-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:py-14">
          <div data-part="copy">
            <div className="hero-in">
              <Breadcrumbs
                locale={l}
                items={[
                  { name: tn("home"), path: "/" },
                  { name: genLabel, path: GENERATORS_PATH },
                  { name: famLabel, path: familyPath(g.family) },
                  { name: g.code, path },
                ]}
              />
            </div>
            <div className="hero-in mt-6" style={vars({ "--d": "60ms" })}>
              <Eyebrow>{t(l, `ATA-${fam.letter} range · ${fam.brand}`, `فئة ATA-${fam.letter} · ${fam.brand}`)}</Eyebrow>
            </div>
            <h1 className="split split-in text-3xl font-extrabold tracking-tight text-heading sm:text-4xl" style={vars({ "--d": "120ms" })}>
              <Words text={h1} />
            </h1>
            <p className="hero-in mt-4 max-w-2xl text-lg leading-relaxed text-muted" style={vars({ "--d": "380ms" })}>
              {modelIntro(g, l)}
            </p>
            <div className="hero-in mt-6 flex flex-wrap gap-3" style={vars({ "--d": "500ms" })}>
              <a href={datasheetPath(g)} data-magnetic className={buttonClass("primary")}>
                <UploadIcon className="h-4 w-4 rotate-180" />
                {t(l, "Download datasheet (PDF)", "تنزيل نشرة البيانات (PDF)")}
              </a>
              <Link href="/request-quote" className={buttonClass("secondary")}>
                {tcta("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label={g.code} rel="nofollow noopener" target="_blank" className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="h-4 w-4" />
                {tcta("whatsapp")}
              </a>
            </div>
          </div>
          <div data-part="visual">
            <div className="hero-pop mx-auto w-full max-w-xl rounded-2xl border border-border bg-elevated p-5 sm:p-6 shadow-[0_24px_60px_-36px_rgb(11_37_69/0.45)]" style={vars({ "--d": "160ms" })}>
              <ModelVisual locale={l} g={g} photo={photo} />
              <p dir="ltr" className="mt-4 text-center text-2xl font-extrabold tracking-tight text-heading">{g.code}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3">
                {figures.map(([k, v, wide]) => (
                  <div key={k} className={`rounded-lg bg-surface px-3 py-2${wide ? " col-span-2" : ""}`}>
                    <dt className="text-xs text-muted">{k}</dt>
                    <dd dir="ltr" className="text-sm font-bold text-heading">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </div>

      <Container className="mt-8">
        <TrustStrip locale={l} />
      </Container>

      <Container className="mt-10 grid gap-10 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0">
          <h2 className="text-2xl font-bold text-heading">{t(l, `${g.code} specifications`, `مواصفات ${g.code}`)}</h2>
          <div className="mt-4 grid gap-6">
            {groups.map((s) => (
              <section key={s.id} aria-labelledby={`spec-${s.id}`} className="overflow-hidden rounded-card border border-border">
                <h3 id={`spec-${s.id}`} className="bg-surface px-4 py-3 text-base font-bold text-heading">{s.title}</h3>
                <dl className="divide-y divide-border text-sm">
                  {s.rows.map(([k, v]) => (
                    <div key={k} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[14rem_1fr] sm:gap-4">
                      <dt className="font-medium text-muted">{k}</dt>
                      <dd className="font-semibold">{v}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
          </div>

          {detail && (
            <section aria-labelledby="detail-h" className="mt-10">
              <h2 id="detail-h" className="text-2xl font-bold text-heading">{t(l, "Detailed technical data", "البيانات الفنية التفصيلية")}</h2>
              {l === "ar" && <p className="mt-2 text-sm text-muted">بالإنجليزية كما وردت في نشرة البيانات.</p>}
              <div lang="en" dir="ltr" className="mt-4 grid gap-4 md:grid-cols-2">
                {detail.groups.map((gr) => (
                  <section key={gr.title} aria-label={gr.title} className="rounded-card border border-border p-4">
                    <h3 className="text-sm font-bold text-heading">{gr.title}</h3>
                    <dl className="mt-2 grid gap-1.5 text-sm">
                      {gr.rows.map(([k, v]) => (
                        <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-3">
                          <dt className="text-muted">{k}</dt>
                          <dd className="font-medium">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
              {detail.controllerFeatures && (
                <div lang="en" dir="ltr" className="mt-4 rounded-card border border-border p-4">
                  <h3 className="text-sm font-bold text-heading">Controller features</h3>
                  <ul className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
                    {detail.controllerFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          <FaqBlock heading={tc("faq")} faqs={faqs} />
          <RelatedLinks heading={tc("related")} links={related} />
        </article>

        <aside className="grid content-start gap-4 lg:sticky lg:top-24 lg:self-start">
          <section aria-labelledby="pair-h" className="rounded-card border border-border border-s-4 border-s-volt-400 bg-surface p-5">
            <h2 id="pair-h" className="text-lg font-bold text-heading">{t(l, "Pair it with a changeover panel", "اربطها بلوحة تحويل")}</h2>
            <p className="mt-2 text-sm text-muted">
              {frame
                ? t(l, `A ${fmt(frame)} A ATS or AMF panel carries this set's standby current at 400 V. We quote the panel and the cable with the set.`, `لوحة ATS أو AMF بقيمة ${fmt(frame)} أمبير تتحمل التيار الاحتياطي لهذه المجموعة على 400 فولت. ونسعّر اللوحة والكابل مع المجموعة.`)
                : t(l, "We size the ATS or AMF panel to this set's current at your site voltage and quote it with the set.", "نحدد لوحة ATS أو AMF وفق تيار هذه المجموعة على جهد موقعك ونسعّرها معها.")}
            </p>
            <ul className="mt-3 grid gap-1.5 text-sm">
              {["/switchgear/ats-panels", "/switchgear/amf-panels", "/switchgear/synchronizing-panels", "/switchgear/mdb"].map((h) => (
                <li key={h}>
                  <Link href={h} className="font-semibold text-primary hover:underline">{labelFor(h, l)}</Link>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="warranty-h" className="rounded-card border border-border p-5">
            <h2 id="warranty-h" className="flex items-center gap-2 text-lg font-bold text-heading">
              <ShieldIcon className="h-5 w-5 text-brand-500" />
              {t(l, "Warranty", "الضمان")}
            </h2>
            <p className="mt-2 text-sm text-muted">{warrantyText(l)}.</p>
          </section>
          <section aria-labelledby="sheet-h" className="rounded-card border border-border p-5">
            <h2 id="sheet-h" className="text-lg font-bold text-heading">{t(l, "ATA datasheet", "نشرة بيانات ATA")}</h2>
            <p className="mt-2 text-sm text-muted">{t(l, "Ratings, engine, alternator, fuel use, dimensions and scope on one PDF (English).", "القدرات والمحرك والمولّد الكهربائي واستهلاك الوقود والأبعاد ونطاق التوريد في ملف PDF واحد (بالإنجليزية).")}</p>
            <a href={datasheetPath(g)} className={buttonClass("primary", "mt-3 w-full")}>
              {t(l, `${g.code} datasheet`, `نشرة ${g.code}`)}
            </a>
          </section>
        </aside>
      </Container>

      <CtaBand locale={l} />
      <JsonLd data={[webPageLd({ url: urlFor(l, path), name: h1, description: meta.description, locale: l }), productLd]} />
    </>
  );
}
