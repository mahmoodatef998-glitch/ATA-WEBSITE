/** Admin reads for projects, articles, price list and SEO snapshots. Server only. */
import { db } from "@/lib/supabase/rest";
import { eq, qs, searchOr } from "./query";
import type { SeoRow } from "./gsc";

/** Public bucket for project photos (see migration 0002). */
export const IMAGE_BUCKET = "project-images";

export const EMIRATES = ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"] as const;

export type ProjectRow = {
  id: string;
  created_at: string;
  updated_at: string;
  slug: string;
  title_en: string;
  title_ar: string;
  summary_en: string | null;
  summary_ar: string | null;
  body_en: string | null;
  body_ar: string | null;
  emirate: string | null;
  city: string | null;
  sector: string | null;
  scope: string[] | null;
  images: string[] | null;
  client_named: boolean;
  published: boolean;
  published_at: string | null;
};

export const listProjects = () =>
  db.select<ProjectRow>("projects", "select=id,slug,title_en,title_ar,emirate,city,sector,images,client_named,published,updated_at&order=updated_at.desc&limit=500");

export async function getProject(id: string) {
  const [row] = await db.select<ProjectRow>("projects", qs(eq("id", id), "limit=1"));
  return row ?? null;
}

export type Faq = { q: string; a: string };
export type ArticleRow = {
  id: string;
  created_at: string;
  updated_at: string;
  slug: string;
  title_en: string;
  title_ar: string;
  description_en: string | null;
  description_ar: string | null;
  body_en: string | null;
  body_ar: string | null;
  faq_en: Faq[];
  faq_ar: Faq[];
  needs_review: boolean;
  reviewed_at: string | null;
  reviewed_by: string | null;
  published: boolean;
  published_at: string | null;
};

export const listArticles = () =>
  db.select<ArticleRow>(
    "articles",
    "select=id,slug,title_en,title_ar,needs_review,reviewed_at,published,published_at,updated_at,body_en,body_ar&order=updated_at.desc&limit=500",
  );

export async function getArticle(id: string) {
  const [row] = await db.select<ArticleRow>("articles", qs(eq("id", id), "limit=1"));
  return row ?? null;
}

export type PriceRow = {
  id: string;
  created_at: string;
  updated_at: string;
  sku: string | null;
  brand: string | null;
  description: string;
  unit: string | null;
  cost: number | null;
  price: number | null;
  currency: string;
  valid_until: string | null;
  notes: string | null;
};
export const PRICE_PAGE = 50;

export function listPrices(f: { q?: string; brand?: string; page: number }) {
  return db.selectWithCount<PriceRow>(
    "price_list_items",
    qs(
      searchOr(["sku", "description", "brand", "notes"], f.q),
      f.brand && f.brand.length <= 80 && eq("brand", f.brand),
      "order=brand.asc.nullslast,sku.asc",
      `limit=${PRICE_PAGE}`,
      `offset=${(f.page - 1) * PRICE_PAGE}`,
    ),
  );
}

export async function priceBrands(): Promise<string[]> {
  const rows = await db.select<{ brand: string | null }>("price_list_items", "select=brand&limit=50000");
  return [...new Set(rows.map((r) => r.brand).filter((b): b is string => Boolean(b)))].sort();
}

export async function getPrice(id: string) {
  const [row] = await db.select<PriceRow>("price_list_items", qs(eq("id", id), "limit=1"));
  return row ?? null;
}

export const allPrices = () => db.select<PriceRow>("price_list_items", "order=brand.asc.nullslast,sku.asc&limit=100000");

/** The two most recent snapshot dates. */
export async function snapshotDates(): Promise<string[]> {
  const rows = await db.select<{ taken_on: string }>("seo_snapshots", "select=taken_on&order=taken_on.desc&limit=20000");
  return [...new Set(rows.map((r) => r.taken_on))].slice(0, 2);
}

export const snapshotRows = (date: string) =>
  db.select<SeoRow>("seo_snapshots", qs("select=query,page,clicks,impressions,ctr,position", eq("taken_on", date), "limit=50000"));
