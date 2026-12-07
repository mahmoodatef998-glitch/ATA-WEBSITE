import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Hub, TopicEntry } from "@/content/types";
import { TopicView } from "@/components/blocks/TopicView";
import { itemListLd, urlFor } from "@/lib/seo";
import { pageMeta } from "@/content/pages";

type Family = { base: "/switchgear" | "/cables"; hub: Hub; entries: TopicEntry[]; tool: string; category: string };

/** Hub page: links to every child (internal linking rule). */
export async function renderHub(locale: Locale, f: Family) {
  const tn = await getTranslations({ locale, namespace: "nav" });
  const page = f.hub.content[locale];
  const childPages = f.entries.map((e) => ({
    href: `${f.base}/${e.slug}`,
    label: e.content[locale].navLabel,
    summary: e.content[locale].summary,
    art: e.art,
  }));
  const toolMeta = f.tool === "/tools/cable-size-calculator" ? pageMeta.cableCalc : pageMeta.panelBuilder;
  return (
    <TopicView
      locale={locale}
      path={f.base}
      page={page}
      art={f.hub.art}
      eyebrow={page.navLabel}
      crumbs={[{ name: tn("home"), path: "/" }, { name: page.navLabel, path: f.base }]}
      brands={f.base === "/switchgear" ? ["Schneider Electric", "ABB", "Eaton", "LS", "Legrand", "EKF"] : ["LS", "RR Kabel"]}
      childPages={childPages}
      related={[
        { href: f.tool, label: toolMeta[locale].title },
        { href: "/request-quote", label: pageMeta.rfq[locale].title },
        { href: f.base === "/switchgear" ? "/cables" : "/switchgear", label: tn(f.base === "/switchgear" ? "cables" : "switchgear") },
        { href: "/contact", label: tn("contact") },
      ]}
      extraLd={[
        itemListLd(
          f.entries.map((e) => ({
            name: e.content[locale].navLabel,
            description: e.content[locale].meta.description,
            url: urlFor(locale, `${f.base}/${e.slug}`),
            brands: e.brands,
            category: f.category,
          })),
        ),
      ]}
    />
  );
}

/** Child page: links back to the hub, 3 siblings, 1 tool and the RFQ page. */
export async function renderChild(locale: Locale, f: Family, slug: string) {
  const entry = f.entries.find((e) => e.slug === slug);
  if (!entry) notFound();
  const tn = await getTranslations({ locale, namespace: "nav" });
  const page = entry.content[locale];
  const hub = f.hub.content[locale];
  const siblings = entry.siblings
    .map((s) => f.entries.find((e) => e.slug === s))
    .filter((e): e is TopicEntry => Boolean(e))
    .map((e) => ({ href: `${f.base}/${e.slug}`, label: e.content[locale].navLabel, summary: e.content[locale].summary }));
  const toolMeta = f.tool === "/tools/cable-size-calculator" ? pageMeta.cableCalc : pageMeta.panelBuilder;
  return (
    <TopicView
      locale={locale}
      path={`${f.base}/${slug}`}
      page={page}
      art={entry.art}
      eyebrow={hub.navLabel}
      crumbs={[
        { name: tn("home"), path: "/" },
        { name: hub.navLabel, path: f.base },
        { name: page.navLabel, path: `${f.base}/${slug}` },
      ]}
      brands={entry.brands}
      related={[
        ...siblings,
        { href: f.base, label: hub.navLabel, summary: hub.summary },
        { href: f.tool, label: toolMeta[locale].title },
      ]}
    />
  );
}
