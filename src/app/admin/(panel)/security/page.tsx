import type { Metadata } from "next";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { activeBlocks, recentEvents } from "@/lib/admin/data";
import { flash } from "@/lib/admin/flash";
import { Badge, Card, Flash, NotConfigured, PageHeader, Submit, Table, td, when } from "@/components/admin/ui";
import { cleanUploads, unblock } from "./actions";

export const metadata: Metadata = { title: "Security" };

const tone = (a: string) => (/fail|ban/.test(a) ? "red" : a === "login_ok" ? "green" : "neutral");

export default async function SecurityPage({ searchParams }: { searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const [blocks, events] = await Promise.all([activeBlocks(), recentEvents(100)]);

  return (
    <>
      <PageHeader
        title="Security"
        sub="Admin is UAE-only. Five failed sign-ins in 24 h block the IP for a day; three scanner hits block it for 7 days. Blocked IPs get 404 on every page."
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title={`Active blocks (${blocks.length})`}>
          <p className="mb-3 text-xs text-muted">IPs are stored as salted hashes only, so the list shows the first characters of the hash.</p>
          <Table head={["Since", "IP hash", "Reason", "Expires", ""]} empty={!blocks.length}>
            {blocks.map((b) => (
              <tr key={b.id}>
                <td className={td}>{when(b.created_at)}</td>
                <td className={`${td} font-mono`}>{b.ip_hash.slice(0, 10)}…</td>
                <td className={td}>{b.reason}</td>
                <td className={td}>{b.expires_at ? when(b.expires_at) : "never"}</td>
                <td className={td}>
                  <form action={unblock}>
                    <input type="hidden" name="id" value={b.id} />
                    <Submit variant="secondary">Unblock</Submit>
                  </form>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
        <Card title="Maintenance">
          <p className="mb-4 text-sm text-muted">
            Removes uploaded files that never became part of a lead (the visitor uploaded, then left without sending). Only uploads older than two days are touched.
          </p>
          <form action={cleanUploads}>
            <Submit variant="secondary">Remove orphan uploads</Submit>
          </form>
        </Card>
      </div>
      <div className="mt-6">
        <Card title="Admin activity (latest 100)">
          <Table head={["When", "Action", "User", "Target", "IP hash", "Details"]} empty={!events.length}>
            {events.map((e) => (
              <tr key={e.id}>
                <td className={`${td} whitespace-nowrap`}>{when(e.created_at)}</td>
                <td className={td}>
                  <Badge tone={tone(e.action)}>{e.action}</Badge>
                </td>
                <td className={td}>{e.actor ?? "—"}</td>
                <td className={`${td} font-mono text-xs`}>{e.target ?? ""}</td>
                <td className={`${td} font-mono text-xs`}>{e.ip_hash?.slice(0, 10)}</td>
                <td className={`${td} font-mono text-xs`}>{e.meta ? JSON.stringify(e.meta).slice(0, 120) : ""}</td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </>
  );
}
