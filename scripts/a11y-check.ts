/**
 * axe-core (WCAG 2.1 A/AA) on key pages of a running build, in EN and AR, light and dark.
 * Fails on any violation. CI runs it after `next start`; locally:
 *
 *   BASE_URL=http://localhost:3100 CHROME_PATH=/path/to/chrome npm run check:a11y
 */
import { chromium, type Page } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { locales } from "../src/i18n/routing";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const PAGES = [
  "",
  "/generators",
  "/generators/cummins",
  "/generators/cummins/ata-c150",
  "/switchgear",
  "/switchgear/mdb",
  "/cables/armoured-cables",
  "/tools/cable-size-calculator",
  "/tools/panel-rfq-builder",
  "/request-quote",
  "/contact",
  "/news",
  "/news/cable-sizing-uae-guide",
];
const SCHEMES = ["light", "dark"] as const;

/**
 * Audits the settled page: scrolls through it so every scroll reveal plays (src/app/motion.css),
 * then waits for entrances (finite animations and transitions) to finish. Otherwise axe samples
 * text mid-fade and reports contrast that no reader sees once it has arrived.
 */
// A string, not a function: tsx would inject its __name helper, which the page does not have.
const SETTLE = `(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) {
    scrollTo(0, y);
    await wait(60);
  }
  scrollTo(0, 0);
  await wait(900); // GSAP scrubs (scenes.ts) ease back to the top over ~0.6 s
  const running = () =>
    document.getAnimations().filter((a) => a.playState === "running" && a.timeline === document.timeline && Number.isFinite(a.effect?.getComputedTiming().endTime ?? Infinity));
  const until = Date.now() + 6000;
  await wait(100);
  while (running().length && Date.now() < until) await Promise.race([Promise.all(running().map((a) => a.finished.catch(() => null))), wait(400)]);
})()`;

async function settle(page: Page) {
  await page.evaluate(SETTLE);
}

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  const failures: string[] = [];
  let checked = 0;
  try {
    for (const colorScheme of SCHEMES) {
      const ctx = await browser.newContext({ colorScheme, viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
      const page = await ctx.newPage();
      for (const locale of locales) {
        for (const p of PAGES) {
          const url = `${BASE}/${locale}${p}`;
          const res = await page.goto(url, { waitUntil: "networkidle" });
          if (!res?.ok()) {
            failures.push(`${url} [${colorScheme}]: HTTP ${res?.status()}`);
            continue;
          }
          await settle(page);
          const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
          checked++;
          for (const v of violations) {
            const nodes = v.nodes.slice(0, 3).map((n) => `      ${n.target.join(" ")}: ${n.failureSummary?.split("\n")[1]?.trim() ?? ""}`);
            failures.push(`${url} [${colorScheme}] ${v.impact} ${v.id}: ${v.help} (${v.nodes.length})\n${nodes.join("\n")}`);
          }
        }
      }
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
  if (failures.length) {
    console.error(`axe: ${failures.length} problem(s)\n${failures.join("\n")}`);
    process.exit(1);
  }
  console.log(`axe passed: ${checked} page views (${PAGES.length} pages × ${locales.length} locales × ${SCHEMES.length} schemes)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
