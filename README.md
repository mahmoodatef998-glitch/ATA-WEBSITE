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
| `npm run check:seo` | title/description lengths, uniqueness, ≥600 words + 3–7 FAQs on hubs/children |
| `npm run check:links` | crawl a running build (`BASE_URL`) for status, redirects, canonicals, noindex, H1 |
| `npm run check:launch` | lists owner inputs still pending (launch gate) |

Rules for contributors (and Claude): [CLAUDE.md](CLAUDE.md). More: [docs/seo.md](docs/seo.md),
[docs/admin.md](docs/admin.md), [docs/content-calendar.md](docs/content-calendar.md),
[docs/owner-inputs.md](docs/owner-inputs.md). Database: [supabase/migrations](supabase/migrations).
