import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { StaticPage } from "@/content/static";
import { Container } from "@/components/ui/primitives";
import { PageHero, Prose } from "./PageHero";
import { RelatedLinks } from "./RelatedLinks";
import { FaqBlock } from "./FaqBlock";

export async function LegalPage({ locale, path, page }: { locale: Locale; path: string; page: StaticPage & { updated: string } }) {
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  return (
    <>
      <PageHero locale={locale} crumbs={[{ name: tn("home"), path: "/" }, { name: page.h1, path }]} h1={page.h1} intro={page.intro}>
        <p className="mt-3 text-sm text-muted">{page.updated}</p>
      </PageHero>
      <Container data-scene="read" className="mt-4 max-w-3xl">
        <Prose sections={page.sections} />
        <FaqBlock heading={tc("faq")} faqs={page.faqs} />
        <RelatedLinks
          heading={tc("related")}
          links={[
            { href: "/contact", label: tn("contact") },
            { href: "/about", label: tn("about") },
            { href: path === "/privacy" ? "/terms" : "/privacy", label: path === "/privacy" ? (locale === "ar" ? "شروط الاستخدام" : "Terms of use") : (locale === "ar" ? "إشعار الخصوصية" : "Privacy notice") },
            { href: "/", label: tn("home") },
          ]}
        />
      </Container>
    </>
  );
}
