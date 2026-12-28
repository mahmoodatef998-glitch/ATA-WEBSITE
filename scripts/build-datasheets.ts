/**
 * ATA generating set datasheets: one A4 PDF per model in public/datasheets/<code>.pdf (English).
 * Letterhead and layout are ATA's own, built from the brand tokens and the public facts in src/lib/site.ts
 * (legal name, licence, address, phone, email). No prices. Run after changing src/content/gensets:
 *   npm run datasheets            (all models)
 *   npm run datasheets ATA-C150   (one or more codes)
 */
import { mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "playwright";
import { SITE_URL, site } from "../src/lib/site";
import { alternatorText, detailOf, familyInfo, fmt, gensets, modelPath, specGroups, warrantyText, BREAKER, amps400, type Genset } from "../src/lib/gensets";

/** Revision printed on every sheet. Bump when the data or the layout changes. */
const REV = "2026-12-28";
const OUT = join(process.cwd(), "public", "datasheets");
const LOGO = readFileSync(join(process.cwd(), "public", "brand", "logo.svg"), "utf8").replace(/<!--[\s\S]*?-->/g, "");

/** Static Inter (@fontsource/inter): embeds as small TrueType subsets, where the variable font prints as Type 3 outlines. */
const FONTS = [400, 500, 600, 700, 800]
  .map((w) => {
    const b64 = readFileSync(join(process.cwd(), "node_modules", "@fontsource", "inter", "files", `inter-latin-${w}-normal.woff2`)).toString("base64");
    return `@font-face { font-family: Inter; font-weight: ${w}; font-style: normal; src: url(data:font/woff2;base64,${b64}) format("woff2"); }`;
  })
  .join("\n");

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const host = SITE_URL.replace(/^https?:\/\//, "");

const CSS = `
@page { size: A4; margin: 12mm 13mm 16mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font: 400 8pt/1.36 Inter, "Helvetica Neue", Arial, sans-serif; color: #0f172a; }
.lh { display: flex; justify-content: space-between; align-items: flex-start; gap: 8mm; }
.mark { display: flex; align-items: center; gap: 3mm; }
.mark svg { width: 14mm; height: 14mm; }
.word b { display: block; font-size: 20pt; font-weight: 800; letter-spacing: -0.02em; color: #0b2545; line-height: 1; }
.word span { display: block; margin-top: 1mm; font-size: 6.4pt; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #475569; }
.co { text-align: right; font-size: 6.8pt; line-height: 1.5; color: #475569; }
.co strong { display: block; color: #0b2545; font-size: 7.2pt; font-weight: 700; }
.rule { position: relative; height: 1.1mm; margin: 3.5mm 0 5mm; background: #0b2545; border-radius: 1mm; }
.rule::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 34mm; background: #f5c518; border-radius: 1mm; }
.eyebrow { font-size: 6.8pt; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #1456a8; }
h1 { margin: 1.5mm 0 0; font-size: 28pt; font-weight: 800; letter-spacing: -0.02em; color: #0b2545; line-height: 1.05; }
.sub { margin-top: 1.5mm; font-size: 10pt; color: #475569; }
.tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin: 4mm 0 1mm; }
.tile { border: 0.3mm solid #e2e8f0; background: #f6f9fd; border-radius: 2mm; padding: 2.6mm 3mm; }
.tile span { display: block; font-size: 6.4pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #475569; }
.tile b { display: block; margin-top: 0.8mm; font-size: 13pt; font-weight: 800; color: #0b2545; }
.tile small { font-size: 7pt; color: #475569; font-weight: 500; }
.intro { margin: 4mm 0 0; font-size: 9pt; color: #334155; }
h2 { margin: 4.5mm 0 2.2mm; padding-left: 2.4mm; border-left: 1.1mm solid #f5c518; font-size: 8.4pt; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; color: #0b2545; break-after: avoid; }
.grid { column-count: 2; column-gap: 5mm; }
.box { display: block; margin: 0 0 3mm; border: 0.3mm solid #e2e8f0; border-radius: 2mm; overflow: hidden; break-inside: avoid; }
.box h3 { margin: 0; padding: 1.4mm 2.6mm; background: #0b2545; color: #fff; font-size: 7.6pt; font-weight: 700; letter-spacing: 0.04em; }
table { width: 100%; border-collapse: collapse; }
td, th { padding: 0.9mm 2.6mm; vertical-align: top; text-align: left; }
tr:nth-child(even) td, tr:nth-child(even) th { background: #f6f9fd; }
.kv th { width: 44%; font-weight: 500; color: #475569; }
.kv td { font-weight: 600; }
.fuel th { background: #e6f0fb; font-weight: 700; color: #0b2545; }
.fuel td { font-variant-numeric: tabular-nums; }
ul { margin: 0; padding: 0; list-style: none; }
.ticks { display: grid; grid-template-columns: 1fr 1fr; gap: 0.8mm 5mm; }
.ticks li { position: relative; padding-left: 4mm; }
.ticks li::before { content: ""; position: absolute; left: 0; top: 1.3mm; width: 2mm; height: 1.1mm; border-left: 0.45mm solid #1456a8; border-bottom: 0.45mm solid #1456a8; transform: rotate(-45deg); }
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; break-inside: avoid; }
.panel { border: 0.3mm solid #e2e8f0; border-radius: 2mm; padding: 3mm; break-inside: avoid; }
.panel.volt { border-left: 1.1mm solid #f5c518; background: #f6f9fd; }
.panel h3 { margin: 0 0 1.5mm; font-size: 8pt; font-weight: 800; color: #0b2545; }
.notes { margin-top: 5mm; font-size: 6.9pt; color: #475569; break-inside: avoid; }
.notes p { margin: 0 0 1.2mm; }
.cta { margin-top: 5mm; display: flex; justify-content: space-between; align-items: center; gap: 4mm; padding: 3.5mm 4mm; border-radius: 2mm; background: #0b2545; color: #fff; break-inside: avoid; }
.cta b { font-size: 10pt; }
.cta span { font-size: 7.6pt; color: #e6f0fb; }
.cta a { color: #f5c518; text-decoration: none; font-weight: 700; }
`;

function kvTable(rows: [string, string][]) {
  return `<table class="kv">${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</table>`;
}

function scopeOf(g: Genset): string[] {
  const brand = familyInfo(g.family).brand;
  const tank = g.enclosed?.tankL ?? g.open?.tankL ?? null;
  return [
    `${brand} ${g.engine.model} diesel engine, ${g.engine.cooling === "air" ? "air-cooled" : "radiator-cooled"}`,
    `Alternator: ${alternatorText(g, "en")}`,
    ...(g.controller ? [`Deep Sea Electronics ${g.controller} controller`] : []),
    ...(g.breaker ? [BREAKER[g.breaker].en] : []),
    ...(tank ? [`Base frame with built-in fuel tank, ${fmt(tank)} L`] : []),
    ...(g.enclosed ? [g.enclosed.container ? `Containerised build: ${g.enclosed.container}` : "Weatherproof, sound-attenuated canopy"] : []),
  ];
}

const OPTIONS = [
  "ATS or AMF changeover panel, sized to the set",
  "Synchronizing panel for sets in parallel",
  "Main distribution board (MDB) and LV cables",
  "Remote monitoring through the controller",
  "External day tank for longer autonomy",
  "Load bank test at commissioning",
];

function html(g: Genset) {
  const f = familyInfo(g.family);
  const d = detailOf(g);
  const groups = specGroups(g, "en");
  const url = `${SITE_URL}/en${modelPath(g)}`;
  const tiles: [string, string, string][] = [
    ["Prime (PRP)", `${fmt(g.prime.kva)} kVA`, `${fmt(g.prime.kw)} kWe`],
    ["Standby (ESP)", `${fmt(g.standby.kva)} kVA`, `${fmt(g.standby.kw)} kWe`],
    g.hz === 50 ? ["Prime current", `${fmt(amps400(g.prime.kva))} A`, "at 400 V"] : ["Frequency", "60 Hz", "1800 rpm"],
    g.fuelLph ? ["Fuel at 100% prime", `${fmt(g.fuelLph.p100)} L/h`, "diesel"] : ["Fuel", "On request", ""],
  ];
  const marks = [f.brand, g.alternator.leroySomer && "Leroy-Somer", g.alternator.stamford && "Stamford", g.controller && "Deep Sea Electronics", g.breaker && (g.breaker === "schneider-acb" ? "Schneider Electric" : "LS")].filter(Boolean).join(", ");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(g.code)} datasheet | ATA</title>
<style>${FONTS}${CSS}</style></head><body>
<header class="lh">
  <div class="mark">${LOGO}<div class="word"><b>ATA</b><span>${esc(site.tagline.en)}</span></div></div>
  <div class="co"><strong>${esc(site.legalName.en)}</strong>
    ${esc(site.address.street.en)}, ${esc(site.address.city.en)}, ${esc(site.address.country.en)} · P.O. Box ${esc(site.address.poBox)}<br>
    SAIF Zone Commercial Licence No. ${esc(site.licence.number)}<br>
    ${esc(site.phone.display)} · ${esc(site.email.sales)} · ${esc(host)}</div>
</header>
<div class="rule"></div>
<div class="eyebrow">Diesel generating set · Datasheet · ATA-${f.letter} range</div>
<h1>${esc(g.code)}</h1>
<div class="sub">${fmt(g.prime.kva)} kVA prime / ${fmt(g.standby.kva)} kVA standby · ${esc(f.brand)} ${esc(g.engine.model)} · ${g.hz === 50 ? "400/230 V, 50 Hz, 3-phase" : "60 Hz, 1800 rpm"} · 0.8 pf</div>
<div class="tiles">${tiles.map(([k, v, s]) => `<div class="tile"><span>${esc(k)}</span><b>${esc(v)}</b><small>${esc(s)}</small></div>`).join("")}</div>
<p class="intro">${esc(g.code)} is an ATA diesel generating set built on a ${esc(f.brand)} ${esc(g.engine.model)} engine. ATA supplies and integrates the set with the changeover panel, distribution board and cables it needs; the engine and alternator are made by the brands named.</p>

<h2>Specifications</h2>
<div class="grid">${groups.map((s) => `<section class="box"><h3>${esc(s.title)}</h3>${kvTable(s.rows)}</section>`).join("")}</div>

${d ? `<h2>Detailed technical data</h2><div class="grid">${d.fuel ? `<section class="box"><h3>Fuel consumption by load</h3><table class="fuel"><tr>${d.fuel.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${d.fuel.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></section>` : ""}${d.groups.map((gr) => `<section class="box"><h3>${esc(gr.title)}</h3>${kvTable(gr.rows)}</section>`).join("")}</div>` : ""}

${d?.controllerFeatures ? `<h2>Controller features</h2><ul class="ticks">${d.controllerFeatures.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}

<h2>Scope and options</h2>
<div class="cols">
  <div class="panel"><h3>Standard scope</h3><ul class="ticks" style="grid-template-columns:1fr">${scopeOf(g).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
  <div class="panel volt"><h3>Options, quoted with the set</h3><ul class="ticks" style="grid-template-columns:1fr">${OPTIONS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
</div>

<div class="notes">
  <p><b>Ratings.</b> Prime (PRP) and standby (ESP) are the duty ratings defined in ISO 8528-1, stated at 0.8 power factor. Derating for site temperature and altitude, and the final scope, are confirmed on the quotation.</p>
  <p><b>Warranty.</b> ${esc(warrantyText("en"))}.</p>
  <p><b>Data.</b> Figures are typical values for the model and may change without notice; the quotation and order confirmation govern. Values shown as "On request" are confirmed with the quotation.</p>
  <p><b>Trademarks.</b> ${esc(marks)} ${marks.includes(",") ? "are trademarks" : "is a trademark"} of ${marks.includes(",") ? "their respective owners" : "its owner"}. Brands we supply.</p>
</div>

<div class="cta"><div><b>Quotation for ${esc(g.code)}</b><br><span>Send your load list, duty and site details. We reply with a written quotation for the set and its panel.</span></div>
<span><a href="mailto:${esc(site.email.sales)}">${esc(site.email.sales)}</a> · ${esc(site.phone.display)}<br><a href="${esc(url)}">${esc(host)}${esc(`/en${modelPath(g)}`)}</a></span></div>
</body></html>`;
}

function footer(g: Genset) {
  return `<div style="width:100%;padding:0 13mm;font:6.6pt Helvetica,Arial,sans-serif;color:#475569;display:flex;justify-content:space-between;-webkit-print-color-adjust:exact">
<span>${esc(site.legalName.en)} · SAIF Zone Licence ${esc(site.licence.number)}</span>
<span>ATA-DS-${esc(g.code.replace(/^ATA-/, ""))} · Rev ${REV} · Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;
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
    await page.setContent(html(g), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const file = join(OUT, `${g.code}.pdf`);
    await page.pdf({
      path: file,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: footer(g),
      // Untagged keeps each sheet near 90 kB (tagged ≈ 160 kB); the model page carries the same data as HTML.
      tagged: process.env.DS_TAGGED === "1",
    });
    bytes += statSync(file).size;
  }
  await browser.close();
  console.log(`datasheets: ${list.length} PDF(s) in public/datasheets (${(bytes / 1024 / 1024).toFixed(1)} MB)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
