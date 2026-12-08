import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { clicksSince } from "@/lib/admin/data";
import { countBy, leadSource, perDay } from "@/lib/admin/report";
import { Card, NotConfigured, PageHeader, Stat } from "@/components/admin/ui";
import { Bars, DayStrip } from "@/components/admin/Bars";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Clicks" };

const RANGES = [7, 30, 90] as const;

export default async function ClicksPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const { days: raw } = await searchParams;
  const days = RANGES.find((d) => String(d) === raw) ?? 30;
  const { whatsapp, call } = await clicksSince(new Date(Date.now() - days * 864e5).toISOString());
  const all = [...whatsapp.map((c) => ({ ...c, type: "WhatsApp" })), ...call.map((c) => ({ ...c, type: "Call" }))];

  return (
    <>
      <PageHeader
        title="WhatsApp and call clicks"
        sub="Logged before the visitor leaves for WhatsApp or the dialer. A click is intent, not a conversation."
        actions={RANGES.map((d) => (
          <Link key={d} href={`/admin/clicks?days=${d}`} className={cn("rounded-full border px-3 py-1 text-sm", d === days ? "border-brand-500 bg-brand-100 text-brand-900" : "border-border bg-elevated")}>
            {d} days
          </Link>
        ))}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="WhatsApp" value={whatsapp.length} />
        <Stat label="Call" value={call.length} />
        <Stat label="Arabic pages" value={all.filter((c) => c.locale === "ar").length} hint="share of all clicks from /ar pages" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="WhatsApp per day">
          <DayStrip label="WhatsApp clicks per day" days={perDay(whatsapp.map((c) => c.created_at), Math.min(days, 30))} />
        </Card>
        <Card title="Calls per day">
          <DayStrip label="Call clicks per day" days={perDay(call.map((c) => c.created_at), Math.min(days, 30))} />
        </Card>
        <Card title="Top pages">
          <Bars rows={countBy(all, (c) => `${c.locale ?? "?"} ${c.page}`).slice(0, 15)} />
        </Card>
        <Card title="Button (label) and type">
          <Bars rows={countBy(all, (c) => `${c.type} · ${c.label || "unlabelled"}`).slice(0, 15)} />
        </Card>
        <Card title="Traffic source">
          <Bars rows={countBy(all, (c) => leadSource(c.utm, null)).slice(0, 10)} />
        </Card>
      </div>
    </>
  );
}
