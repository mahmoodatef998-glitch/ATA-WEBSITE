import { describe, expect, it } from "vitest";
import { ALIASES, MOVED, redirects } from "./redirects";
import { getRoutes } from "./routes";

const live = new Set(getRoutes().map((r) => r.path));

describe("redirects", () => {
  it("point at live routes only (no chains, no 404 targets)", () => {
    const all: Record<string, string> = { ...ALIASES, ...MOVED };
    for (const [from, to] of Object.entries(all)) {
      expect(live.has(to), `${from} → ${to}`).toBe(true);
      expect(all[to], `${to} is itself redirected`).toBeUndefined();
    }
  });

  it("move only pages that are no longer live", () => {
    for (const from of Object.keys(MOVED)) {
      expect(live.has(from), from).toBe(false);
      expect(ALIASES[from], from).toBeUndefined();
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
    for (const from of [...Object.keys(ALIASES), ...Object.keys(MOVED)]) expect(from).toMatch(/^\/[a-z0-9-]+(\/[a-z0-9-]+)*$/);
  });

  it("serve each alias with and without a locale, permanently", () => {
    expect(redirects).toHaveLength((Object.keys(ALIASES).length + Object.keys(MOVED).length) * 2);
    expect(redirects).toContainEqual({ source: "/:locale(en|ar)/brands/cummins", destination: "/:locale/generators/cummins", permanent: true });
    expect(redirects.every((r) => r.permanent)).toBe(true);
    expect(redirects).toContainEqual({ source: "/:locale(en|ar)/contact-us", destination: "/:locale/contact", permanent: true });
    expect(redirects).toContainEqual({ source: "/blog", destination: "/news", permanent: true });
  });
});
