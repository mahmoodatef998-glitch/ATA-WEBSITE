import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { PhoneIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { telLink, waLink } from "@/lib/site";

/** Bottom thumb-zone bar on mobile: WhatsApp · Call · RFQ (tap targets ≥ 44 px). */
export async function MobileActionBar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "cta" });
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <a href={waLink()} data-track="whatsapp" data-label="mobile-bar" rel="nofollow noopener" target="_blank" className={`${item} text-[#0E7A3E] dark:text-[#4ADE80]`}>
        <WhatsAppIcon className="h-5 w-5" />
        {t("whatsapp")}
      </a>
      <a href={telLink} data-track="call" data-label="mobile-bar" className={item}>
        <PhoneIcon className="h-5 w-5" />
        {t("call")}
      </a>
      <Link href="/request-quote" className={`${item} bg-primary text-primary-fg`}>
        <UploadIcon className="h-5 w-5" />
        {t("rfqShort")}
      </Link>
    </div>
  );
}
