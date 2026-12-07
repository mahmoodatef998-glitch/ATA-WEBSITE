import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { Container, buttonClass } from "@/components/ui/primitives";
import { PhoneIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site, telLink, waLink } from "@/lib/site";

export async function CtaBand({ locale, label = "cta-band" }: { locale: Locale; label?: string }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  return (
    <section className="mt-16">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-brand-900 px-6 py-10 text-white sm:px-10">
          <div className="absolute -end-10 -top-10 h-40 w-40 rounded-full bg-brand-700/40" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <h2 className="text-2xl font-bold sm:text-3xl">{t("finalHeading")}</h2>
            <p className="mt-3 text-slate-300">{t("finalBody")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/request-quote" className={buttonClass("primary", "bg-volt-400 text-brand-900 hover:brightness-105")}>
                <UploadIcon className="h-4 w-4" />
                {t("sendBoq")}
              </Link>
              <a href={waLink()} data-track="whatsapp" data-label={label} rel="nofollow noopener" target="_blank" className={buttonClass("whatsapp")}>
                <WhatsAppIcon className="h-4 w-4" />
                {t("whatsapp")}
              </a>
              <a href={telLink} data-track="call" data-label={label} className={buttonClass("secondary", "border-white/30 bg-transparent text-white")} dir="ltr">
                <PhoneIcon className="h-4 w-4" />
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
