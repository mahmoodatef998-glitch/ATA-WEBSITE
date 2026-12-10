"use server";

import { redirect } from "next/navigation";
import { revalidateTag } from "next/cache";
import { allArticles } from "@/content/articles";
import { ARTICLES_TAG } from "@/lib/articles";
import { pingIndexNow } from "@/lib/indexnow";
import { z } from "zod";
import { db, supabaseConfigured, SupabaseError } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { getArticle } from "@/lib/admin/content";
import { parseFaqText } from "@/lib/admin/faq";
import { eq, isUuid } from "@/lib/admin/query";

const text = (max: number) => z.string().trim().max(max);
const schema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(90),
  title_en: text(120).min(10),
  title_ar: text(120).min(10),
  description_en: text(200),
  description_ar: text(200),
  body_en: text(40000),
  body_ar: text(40000),
  faq_en: text(12000),
  faq_ar: text(12000),
  needs_review: z.boolean(),
  published: z.boolean(),
});

export async function saveArticle(form: FormData) {
  const s = await requireAdmin();
  if (!supabaseConfigured()) redirect("/admin/articles?err=config");
  const id = String(form.get("id") ?? "");
  const back = isUuid(id) ? `/admin/articles/${id}` : "/admin/articles/new";
  const parsed = schema.safeParse({ ...Object.fromEntries(form), needs_review: form.get("needs_review") === "on", published: form.get("published") === "on" });
  if (!parsed.success) redirect(`${back}?err=invalid`);
  const d = parsed.data;
  // Git articles own their slugs (/news/<slug> would show the git article, never this one).
  if (allArticles.some((a) => a.slug === d.slug)) redirect(`${back}?err=slugsite`);
  const prev = isUuid(id) ? await getArticle(id) : null;
  if (isUuid(id) && !prev) redirect("/admin/articles?err=notfound");
  const faqEn = parseFaqText(d.faq_en);
  const faqAr = parseFaqText(d.faq_ar);
  // An owner review covers the text that was reviewed: any change to it needs a new review.
  const changed =
    !prev ||
    (["title_en", "title_ar", "description_en", "description_ar", "body_en", "body_ar"] as const).some((k) => (prev[k] ?? "") !== d[k]) ||
    JSON.stringify(prev.faq_en) !== JSON.stringify(faqEn) ||
    JSON.stringify(prev.faq_ar) !== JSON.stringify(faqAr);
  const reviewedAt = prev?.reviewed_at && !changed ? prev.reviewed_at : null;
  // ⚠️ regulatory/tariff articles go live only with a recorded owner review; otherwise save as a draft.
  const blocked = d.published && d.needs_review && !reviewedAt;
  const published = d.published && !blocked;

  const row = {
    slug: d.slug,
    title_en: d.title_en,
    title_ar: d.title_ar,
    description_en: d.description_en || null,
    description_ar: d.description_ar || null,
    body_en: d.body_en || null,
    body_ar: d.body_ar || null,
    faq_en: faqEn,
    faq_ar: faqAr,
    needs_review: d.needs_review,
    reviewed_at: reviewedAt,
    reviewed_by: reviewedAt ? (prev?.reviewed_by ?? null) : null,
    published,
    published_at: published ? (prev?.published_at ?? new Date().toISOString()) : (prev?.published_at ?? null),
    updated_at: new Date().toISOString(),
  };
  let target = id;
  try {
    if (prev) await db.update("articles", eq("id", id), row);
    else target = (await db.insert<{ id: string }>("articles", row, true))[0].id;
  } catch (e) {
    if (e instanceof SupabaseError && (e.status === 409 || e.message.includes("23505"))) redirect(`${back}?err=slug`);
    if (e instanceof SupabaseError && e.message.includes("articles_review_before_publish")) redirect(`${back}?err=review`);
    throw e;
  }
  await logEvent(prev ? "article_update" : "article_create", { actor: s.u, target, meta: { published } });
  // Public pages read articles through a cached select: refresh /news, the home page and the sitemap now.
  revalidateTag(ARTICLES_TAG);
  // IndexNow: the new URL when live, and the old one when it was unpublished or renamed (so it is recrawled as gone).
  const changedUrls = [
    ...(published ? [`/news/${d.slug}`] : []),
    ...(prev?.published && (!published || prev.slug !== d.slug) ? [`/news/${prev.slug}`] : []),
  ];
  if (changedUrls.length) await pingIndexNow(changedUrls);
  redirect(`/admin/articles/${target}?${blocked ? "err=review" : "ok=saved"}`);
}

/** Records that the owner reviewed a ⚠️ article (who clicked, and when). */
export async function recordReview(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!isUuid(id) || form.get("confirm") !== "on") redirect(`/admin/articles/${isUuid(id) ? id : ""}?err=invalid`);
  await db.update("articles", eq("id", id), { reviewed_at: new Date().toISOString(), reviewed_by: s.u, updated_at: new Date().toISOString() });
  await logEvent("article_reviewed", { actor: s.u, target: id });
  redirect(`/admin/articles/${id}?ok=saved`);
}

export async function deleteArticle(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!isUuid(id) || form.get("confirm") !== "on") redirect(`/admin/articles/${isUuid(id) ? id : ""}?err=invalid`);
  const prev = await getArticle(id);
  await db.remove("articles", eq("id", id));
  await logEvent("article_delete", { actor: s.u, target: id });
  revalidateTag(ARTICLES_TAG);
  if (prev?.published) await pingIndexNow([`/news/${prev.slug}`]);
  redirect("/admin/articles?ok=deleted");
}
