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
1. Run `supabase/migrations/0001_init.sql`.
2. Authentication: disable "Allow new users to sign up". Invite admins only.
3. Enable pg_cron and schedule the two prune jobs listed at the end of the migration.
4. Run the Security Advisor; it should report no tables without RLS.
5. Put `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY` in Vercel env (server-only).

## Vercel
- Env vars: see `.env.example`. Production only for secrets.
- Enable Firewall; keep Attack Challenge Mode ready to toggle.
- Preview deployments are `Disallow: /` in robots.txt.

## Admin (phase 5, not built yet)
- `/admin` is already UAE-only (404 elsewhere) in middleware.
- To build: Supabase Auth login (email + password + TOTP), auto-ban after 5 failed logins
  (`admin_events.login_fail` → `blocked_ips`), lead list/status/assignee, signed-URL file viewer,
  click stats, projects/articles CMS, price list (never rendered publicly), SEO snapshots.

## Security checklist
- CSP with per-request nonce (`src/lib/security/csp.ts`, set in middleware), HSTS, X-Frame-Options DENY,
  Referrer-Policy, Permissions-Policy (`next.config.ts`).
- Probe paths (`/wp-admin`, `/.env`, …) → 404; 3 hits/day → 7-day ban of the IP hash.
- Rate limits per IP hash (DB RPC `rate_limit_hit`, in-memory fallback).
- Uploads: extension + declared MIME allow-list, then magic bytes on the server; 20 MB, 5 files.
