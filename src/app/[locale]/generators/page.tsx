import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { generators } from "@/content/generators";
import { assertLocale, metaFor } from "@/lib/meta";
import { renderStandalone } from "@/lib/topic-pages";
import { GeneratorForm } from "@/components/tools/GeneratorForm";
import { getPathname } from "@/i18n/navigation";
import { waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  return metaFor((await params).locale, generators.path);
}

export default async function GeneratorsPage({ params }: P) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const m = await getMessages();
  const form = (
    <section id="enquiry" aria-labelledby="enquiry-h" className="not-prose mt-10 rounded-card border border-border bg-elevated p-5 sm:p-6">
      <NextIntlClientProvider messages={{ form: m.form, generator: m.generator } as typeof m}>
        <GeneratorForm whatsappHref={waLink()} privacyHref={getPathname({ locale, href: "/privacy" })} />
      </NextIntlClientProvider>
    </section>
  );
  return renderStandalone(locale, generators, form);
}
