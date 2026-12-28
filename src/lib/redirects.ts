/**
 * Permanent (308) redirects for URLs people type, guess or copied from old listings.
 * Add an entry BEFORE renaming a route. Keep chains flat: every target is a live route
 * (redirects.test.ts checks this against src/lib/routes.ts).
 *
 * Each alias is served three ways:
 *   /en/<alias> and /ar/<alias> → the same locale's page
 *   /<alias> (no locale)        → /<target>; the locale middleware then picks EN or AR from the browser,
 *                                  exactly as for any other locale-less URL.
 * No imports: next.config.ts loads this file at build time.
 */
export const ALIASES: Record<string, string> = {
  "/contact-us": "/contact",
  "/contactus": "/contact",
  "/about-us": "/about",
  "/aboutus": "/about",
  "/company": "/about",
  "/quote": "/request-quote",
  "/get-a-quote": "/request-quote",
  "/request-a-quote": "/request-quote",
  "/rfq": "/request-quote",
  "/blog": "/news",
  "/articles": "/news",
  "/insights": "/news",
  "/cable-calculator": "/tools/cable-size-calculator",
  "/cable-size-calculator": "/tools/cable-size-calculator",
  "/rfq-builder": "/tools/panel-rfq-builder",
  "/panel-rfq-builder": "/tools/panel-rfq-builder",
  "/privacy-policy": "/privacy",
  "/terms-and-conditions": "/terms",
  "/terms-of-use": "/terms",
};

/**
 * Pages that moved. Unlike ALIASES these may sit under a live hub (the old child path is gone, the hub stays).
 * Engine brand pages moved into the generators family on 28 Dec 2026.
 */
export const MOVED: Record<string, string> = {
  "/brands/cummins": "/generators/cummins",
  "/brands/perkins": "/generators/perkins",
  "/brands/kubota": "/generators/kubota",
  "/brands/baudouin": "/generators/baudouin",
};

type Redirect = { source: string; destination: string; permanent: true };

export const redirects: Redirect[] = Object.entries({ ...ALIASES, ...MOVED }).flatMap(([from, to]) => [
  { source: `/:locale(en|ar)${from}`, destination: `/:locale${to}`, permanent: true as const },
  { source: from, destination: to, permanent: true as const },
]);
