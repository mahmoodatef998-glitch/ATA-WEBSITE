import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { listArticles } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { markdownText, wordCount } from "@/lib/markdown";
import { Badge, Flash, NotConfigured, PageHeader, Table, button, day, td } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Articles" };

export default async function ArticlesPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const rows = await listArticles();
  return (
    <>
      <PageHeader
        title="Articles"
        sub="Each article is an EN/AR pair. Plan topics in docs/content-calendar.md; ⚠️ topics need the owner's review before publishing."
        actions={
          <Link className={button()} href="/admin/articles/new">
            New article
          </Link>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <Table head={["Title", "Words EN / AR", "Review", "Status", "Updated"]} empty={!rows.length}>
        {rows.map((a) => (
          <tr key={a.id} className="hover:bg-surface">
            <td className={td}>
              <Link className="font-medium text-primary hover:underline" href={`/admin/articles/${a.id}`}>
                {a.title_en}
              </Link>
              <span className="block text-xs text-muted" dir="rtl">
                {a.title_ar}
              </span>
            </td>
            <td className={`${td} tabular-nums`}>
              {wordCount(markdownText(a.body_en ?? ""))} / {wordCount(markdownText(a.body_ar ?? ""))}
            </td>
            <td className={td}>{a.needs_review ? a.reviewed_at ? <Badge tone="green">reviewed</Badge> : <Badge tone="amber">⚠️ needs owner</Badge> : "—"}</td>
            <td className={td}>{a.published ? <Badge tone="green">published {day(a.published_at)}</Badge> : <Badge>draft</Badge>}</td>
            <td className={td}>{day(a.updated_at)}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
