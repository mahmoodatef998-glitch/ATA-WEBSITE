# Growth loop

Three routines keep the site growing after launch: a **daily Search Console snapshot**, a **weekly
article routine** and a **biweekly report**. Two Vercel Cron jobs (`vercel.json`) run them; the admin
shows the same data at `/admin/seo`, `/admin/plan` and `/admin/report`.

| Job | When (UTC → UAE) | What it does |
| --- | --- | --- |
| `GET /api/cron/daily` | 02:10 → 06:10 every day | Search Console pull, prune snapshots > 90 days, remove orphan uploads, IndexNow ping for articles going live |
| `GET /api/cron/weekly` | 05:20 Monday → 09:20 Monday | Routine email every Monday; report email when ≥ 13 days have passed since the last one (every other Monday) |

Both routes refuse any call without `Authorization: Bearer $CRON_SECRET` (Vercel adds it). Each step runs on
its own, so a failing step does not stop the others; the response is 500 if any step failed, and every run
is logged in `admin_events` (`cron_daily`, `cron_weekly`) with the result of each step.

Run one by hand (e.g. after setting the GSC variables):

```bash
curl -s -H "Authorization: Bearer $CRON_SECRET" https://www.ataswg.com/api/cron/daily
```

## 1. Search Console access (one-time, owner)

1. Google Cloud console → a project for the site → enable **Google Search Console API**.
2. IAM → Service accounts → create one (no roles needed) → Keys → **Add key → JSON**. Keep the file private.
3. Search Console → the `ataswg.com` property → Settings → Users and permissions → **Add user**: the service
   account's email, permission **Restricted** (read-only).
4. Vercel → Environment Variables (Production): `GSC_CLIENT_EMAIL` = `client_email` from the JSON,
   `GSC_PRIVATE_KEY` = `private_key` (paste as-is), `GSC_PROPERTY` = `sc-domain:ataswg.com` for a domain
   property or `https://www.ataswg.com/` for a URL-prefix property. Redeploy.

Until these are set the daily job skips the pull (`"GSC_* not set"`) and the rest still runs. A manual CSV
import on `/admin/seo` still works and uses the same tables.

## 2. Daily snapshot

- **Window**: the 28 days ending 3 days before today (final Search Console data lags 2–3 days).
- **Stored**: one row per query × page in `seo_snapshots` (`taken_on` = today in UAE time; pages as paths,
  e.g. `/ar/cables`; `#fragment` and `?query` variants merged), a row in `seo_runs` (window, row count,
  source `api` or `csv`), and site totals per day for the last 90 days in `seo_daily` (upserted, so late
  revisions overwrite). Re-running a day replaces that day's snapshot.
- **Kept**: 90 days of snapshots; `seo_daily` keeps everything.
- **Views** (`/admin/seo`):
  - *Quick wins*: positions 4–15 with ≥ 20 impressions. Improve the ranking page first: title and intro that
    answer the query, a matching FAQ, links from related pages.
  - *Gaps*: queries with ≥ 20 impressions that no page answers. A page "answers" a query when its title, H1,
    menu label and summary (EN and AR) cover at least 67% of the query's words, weighted by how rare each word
    is on the site (`src/lib/growth/match.ts`; Arabic spelling variants, articles and plurals are normalised).
    Queries a scheduled article or a todo calendar topic would answer are not gaps; they count as that
    topic's *search demand*.
  - *Top 40 queries* with the change against a snapshot at least 7 days older.

## 3. Weekly article routine

- **One EN + AR article a week.** Git articles live in `src/content/articles/` with a `published` date.
  An article with a future date is written, checked (`check:seo`, `npm test`) and merged early; it goes
  live by itself at 00:00 UAE on its date (pages render per request), appears on `/news`, the home page and
  the sitemap, and the daily job pings IndexNow for it.
- **Calendar**: `src/content/articles/calendar.ts` (the data) and `docs/content-calendar.md` (the plan).
  Status comes from the article: live, scheduled, ⚠️ awaiting review (`needsReview` without `reviewedOn`),
  or todo.
- **Re-ranking**: during the first four weeks of search data the calendar order stands; after that, todo
  topics with more search demand move up.
- **Monday email** (and `/admin/plan`): what goes live this week, a warning when nothing is scheduled after
  this week, ⚠️ items waiting for the owner (git drafts and admin articles), the next three topics, the top
  gaps and quick wins.

To add an article: write `src/content/articles/<slug>.ts` (EN + AR, ≥ 600 words each, 3–7 FAQs, ≥ 4 related
links, no prices, no invented figures, standards named only), list it in `index.ts`, set `slug` on its
calendar item, give it the next free Monday as `published`, and run `npm test && npm run check:seo`.
An article may only link to articles that go live on or before its own date (`npm test` checks it).
Regulatory or tariff topics (⚠️) get `needsReview: true` and stay hidden until `reviewedOn` records the
owner's review.

## 4. Biweekly report

Every other Monday, and any time at `/admin/report?days=14` (or `?days=7`):

- **Search**: impressions, clicks, CTR and average position for the latest 14 days of Search Console data vs
  the 14 before (from `seo_daily`).
- **Top 40 queries** from the latest snapshot, with clicks and position against a snapshot ≥ 14 days older.
- **Leads** by source (Google Ads click id, Meta click id, utm_source, else referrer, else direct), by form,
  language and page; WhatsApp and call clicks.
- Counts of quick wins and gaps, with a link to the content plan.

The email carries no prices and no lead names, emails or phone numbers.

## 5. Emails

Sent through Resend (`RESEND_API_KEY`, from `LEADS_EMAIL_FROM`) to `REPORT_EMAIL_TO` (comma-separated;
default `LEADS_EMAIL_TO`). `report_log` has one row per email and period (`unique(kind, period_end)`): the
job claims the row before sending, so a repeated or overlapping run sends nothing; if sending fails the row
is removed and the next run tries again. Without `RESEND_API_KEY` nothing is sent and the row records
`delivery: "skipped"`.

## 6. Tables (migration `0003_growth.sql`)

| Table | Key | Content |
| --- | --- | --- |
| `seo_snapshots` | `(taken_on, query, page)` | Query × page rows of each snapshot (from 0001) |
| `seo_runs` | `taken_on` | Window and source of each snapshot |
| `seo_daily` | `day` | Site totals per day |
| `report_log` | `(kind, period_end)` | Emails sent by the weekly job |

RLS is on with no policies; only the server (service-role key) reads and writes them.

## 7. Tests

- `npm test` (`src/lib/growth/growth.test.ts`): JWT signing, row mapping, pagination, the gap matcher in EN
  and AR, calendar status and re-ranking, go-live dates, report math, cron authorisation.
- `npm run check:admin` (after `npm run build`): runs both cron routes against the fake Supabase, which also
  fakes Google's token and Search Console endpoints (the JWT signature is verified) and Resend: 401 without
  the secret, the snapshot stored and replaced on re-run, pruning, both emails sent once, and a scheduled
  article returning 404 and staying out of the sitemap and `/news` before its date.
