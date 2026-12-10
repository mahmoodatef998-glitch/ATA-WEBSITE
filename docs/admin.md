# Admin and operations

## Data flow
1. Browser asks `/api/uploads/sign` for a signed upload URL (rate-limited), then PUTs the file straight to the
   private `lead-files` bucket (`pending/YYYY-MM-DD/<uuid>.<ext>`). This avoids Vercel's 4.5 MB body limit.
2. Browser posts the form to `/api/leads`: rate limit → zod → honeypot / time check (bots get a fake success) →
   Turnstile (if configured) → each file is downloaded, magic-byte sniffed and hashed; mismatches are deleted.
3. Lead + files are written with the service-role key. Email (Resend) lists file names and links to
   `${ADMIN_BASE_URL}/admin/leads/<id>`. Files are opened from the admin only, via 10-minute signed URLs.
4. WhatsApp/call clicks are logged by `/api/track` (sendBeacon) into `whatsapp_clicks` / `call_clicks` with UTM.

## Supabase setup (new project)
1. Run `supabase/migrations/0001_init.sql`, then `0002_admin.sql` (admin columns, price-list SKU key,
   `project-images` bucket).
2. Authentication: disable "Allow new users to sign up". The admin does not use Supabase Auth, so no users
   are needed.
3. Enable pg_cron and schedule the two prune jobs listed at the end of `0001_init.sql`.
4. Run the Security Advisor; it should report no tables without RLS.
5. Put `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` in Vercel env (server-only).

## Vercel
- Env vars: see `.env.example`. Production only for secrets.
- Enable Firewall; keep Attack Challenge Mode ready to toggle.
- Preview deployments are `Disallow: /` in robots.txt.

## Admin (`/admin`)
### Access
- **UAE only:** `x-vercel-ip-country` must be `AE`, or every `/admin` URL returns a plain 404. This is checked in
  middleware and again inside every server action and route handler, because actions are POST endpoints.
- **Sign-in:** one account from env: `ADMIN_USER` + `ADMIN_PASSWORD_HASH` (bcrypt). The session is an
  HMAC-signed, httpOnly, `Secure`, `SameSite=Strict` cookie (`__Host-ata_admin`), valid for 12 h.
- **Auto-ban:** the 5th failed sign-in from one IP within 24 h adds the IP hash to `blocked_ips` for 1 day.
  A banned IP gets 404 on the whole site, including the correct password.
- `noindex` (header + meta), `Disallow: /admin` in robots.txt, not in the sitemap, `Cache-Control: no-store`.
- Every sign-in, ban, lead view, file download, import, export and edit is written to `admin_events`
  (Security screen). Passwords are never logged.

### Set up or change the password
```bash
npm run admin:hash
```
It asks for the password twice (not echoed) and prints `ADMIN_PASSWORD_HASH` and a new
`ADMIN_SESSION_SECRET`. Paste both into Vercel → Settings → Environment Variables (Production), then redeploy.
In `.env.local`, use the escaped line it prints (Next expands `$`). A new `ADMIN_SESSION_SECRET` signs everyone out.

### Unblock an IP
Use **Security → Active blocks → Unblock**. If you are the one locked out, from another connection or in the
Supabase SQL editor:
```sql
delete from public.blocked_ips where reason = 'admin_login_failed' and created_at > now() - interval '1 day';
```
Blocks are cached for up to 60 s per server instance (`BLOCKLIST_TTL_MS`).

### Screens
| Screen | What it does |
|---|---|
| Dashboard | New leads to answer, 7-day leads/clicks vs the week before, leads per day, lead sources, latest leads |
| Leads | Status tabs (new → contacted → quoted → won/lost, spam), search, form/date filters; detail with files (10-min signed links), status/assignee/notes, attribution |
| Clicks | WhatsApp and call clicks for 7/30/90 days: per day, top pages, button, source |
| Projects | Draft/publish, EN/AR write-up (Markdown + preview), images (signed upload, magic-byte check, cover/remove). "Client named" stays off until there is written approval |
| Articles | EN/AR pair: title/description counters (45–62 / 130–158), Markdown with preview and word count (≥ 600), FAQ (3–7 Q/A). ⚠️ articles cannot be published until **Record review** is clicked; any later text change needs a new review |
| Price list | CSV/XLSX import (check-only first), matched by SKU; edit, delete, CSV export. Never rendered on the public site |
| SEO | Latest Search Console snapshot (daily pull, or a Queries CSV import): quick wins (positions 4–15, ≥ 20 impressions), gaps (no matching page), top 40 queries with change vs a snapshot ≥ 7 days older |
| Content plan | The 12-topic calendar with status (live, scheduled, ⚠️ awaiting review, todo), what to write next, gaps and quick wins. Same content as the Monday email |
| Report | 7 or 14 days vs the period before: search impressions/clicks/CTR/position, top 40 queries, leads by source/form/language/page, WhatsApp and call clicks. Emailed every other Monday; print or save as PDF |
| Security | Active blocks (unblock), audit log, "Remove orphan uploads" (lead files never attached to a lead, > 2 days old) |

### Price list import format
First row = headers. Recognised (any order, case-insensitive): `SKU` (or Item code, Part no), `Description`
(required), `Brand`, `Unit`, `Cost`, `Price` (or Selling price, Unit price), `Currency` (default AED),
`Valid until` (YYYY-MM-DD, DD/MM/YYYY or an Excel date), `Notes`. Rows with errors are skipped and listed with
their row number. Max 4 MB per file; save `.xls` as `.xlsx` first.

### Tests
- `npm test`: unit tests (session signing, query escaping, CSV/XLSX, price parsing, GSC, Markdown XSS, growth loop).
- `npm run check:admin` (after `npm run build`): starts the built site against an in-memory fake Supabase
  and checks the geo-lock, session gate, auto-ban, login/logout, the CRUD flows and the cron jobs (with fake
  Google and Resend endpoints). Runs in CI.

### Later phases
- Quotations / PDF: not built yet.
- Growth loop (daily Search Console pull, weekly routine, biweekly report): see docs/growth.md.

## Security checklist
- CSP with per-request nonce (`src/lib/security/csp.ts`, set in middleware), HSTS, X-Frame-Options DENY,
  Referrer-Policy, Permissions-Policy (`next.config.ts`).
- Probe paths (`/wp-admin`, `/.env`, …) → 404; 3 hits/day → 7-day ban of the IP hash.
- Rate limits per IP hash (DB RPC `rate_limit_hit`, in-memory fallback).
- Uploads: extension + declared MIME allow-list, then magic bytes on the server; 20 MB, 5 files.
