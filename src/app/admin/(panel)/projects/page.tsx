import type { Metadata } from "next";
import Link from "next/link";
import { storage, supabaseConfigured } from "@/lib/supabase/rest";
import { IMAGE_BUCKET, listProjects } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { Badge, Flash, NotConfigured, PageHeader, Table, button, day, td } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const rows = await listProjects();
  return (
    <>
      <PageHeader
        title="Projects"
        sub="Real, completed work only. Name a client only with their written approval."
        actions={
          <Link className={button()} href="/admin/projects/new">
            New project
          </Link>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <Table head={["", "Title", "Where", "Sector", "Client named", "Status", "Updated"]} empty={!rows.length}>
        {rows.map((p) => (
          <tr key={p.id} className="hover:bg-surface">
            <td className={td}>
              {p.images?.[0] ? (
                // eslint-disable-next-line @next/next/no-img-element -- admin thumbnail from Storage
                <img src={storage.publicUrl(IMAGE_BUCKET, p.images[0])} alt="" width={64} height={48} className="h-12 w-16 rounded object-cover" />
              ) : (
                <span className="block h-12 w-16 rounded bg-surface" />
              )}
            </td>
            <td className={td}>
              <Link className="font-medium text-primary hover:underline" href={`/admin/projects/${p.id}`}>
                {p.title_en}
              </Link>
              <span className="block text-xs text-muted" dir="rtl">
                {p.title_ar}
              </span>
            </td>
            <td className={td}>{[p.city, p.emirate].filter(Boolean).join(", ") || "—"}</td>
            <td className={td}>{p.sector ?? "—"}</td>
            <td className={td}>{p.client_named ? <Badge tone="amber">yes</Badge> : "no"}</td>
            <td className={td}>{p.published ? <Badge tone="green">published</Badge> : <Badge>draft</Badge>}</td>
            <td className={td}>{day(p.updated_at)}</td>
          </tr>
        ))}
      </Table>
    </>
  );
}
