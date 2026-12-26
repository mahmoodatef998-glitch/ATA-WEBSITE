import { describe, expect, it } from "vitest";
import { splitWords } from "./words";

// The word-by-word heading reveal wraps each word in an inline-block; the text must be unchanged.
describe("splitWords", () => {
  it("splits English on spaces and keeps the text", () => {
    const h = "LV switchgear, panels and cables in the UAE";
    expect(splitWords(h)).toHaveLength(8);
    expect(splitWords(h).join(" ")).toBe(h);
  });

  it("keeps consecutive Latin words together inside Arabic text (bidi order)", () => {
    const h = "علامة Schneider Electric في الإمارات";
    expect(splitWords(h)).toEqual(["علامة", "Schneider Electric", "في", "الإمارات"]);
    expect(splitWords(h).join(" ")).toBe(h);
  });

  it("does not merge a Latin word into an Arabic word", () => {
    expect(splitWords("لوحات ATS وAMF")).toEqual(["لوحات", "ATS", "وAMF"]);
  });
});
