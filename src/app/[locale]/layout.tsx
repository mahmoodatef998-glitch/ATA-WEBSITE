import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Inter } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { dirOf, locales } from "@/i18n/routing";
import { assertLocale } from "@/lib/meta";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Tracker } from "@/components/tracking/Tracker";
import { ConsentBanner } from "@/components/tracking/ConsentBanner";
import { VercelAnalytics } from "@/components/tracking/VercelAnalytics";
import { GA4_ID } from "@/lib/analytics";
import { themeInitScript } from "@/components/layout/theme-init";
import { motionInitScript } from "@/components/motion/init";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { JsonLd } from "@/components/blocks/JsonLd";
import { businessLd } from "@/lib/seo";
import { SITE_URL, site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
/** Arabic font is self-hosted (public/fonts, @font-face in globals.css) so only AR pages preload it. */
const AR_PRELOAD = ["/fonts/plex-arabic-400.woff2", "/fonts/plex-arabic-600.woff2", "/fonts/plex-arabic-700.woff2"];

/** Search Console / Bing Webmaster ownership tags, only when their tokens are set (DNS verification needs neither). */
const google = process.env.GOOGLE_SITE_VERIFICATION;
const bing = process.env.BING_SITE_VERIFICATION;
export const metadata: Metadata = {
  verification: { ...(google ? { google } : {}), ...(bing ? { other: { "msvalidate.01": bing } } : {}) },
};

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
  const tk = await getTranslations({ locale, namespace: "consent" });

  return (
    <html lang={locale} dir={dirOf(locale)} className={inter.variable} suppressHydrationWarning>
      <head>
        {locale === "ar" && AR_PRELOAD.map((href) => <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />)}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: themeInitScript + motionInitScript }} />
        <JsonLd
          data={[
            businessLd(locale),
            { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: site.brand, publisher: { "@id": `${SITE_URL}/#org` }, inLanguage: ["en-AE", "ar-AE"] },
          ]}
        />
      </head>
      <body className="min-h-screen antialiased">
        <NextIntlClientProvider locale={locale} messages={{ form: messages.form, cta: messages.cta } as typeof messages}>
          {/* Header state: visible = at the top of the page (MotionRoot sets html[data-at-top]). */}
          <span data-top-sentinel aria-hidden="true" className="pointer-events-none absolute top-0 h-12 w-px" />
          <Header locale={locale} pathname={pathname} />
          <MotionRoot />
          <main id="main">{children}</main>
          <Footer locale={locale} />
          <MobileActionBar locale={locale} />
          <Tracker locale={locale} waTemplate={tc.raw("whatsappMessage") as string} />
          {GA4_ID && (
            <ConsentBanner
              text={{ label: tk("label"), body: tk("body"), accept: tk("accept"), reject: tk("reject"), privacy: tk("privacy"), privacyHref: `/${locale}/privacy` }}
            />
          )}
          {/* Cookieless; only on Vercel, where /_vercel/insights exists (no 404s in local or CI runs). */}
          {process.env.VERCEL && <VercelAnalytics />}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
