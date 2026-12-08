import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { getArticle } from "@/lib/admin/content";
import { faqToText } from "@/lib/admin/faq";
import { flash } from "@/lib/admin/flash";
import { isUuid } from "@/lib/admin/query";
import { Card, Field, Flash, NotConfigured, PageHeader, Submit, input, when } from "@/components/admin/ui";
import { CountedInput, MarkdownField } from "@/components/admin/fields";
import { deleteArticle, recordReview, saveArticle } from "../actions";

export const metadata: Metadata = { title: "Article" };

const FAQ_HINT = "3–7 pairs. Write each as\nQ: question\nA: answer\n(blank line between pairs).";

export default async function ArticleEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const { id } = await params;
  const isNew = id === "new";
  if (!isNew && !isUuid(id)) notFound();
  const a = isNew ? null : await getArticle(id);
  if (!isNew && !a) notFound();
  const sp = await searchParams;

  return (
    <>
      <PageHeader
        title={a ? a.title_en : "New article"}
        sub="Write both languages fresh (no machine-translated copy). One H1 comes from the title, so start sections at ##."
        actions={
          <Link className="text-sm font-semibold text-primary hover:underline" href="/admin/articles">
            Back to articles
          </Link>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <div className="grid gap-6 xl:grid-cols-3">
        <form action={saveArticle} className="space-y-6 xl:col-span-2">
          {a && <input type="hidden" name="id" value={a.id} />}
          <Card title="Search snippet">
            <div className="grid gap-4 md:grid-cols-2">
              <CountedInput name="title_en" label="Title (English)" defaultValue={a?.title_en} min={45} max={62} suffix=" | ATA" required />
              <CountedInput name="title_ar" label="Title (Arabic)" defaultValue={a?.title_ar} min={45} max={62} suffix=" | ATA" dir="rtl" required />
              <CountedInput name="description_en" label="Description (English)" defaultValue={a?.description_en} min={130} max={158} multiline />
              <CountedInput name="description_ar" label="Description (Arabic)" defaultValue={a?.description_ar} min={130} max={158} dir="rtl" multiline />
              <Field label="Slug" hint="Same slug for both languages, e.g. mdb-vs-smdb">
                <input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={90} defaultValue={a?.slug} className={input} />
              </Field>
            </div>
          </Card>
          <Card title="Body">
            <div className="space-y-6">
              <MarkdownField name="body_en" label="English (Markdown)" defaultValue={a?.body_en} minWords={600} />
              <MarkdownField name="body_ar" label="Arabic (Markdown)" defaultValue={a?.body_ar} dir="rtl" minWords={600} />
            </div>
          </Card>
          <Card title="FAQ">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="English" hint={FAQ_HINT}>
                <textarea name="faq_en" rows={10} defaultValue={faqToText(a?.faq_en)} className={input} />
              </Field>
              <Field label="Arabic" hint="Same format: Q: / A: (or س: / ج:).">
                <textarea name="faq_ar" rows={10} defaultValue={faqToText(a?.faq_ar)} dir="rtl" className={input} />
              </Field>
            </div>
          </Card>
          <Card title="Publishing">
            <div className="space-y-3 text-sm">
              <label className="flex items-start gap-2">
                <input type="checkbox" name="needs_review" defaultChecked={a?.needs_review} className="mt-1" />
                <span>⚠️ Regulatory or tariff content (DEWA/SEWA/FEWA/ADDC rules, tariffs, approvals): needs the owner&apos;s review before publishing.</span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="published" defaultChecked={a?.published} className="mt-1" />
                <span>Published</span>
              </label>
            </div>
            <div className="mt-4">
              <Submit>{a ? "Save" : "Create article"}</Submit>
            </div>
          </Card>
        </form>

        <div className="space-y-6">
          {a?.needs_review && (
            <Card title="Owner review">
              {a.reviewed_at ? (
                <p className="text-sm">
                  Reviewed by <strong>{a.reviewed_by}</strong> on {when(a.reviewed_at)}.
                </p>
              ) : (
                <form action={recordReview} className="space-y-3 text-sm">
                  <input type="hidden" name="id" value={a.id} />
                  <label className="flex items-start gap-2">
                    <input type="checkbox" name="confirm" required className="mt-1" />
                    <span>The owner has read both language versions and approved the facts in them.</span>
                  </label>
                  <Submit variant="secondary">Record review</Submit>
                </form>
              )}
            </Card>
          )}
          {a && (
            <Card title="Delete">
              <form action={deleteArticle} className="space-y-3 text-sm">
                <input type="hidden" name="id" value={a.id} />
                <label className="flex items-start gap-2">
                  <input type="checkbox" name="confirm" required className="mt-1" />
                  <span>Delete this article (both languages) permanently.</span>
                </label>
                <Submit variant="danger">Delete article</Submit>
              </form>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
