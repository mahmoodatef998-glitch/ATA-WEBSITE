/**
 * Renders the home hero's film (src/components/spark/film.ts): the blueprint story drawn frame by frame with the
 * site's own styles, encoded as short MP4s the scroll seeks (public/images/hero/), plus the photo of the finished site framed
 * as the phones' last frame. Generated from range data (the ATA-C150's canopy size); OK to commit. Re-render after
 * any change to the drawing (src/components/spark/), its styles (motion.css, .sk) or the film's timeline.
 *
 *   npm run build && npm run start -- -p 3100     (the styles, fonts, logo and photo come from the running site)
 *   BASE_URL=http://localhost:3100 npm run hero:film
 *
 * Eight films: phones (the drawing's box, VIEW 6:5, 960 × 800) and wide screens (story.ts FRAME, 16:9, 1920 × 1080),
 * in English and mirrored for Arabic, on light and dark paper. H.264 (decoded in hardware everywhere), a keyframe
 * every 12 frames so a seek lands in a few milliseconds. The paper's own grid is left out: the page blends the film
 * over it (motion.css, .sk-film).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";
import { fmt, gensetBySlug } from "../src/lib/gensets";
import { buildWorld } from "../src/components/spark/world";
import { frameAt, FRAME, VIEW } from "../src/components/spark/story";
import { FILM, FILM_FRAMES, filmSrc, realSrc, SCENES } from "../src/components/spark/film";
import { fitTransform, phoneFit, phoneFitAt, type Fit } from "../src/components/spark/fit";

const BASE = process.env.BASE_URL ?? "http://localhost:3100";
const PUBLIC = join(process.cwd(), "public");
const GOP = 12;

type Film = { wide: boolean; ar: boolean; dark: boolean };
const FILMS: Film[] = [false, true].flatMap((wide) => [false, true].flatMap((ar) => [false, true].map((dark) => ({ wide, ar, dark }))));
/** The size the frames are drawn at (CSS px) and the film's size: strokes are as thin as on a screen that size. */
const size = (f: Film) => (f.wide ? { w: 1440, h: 810, px: 1920 } : { w: 336, h: 280, px: 960 });

const g = gensetBySlug("ata-c150");
const e = g?.enclosed;
const dims = e?.l && e.w && e.h ? { l: e.l, w: e.w, h: e.h } : { l: 3894, w: 1355, h: 2207 };
const world = buildWorld(dims);
const labels = [dims.l, dims.w, dims.h].map((v) => `${fmt(v)} mm`);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** One frame as SVG markup: the same parts, classes and labels as the page's drawing (SparkHero). */
function frameSvg(film: Film, p: number, fit: Fit | null) {
  const fr = frameAt(world, p, !film.wide, film.ar);
  const paths = fr.items.map((it) => `<path class="${it.c}" d="${it.d}"/>`).join("");
  const logo = fr.logo ? `<image class="sk-logo" href="/brand/logo.svg" width="1" height="1" preserveAspectRatio="xMidYMid meet" transform="${fr.logo}"/>` : "";
  const text = labels
    .map((t, i) => {
      const m = fr.marks[i];
      return m ? `<text x="${m[0]}" y="${m[1]}" text-anchor="${i === 0 ? "middle" : "start"}" direction="ltr">${esc(t)}</text>` : "";
    })
    .join("");
  const spark = fr.spark ? `<g class="sk-spark on" transform="translate(${fr.spark[0]} ${fr.spark[1]})"><circle r="30" fill="url(#sk-glow)"/><circle r="4.5" class="sk-core"/></g>` : "";
  const inner = `<g class="sk-g">${paths}</g>${logo}<g class="sk-dims" style="--sk-dims:${fr.st.dims.toFixed(3)}">${text}</g>${spark}`;
  return fit ? `<g transform="${fitTransform(fit)}">${inner}</g>` : inner;
}

/**
 * Phones: the photo of the finished site, placed as the last frame is (its fit; mirrored for Arabic), drawn a little
 * further off about the building so the set at the other end stays in the picture (the photo's set stands further out
 * than the drawing's).
 */
function photoSvg(ar: boolean, fit: Fit) {
  const img = `<image href="/images/hero/site-real.webp" x="${FRAME.x}" y="${FRAME.y}" width="${FRAME.w}" height="${FRAME.h}" preserveAspectRatio="xMidYMid slice"/>`;
  const ox = ar ? 36 : VIEW.w - 36;
  const back = `translate(${ox} ${VIEW.h / 2}) scale(0.9) translate(${-ox} ${-VIEW.h / 2})`;
  return `<g transform="${back}"><g transform="${fitTransform(fit)}">${ar ? `<g transform="matrix(-1 0 0 1 ${VIEW.w} 0)">${img}</g>` : img}</g></g>`;
}

const DEFS = `<defs><radialGradient id="sk-glow"><stop offset="0" stop-color="#fffbe0"/><stop offset="0.25" stop-color="#f9ed1e" stop-opacity="0.95"/><stop offset="0.55" stop-color="#82d2e9" stop-opacity="0.45"/><stop offset="1" stop-color="#82d2e9" stop-opacity="0"/></radialGradient></defs>`;

async function main() {
  const html = await (await fetch(`${BASE}/en`)).text();
  const css = [...html.matchAll(/<link rel="stylesheet" href="([^"]+\.css)"/g)].map((m) => m[1]);
  if (!css.length) throw new Error(`No stylesheet found at ${BASE}/en: is the site running?`);
  mkdirSync(join(PUBLIC, "images", "hero"), { recursive: true });
  const tmp = mkdtempSync(join(tmpdir(), "ata-film-"));
  const browser = await chromium.launch();
  const kb = (f: string) => `${(statSync(f).size / 1024).toFixed(0)} kB`;
  try {
    for (const film of FILMS) {
      const { w, h, px } = size(film);
      // Tall enough for the story's layout rules (motion.css, min-height 520 px), the wide or the small ones.
      const page = await browser.newPage({ viewport: { width: w, height: Math.max(h, 560) }, deviceScaleFactor: px / w });
      const box = film.wide ? `${film.ar ? VIEW.w - (FRAME.x + FRAME.w) : FRAME.x} ${FRAME.y} ${FRAME.w} ${FRAME.h}` : `0 0 ${VIEW.w} ${VIEW.h}`;
      await page.route(`${BASE}/__film`, (r) =>
        r.fulfill({
          contentType: "text/html",
          body: `<!doctype html><html lang="${film.ar ? "ar" : "en"}" dir="${film.ar ? "rtl" : "ltr"}" class="story${film.dark ? " dark" : ""}"><head>${css.map((c) => `<link rel="stylesheet" href="${c}">`).join("")}
<style>html,body{margin:0}.sk-art{position:fixed!important;inset:0 auto auto 0!important;width:${w}px!important;height:${h}px!important;margin:0!important;background:var(--sk-bg)}</style></head>
<body><section class="sk"><div class="sk-stage"><div class="sk-art"><svg viewBox="${box}" preserveAspectRatio="xMidYMid slice" style="width:100%;height:100%">${DEFS}<g id="f"></g></svg></div></div></section></body></html>`,
        }),
      );
      await page.goto(`${BASE}/__film`);
      await page.evaluate(() => document.fonts.ready);
      const put = (markup: string) =>
        page.evaluate((m) => {
          (document.getElementById("f") as Element).innerHTML = m;
        }, markup);
      const fits = film.wide ? null : Array.from({ length: SCENES }, (_, i) => phoneFit(world, i, film.ar));
      const name = filmSrc(film.wide, film.ar, film.dark).replace(/^.*\/|\.mp4$/g, "");
      const dir = join(tmp, name);
      mkdirSync(dir);
      await put(frameSvg(film, 0, fits?.[0] ?? null));
      await page.waitForTimeout(300); // the logo
      for (let m = 0; m < FILM_FRAMES; m++) {
        const p = m / FILM.frames;
        await put(frameSvg(film, p, fits ? phoneFitAt(fits, p) : null));
        await page.screenshot({ path: join(dir, `f${String(m).padStart(4, "0")}.png`), clip: { x: 0, y: 0, width: w, height: h } });
      }
      const mp4 = join(PUBLIC, filmSrc(film.wide, film.ar, film.dark));
      execFileSync("ffmpeg", [
        ...["-loglevel", "error", "-y", "-framerate", String(FILM.fps), "-i", join(dir, "f%04d.png")],
        ...["-c:v", "libx264", "-preset", "veryslow", "-tune", "animation", "-crf", "32"],
        ...["-g", String(GOP), "-keyint_min", String(GOP), "-sc_threshold", "0", "-bf", "0"],
        ...["-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", mp4],
      ]);
      console.log(`${name}: ${FILM_FRAMES} frames, ${kb(mp4)}`);
      if (fits && !film.dark) {
        await put(photoSvg(film.ar, fits[SCENES - 1]));
        await page.waitForTimeout(800); // the photo decodes as an SVG image (not in document.images)
        const png = join(dir, "real.png");
        await page.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h } });
        const webp = join(PUBLIC, realSrc(film.ar));
        execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", "78", webp]);
        console.log(`${realSrc(film.ar)}: ${kb(webp)}`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
    if (process.env.KEEP_FRAMES) console.log(`frames kept in ${tmp}`);
    else rmSync(tmp, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
