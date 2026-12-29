/**
 * ATA generating set datasheets: one A4 PDF per model in public/datasheets/<code>.pdf (English).
 * ATA's own layout: navy cover with a blueprint drawing of the set at its real dimensions, rating tiles,
 * then running-header pages with ratings, engine, alternator, fuel chart, control, dimensions, scope,
 * options and contacts. Brand tokens from globals.css; facts only from src/lib/site.ts and the range data.
 * No prices. Run after changing src/content/gensets:
 *   npm run datasheets            (all models)
 *   npm run datasheets ATA-C150   (one or more codes)
 */
import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "playwright";
import { PDFDocument } from "pdf-lib";
import { SITE_URL, site } from "../src/lib/site";
import {
  BREAKER,
  alternatorText,
  amps400,
  changeoverFrame,
  detailOf,
  familyInfo,
  fmt,
  gensets,
  hz60Text,
  modelPath,
  specGroups,
  warrantyText,
  type Genset,
} from "../src/lib/gensets";

/** Revision printed on every sheet. Bump when the data or the layout changes. */
const REV = "2026-12-28";
const OUT = join(process.cwd(), "public", "datasheets");
const readLogo = (f: string) => readFileSync(join(process.cwd(), "public", "brand", f), "utf8").replace(/<!--[\s\S]*?-->/g, "").trim();
/** Official logo (black wordmark) and its white-wordmark version for navy surfaces. Aspect from the SVG viewBox. */
const LOGO = readLogo("logo.svg");
const LOGO_DARK = readLogo("logo-on-dark.svg");
const LOGO_RATIO = 2260 / 1795;
/** The logo inline at a given height in mm (an <img> of an SVG prints as a bitmap in the header template). */
const logo = (hMm: number, dark = false) =>
  (dark ? LOGO_DARK : LOGO).replace("<svg", `<svg style="height:${hMm}mm;width:${(hMm * LOGO_RATIO).toFixed(1)}mm;flex:none;display:block"`);
const host = SITE_URL.replace(/^https?:\/\//, "");

/** Static Inter (@fontsource/inter): embeds as small TrueType subsets, where the variable font prints as Type 3 outlines. */
const FONTS = [400, 500, 600, 700, 800]
  .map((w) => {
    const b64 = readFileSync(join(process.cwd(), "node_modules", "@fontsource", "inter", "files", `inter-latin-${w}-normal.woff2`)).toString("base64");
    return `@font-face { font-family: Inter; font-weight: ${w}; font-style: normal; src: url(data:font/woff2;base64,${b64}) format("woff2"); }`;
  })
  .join("\n");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ------------------------------------------------------------------ icons -- */

const ICON: Record<string, string> = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M7 8h4M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  gauge: '<path d="M12 14 16 9M3.5 17a9 9 0 1 1 17 0"/><circle cx="12" cy="14" r="1.5"/>',
  engine: '<path d="M4 10h2V8h4V6h4v2h3l2 3h2v5h-2l-2 2H8l-2-3H4z"/><path d="M2 12v3"/>',
  wave: '<circle cx="12" cy="12" r="9"/><path d="M6 12c1.5-4 3-4 4.5 0s3 4 4.5 0 3-4 3 0"/>',
  screen: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  panel: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h6M9 11h6M9 15h3"/>',
  sync: '<path d="M4 9h13l-3-3M20 15H7l3 3"/>',
  cable: '<path d="M4 18c4 0 4-12 8-12s4 12 8 12"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="18" r="1.6"/>',
  tank: '<rect x="3" y="7" width="18" height="11" rx="5.5"/><path d="M8 7V5h8v2M12 18v3"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  thermo: '<path d="M14 14.5V5a2 2 0 0 0-4 0v9.5a4 4 0 1 0 4 0z"/><path d="M12 9v6"/>',
};
type IconName = keyof typeof ICON;
const icon = (name: IconName, cls = "ic") =>
  `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;

/** Blueprint grid as one SVG pattern (CSS gradient grids print as hundreds of separate tiles). */
const gridBg = (id: string, cell: number, alpha: number) =>
  `<svg class="gridbg" aria-hidden="true"><defs><pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><path d="M${cell} 0H0V${cell}" fill="none" stroke="rgba(147,193,240,${alpha})" stroke-width="1"/></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`;

/* ------------------------------------------------------- blueprint drawing -- */

/** Front elevation of the set with its real length and height dimensioned (canopy if offered, else the open set). */
function drawing(g: Genset): string {
  const canopy = Boolean(g.enclosed && !g.enclosed.container);
  const dim = canopy ? g.enclosed : (g.open ?? g.enclosed);
  const W = "rgba(255,255,255,0.92)";
  const B = "#3b8fe0";
  const Y = "#f5c518";
  const top = canopy ? 88 : 76;
  const body = canopy
    ? `<rect x="64" y="100" width="492" height="12" rx="3" stroke="${W}"/>
       <rect x="70" y="112" width="480" height="188" rx="5" stroke="${W}" fill="rgba(255,255,255,0.035)"/>
       <path d="M112 100V66h16v34M108 66h24" stroke="${W}"/>
       <path d="M310 100v-6" stroke="${W}"/><circle cx="310" cy="88" r="6" stroke="${W}"/>
       <rect x="90" y="134" width="152" height="140" rx="4" stroke="${B}"/>
       ${Array.from({ length: 12 }, (_, i) => `<path d="M102 ${148 + i * 10}h128" stroke="${B}" stroke-opacity="0.75"/>`).join("")}
       <rect x="258" y="130" width="142" height="152" rx="4" stroke="${W}"/>
       <rect x="282" y="150" width="94" height="28" rx="3" stroke="${Y}"/>
       <text x="329" y="170" text-anchor="middle" font-size="17" font-weight="800" fill="${Y}" font-family="Inter">ATA</text>
       <path d="M386 206v22" stroke="${W}" stroke-width="3"/>
       ${Array.from({ length: 6 }, (_, i) => `<path d="M278 ${222 + i * 9}h96" stroke="${B}" stroke-opacity="0.6"/>`).join("")}
       <rect x="414" y="130" width="118" height="152" rx="4" stroke="${W}"/>
       <rect x="436" y="150" width="74" height="42" rx="3" stroke="${B}" fill="rgba(59,143,224,0.15)"/>
       <path d="M475 158 465 173h8l-2 11 11-16h-8l2-10z" fill="${Y}"/>
       ${[446, 466, 486, 506].map((x, i) => `<circle cx="${x}" cy="212" r="6" stroke="${i === 3 ? Y : W}"/>`).join("")}
       <path d="M473 238l12 21h-24z" stroke="${Y}"/><path d="M473 246v6" stroke="${Y}"/>`
    : `<rect x="72" y="128" width="86" height="172" rx="3" stroke="${W}"/>
       ${Array.from({ length: 8 }, (_, i) => `<path d="M80 ${146 + i * 18}h70" stroke="${B}" stroke-opacity="0.75"/>`).join("")}
       <circle cx="115" cy="214" r="30" stroke="${B}"/>
       <rect x="170" y="166" width="196" height="134" rx="6" stroke="${W}" fill="rgba(255,255,255,0.035)"/>
       <rect x="184" y="134" width="168" height="32" rx="4" stroke="${W}"/>
       ${[0, 1, 2, 3].map((i) => `<rect x="${194 + i * 40}" y="142" width="30" height="16" rx="3" stroke="${B}"/>`).join("")}
       <path d="M330 134V84h34" stroke="${W}"/><path d="M364 76v16" stroke="${W}"/>
       <rect x="376" y="176" width="150" height="116" rx="44" stroke="${W}" fill="rgba(255,255,255,0.035)"/>
       ${[0, 1, 2, 3, 4].map((i) => `<path d="M${404 + i * 24} 184v100" stroke="${B}" stroke-opacity="0.6"/>`).join("")}
       <rect x="418" y="146" width="70" height="30" rx="3" stroke="${W}"/>
       <rect x="536" y="112" width="42" height="64" rx="3" stroke="${W}"/>
       <rect x="543" y="120" width="28" height="18" rx="2" stroke="${B}"/>
       <path d="M557 124 551 132h5l-1 5 6-8h-5l1-5z" fill="${Y}"/>
       <path d="M557 176v124" stroke="${W}"/>`;
  const dims =
    dim && dim.l != null && dim.h != null
      ? `<g stroke="${Y}" stroke-width="1.4">
        <path d="M58 340v22M562 340v22M70 354h480"/><path d="M58 354l12-5v10zM562 354l-12-5v10z" fill="${Y}"/>
        <path d="M572 ${top}h34M572 322h34M596 ${top + 12}v${322 - top - 24}"/><path d="M596 ${top}l-5 12h10zM596 322l-5-12h10z" fill="${Y}"/>
      </g>
      <text x="310" y="386" text-anchor="middle" font-size="15" font-weight="700" fill="${Y}" font-family="Inter">L ${fmt(dim.l)} mm</text>
      <text transform="translate(624 ${(top + 322) / 2}) rotate(-90)" text-anchor="middle" font-size="15" font-weight="700" fill="${Y}" font-family="Inter">H ${fmt(dim.h)} mm</text>`
      : "";
  return `<svg class="draw" viewBox="0 0 640 400" fill="none" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true">
    <circle cx="318" cy="200" r="168" stroke="${B}" stroke-opacity="0.35" stroke-dasharray="10 8" stroke-width="2"/>
    ${body}
    <rect x="58" y="300" width="504" height="22" rx="2" stroke="${W}"/>
    <rect x="140" y="306" width="54" height="10" rx="2" stroke="${B}"/><rect x="426" y="306" width="54" height="10" rx="2" stroke="${B}"/>
    <path d="M30 330h580" stroke="${B}" stroke-opacity="0.5" stroke-dasharray="4 6"/>
    ${dims}
  </svg>`;
}

/* -------------------------------------------------------------- page CSS -- */

const CSS = `
@page { size: A4; margin: 27mm 13mm 17mm; }
@page :first { margin: 0; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 400 8.2pt/1.4 Inter, Arial, sans-serif; color: #0f172a; }
.ic { width: 4.2mm; height: 4.2mm; flex: none; }

/* cover */
.cover { position: relative; width: 210mm; height: 297mm; overflow: hidden; break-after: page; background: #f4f7fb; }
.lh { position: relative; height: 36mm; padding: 0 13mm; display: grid; grid-template-columns: auto 1fr auto; gap: 6mm; align-items: center; background: #fff; }
.lh::before, .lh::after, .hero::before, .hero::after { content: ""; position: absolute; bottom: 0; height: 1.2mm; }
.lh::before, .hero::before { left: 0; width: 38mm; background: #f5c518; z-index: 1; }
.lh::after { left: 0; right: 0; background: #0b2545; }
.lh-co { padding-left: 5mm; border-left: 0.3mm solid #dbe5f1; }
.lh-co b { display: block; font-size: 8.6pt; font-weight: 800; line-height: 1.3; color: #0b2545; letter-spacing: 0.01em; }
.lh-co span { display: block; margin-top: 0.8mm; font-size: 7pt; color: #475569; }
.lh-co span.k { margin-top: 1.4mm; font-size: 6.4pt; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #1456a8; }
.hero { position: relative; height: 121mm; padding: 9mm 13mm 0; color: #fff; background:
  radial-gradient(150mm 115mm at 78% 42%, #1b4a80 0%, #123a6c 30%, #0d2c55 60%, #0b2545 80%, #091e3a 100%); }
.gridbg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.hero > :not(.gridbg), .contact > :not(.gridbg) { position: relative; }
.hero::after { left: 0; right: 0; background: #1456a8; }
.doc { text-align: right; }
.doc span { display: block; font-size: 6.6pt; font-weight: 700; letter-spacing: 0.34em; text-transform: uppercase; color: #1456a8; }
.doc b { display: inline-block; margin-top: 1.6mm; padding: 1.2mm 3mm; border-radius: 1.2mm; background: #f5c518; color: #0b2545; font-size: 8pt; font-weight: 800; letter-spacing: 0.04em; }
.hgrid { display: grid; grid-template-columns: 74mm 1fr; gap: 2mm; align-items: center; }
.chips { display: flex; flex-wrap: wrap; gap: 1.6mm; }
.chip { display: inline-flex; align-items: center; padding: 1mm 2.4mm; border-radius: 10mm; border: 0.3mm solid rgba(147,193,240,0.55); font-size: 6.4pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #e6f0fb; }
.chip.y { border-color: #f5c518; color: #f5c518; }
.kicker { margin-top: 6mm; font-size: 8.4pt; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #93c1f0; }
.code { margin: 1.5mm 0 0; font-size: 44pt; font-weight: 800; letter-spacing: -0.035em; line-height: 0.95; white-space: nowrap; }
.code em { font-style: normal; color: #f5c518; }
.lines { margin: 6mm 0 0; padding: 0 0 0 3.2mm; border-left: 1mm solid #f5c518; list-style: none; }
.lines li { font-size: 8.8pt; line-height: 1.75; color: #e6f0fb; }
.lines li b { color: #fff; font-weight: 700; }
.draw { width: 112mm; height: auto; display: block; margin: 2mm -6mm 0 0; }
.tiles { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin: -15mm 13mm 0; }
.tile { border-radius: 2.6mm; padding: 3.4mm 3.6mm 3.2mm; background: #fff; border: 0.3mm solid #c9d7e8; border-bottom-width: 0.9mm; }
.tile.p { background: linear-gradient(150deg, #1d6fd1, #1456a8); border-color: #1456a8; color: #fff; }
.tile.s { background: #0f3466; border-color: #0f3466; color: #fff; }
.tile .h { display: flex; align-items: center; gap: 1.4mm; font-size: 6.2pt; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
.tile.p .h, .tile.s .h { color: #e6f0fb; }
.tile:not(.p):not(.s) .h { color: #1456a8; }
.tile .v { margin-top: 2mm; font-size: 22pt; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
.tile .v small { font-size: 9pt; font-weight: 700; letter-spacing: 0; margin-left: 0.6mm; }
.tile:not(.p):not(.s) .v { color: #0b2545; }
.tile .n { margin-top: 1.6mm; font-size: 6.8pt; opacity: 0.85; }
.cbody { display: grid; grid-template-columns: 1fr 1fr; gap: 7mm; padding: 8mm 13mm 0; }
.ov { margin: 0; font-size: 8.4pt; line-height: 1.55; color: #334155; }
.ov b { color: #0b2545; }
.pack { display: grid; grid-template-columns: 1fr 1fr; gap: 2.4mm; }
.pk { display: flex; gap: 2.2mm; align-items: flex-start; padding: 2.6mm; border-radius: 2mm; background: #fff; border: 0.3mm solid #dbe5f1; font-size: 7.2pt; line-height: 1.35; color: #475569; }
.pk .ic { color: #1456a8; width: 5mm; height: 5mm; }
.pk b { display: block; color: #0b2545; font-size: 7.8pt; }
.feat { list-style: none; margin: 0; padding: 0; display: grid; gap: 2mm; }
.feat li { display: flex; gap: 2.6mm; align-items: center; padding: 2.3mm 3mm; border-radius: 2mm; background: #fff; border: 0.3mm solid #dbe5f1; }
.feat .ib { display: grid; place-items: center; width: 8mm; height: 8mm; border-radius: 2mm; background: #e6f0fb; color: #1456a8; flex: none; }
.feat b { display: block; font-size: 7.9pt; color: #0b2545; }
.feat span { display: block; font-size: 6.9pt; color: #475569; }
.warn { color: #8a6a00; font-weight: 700; }
.cfoot { position: absolute; left: 0; right: 0; bottom: 0; display: grid; grid-template-columns: 1.25fr 1fr 0.8fr; background: #0b2545; color: #cbd9ea; padding: 5mm 13mm; gap: 5mm; }
.cf { display: flex; gap: 2.6mm; align-items: center; font-size: 6.9pt; line-height: 1.45; }
.cf .ic { color: #f5c518; width: 5.4mm; height: 5.4mm; }
.cf b { display: block; color: #fff; font-size: 7.4pt; }

/* inner pages */
h2 { display: flex; align-items: center; gap: 2.4mm; margin: 6mm 0 2.6mm; font-size: 9pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #0b2545; break-after: avoid; }
h2 i { font-style: normal; display: inline-grid; place-items: center; min-width: 7mm; height: 5.4mm; padding: 0 1.2mm; border-radius: 1.2mm; background: #0b2545; color: #f5c518; font-size: 7.2pt; letter-spacing: 0.04em; }
h2::after { content: ""; flex: 1; height: 0.3mm; background: linear-gradient(90deg, #93c1f0, transparent); }
.cover h2, h2.first { margin-top: 0; }
.cover .cbody h2 + .pack, .cover .cbody h2 + .feat { margin-top: 0; }
.cover .cbody .ov + h2 { margin-top: 5mm; }
.card { border: 0.3mm solid #dbe5f1; border-radius: 2.2mm; overflow: hidden; background: #fff; break-inside: avoid; }
.card h3 { margin: 0; padding: 1.7mm 3mm; background: #0b2545; color: #fff; font-size: 7.2pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; }
table { width: 100%; border-collapse: collapse; }
td, th { padding: 1.3mm 3mm; text-align: left; vertical-align: top; }
tbody tr + tr td, tbody tr + tr th { border-top: 0.25mm solid #e8eef6; }
.kv th { width: 45%; font-weight: 500; color: #64748b; }
.kv td { font-weight: 600; color: #0f172a; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4mm; align-items: start; }
.flow { column-count: 2; column-gap: 4mm; }
.flow .card { display: block; margin: 0 0 3mm; }
.rt thead th { background: #0b2545; color: #fff; font-size: 6.6pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 2mm 3mm; }
.rt td { font-weight: 600; font-variant-numeric: tabular-nums; }
.rt tbody td:first-child { color: #1456a8; }
.note { margin: 1.8mm 0 0; font-size: 6.9pt; color: #64748b; }
.dark { border-radius: 2.2mm; padding: 4mm; background: linear-gradient(160deg, #0f3466, #0b2545); color: #dbe7f5; break-inside: avoid; }
.dark h4 { margin: 0 0 1mm; color: #f5c518; font-size: 7.8pt; letter-spacing: 0.04em; }
.dark p { margin: 0 0 2.6mm; font-size: 7.4pt; line-height: 1.5; }
.dark p b { color: #fff; }
.dark p:last-child { margin-bottom: 0; }
.hl { margin-top: 3mm; border-radius: 2.2mm; padding: 3.6mm 4mm; border: 0.3mm solid #dbe5f1; border-left: 1.2mm solid #f5c518; background: #fff; break-inside: avoid; }
.hl h4 { margin: 0 0 1.2mm; font-size: 8pt; color: #0b2545; }
.hl p { margin: 0; font-size: 7.4pt; line-height: 1.5; color: #334155; }
.hl .big { display: block; margin: 1mm 0 1.4mm; font-size: 18pt; font-weight: 800; color: #1456a8; letter-spacing: -0.02em; }
.fuelw { display: grid; grid-template-columns: 62mm 1fr; gap: 4mm; align-items: stretch; break-inside: avoid; }
.fuelw.wide { grid-template-columns: 1fr; }
.fuelw.wide .chart { min-height: 30mm; padding-top: 4mm; }
.chart { display: flex; align-items: flex-end; gap: 4mm; min-height: 46mm; padding: 6mm 5mm 0; border: 0.3mm solid #dbe5f1; border-radius: 2.2mm; background: #fff; }
.bar { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; align-self: stretch; }
.bar b { font-size: 9pt; font-weight: 800; color: #0b2545; margin-bottom: 1mm; }
.bar i { display: block; width: 100%; border-radius: 1.4mm 1.4mm 0 0; background: linear-gradient(#1d6fd1, #0b2545); }
.bar.hi i { background: linear-gradient(#f5c518, #d9a800); }
.bar.hi b { color: #8a6a00; }
.bar span { display: block; width: 100%; padding: 1.6mm 0 2mm; border-top: 0.3mm solid #93c1f0; text-align: center; font-size: 6.6pt; color: #64748b; }
.ticks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 1.3mm 5mm; }
.ticks li { position: relative; padding-left: 4.6mm; font-size: 7.4pt; line-height: 1.4; }
.ticks li::before { content: ""; position: absolute; left: 0; top: 0.8mm; width: 2.6mm; height: 2.6mm; border-radius: 0.7mm; background: #1456a8; }
.ticks li::after { content: ""; position: absolute; left: 0.75mm; top: 1.45mm; width: 1mm; height: 0.55mm; border-left: 0.35mm solid #fff; border-bottom: 0.35mm solid #fff; transform: rotate(-45deg); }
.ticks.one { grid-template-columns: 1fr; }
.pad { padding: 3.4mm 4mm; }
.opts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; }
.opt { border: 0.3mm solid #dbe5f1; border-top: 1mm solid #1456a8; border-radius: 2.2mm; padding: 3mm 3.4mm; background: #fff; break-inside: avoid; }
.opt h4 { display: flex; align-items: center; gap: 1.8mm; margin: 0 0 2mm; font-size: 7.4pt; color: #0b2545; text-transform: uppercase; letter-spacing: 0.06em; }
.opt h4 .ic { color: #1456a8; }
.volts { display: flex; flex-wrap: wrap; gap: 2mm; align-items: center; }
.volt { padding: 2mm 4mm; border-radius: 1.6mm; background: #0b2545; color: #f5c518; font-size: 9pt; font-weight: 800; }
.volt.o { background: #fff; color: #0b2545; border: 0.3mm solid #dbe5f1; font-weight: 600; font-size: 7.4pt; }
.contact { position: relative; overflow: hidden; margin-top: 7mm; display: grid; grid-template-columns: 46mm 1.2fr 1fr; gap: 6mm; align-items: center; padding: 6mm 7mm; border-radius: 3mm; color: #cbd9ea; background: #0b2545; break-inside: avoid; }
.contact h4 { margin: 0 0 1.6mm; font-size: 6.4pt; letter-spacing: 0.3em; text-transform: uppercase; color: #f5c518; }
.contact p { margin: 0; font-size: 7.2pt; line-height: 1.6; }
.contact p b { color: #fff; }
.contact a { color: #cbd9ea; text-decoration: none; }
.fine { margin-top: 4mm; font-size: 6.4pt; line-height: 1.5; color: #64748b; break-inside: avoid; }
.fine p { margin: 0 0 1mm; }
.fine b { color: #334155; }
`;

/* ----------------------------------------------------------------- blocks -- */

type Row = [string, string];
const kv = (rows: Row[]) => `<table class="kv"><tbody>${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`;
const card = (title: string, rows: Row[]) => (rows.length ? `<section class="card"><h3>${esc(title)}</h3>${kv(rows)}</section>` : "");
const ticks = (xs: string[], cls = "") => `<ul class="ticks ${cls}">${xs.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const h2 = (n: string, title: string, cls = "") => `<h2 class="${cls}"><i>${n}</i>${esc(title)}</h2>`;

/** Engine rows from the range data plus the detailed engine group, without repeating a label. */
function engineRows(g: Genset): Row[] {
  const base = specGroups(g, "en").find((s) => s.id === "engine")!.rows;
  const seen = new Set(base.map(([k]) => k.toLowerCase()));
  const skip = /^(bore|displacement|lube oil|lubricating oil|coolant capacity|cylinders)/i;
  const extra = (detailOf(g)?.groups.find((x) => x.title === "Engine")?.rows ?? []).filter(([k]) => !seen.has(k.toLowerCase()) && !skip.test(k));
  return [...base, ...extra];
}

const blank = (c: string | undefined) => !c || /^(—|–|-|tbc|n\/a)$/i.test(c.trim());
const num = (c: string) => Number.parseFloat(c.replace(/^~/, ""));

/** Fuel table for the sheet: the detailed table without empty columns or rows, else the range data. */
function fuelData(g: Genset): { head: string[]; rows: string[][] } | null {
  const d = detailOf(g)?.fuel;
  if (d) {
    const rows = d.rows.filter((r) => r.slice(1).some((c) => !blank(c)));
    const keep = d.head.map((_, i) => i === 0 || rows.some((r) => !blank(r[i])));
    if (rows.length && keep.filter(Boolean).length > 1) {
      const pick = <T,>(xs: T[]) => xs.filter((_, i) => keep[i]);
      return { head: pick(d.head), rows: rows.map((r) => pick(r).map((c) => (blank(c) ? "–" : c))) };
    }
  }
  const f = g.fuelLph;
  if (!f) return null;
  const rows = (
    [
      ["Standby", f.standby],
      ["100%", f.p100],
      ["75%", f.p75],
      ["50%", f.p50],
    ] as [string, number | null][]
  )
    .filter(([, v]) => v != null)
    .map(([k, v]) => [k, fmt(v as number)]);
  return rows.length ? { head: ["Load (% of prime)", `${g.hz === 60 ? "60" : "50"} Hz L/h`], rows } : null;
}

/** Bars for the chart: litres per hour by load, low to high, from the first litres column. */
function fuelBars(t: { rows: string[][] }): { label: string; v: number; text: string }[] {
  return t.rows
    .map((r) => ({ label: r[0], v: num(r[1]), text: r[1] }))
    .filter((b) => Number.isFinite(b.v))
    .sort((a, b) => a.v - b.v);
}

function scopeOf(g: Genset): string[] {
  const brand = familyInfo(g.family).brand;
  const tank = g.enclosed?.tankL ?? g.open?.tankL ?? null;
  return [
    `${brand} ${g.engine.model} diesel engine with air, fuel and oil filters, starter and charging alternator`,
    g.engine.cooling === "air" ? "Air-cooled engine with its own cooling fan" : `Radiator with fan guard${g.ambientC ? `, for ${fmt(g.ambientC)} °C ambient` : ""}`,
    `Alternator: ${alternatorText(g, "en")}`,
    ...(g.controller ? [`Deep Sea Electronics ${g.controller} controller`] : []),
    ...(g.breaker ? [BREAKER[g.breaker].en] : []),
    ...(tank ? [`Base frame with built-in fuel tank, ${fmt(tank)} L`] : ["Steel base frame"]),
    ...(g.enclosed ? [g.enclosed.container ? `Containerised build: ${g.enclosed.container}` : "Weatherproof, sound-attenuated canopy (silent build)"] : []),
  ];
}

/** ATA's options, quoted with the set: the panels, distribution and site items around it. */
const OPTIONS: { title: string; ic: IconName; items: string[] }[] = [
  { title: "Changeover", ic: "panel", items: ["ATS panel sized to the set", "AMF panel with mains monitoring", "Motorised or contactor changeover"] },
  { title: "Parallel & control", ic: "sync", items: ["Synchronizing panel for sets in parallel", "Remote monitoring via the controller", "Remote annunciator"] },
  { title: "Distribution", ic: "cable", items: ["MDB and SMDB after the ATS", "LV power cables: set, ATS, MDB", "Cable sizing to route and load"] },
  { title: "Fuel & exhaust", ic: "tank", items: ["External day tank", "Fuel transfer pump", "Residential-grade silencer"] },
  { title: "Site conditions", ic: "thermo", items: ["Coolant heater", "Battery charger", "Canopy for an open set"] },
  { title: "Commissioning", ic: "shield", items: ["Load bank test on site", "Operation and maintenance handover", "Warranty as stated in this datasheet"] },
];

/* ------------------------------------------------------------------- page -- */

/** 60 Hz line for a 50 Hz set, in the datasheet's own words. */
function hz60Line(g: Genset): string {
  if (g.hz60 === "50-only") return "Rated for 50 Hz (1500 rpm) only";
  if (g.hz60) return `At 60 Hz: ${hz60Text(g, "en")}`;
  return "60 Hz rating on request";
}

function html(g: Genset, coverOnly = false) {
  const f = familyInfo(g.family);
  const d = detailOf(g);
  const alt = specGroups(g, "en").find((s) => s.id === "alternator")!.rows;
  const url = `${host}/en${modelPath(g)}`;
  const is50 = g.hz === 50;
  const only50 = is50 && g.hz60 === "50-only";
  const frame = changeoverFrame(g);
  const num = g.code.replace(/^ATA-/, "");
  const builds = [g.open && "Open set", g.enclosed && (g.enclosed.container ? "Containerised" : "Silent canopy")].filter((x): x is string => Boolean(x));

  const tiles = [
    `<div class="tile p"><div class="h">${icon("bolt")}Prime (PRP)</div><div class="v">${fmt(g.prime.kva)}<small>kVA</small></div><div class="n">${fmt(g.prime.kw)} kWe${is50 ? " · 400 V · 50 Hz" : " · 60 Hz"}</div></div>`,
    `<div class="tile s"><div class="h">${icon("bolt")}Standby (ESP)</div><div class="v">${fmt(g.standby.kva)}<small>kVA</small></div><div class="n">${fmt(g.standby.kw)} kWe</div></div>`,
    g.fuelLph?.p75 != null
      ? `<div class="tile"><div class="h">${icon("fuel")}Fuel · 75% prime</div><div class="v">${fmt(g.fuelLph.p75)}<small>L/h</small></div><div class="n">${g.fuelLph.p100 != null ? `${fmt(g.fuelLph.p100)} L/h at full prime` : "Diesel"}</div></div>`
      : `<div class="tile"><div class="h">${icon("fuel")}Fuel use</div><div class="v" style="font-size:14pt">On request</div><div class="n">Confirmed with the quotation</div></div>`,
    is50
      ? `<div class="tile"><div class="h">${icon("gauge")}Current at 400 V</div><div class="v">${fmt(amps400(g.prime.kva))}<small>A</small></div><div class="n">prime · ${fmt(amps400(g.standby.kva))} A standby</div></div>`
      : `<div class="tile"><div class="h">${icon("gauge")}Frequency</div><div class="v">60<small>Hz</small></div><div class="n">1800 rpm build</div></div>`,
  ].join("");

  const engineLine = [g.engine.cylinders && `${g.engine.cylinders} cylinders`, g.engine.displacementL && `${fmt(g.engine.displacementL)} L`, g.engine.cooling === "air" ? "air-cooled" : "water-cooled"]
    .filter(Boolean)
    .join(" · ");
  const features: [IconName, string, string][] = [
    ["engine", `${f.brand} ${g.engine.model} diesel engine`, engineLine],
    ["wave", "Alternator", alternatorText(g, "en")],
    ...(g.controller ? ([["screen", `Deep Sea Electronics ${g.controller}`, "Auto-start controller with protection and metering"]] as [IconName, string, string][]) : []),
    ["bolt", is50 ? "400/230 V · 3-phase · 50 Hz · 0.8 pf" : "60 Hz · 1800 rpm · 0.8 pf", is50 ? hz60Line(g) : "Voltage to order"],
    ["shield", "Warranty", warrantyText("en")],
  ];

  const fuel = fuelData(g);
  const bars = fuel ? fuelBars(fuel) : [];
  const max = Math.max(...bars.map((b) => b.v), 1);
  const wide = (fuel?.head.length ?? 0) > 2;
  const fuelTable = fuel
    ? `<table class="rt"><thead><tr>${fuel.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${fuel.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
    : "";
  const chart =
    bars.length >= 3
      ? `<div class="chart">${bars
          .map((b) => `<div class="bar${/^75/.test(b.label) ? " hi" : ""}"><b>${esc(b.text)}</b><i style="height:${Math.max(4, (b.v / max) * (wide ? 18 : 30))}mm"></i><span>${esc(b.label)}</span></div>`)
          .join("")}</div>`
      : "";

  const otherGroups = (d?.groups ?? []).filter((x) => x.title !== "Engine");
  const altGroups = otherGroups.filter((x) => /alternator/i.test(x.title));
  const restGroups = otherGroups.filter((x) => !/alternator/i.test(x.title));
  type Build = NonNullable<Genset["open"]>;
  const dims: [string, Build][] = [];
  if (g.open) dims.push(["Open set", g.open]);
  if (g.enclosed) dims.push([g.enclosed.container ? `Container (${g.enclosed.container})` : "Silent canopy", g.enclosed]);
  const lwh = (x: Build) => (x.l != null && x.w != null && x.h != null ? `${fmt(x.l)} × ${fmt(x.w)} × ${fmt(x.h)}` : "On request");
  const dimTable = dims.length
    ? `<section class="card"><table class="rt"><thead><tr><th>Build</th><th>L × W × H (mm)</th><th>Fuel tank</th><th>Weight</th><th>Sound at 7 m</th></tr></thead><tbody>${dims
        .map(([n, x]) => `<tr><td>${esc(n)}</td><td>${lwh(x)}</td><td>${x.tankL != null ? `${fmt(x.tankL)} L` : "–"}</td><td>${x.kg != null ? `${fmt(x.kg)} kg` : "–"}</td><td>${g.noiseDb && n !== "Open set" ? `${esc(String(g.noiseDb))} dB(A)` : "–"}</td></tr>`)
        .join("")}</tbody></table></section>`
    : `<p class="note">Dimensions and weights on request.</p>`;

  const marks = [f.brand, g.alternator.leroySomer && "Leroy-Somer", g.alternator.stamford && "Stamford", g.controller && "Deep Sea Electronics", g.breaker && (g.breaker === "schneider-acb" ? "Schneider Electric" : "LS")]
    .filter(Boolean)
    .join(", ");
  const a = site.address;
  let n = 3;
  const next = () => String(++n).padStart(2, "0");

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(g.code)} datasheet | ATA</title><style>${FONTS}${CSS}</style></head><body>

<section class="cover">
  <div class="lh">
    ${logo(27)}
    <div class="lh-co"><b>${esc(site.legalName.en)}</b><span>${esc(a.street.en)}, ${esc(a.city.en)}, ${esc(a.country.en)} · SAIF Zone Licence ${esc(site.licence.number)}</span><span class="k">Generators · Switchgear · Control panels</span></div>
    <div class="doc"><span>Product datasheet</span><b>ATA-DS-${esc(num)}</b></div>
  </div>
  <div class="hero">
    ${gridBg("g1", 26.5, 0.1)}
    <div class="hgrid">
      <div>
        <div class="chips"><span class="chip y">${esc(f.brand)} engine</span><span class="chip">${is50 ? "50 Hz · 1500 rpm" : "60 Hz · 1800 rpm"}</span>${builds.map((b) => `<span class="chip">${esc(b)}</span>`).join("")}</div>
        <div class="kicker">Diesel generating set</div>
        <h1 class="code">ATA-<em>${esc(num)}</em></h1>
        <ul class="lines">
          <li><b>${esc(f.brand)} ${esc(g.engine.model)}</b> engine</li>
          <li>${esc(alternatorText(g, "en"))}</li>
          ${g.controller ? `<li>Deep Sea Electronics <b>${esc(g.controller)}</b> controller</li>` : ""}
        </ul>
      </div>
      ${drawing(g)}
    </div>
  </div>
  <div class="tiles">${tiles}</div>
  <div class="cbody">
    <div>
      ${h2("01", "Overview")}
      <p class="ov"><b>${esc(g.code)}</b> is an ATA diesel generating set rated <b>${fmt(g.prime.kva)} kVA prime</b> and <b>${fmt(g.standby.kva)} kVA standby</b>${is50 ? " at 400/230 V, 50 Hz" : " at 60 Hz"} and 0.8 power factor, on a ${esc(f.brand)} ${esc(g.engine.model)} engine. The engine and alternator are made by the brands named; ATA supplies the set and integrates it with the panels and cables it needs.${only50 ? ' <span class="warn">Rated for 50 Hz only.</span>' : ""}</p>
      ${h2("02", "One supplier, one package")}
      <div class="pack">
        <div class="pk">${icon("panel")}<div><b>ATS / AMF panel</b>${frame ? `${frame} A frame for this set` : "Sized to the set"}</div></div>
        <div class="pk">${icon("sync")}<div><b>Synchronizing</b>Sets in parallel or with the mains</div></div>
        <div class="pk">${icon("cable")}<div><b>MDB &amp; cables</b>From the set to the main board</div></div>
        <div class="pk">${icon("tank")}<div><b>Fuel &amp; site</b>Day tank, silencer, heaters</div></div>
      </div>
    </div>
    <div>
      ${h2("03", "Key features")}
      <ul class="feat">${features.map(([ic, b, s]) => `<li><span class="ib">${icon(ic)}</span><div><b>${esc(b)}</b><span>${esc(s)}</span></div></li>`).join("")}</ul>
    </div>
  </div>
  <div class="cfoot">
    <div class="cf">${icon("pin")}<div><b>${esc(site.legalName.en)}</b>${esc(a.city.en)}, ${esc(a.country.en)} · Licence ${esc(site.licence.number)}</div></div>
    <div class="cf">${icon("globe")}<div><b>${esc(host)}</b>${esc(site.email.sales)}</div></div>
    <div class="cf">${icon("phone")}<div><b>${esc(site.phone.display)}</b>WhatsApp ${esc(site.whatsapp.display)}</div></div>
  </div>
</section>
${coverOnly ? "<style>body > :not(.cover) { display: none !important; }</style>" : ""}
${h2(next(), "Output ratings", "first")}
<section class="card"><table class="rt"><thead><tr><th>Rating · ${is50 ? "400/230 V · 50 Hz · 1500 rpm" : "60 Hz · 1800 rpm"} · 0.8 pf</th><th>kVA</th><th>kWe</th>${is50 ? "<th>Current at 400 V</th>" : ""}</tr></thead><tbody>
  <tr><td>Prime (PRP)</td><td>${fmt(g.prime.kva)}</td><td>${fmt(g.prime.kw)}</td>${is50 ? `<td>${fmt(amps400(g.prime.kva))} A</td>` : ""}</tr>
  <tr><td>Standby (ESP)</td><td>${fmt(g.standby.kva)}</td><td>${fmt(g.standby.kw)}</td>${is50 ? `<td>${fmt(amps400(g.standby.kva))} A</td>` : ""}</tr>
</tbody></table></section>
<p class="note">${is50 ? `${esc(hz60Line(g))}. ` : ""}Other voltages on request; derating for site temperature and altitude is confirmed on the quotation.</p>

<div class="grid" style="margin-top:5mm">
  <div>${card("Engine", engineRows(g))}</div>
  <div>
    <div class="dark">
      <h4>Reading the ratings</h4>
      <p><b>Prime (PRP)</b> is the power the set delivers on a varying load for an unlimited number of hours a year, with the average load over 24 hours kept below the prime rating, as ISO 8528-1 defines it.</p>
      <p><b>Standby (ESP)</b> is for a mains failure only, on a varying load, for a limited number of hours a year. It is not a rating for continuous running.</p>
      <h4>Warranty</h4>
      <p>${esc(warrantyText("en"))}.</p>
    </div>
    <div class="hl">
      <h4>Changeover panel for ${esc(g.code)}</h4>
      ${frame ? `<span class="big">${frame} A</span><p>ATS or AMF frame for this set's standby current at 400 V. We quote the panel and the cable with the set.</p>` : `<p>The ATS, AMF or synchronizing panel is sized to the set and the site, and quoted with it.</p>`}
    </div>
  </div>
</div>

${h2(next(), "Alternator and electrical")}
<div class="flow">${card("Alternator and control", alt)}${altGroups.map((x) => card(x.title, x.rows)).join("")}</div>

${fuel ? `${h2(next(), "Fuel consumption")}<div class="fuelw${wide || !chart ? " wide" : ""}"><section class="card">${fuelTable}</section>${chart}</div><p class="note">Typical values at the engine's published rating, on diesel to EN 590 or equivalent${chart ? ". The 75% load point is highlighted" : ""}. "~" marks an approximate value; "–" is not published.</p>` : ""}

${restGroups.length ? `${h2(next(), "Cooling, air, lubrication and exhaust")}<div class="flow">${restGroups.map((x) => card(x.title, x.rows)).join("")}</div>` : ""}

${d?.controllerFeatures?.length ? `${h2(next(), `Control system: Deep Sea Electronics ${g.controller ?? ""}`)}<section class="card pad">${ticks(d.controllerFeatures)}</section>` : ""}

${h2(next(), "Dimensions, weight and sound")}
${dimTable}
<p class="note">Dimensions and weights are guidance. Ask for the general arrangement drawing before civil, access or lifting work.</p>

<div class="grid" style="margin-top:1mm">
  <div>${h2(next(), "Standard scope of supply")}<section class="card pad">${ticks(scopeOf(g), "one")}</section></div>
  <div>${h2(next(), "Voltage")}<div class="volts">${is50 ? '<span class="volt">400/230 V · 50 Hz</span>' : '<span class="volt">60 Hz · 1800 rpm</span>'}<span class="volt o">Other voltages on request</span></div>
  <p class="note">3-phase, 4-wire, 0.8 power factor. Derating may apply at other voltages and site conditions.</p></div>
</div>

${h2(next(), "Options, quoted with the set")}
<div class="opts">${OPTIONS.map((o) => `<div class="opt"><h4>${icon(o.ic)}${esc(o.title)}</h4>${ticks(o.items, "one")}</div>`).join("")}</div>

<div class="contact">
  ${gridBg("g2", 22.7, 0.08)}
  ${logo(30, true)}
  <div><h4>Head office</h4><p><b>${esc(site.legalName.en)}</b><br>${esc(a.street.en)}, ${esc(a.city.en)}<br>P.O. Box ${esc(a.poBox)}, ${esc(a.country.en)} · SAIF Zone Licence ${esc(site.licence.number)}</p></div>
  <div><h4>Quotation</h4><p><b>${esc(site.phone.display)}</b> · phone<br><b>${esc(site.whatsapp.display)}</b> · WhatsApp<br><a href="mailto:${esc(site.email.sales)}">${esc(site.email.sales)}</a><br><a href="https://${esc(url)}">${esc(url)}</a></p></div>
</div>

<div class="fine">
  <p><b>Data.</b> Typical values for the model; they may change without notice. The quotation and order confirmation govern. Items shown as "On request" are confirmed with the quotation. No prices are shown on this datasheet.</p>
  <p><b>Trademarks.</b> ${esc(marks)} ${marks.includes(",") ? "are trademarks of their respective owners" : "is a trademark of its owner"}. Brands we supply; ATA does not make the engine or the alternator.</p>
</div>
</body></html>`;
}

function header(g: Genset) {
  const f = familyInfo(g.family);
  return `<style>#header{padding:0!important}</style><div style="position:relative;width:100%;height:20mm;margin:0;padding:0 13mm;display:flex;align-items:center;justify-content:space-between;background:#fff;box-sizing:border-box;font-family:Helvetica,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact">
${logo(14)}
<div style="text-align:right"><div style="font-size:6pt;font-weight:700;letter-spacing:0.34em;color:#1456a8">PRODUCT DATASHEET</div><div style="margin-top:1mm;font-size:10pt;font-weight:700;color:#0b2545">${esc(g.code)} <span style="color:#8a6a00">·</span> ${esc(f.brand)} ${esc(g.engine.model)}</div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:1mm;background:#0b2545"></div><div style="position:absolute;left:0;bottom:0;width:38mm;height:1mm;background:#f5c518"></div></div>`;
}

function footer(g: Genset) {
  return `<style>#footer{padding:0!important}</style><div style="width:100%;margin:0 13mm;padding-top:2mm;border-top:0.3mm solid #dbe5f1;font:6.4pt Helvetica,Arial,sans-serif;color:#64748b;display:flex;justify-content:space-between;-webkit-print-color-adjust:exact">
<span>${esc(site.legalName.en)} · SAIF Zone Licence ${esc(site.licence.number)} · ${esc(host)}</span>
<span>ATA-DS-${esc(g.code.replace(/^ATA-/, ""))} · Rev ${REV} · <b style="color:#0b2545"><span class="pageNumber"></span></b> / <span class="totalPages"></span></span></div>`;
}

async function render(page: Page, content: string, hf?: { header: string; footer: string }) {
  await page.setContent(content, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  return page.pdf({
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: Boolean(hf),
    headerTemplate: hf?.header ?? "<span></span>",
    footerTemplate: hf?.footer ?? "<span></span>",
    // Untagged keeps each sheet small; the model page carries the same data as HTML.
    tagged: process.env.DS_TAGGED === "1",
  });
}

async function main() {
  const want = process.argv.slice(2).map((s) => s.toUpperCase());
  const list = want.length ? gensets.filter((g) => want.includes(g.code)) : gensets;
  if (!list.length) throw new Error(`No models match ${want.join(", ")}`);
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let bytes = 0;
  for (const g of list) {
    const file = join(OUT, `${g.code}.pdf`);
    // Chrome prints the running header and footer on every page, so the cover is rendered on its own
    // (no header/footer) and swapped in for page 1; page numbers of the inner pages stay right.
    const full = await PDFDocument.load(await render(page, html(g), { header: header(g), footer: footer(g) }));
    const cover = await PDFDocument.load(await render(page, html(g, true)));
    // A fresh document copies only what its pages use (removePage would leave the old cover's objects behind).
    const out = await PDFDocument.create();
    out.addPage((await out.copyPages(cover, [0]))[0]);
    for (const p of await out.copyPages(full, full.getPageIndices().slice(1))) out.addPage(p);
    out.setTitle(`${g.code} datasheet | ATA`);
    out.setAuthor(site.legalName.en);
    out.setSubject(`${familyInfo(g.family).brand} ${g.engine.model} diesel generating set, ${fmt(g.prime.kva)} kVA prime`);
    out.setCreator("ATA");
    out.setProducer("ATA");
    writeFileSync(file, await out.save());
    bytes += statSync(file).size;
  }
  await browser.close();
  console.log(`datasheets: ${list.length} PDF(s) in public/datasheets (${(bytes / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
