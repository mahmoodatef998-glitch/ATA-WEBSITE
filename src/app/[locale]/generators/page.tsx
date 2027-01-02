import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { familyByKey } from "@/content/families";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderHub } from "@/lib/topic-pages";
import { GeneratorForm } from "@/components/tools/GeneratorForm";
import { GensetFinder, type FinderRow, type FinderText } from "@/components/gensets/GensetFinder";
import { RangeVisual } from "@/components/gensets/RangeVisual";
import { getPathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ENGINE_FAMILIES, GENERATORS_PATH, finderRows } from "@/lib/gensets";
import { waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, GENERATORS_PATH);
}

const FINDER: Record<Locale, Omit<FinderText, "noneHref">> = {
  en: {
    heading: "Find a set by load",
    intro: "Enter the load in kVA and the duty. The list shows the smallest sets that cover it; open a model for its full specification and datasheet.",
    load: "Load (kVA)",
    duty: "Duty",
    prime: "Prime",
    standby: "Standby",
    engine: "Engine",
    any: "Any engine",
    results: "Smallest sets that cover this load",
    none: "No single set covers this load at that duty. Two or more sets in parallel can:",
    noneLink: "see synchronizing panels",
    hint: "Not sure of the load? Send the load list with the form below and an engineer will size the set.",
    kva: "kVA",
  },
  ar: {
    heading: "اختر المجموعة حسب الحمل",
    intro: "أدخل الحمل بالكيلوفولت أمبير وطبيعة التشغيل. تعرض القائمة أصغر المجموعات التي تغطيه؛ افتح الطراز لترى مواصفاته كاملة ونشرة بياناته.",
    load: "الحمل (ك.ف.أ)",
    duty: "طبيعة التشغيل",
    prime: "أساسي",
    standby: "احتياطي",
    engine: "المحرك",
    any: "أي محرك",
    results: "أصغر المجموعات التي تغطي هذا الحمل",
    none: "لا توجد مجموعة واحدة تغطي هذا الحمل بطبيعة التشغيل هذه، ويمكن ذلك بمجموعتين أو أكثر على التوازي:",
    noneLink: "اطّلع على لوحات التزامن",
    hint: "لست متأكداً من الحمل؟ أرسل قائمة الأحمال عبر النموذج أدناه وسيحدد مهندس قدرة المجموعة.",
    kva: "ك.ف.أ",
  },
};

export default async function GeneratorsPage({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const m = await getMessages();
  const rows: FinderRow[] = finderRows(locale).map((r) => [
    r.code,
    getPathname({ locale, href: r.href }),
    ENGINE_FAMILIES.findIndex((f) => f.key === r.family),
    r.prime,
    r.standby,
    r.hz,
  ]);
  const slot = (
    <>
      <GensetFinder
        rows={rows}
        families={ENGINE_FAMILIES.map((f) => f.brand)}
        text={{ ...FINDER[locale], noneHref: getPathname({ locale, href: "/switchgear/synchronizing-panels" }) }}
      />
      <section id="enquiry" aria-labelledby="enquiry-h" className="not-prose mt-10 rounded-card border border-border bg-elevated p-5 sm:p-6">
        <NextIntlClientProvider messages={{ form: m.form, generator: m.generator } as typeof m}>
          <GeneratorForm whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
        </NextIntlClientProvider>
      </section>
    </>
  );
  return renderHub(locale, familyByKey("generators"), slot, <RangeVisual locale={locale} />);
}
