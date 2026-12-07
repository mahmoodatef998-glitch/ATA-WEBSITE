import type { ReactNode } from "react";
import type { Viewport } from "next";
import { headers } from "next/headers";
import { Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { dirOf, locales } from "@/i18n/routing";
import { assertLocale } from "@/lib/meta";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Tracker } from "@/components/tracking/Tracker";
import { themeInitScript } from "@/components/layout/ThemeToggle";
import { JsonLd } from "@/components/blocks/JsonLd";
import { businessLd } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const plexAr = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex-ar",
  preload: false, // preloaded only where used (AR pages request it on first paint anyway)
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#07142a" },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const locale = assertLocale((await params).locale);
  setRequestLocale(locale);
  const h = await headers();
  const nonce = h.get("x-nonce") ?? undefined;
  const pathname = (h.get("x-pathname") ?? `/${locale}`).replace(/^\/(en|ar)(?=\/|$)/, "") || "/";
  const messages = await getMessages();
  const tc = await getTranslations({ locale, namespace: "cta" });

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${inter.variable} ${plexAr.variable}`} suppressHydrationWarning>
      <head>
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd
          data={[
            businessLd(locale),
            { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.brand, publisher: { "@id": `${SITE_URL}/#org` }, inLanguage: ["en-AE", "ar-AE"] },
          ]}
        />
      </head>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider locale={locale} messages={{ form: messages.form, cta: messages.cta } as typeof messages}>
          <Header locale={locale} pathname={pathname} />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <MobileActionBar locale={locale} />
          <Tracker locale={locale} waTemplate={tc.raw("whatsappMessage") as string} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
