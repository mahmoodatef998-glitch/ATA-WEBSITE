import { describe, expect, it } from "vitest";
import { ALIASES, redirects } from "./redirects";
import { getRoutes } from "./routes";

const live = new Set(getRoutes().map((r) => r.path));

describe("redirects", () => {
  it("point at live routes only (no chains, no 404 targets)", () => {
    for (const [from, to] of Object.entries(ALIASES)) {
      expect(live.has(to), `${from} → ${to}`).toBe(true);
      expect(ALIASES[to], `${to} is itself redirected`).toBeUndefined();
    }
  });

  it("never shadow a live page, a child of one, or the app's own folders", () => {
    for (const from of Object.keys(ALIASES)) {
      expect(live.has(from), from).toBe(false);
      for (const p of live) if (p !== "/") expect(from.startsWith(`${p}/`), `${from} under ${p}`).toBe(false);
      expect(/^\/(en|ar|admin|api|_next|_vercel)(\/|$)/.test(from), from).toBe(false);
    }
  });

  it("use lowercase, slash-led, extension-less sources", () => {
    for (const from of Object.keys(ALIASES)) expect(from).toMatch(/^\/[a-z0-9-]+(\/[a-z0-9-]+)*$/);
  });

  it("serve each alias with and without a locale, permanently", () => {
    expect(redirects).toHaveLength(Object.keys(ALIASES).length * 2);
    expect(redirects.every((r) => r.permanent)).toBe(true);
    expect(redirects).toContainEqual({ source: "/:locale(en|ar)/contact-us", destination: "/:locale/contact", permanent: true });
    expect(redirects).toContainEqual({ source: "/blog", destination: "/news", permanent: true });
  });
});
