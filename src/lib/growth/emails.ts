/** HTML for the Monday routine email and the biweekly report email. Plain tables, inline styles. */
import { articlePath } from "@/content/articles";
import { change } from "@/lib/admin/report";
import { esc } from "@/lib/notify/email";
import { SITE_URL } from "@/lib/site";
import type { Routine } from "./plan";
import type { Report } from "./report";

const admin = (path: string) => `${process.env.ADMIN_BASE_URL ?? SITE_URL}${path}`;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
const h2 = (t: string) => `<h2 style="margin:24px 0 8px;font-size:16px;color:#0B2545">${esc(t)}</h2>`;
const p = (t: string) => `<p style="margin:4px 0;color:#334155">${t}</p>`;
const muted = (t: string) => `<p style="margin:4px 0;color:#64748b;font-size:13px">${t}</p>`;
const link = (href: string, label: string) => `<a href="${esc(href)}" style="color:#1d4ed8">${esc(label)}</a>`;

function table(head: string[], rows: (string | number)[][]): string {
  if (!rows.length) return muted("Nothing yet.");
  const th = head.map((h) => `<th style="text-align:left;padding:6px 8px;border-bottom:1px solid #cbd5e1;font-size:12px;color:#475569">${esc(h)}</th>`).join("");
  const tr = rows
    .map((r) => `<tr>${r.map((c) => `<td style="padding:6px 8px;border-bottom:1px solid #e2e8f0;font-size:13px;vertical-align:top">${typeof c === "number" ? c : c}</td>`).join("")}</tr>`)
    .join("");
  return `<table cellspacing="0" style="border-collapse:collapse;width:100%">${`<tr>${th}</tr>`}${tr}</table>`;
}

const wrap = (title: string, body: string) =>
  `<div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:680px;color:#0f172a"><h1 style="font-size:20px;color:#0B2545;margin:0 0 4px">${esc(title)}</h1>${body}</div>`;

/** "▲ 2.3" when the position improved (went down), "▼" when it dropped. */
function move(before: number | undefined, now: number): string {
  if (before === undefined) return `<span style="color:#64748b">new</span>`;
  const d = Math.round((before - now) * 10) / 10;
  if (d === 0) return "—";
  return d > 0 ? `<span style="color:#15803d">▲ ${d}</span>` : `<span style="color:#b91c1c">▼ ${-d}</span>`;
}

export function routineEmail(r: Routine) {
  const live = (slug: string) => `${SITE_URL}/en${articlePath(slug)}`;
  const parts: string[] = [];
  parts.push(muted(`Week of ${r.today} to ${r.weekEnd}. One EN + AR article a week; ideas come from the Search Console snapshot${r.snapshotDate ? ` of ${r.snapshotDate}` : " (none yet)"}.`));

  parts.push(h2("Going live this week"));
  parts.push(
    r.thisWeek.length
      ? table(["Date", "Article"], r.thisWeek.map((a) => [a.published, link(live(a.slug), a.content.en.navLabel)]))
      : p("No article is scheduled for this week."),
  );
  if (r.runwayEnds) {
    const n = r.next[0];
    parts.push(p(`<strong>Nothing is scheduled after ${esc(r.weekEnd)}.</strong> ${n ? `Write #${n.item.n} next: ${esc(n.item.topic)}.` : "Add topics to the calendar."}`));
  }
  if (r.upcoming.length) parts.push(table(["Scheduled", "Article"], r.upcoming.map((u) => [u.date ?? "", esc(u.article?.content.en.navLabel ?? u.item.topic)])));

  parts.push(h2("⚠️ Waiting for the owner's review"));
  parts.push(r.awaitingReview.length ? `<ul>${r.awaitingReview.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : p("Nothing waiting."));

  parts.push(h2("Write next"));
  parts.push(
    table(
      ["#", "Topic", "Search demand"],
      r.next.map((n) => [n.item.n, `${esc(n.item.topic)}${n.item.review ? " <em>(owner review)</em>" : ""}`, n.demand ? `${n.demand.impressions} impressions, ${n.demand.queries} queries` : "—"]),
    ),
  );

  parts.push(h2("Gaps: searches with no matching page"));
  parts.push(table(["Query", "Impressions", "Position", "Closest page"], r.gaps.map((g) => [esc(g.query), g.impressions, g.position.toFixed(1), esc(g.match?.page.path ?? "none")])));
  parts.push(h2("Quick wins: positions 4–15"));
  parts.push(
    table(["Query", "Page", "Impressions", "Position"], r.quickWins.map((q) => [esc(q.query), esc(q.page || "—"), q.impressions, q.position.toFixed(1)])),
  );
  parts.push(muted(`Quick wins: improve the page's title, intro, FAQ and internal links before writing anything new. Full list: ${link(admin("/admin/plan"), "Content plan")}.`));

  return {
    subject: `Weekly content routine · ${r.today}${r.thisWeek.length ? ` · live: ${r.thisWeek[0].content.en.navLabel}` : ""}`,
    html: wrap("Weekly content routine", parts.join("")),
  };
}

export function reportEmail(r: Report) {
  const parts: string[] = [];
  parts.push(muted(`${r.period.start} to ${r.period.end} (${r.days} days), compared with the ${r.days} days before.`));

  parts.push(h2("Search (Google Search Console)"));
  if (r.search) {
    const { now, before, current } = r.search;
    parts.push(muted(`Search data ${current.start} to ${current.end} (Search Console lags 2–3 days).`));
    parts.push(
      table(
        ["", "Now", "Before", "Change"],
        [
          ["Impressions", now.impressions, before.impressions, change(now.impressions, before.impressions)],
          ["Clicks", now.clicks, before.clicks, change(now.clicks, before.clicks)],
          ["CTR", pct(now.ctr), pct(before.ctr), `${((now.ctr - before.ctr) * 100).toFixed(1)} pts`],
          ["Avg. position", now.position, before.position, move(before.position || undefined, now.position)],
        ],
      ),
    );
  } else parts.push(p("No Search Console data yet."));

  parts.push(h2("Leads"));
  parts.push(
    table(
      ["", "Now", "Before", "Change"],
      [
        ["Leads", r.leads.now, r.leads.before, change(r.leads.now, r.leads.before)],
        ["WhatsApp clicks", r.clicks.whatsapp.now, r.clicks.whatsapp.before, change(r.clicks.whatsapp.now, r.clicks.whatsapp.before)],
        ["Call clicks", r.clicks.call.now, r.clicks.call.before, change(r.clicks.call.now, r.clicks.call.before)],
      ],
    ),
  );
  parts.push(h2("Leads by source"));
  parts.push(table(["Source", "Leads"], r.leads.bySource.map(([k, v]) => [esc(k), v])));
  parts.push(h2("Leads by form"));
  parts.push(table(["Form", "Leads"], r.leads.byForm.map(([k, v]) => [esc(k), v])));

  if (r.snapshot) {
    parts.push(h2(`Top 40 queries (snapshot ${r.snapshot.date}${r.snapshot.compareDate ? ` vs ${r.snapshot.compareDate}` : ""})`));
    parts.push(
      table(
        ["Query", "Clicks", "Impr.", "Pos.", "Move"],
        r.snapshot.top.map((q) => [esc(q.query), q.clicks, q.impressions, q.position.toFixed(1), move(q.before?.position, q.position)]),
      ),
    );
    parts.push(h2("Quick wins and gaps"));
    parts.push(
      p(
        `${r.snapshot.quickWins.length} quick wins (positions 4–15) and ${r.snapshot.gaps.length} gaps (no matching page). ${link(admin("/admin/plan"), "Open the content plan")}.`,
      ),
    );
  }
  parts.push(muted(`Full report: ${link(admin(`/admin/report?days=${r.days}`), "admin → Report")}. No prices or personal data are included in this email.`));

  return {
    subject: `ATA website report · ${r.period.start} to ${r.period.end} · ${r.leads.now} leads${r.search ? ` · ${r.search.now.clicks} search clicks` : ""}`,
    html: wrap(`Website report: ${r.days} days`, parts.join("")),
  };
}
