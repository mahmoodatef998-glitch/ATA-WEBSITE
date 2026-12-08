/**
 * Announces every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver…). Run once at launch
 * and after bulk changes; single article saves already ping from the admin.
 *
 *   INDEXNOW_KEY=… npm run indexnow            # reads $SITE_URL/sitemap.xml
 *   INDEXNOW_KEY=… npm run indexnow -- --dry   # prints what would be sent
 *
 * The key must already be live at $SITE_URL/<key>.txt (same INDEXNOW_KEY in Vercel), or engines reject it.
 */
import { INDEXNOW_ENDPOINT, indexNowPayload } from "../src/lib/indexnow";
import { indexNowKey } from "../src/lib/indexnow-key";
import { SITE_URL } from "../src/lib/site";

const dry = process.argv.includes("--dry");

async function main() {
  const key = indexNowKey();
  if (!key) throw new Error("INDEXNOW_KEY is missing or invalid (8–128 letters, digits or dashes).");

  const sitemap = await fetch(`${SITE_URL}/sitemap.xml`, { cache: "no-store" });
  if (!sitemap.ok) throw new Error(`sitemap.xml: HTTP ${sitemap.status}`);
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  const body = indexNowPayload(urls, key);
  console.log(`${body.urlList.length} URL(s) on ${body.host} (sitemap listed ${urls.length})`);
  if (!body.urlList.length) throw new Error("Nothing to send: does SITE_URL match the sitemap host?");

  const keyFile = await fetch(body.keyLocation, { cache: "no-store" });
  if (!keyFile.ok || (await keyFile.text()).trim() !== key) {
    throw new Error(`${body.keyLocation} does not serve the key; set INDEXNOW_KEY in Vercel and redeploy first.`);
  }
  if (dry) {
    console.log(body.urlList.slice(0, 10).join("\n") + (body.urlList.length > 10 ? "\n…" : ""));
    return;
  }

  // IndexNow takes up to 10,000 URLs per request.
  for (let i = 0; i < body.urlList.length; i += 10_000) {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ...body, urlList: body.urlList.slice(i, i + 10_000) }),
    });
    // 200 = accepted, 202 = accepted, key validation pending.
    if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow: HTTP ${res.status} ${await res.text()}`);
    console.log(`IndexNow: HTTP ${res.status}`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
