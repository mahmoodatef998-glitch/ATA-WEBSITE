import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { isLocale } from "@/i18n/routing";
import { Container, buttonClass } from "@/components/ui/primitives";
import { UploadIcon } from "@/components/ui/icons";

export default async function LocaleNotFound() {
  const l = await getLocale();
  const locale = isLocale(l) ? l : "en";
  const t = await getTranslations({ locale, namespace: "pages" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "cta" });
  const links = [
    { href: "/", label: tn("home") },
    { href: "/switchgear", label: tn("switchgear") },
    { href: "/cables", label: tn("cables") },
    { href: "/tools/cable-size-calculator", label: tn("cableCalc") },
    { href: "/contact", label: tn("contact") },
  ];
  return (
    <Container className="py-20 text-center">
      <p className="text-6xl font-extrabold text-brand-500" aria-hidden="true">404</p>
      <h1 className="mt-4 text-3xl font-bold text-heading">{t("notFoundTitle")}</h1>
      <p className="mx-auto mt-3 max-w-xl text-muted">{t("notFoundBody")}</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-2">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className={buttonClass("secondary")}>{l.label}</Link></li>
        ))}
      </ul>
      <Link href="/request-quote" className={buttonClass("primary", "mt-6")}>
        <UploadIcon className="h-4 w-4" /> {tc("sendBoq")}
      </Link>
    </Container>
  );
}
