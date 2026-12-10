# ATA website

Bilingual (EN/AR, full RTL) site for ATA (AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS FZC):
switchgear, control panels and cables in the UAE. Next.js 15 (App Router) · React 19 · TypeScript ·
Tailwind v4 · next-intl · Supabase (REST) · Resend.

```bash
npm install
cp .env.example .env.local   # fill in what you have; forms work locally without Supabase (leads are logged, not stored)
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run typecheck` / `lint` / `test` | tsc, eslint, vitest (cable calc, schemas, upload sniffing) |
| `npm run check:seo` | title/description lengths, uniqueness, ≥600 words + 3–7 FAQs on hubs/children and articles (scheduled ones too) |
| `npm run check:links` | crawl a running build (`BASE_URL`) for status, redirects, canonicals, noindex, H1 |
| `npm run check:admin` | admin e2e against a fake Supabase (geo-lock, auto-ban, CRUD, article publishing, cron jobs with fake Google/Resend) |
| `npm run check:a11y` | axe (WCAG 2.1 AA) on key pages of a running build, EN/AR, light/dark |
| `npm run check:lighthouse` | Lighthouse CI, mobile budgets in `lighthouserc.json` (needs a build on port 3100) |
| `npm run indexnow` | announce every sitemap URL to IndexNow (launch; needs `INDEXNOW_KEY`) |
| `npm run check:launch` | lists owner inputs still pending (launch gate) |

Rules for contributors (and Claude): [CLAUDE.md](CLAUDE.md). More: [docs/seo.md](docs/seo.md),
[docs/admin.md](docs/admin.md), [docs/content-calendar.md](docs/content-calendar.md),
[docs/owner-inputs.md](docs/owner-inputs.md), [docs/launch.md](docs/launch.md), [docs/growth.md](docs/growth.md). Database: [supabase/migrations](supabase/migrations).
