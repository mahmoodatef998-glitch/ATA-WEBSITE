import { describe, expect, it } from "vitest";
import { indexNowBody, indexNowPayload } from "./indexnow";
import { SITE_URL } from "./site";

describe("indexnow", () => {
  it("sends every path in both locales with the key file location", () => {
    const b = indexNowBody(["/news/x", "/news/x"], "abcd1234");
    expect(b.host).toBe(new URL(SITE_URL).host);
    expect(b.keyLocation).toBe(`${SITE_URL}/abcd1234.txt`);
    expect(b.urlList).toEqual([`${SITE_URL}/en/news/x`, `${SITE_URL}/ar/news/x`]);
  });

  it("drops URLs on other hosts and junk", () => {
    const b = indexNowPayload([`${SITE_URL}/en`, "https://example.com/en", "not a url"], "abcd1234");
    expect(b.urlList).toEqual([`${SITE_URL}/en`]);
  });
});
