# Content calendar (first 12 articles)

One EN + AR pair per week. After week 4, re-rank topics from the GSC snapshot.
Rules: no prices, no invented stats, cite standards by name only, every article ends with FAQ + CTA.
⚠️ = regulatory/tariff content (DEWA/SEWA/ADDC rules, Civil Defence, SASO): draft, then hold for owner review.

| # | Week | Topic | Links to | Status |
| - | ---- | ----- | -------- | ------ |
| 1 | 1 | MDB vs SMDB vs DB: what each panel does in a UAE building | /switchgear/mdb, /smdb, /distribution-boards | live: /news/mdb-vs-smdb-vs-db |
| 2 | 2 | Forms of separation (Form 1–4) explained for consultants and contractors | /switchgear, panel RFQ builder | live: /news/forms-of-separation-explained |
| 3 | 3 | How to size an ATS panel for a generator (A per kVA table, 400 V) | /switchgear/ats-panels | live: /news/ats-panel-sizing-for-generators |
| 4 | 4 | Cable sizing in the UAE: current, voltage drop, installation method | cable size calculator, /cables | live: /news/cable-sizing-uae-guide |
| 5 | 5 | XLPE vs PVC cables; armoured vs unarmoured: when to use which | /cables/armoured-cables, /lv-power-cables | todo |
| 6 | 6 | ⚠️ APFC / capacitor bank panels: lower your DEWA/SEWA bill with power factor correction | /switchgear/capacitor-banks-apfc | todo · owner review |
| 7 | 7 | AMF vs ATS vs synchronizing panels | /amf-panels, /ats-panels, /synchronizing-panels | todo |
| 8 | 8 | What to include in a panel RFQ (SLD, BOQ, short-circuit level, IP, forms) + checklist | /request-quote, RFQ builder | todo |
| 9 | 9 | Schneider vs ABB vs Eaton vs LS breakers: how to choose (neutral, factual) | /switchgear | todo |
| 10 | 10 | LSZH and fire-resistant cables for hospitals, towers and tunnels | /cables/fire-resistant-lszh-cables | todo |
| 11 | 11 | MCC panels for pumps, HVAC and factories | /switchgear/mcc | todo |
| 12 | 12 | ⚠️ Exporting electrical equipment from SAIF Zone to GCC/Africa | /about | todo · owner review · needs `scope.exportMarkets` |

## Where articles live

- Git articles: `src/content/articles/<slug>.ts` (EN + AR, `TopicPage` shape) and listed in `src/content/articles/index.ts`.
  They pass the same gates as product pages (titles, descriptions, ≥600 words, 3–7 FAQs, no unsupported claims).
  Numbers in tables and worked examples are unit-tested (`articles.test.ts`).
- ⚠️ git articles: set `needsReview: true`; they stay off the site until `reviewedOn: "YYYY-MM-DD"` records the owner's review.
- Staff articles: Admin → Articles (Supabase). Live at `/news/<slug>` as soon as they are published; the admin refuses
  slugs that a git article uses. ⚠️ articles need the recorded owner review before they can publish.
- Inline links: write `[label](/path)` in paragraphs, bullets or outros (never in the intro, headings, tables or FAQs).
  Key terms (MDB, SMDB, ATS panel, armoured cable…) are linked automatically on first mention, at most 3 per article
  (`src/lib/autolink.ts`).

