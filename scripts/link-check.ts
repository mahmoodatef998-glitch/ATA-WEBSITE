/**
 * Crawls a running build (BASE_URL, default http://localhost:3000) starting from every
 * registered route in both locales. Fails on: non-200 pages, internal links that
 * redirect or 404, canonicals that don't point at the page itself (with SITE_URL
 * swapped for BASE_URL), noindex on pages the registry marks indexable, a missing
 * FAQPage JSON-LD block, and any H1 count other than one.
 */
import { getRoutes } from "../src/lib/routes";
import { locales } from "../src/i18n/routing";
import { SITE_URL } from "../src/lib/site";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const errors: string[] = [];
const checked = new Map<string, number>();
const indexable = new Set<string>();
const queue: string[] = [];

for (const r of getRoutes()) {
  for (const l of locales) {
    const p = `/${l}${r.path === "/" ? "" : r.path}`;
    queue.push(p);
    if (r.index) indexable.add(p);
  }
}

const attr = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => m[1]);

async function visit(path: string) {
  if (checked.has(path)) return;
  const res = await fetch(BASE + path, { redirect: "manual" });
  checked.set(path, res.status);
  if (res.status !== 200) {
    errors.push(`${path} → ${res.status}${res.headers.get("location") ? ` (${res.headers.get("location")})` : ""}`);
    return;
  }
  if (!(res.headers.get("content-type") ?? "").includes("text/html")) return;
  const html = await res.text();

  const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/g)[0];
  const expected = SITE_URL + path;
  if (!canonical) errors.push(`${path}: no canonical`);
  else if (canonical !== expected) errors.push(`${path}: canonical ${canonical} ≠ ${expected}`);

  const robots = attr(html, /<meta name="robots" content="([^"]+)"/g)[0] ?? "";
  if (indexable.has(path) && /noindex/.test(robots)) errors.push(`${path}: noindex on an indexable page`);

  // Every page carries FAQ JSON-LD (brief: phase 4 acceptance).
  if (!/"@type":"FAQPage"/.test(html)) errors.push(`${path}: no FAQPage JSON-LD`);

  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) errors.push(`${path}: ${h1} <h1> elements`);

  for (const href of attr(html, /<a [^>]*href="([^"#?]+)[^"]*"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    if (/\.(svg|png|jpg|webp|txt|xml)$/.test(href)) continue;
    if (!checked.has(href) && !queue.includes(href)) queue.push(href);
  }
}

(async () => {
  while (queue.length) {
    const batch = queue.splice(0, 8);
    await Promise.all(batch.map(visit));
  }
  if (errors.length) {
    console.error(`check:links failed (${errors.length}):\n- ${errors.join("\n- ")}`);
    process.exit(1);
  }
  console.log(`check:links passed: ${checked.size} pages`);
})();
