/**
 * The public article list: git articles (src/content/articles) plus articles that staff
 * publish in the admin (Supabase). Git slugs win; the admin refuses a slug that git uses.
 * A database outage never breaks /news: the git articles still render.
 */
import type { Locale } from "@/i18n/routing";
import type { Art, Faq } from "@/content/types";
import { articleBySlug, articlePath, articles } from "@/content/articles";
import { db, supabaseConfigured } from "@/lib/supabase/rest";

export const ARTICLES_TAG = "articles";

export type DbArticle = {
  slug: string;
  title_en: string;
  title_ar: string;
  description_en: string | null;
  description_ar: string | null;
  body_en: string | null;
  body_ar: string | null;
  faq_en: Faq[];
  faq_ar: Faq[];
  published_at: string | null;
  updated_at: string;
};

/** One card in a list (home "Latest articles", /news). */
export type ArticleCard = {
  href: string;
  title: string;
  summary: string;
  date: string;
  art: Art;
};

const COLUMNS =
  "slug,title_en,title_ar,description_en,description_ar,body_en,body_ar,faq_en,faq_ar,published_at,updated_at";

/** Published database articles that have copy in both languages. Empty when Supabase is unset or slow. */
export async function dbArticles(): Promise<DbArticle[]> {
  if (!supabaseConfigured()) return [];
  try {
    const rows = await db.selectCached<DbArticle>(
      "articles",
      `select=${COLUMNS}&published=is.true&order=published_at.desc&limit=200`,
      {
        tags: [ARTICLES_TAG],
        revalidate: 600,
      },
    );
    return rows.filter(
      (r) => r.body_en?.trim() && r.body_ar?.trim() && !articleBySlug(r.slug),
    );
  } catch (e) {
    console.error(
      "[articles] database read failed; showing git articles only",
      e instanceof Error ? e.message : e,
    );
    return [];
  }
}

export async function dbArticle(slug: string): Promise<DbArticle | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || articleBySlug(slug))
    return null;
  return (await dbArticles()).find((a) => a.slug === slug) ?? null;
}

/** First sentence-ish of the body when a database article has no description. */
export function dbDescription(a: DbArticle, l: Locale): string {
  const d = a[`description_${l}`]?.trim();
  if (d) return d;
  const text = (a[`body_${l}`] ?? "")
    .replace(/^\s*(#|\||>|```|---).*$/gm, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 155
    ? `${text.slice(0, 154).replace(/\s+\S*$/, "")}…`
    : text;
}

/** All public articles, newest first. */
export async function articleCards(
  l: Locale,
  limit?: number,
): Promise<ArticleCard[]> {
  const git = articles.map((a) => ({
    href: articlePath(a.slug),
    title: a.content[l].navLabel,
    summary: a.content[l].summary,
    date: a.published,
    art: a.art,
  }));
  const fromDb = (await dbArticles()).map((a) => ({
    href: articlePath(a.slug),
    title: a[`title_${l}`],
    summary: dbDescription(a, l),
    date: (a.published_at ?? a.updated_at).slice(0, 10),
    art: "panel" as const,
  }));
  // Stable: on equal dates git order is kept and database articles come first (they are newer work).
  const all = [...fromDb, ...git]
    .map((c, i) => ({ c, i }))
    .sort((x, y) => y.c.date.localeCompare(x.c.date) || x.i - y.i)
    .map(({ c }) => c);
  return limit ? all.slice(0, limit) : all;
}

export function formatDate(d: string, l: Locale): string {
  return new Intl.DateTimeFormat(l === "ar" ? "ar-AE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "Asia/Dubai",
  }).format(
    new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T12:00:00+04:00` : d),
  );
}

/** Minutes at ~200 words a minute, at least 1. */
export const readingMinutes = (words: number) =>
  Math.max(1, Math.round(words / 200));

/** Site paths in rendered article HTML get the locale prefix ("/switchgear/mdb" → "/en/switchgear/mdb"). */
export const localizeLinks = (html: string, l: Locale) =>
  html.replace(/href="\/(?!\/)([^"]*)"/g, (m, rest: string) =>
    /^(en|ar)(\/|$|[?#])/.test(rest)
      ? m
      : `href="/${l}${rest ? `/${rest}` : ""}"`,
  );
