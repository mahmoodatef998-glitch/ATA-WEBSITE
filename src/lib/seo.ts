import type { Metadata } from "next";
import { SITE_URL, site } from "@/lib/site";
import { locales, type Locale } from "@/i18n/routing";
import type { Faq } from "@/content/types";

export const TITLE_MIN = 45;
export const TITLE_MAX = 62;
export const DESC_MIN = 130;
export const DESC_MAX = 158;

/** Appends "| ATA" only if the result still fits. */
export function fitTitle(title: string, max = TITLE_MAX): string {
  const withBrand = `${title} | ${site.brand}`;
  if (title.includes(site.brand) && /\|\s*ATA$/.test(title)) return title;
  return withBrand.length <= max ? withBrand : title;
}

export const urlFor = (locale: Locale, path: string) => `${SITE_URL}/${locale}${path === "/" ? "" : path}`;

export function buildMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  index?: boolean;
  /** Articles: Open Graph type "article" with its dates. */
  article?: { published: string; modified: string };
}): Metadata {
  const { locale, path, description, index = true, article } = opts;
  const title = fitTitle(opts.title);
  const canonical = urlFor(locale, path);
  const languages: Record<string, string> = Object.fromEntries(locales.map((l) => [l, urlFor(l, path)]));
  languages["x-default"] = urlFor("en", path);
  // OG image is looked up by path (no arbitrary text). The renderer has no Arabic shaping, so it uses the EN title.
  const og = ogImage(path);
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical, languages },
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
    openGraph: {
      ...(article
        ? { type: "article" as const, publishedTime: isoDate(article.published), modifiedTime: isoDate(article.modified) }
        : { type: "website" as const }),
      url: canonical,
      siteName: site.brand,
      title,
      description,
      locale: locale === "ar" ? "ar_AE" : "en_AE",
      alternateLocale: locale === "ar" ? ["en_AE"] : ["ar_AE"],
      images: [{ url: og, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

/* ---------------------------- JSON-LD builders ---------------------------- */

export const ORG_ID = `${SITE_URL}/#org`;

export function businessLd(locale: Locale) {
  const a = site.address;
  const sameAs: string[] = [...site.sameAs, ...(site.gbpUrl ? [site.gbpUrl] : [])];
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "WholesaleStore"],
    "@id": ORG_ID,
    name: site.brand,
    legalName: site.legalName.en,
    alternateName: site.legalName.ar,
    slogan: site.tagline.en,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo.svg`,
    image: `${SITE_URL}/brand/logo.svg`,
    email: site.email.general,
    telephone: site.phone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street[locale],
      addressLocality: a.city[locale],
      addressRegion: a.city.en,
      postOfficeBoxNumber: a.poBox,
      addressCountry: a.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: a.geo.lat, longitude: a.geo.lng },
    hasMap: site.gbpUrl ?? a.mapUrl,
    areaServed: [
      { "@type": "Country", name: "United Arab Emirates" },
      ...site.scope.exportMarkets.map((name) => ({ "@type": "Place", name })),
    ],
    knowsAbout: [
      "Diesel generators",
      "Diesel generating sets",
      "ATS panels",
      "AMF panels",
      "Synchronizing panels",
      "LV switchgear",
      "Main distribution boards",
      "Motor control centres",
      "Power factor correction",
      "LV power cables",
      "Armoured cables",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: site.phone.e164,
      email: site.email.sales,
      availableLanguage: ["English", "Arabic"],
    },
    ...(site.hours
      ? {
          openingHoursSpecification: site.hours.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(site.trn ? { vatID: site.trn } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
  };
}

export function faqLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** Category pages: ItemList of Products WITHOUT offers/price (prices never go public). */
export function itemListLd(items: { name: string; description: string; url: string; brands?: string[]; category: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: it.name,
        description: it.description,
        url: it.url,
        category: it.category,
        ...(it.brands?.length ? { brand: it.brands.map((b) => ({ "@type": "Brand", name: b })) } : {}),
      },
    })),
  };
}

export function webPageLd(opts: { url: string; name: string; description: string; locale: Locale }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: opts.locale === "ar" ? "ar-AE" : "en-AE",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": ORG_ID },
  };
}

/** Non-product hubs (industries, locations, brands): a plain ItemList of pages. */
export function pageListLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: it.url })),
  };
}

/** News article. Author and publisher are the company (no personal names on the site). */
export function articleLd(o: { url: string; headline: string; description: string; locale: Locale; published: string; modified: string; image: string }) {
  const org = { "@type": "Organization", "@id": ORG_ID, name: site.brand, url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo.svg` } };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${o.url}#article`,
    mainEntityOfPage: { "@id": `${o.url}#webpage` },
    url: o.url,
    headline: o.headline.length > 110 ? `${o.headline.slice(0, 109)}…` : o.headline,
    description: o.description,
    inLanguage: o.locale === "ar" ? "ar-AE" : "en-AE",
    datePublished: o.published,
    dateModified: o.modified,
    image: [o.image],
    author: org,
    publisher: org,
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

/** A date-only ISO string as UAE midday (schema.org wants a time zone), or a full timestamp as is. */
export const isoDate = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T12:00:00+04:00` : d);

export const ogImage = (path: string) => `${SITE_URL}/api/og?p=${encodeURIComponent(path)}`;
