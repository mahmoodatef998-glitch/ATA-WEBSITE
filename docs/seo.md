# SEO system

## Where things live
| Concern | File |
| --- | --- |
| Route registry (sitemap, metadata, gates) | `src/lib/routes.ts` |
| Metadata, hreflang, OG, JSON-LD builders | `src/lib/seo.ts` |
| Company facts (NAP, licence) | `src/lib/site.ts` |
| Hub/child copy + meta | `src/content/switchgear/*`, `src/content/cables/*` |
| Fixed-page meta | `src/content/pages.ts` |
| Fixed-page copy | `src/content/static.ts` |
| Redirects (308, aliases) | `src/lib/redirects.ts` |
| Articles (git) + auto-linking | `src/content/articles/*`, `src/lib/autolink.ts` |
| IndexNow | `src/lib/indexnow.ts`, `npm run indexnow` |

## Rules (enforced by `npm run check:seo`)
- Title 45–62 chars after `fitTitle()` (appends ` | ATA` when it fits). Description 130–158.
- Unique title + description per locale. AR meta in Arabic.
- Hubs and children: ≥600 words per locale, 3–7 FAQs.

## Every page
- `/en/...` and `/ar/...`; hreflang `en`, `ar`, `x-default` → EN; self-canonical.
- JSON-LD: Organization + LocalBusiness (layout), WebSite, WebPage, BreadcrumbList, FAQPage;
  hubs add ItemList of Product (no `offers`, ever); calculator adds WebApplication.
- One H1, answer-first intro, trust strip, FAQ, ≥4 related links, CTA band, sticky mobile action bar.

## Internal linking
- Hub → every child. Child → hub, 3 siblings, 1 tool, RFQ page (via `renderChild`).
- Tools → relevant hub/children + RFQ.

## Other outputs
- `/sitemap.xml` (indexable routes × 2 locales, with alternates), `/robots.txt` (blocks all on preview deployments),
  `/llms.txt`, `/api/og?p=<path>` (share image by registered path, EN title).

## Indexing controls
- Metadata is always rendered in the initial `<head>` (`htmlLimitedBots: /.*/` in `next.config.ts`), so every
  crawler and SEO tool sees title, description, canonical and hreflang without running JavaScript.
- Only the canonical host is indexable: production on any other host (e.g. `*.vercel.app`) sends
  `X-Robots-Tag: noindex, nofollow` (middleware).
- Search Console / Bing ownership meta tags come from `GOOGLE_SITE_VERIFICATION` / `BING_SITE_VERIFICATION`
  (DNS verification is preferred). Launch steps: [launch.md](launch.md).

## Articles
- `/news` lists git articles and published DB articles (admin). Article JSON-LD, OG type `article`.
- Body links: explicit `[label](/path)` plus auto-links on the first mention of a key term, max 3 per article,
  each target once (`src/lib/autolink.ts`).
- Product children link 1 article (the one written about them, else their hub's); hubs link up to 2.

## Performance and accessibility
- Fonts: Inter via next/font; IBM Plex Sans Arabic self-hosted (`public/fonts`, Arabic glyphs only, 400/600/700)
  preloaded on AR pages only, `font-display: optional` (a late font never shifts the layout). Greek letters come from the system font. Don't animate hero text (it is the LCP).
- CI gates: Lighthouse mobile (`lighthouserc.json`) and axe (`npm run check:a11y`). See [launch.md](launch.md).

## Link check
`npm run build && npx next start -p 3100 & BASE_URL=http://localhost:3100 npm run check:links`
Fails on non-200, redirecting/404 internal links, wrong canonical, stray `noindex`, H1 count ≠ 1.
