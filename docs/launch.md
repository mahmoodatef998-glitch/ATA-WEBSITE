# Launch runbook

Order matters: domain → env → deploy → search engines → GBP → analytics → checks.
Owner inputs still open: `npm run check:launch`. CI must be green (it includes Lighthouse and axe).

## 0. New domain (ataswg.com is closed)
The domain lives in one place. Once the new one is bought (`new-domain.com` below):
1. Vercel → Domains: add `www.new-domain.com` and `new-domain.com`, one redirecting (308) to the other.
2. Vercel → Environment Variables (Production): `NEXT_PUBLIC_SITE_URL=https://www.new-domain.com`. The email
   addresses on the site (`info@`, `sales@`), the lead-email sender (`web@`), canonical URLs, sitemap, JSON-LD,
   llms.txt and the legal pages all follow it (`DOMAIN` in `src/lib/site.ts`).
3. Create the `info@` and `sales@` mailboxes on the new domain (and `web@` as the Resend sender, or set `LEADS_EMAIL_FROM`).
4. Change the fallback in `src/lib/site.ts` and `NEXT_PUBLIC_SITE_URL` in `.github/workflows/ci.yml` to the new host,
   then rebuild the datasheets: `NEXT_PUBLIC_SITE_URL=https://www.new-domain.com npm run datasheets`, commit, push.
5. Search Console, Bing Webmaster Tools and the Google Business Profile website link: use the new domain (§3, §5).

## 1. Vercel project and domain
- New Vercel project from this repo (separate from the sister site). Production branch: `main`.
- Domains: add `www.ataswg.com` and `ataswg.com`. Make one primary and set the other to **redirect (308)** to it
  in Vercel → Domains. `[OWNER]` picks www or apex; `NEXT_PUBLIC_SITE_URL` must be the same host.
- DNS at the registrar: use the exact records Vercel shows for each domain (apex A record, www CNAME).
- The production `*.vercel.app` URL is served with `X-Robots-Tag: noindex` (middleware); previews are
  `Disallow: /` in robots.txt. Only the canonical host can be indexed.

## 2. Environment (Vercel → Settings → Environment Variables, Production)
Everything in `.env.example`. Launch-specific:

| Variable | Notes |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.ataswg.com` (or the apex), no trailing slash |
| `NEXT_PUBLIC_GA4_ID` | `G-…`. Empty = no GA4 and no cookie banner |
| `INDEXNOW_KEY` | `openssl rand -hex 16`. Served at `/<key>.txt` |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Only if not verifying by DNS |
| `CRON_SECRET` | `openssl rand -hex 24`. Without it the daily and weekly jobs refuse to run |
| `GSC_CLIENT_EMAIL`, `GSC_PRIVATE_KEY`, `GSC_PROPERTY` | Search Console service account (docs/growth.md §1) |
| `REPORT_EMAIL_TO` | Who gets the Monday routine and the biweekly report. Defaults to `LEADS_EMAIL_TO` |

`NEXT_PUBLIC_*` values are baked in at build time: redeploy after changing them.

## 3. Google Search Console
1. Add a **Domain property** for `ataswg.com` and verify with the DNS TXT record (covers www, apex, http, https).
2. Sitemaps → submit `https://www.ataswg.com/sitemap.xml` (all pages in EN and AR, plus published DB articles).
3. URL Inspection → Request indexing: `/en`, `/ar`, `/en/switchgear`, `/ar/switchgear`, `/en/cables`,
   `/ar/cables`, `/en/request-quote`, `/en/news`.
4. Settings → Users: add the owner as Owner, and the service account (`GSC_CLIENT_EMAIL`) with **Restricted**
   permission for the daily pull (docs/growth.md).

## 4. Bing Webmaster Tools and IndexNow
1. Import the site from Search Console (fastest), or add it and verify with `BING_SITE_VERIFICATION`.
2. Submit the sitemap.
3. IndexNow: deploy with `INDEXNOW_KEY`, check `https://www.ataswg.com/<key>.txt` returns the key, then run once:
   `INDEXNOW_KEY=<key> NEXT_PUBLIC_SITE_URL=https://www.ataswg.com npm run indexnow` (add `-- --dry` to preview).
   After that, publishing, renaming or unpublishing an article in `/admin` pings IndexNow on its own (production only).

## 5. Google Business Profile
- Full set-up pack (categories, description EN/AR, services, products, posts, reviews): `docs/gbp-and-ai.md`.
- Name, address and phone exactly as in `src/lib/site.ts` (same NAP everywhere). Hours: Monday to Saturday, 8 am to 8 pm.
- Website: `https://<canonical host>/en?utm_source=google&utm_medium=organic&utm_campaign=gbp` (leads from the
  profile then show up with that UTM in `/admin`).
- Describe the business with the default wording: design, supply and integration of switchgear and control panels;
  supply of cables. No "manufacturer", stock, delivery-time or authorised-dealer claims.
- After verification, paste the profile's share link into `site.gbpUrl`. That adds the contact-page card, the footer
  link and `hasMap`/`sameAs` in the Organization JSON-LD, and resolves the `gbp` launch item.

## 6. Analytics
**GA4** (`[OWNER]` property or access):
1. Create the property: time zone Asia/Dubai, currency AED. Web stream for the canonical host.
2. Enhanced measurement: keep page views, scrolls and outbound clicks; turn **form interactions off** (the site sends
   its own lead event). Google signals: off. Data retention: 14 months.
3. Put the `G-…` ID in `NEXT_PUBLIC_GA4_ID` and redeploy.
4. Admin → Events → mark as **key events**:
   - `generate_lead`, with `form_type` = `rfq` | `contact` | `generator` | `calculator`
   - `contact_click`, with `method` = `whatsapp` | `call` and `label` = the button's placement
5. Register `form_type`, `method` and `label` as event-scoped custom dimensions.

How consent works: nothing from Google loads until the visitor presses "Accept analytics". Consent Mode v2 then
grants analytics storage only (ads storage, ad user data and personalisation stay denied). "Reject" or "Cookie
settings" → "Reject" deletes the `_ga` cookies. The privacy notice describes this.

**Vercel Analytics**: Project → Analytics → Enable. It is cookieless (no banner needed). The site strips query strings from
what it sends, except utm_source / utm_medium / utm_campaign.

## 7. Security
Vercel Firewall on, Attack Challenge Mode ready to toggle (see `docs/admin.md`).

## 8. Launch-day checks
- [ ] `curl -sI https://ataswg.com` → 308 to the canonical host
- [ ] `curl -sI https://<project>.vercel.app/en | grep -i x-robots` → `noindex, nofollow`
- [ ] `/robots.txt` lists the sitemap; `/sitemap.xml` has every page in both locales
- [ ] `/contact-us`, `/blog`, `/ar/rfq` → 308 to the live pages (`src/lib/redirects.ts`)
- [ ] Rich Results Test: `/en` (Organization), `/en/switchgear/mdb` (Breadcrumb, FAQ), one `/en/news/…` (Article)
- [ ] PageSpeed Insights, mobile: `/en`, `/ar`, one child page, the calculator: Performance ≥ 90
- [ ] Send a test RFQ in EN and in AR → lead in `/admin` + email; a WhatsApp click shows in `/admin`
- [ ] Banner: Reject → no `_ga` cookie; Accept → visit shows in GA4 Realtime
- [ ] GSC: sitemap status "Success"; no "Excluded by noindex" on public pages
- [ ] Vercel → Cron Jobs lists `/api/cron/daily` and `/api/cron/weekly`; run the daily one once ("Run") and
      check `/admin/seo` shows "daily pull" (or, before GSC has data, `admin_events` has `cron_daily`)
- [ ] Migration `0003_growth.sql` applied in Supabase (tables `seo_daily`, `seo_runs`, `report_log`)

## 9. If an older site lived on ataswg.com
Before the DNS switch, export its URLs (old sitemap or GSC → Pages) and map each one to a live page in
`ALIASES` (`src/lib/redirects.ts`). `npm test` fails if a target is not a live route.

## Quality gates (CI)
- `lighthouserc.json`, mobile, 3 runs and the median, on 8 key pages in EN and AR: Performance ≥ 90,
  Accessibility ≥ 95, Best Practices ≥ 95, SEO 100, LCP ≤ 2.0 s, CLS ≤ 0.05.
  Reports are uploaded as the `lighthouse` artifact.
- `npm run check:a11y`: axe (WCAG 2.1 A/AA), 10 pages × EN/AR × light/dark.
- Locally: `npm run build && npx next start -p 3100`, then `BASE_URL=http://localhost:3100 npm run check:a11y`
  and `npm run check:lighthouse` (set `CHROME_PATH` if Chrome is not installed system-wide).
