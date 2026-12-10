/**
 * SEO gate (fails CI): titles 45–62 chars after fitTitle(), descriptions 130–158,
 * unique titles/descriptions per locale, ≥600 words on long-form pages,
 * 3–7 FAQs per long-form page, AR meta written in Arabic.
 */
import { getRoutes, pageText } from "../src/lib/routes";
import { fitTitle, TITLE_MIN, TITLE_MAX, DESC_MIN, DESC_MAX } from "../src/lib/seo";
import { wordCount } from "../src/lib/utils";
import { locales } from "../src/i18n/routing";

const MIN_WORDS = 600;
const errors: string[] = [];
const seen = new Map<string, string>();

// Scheduled and ⚠️ draft articles too: they must pass before their day, not on it.
const routes = getRoutes({ includeScheduled: true });
for (const r of routes) {
  for (const l of locales) {
    const m = r.meta[l];
    const title = fitTitle(m.title);
    const where = `[${l}] ${r.path}`;
    if (title.length < TITLE_MIN || title.length > TITLE_MAX) errors.push(`${where} title ${title.length} chars: "${title}"`);
    if (m.description.length < DESC_MIN || m.description.length > DESC_MAX)
      errors.push(`${where} description ${m.description.length} chars`);
    for (const [kind, v] of [["title", title], ["description", m.description]] as const) {
      const key = `${l}:${kind}:${v}`;
      if (seen.has(key)) errors.push(`${where} duplicate ${kind} (also ${seen.get(key)})`);
      seen.set(key, r.path);
    }
    if (l === "ar" && !/[؀-ۿ]/.test(m.title)) errors.push(`${where} AR title has no Arabic text`);
    if (r.content) {
      const page = r.content[l];
      const words = wordCount(pageText(page));
      if (words < MIN_WORDS) errors.push(`${where} only ${words} words (min ${MIN_WORDS})`);
      if (page.faqs.length < 3 || page.faqs.length > 7) errors.push(`${where} has ${page.faqs.length} FAQs (3–7)`);
    }
  }
}

if (errors.length) {
  console.error(`check:seo failed (${errors.length}):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
const live = getRoutes().length;
console.log(`check:seo passed: ${routes.length} routes × ${locales.length} locales (${live} live, ${routes.length - live} scheduled or awaiting review)`);
