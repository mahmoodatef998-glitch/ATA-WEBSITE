# ATA website: working rules
- Bilingual EN/AR Next.js 15 site. `main` deploys production.
- Facts come only from src/lib/site.ts. No invented clients, projects, certifications, stock, delivery times,
  warranty or "manufacturer/authorised dealer" claims.
- No prices in git or HTML. Prices live in Supabase (admin only).
- Never commit the licence, MOA, tenancy contract, letterhead or terms PDFs.
- Generators: the owner approved ATA model codes (ATA-C150 …) and the warranty in `site.gensets`. Never name the
  source catalogue or its brand; never say ATA makes engines or alternators (they are the named brands').
  Range data: `src/content/gensets/`. Datasheets: `npm run datasheets` → `public/datasheets/*.pdf` (generated from
  site.ts + range data, OK to commit; the owner's letterhead template PDF is still never committed).
- Brand logos = "Brands we supply" + trademark disclaimer.
- Product photos (`public/images/products/`, mapped in `src/lib/photos.ts`): the owner's own renders, re-branded ATA
  and approved for this site; always shown with the "Illustrative image" note. Never use the sister site's brand assets.
- Legal name: AL TAQA AL MALAWNA GENERATORS & SWITCHGEAR SOLUTIONS (FZC), SAIF Zone licence 25442.
- Regulatory/tariff articles need the owner's review (⚠️ in docs/content-calendar.md).
- Checks: tsc, eslint, npm test, npm run check:seo, link check.

## Project notes
- Wording defaults: "design, supply and integration of switchgear and control panels" (not "manufacture");
  "supply / sourcing / lead time on request" (not "in stock"). Change only when `site.scope` says so
  (`scope.assembly`: the owner confirmed panels are assembled in-house, so "assembly" is allowed; "manufacture" is not).
- Never show passport numbers, nationalities, share capital, shareholding or rent. Owner names only after approval.
- `[OWNER]` items stay `null`/`false` in `src/lib/site.ts`; `npm run check:launch` lists what is still open.
- Pages: add to `src/lib/routes.ts` (feeds sitemap, metadata, check:seo, link check). Long-form copy lives in
  `src/content/**` as `{ en, ar }`. Each page: one H1, answer-first intro, trust strip, 3–7 FAQs, ≥4 related links.
- Titles 45–62 chars (after " | ATA"), descriptions 130–158. Hubs/children ≥600 words in EN and AR.
- Write copy fresh in both languages; no copy-paste from the sister site; no cross-links unless approved.
- Secrets only in Vercel env. `SUPABASE_SERVICE_ROLE_KEY` is server-only (never `NEXT_PUBLIC_`).
- JS budget: content pages < 150 kB first load. Keep client islands small.
- Motion: CSS first (src/app/motion.css). GSAP + ScrollTrigger (owner-approved) is the only animation
  library: loaded lazily (dynamic import on idle, only on pages with `[data-scene]`, never in first-load JS),
  for scroll scenes in src/components/motion/scenes.ts. No Motion/Framer, Lenis or other animation libraries.
- 3D: Three.js (owner-approved) only for the parametric genset in src/components/three/ (built in code from
  range-data dimensions, no 3D model files). Same loading rule as GSAP: dynamic import after first paint, never
  in first-load JS; a static poster stays the fallback for small screens, reduced motion and no WebGL. The board is
  light blueprint paper (navy in dark mode); the scene's lines are brand blue #3B8FE0 so they read on both. The poster
  (public/images/hero/genset-3d.webp) is a transparent render of the scene itself (ATA-C150, progress 0.86, 5:4):
  re-render it when the scene's look changes. On mobile the hero text must stay the LCP element.
  Model pages: ModelVisual + ViewerBoot (src/components/gensets/) put the same set at the model's canopy size in a
  turnable viewer: auto-loads in view from 1024 px, a "View in 3D" button below; the photo poster stays the fallback.
  Generator hub + engine-family heroes: RangeVisual (same viewer + ViewerBoot, a picker of the range or family and the
  datasheet card; opens on the set nearest 150 kVA). Its posters are scene renders too (genset-3d.webp for ATA-C150,
  genset-3d-{p150,l150,b150,k36}.webp): re-render them with the main poster.
- Home: light identity (white and the logo's blues; sky #82D2E9 and yellow #F9ED1E only as light and current,
  never as text). Hero = SparkHero (five scenes, GSAP scene "spark": pinned on every screen ≥ 520 px tall, phones
  included, via html.story; stacked only for reduced motion and very short windows). The scroll plays a film of the
  3D blueprint story forward and back: native scroll, no snap, no per-frame drawing on the page. A spark runs down the
  rail (the story's single-line diagram, ↓ / ↑ step it). src/components/spark/ is a small SVG projector (no WebGL, no
  model files) built from the ATA-C150's range-data canopy size. `npm run hero:film` (scripts/hero-film.ts, against a
  running build) draws it frame by frame with the site's CSS into public/images/hero/film-{phone,wide}-{en,ar}[-dark].mp4
  (H.264, keyframe every 12 frames) and real-phone-{en,ar}.webp; film.ts is the shared timeline (hold, move, wipe,
  push). Re-render after any change to the drawing, its CSS or the timeline. Phones: the drawing's own 6:5 box, each
  scene's subject fitted (fit.ts), at the top of a box that ends above the tallest copy (--sk-art-h); wide screens:
  story.ts FRAME 16:9, covering the stage. The film leaves out the paper grid: the page blends it (darken / lighten).
  The first frame is an inline SVG in the HTML (on phones moved by --sk-first to match the phone film's first frame);
  the film is fetched whole at idle (blob:, CSP media-src) but goes into the video only at the first scroll or touch
  (a hidden video still counts as LCP), so the copy stays the LCP element. Save-data and 2G keep the still drawing.
  Copy is short (a headline and one line), fades in per scene in CSS (up going down, down going up), and never sits on
  the drawing or the photo: wide screens put it in the stage's open top corner (the set steps out of scene 4's close
  view; scene 5's links stack). Dimension labels are LTR on both locales. Nothing moves layout (the fade by translate,
  CLS 0). Check renders at several phone sizes, EN and AR, light and dark, after any camera or copy change. The rail
  runs down the screen's inline edge. A last beat after scene 5 wipes in (top to bottom, soft edge)
  public/images/hero/site-real.webp (phones: real-phone-*.webp, framed as the last frame), an AI photo of the finished
  site made from a render of the last frame in FRAME (no real project; loaded by the script only, never in first load;
  mirrored for Arabic), then a slow push-in. The note reads "Illustrative drawings and image"; the logo on the canopy
  is the official /brand/logo.svg. Regenerate the photo if the drawing's framing changes. An AI clip may replace the
  photo later (the photo becomes its poster).
  The 3D set is the "Generator solutions" section. Featured projects stay off the home
  page until the owner sends real ones.
- Never run Prettier over whole files (huge diffs). Format only what you touch.
