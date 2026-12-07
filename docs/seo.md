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
| 301s | `src/lib/redirects.ts` |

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

## Link check
`npm run build && npx next start -p 3100 & BASE_URL=http://localhost:3100 npm run check:links`
Fails on non-200, redirecting/404 internal links, wrong canonical, stray `noindex`, H1 count ≠ 1.
