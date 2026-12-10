/**
 * IndexNow: tells Bing (and the other IndexNow engines) that URLs changed, so new or removed
 * articles are recrawled within hours. Google does not use IndexNow; it reads the sitemap.
 * Only production deployments ping, so previews and local runs never announce URLs.
 */
import { locales } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";
import { urlFor } from "@/lib/seo";
import { indexNowKey } from "./indexnow-key";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/** The JSON body IndexNow expects, for absolute URLs. URLs on any other host are dropped (IndexNow rejects the batch). */
export function indexNowPayload(urls: string[], key: string) {
  const host = new URL(SITE_URL).host;
  return {
    host,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList: [...new Set(urls)].filter((u) => URL.canParse(u) && new URL(u).host === host),
  };
}

/** Same, for locale-less paths (each is sent in every locale). */
export const indexNowBody = (paths: string[], key: string) =>
  indexNowPayload(paths.flatMap((p) => locales.map((l) => urlFor(l, p))), key);

/** Best effort: never throws, never blocks a save for more than 4 s. */
export async function pingIndexNow(paths: string[]): Promise<boolean> {
  const key = indexNowKey();
  if (!key || !paths.length || process.env.VERCEL_ENV !== "production") return false;
  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowBody(paths, key)),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.error(`[indexnow] ${res.status} for ${paths.join(", ")}`);
    return res.ok;
  } catch (e) {
    console.error("[indexnow] ping failed", e instanceof Error ? e.message : e);
    return false;
  }
}
