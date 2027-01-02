import { GA_CSP } from "@/lib/analytics";

export function buildCsp(nonce: string, opts: { admin?: boolean } = {}): string {
  const dev = process.env.NODE_ENV !== "production";
  const supabase = process.env.SUPABASE_URL ?? "";
  const turnstile = "https://challenges.cloudflare.com";
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    // strict-dynamic lets nonce'd scripts load others (gtag.js after consent); hosts are a CSP2 fallback.
    "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...GA_CSP.script, ...(dev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    // Admin shows project images from the public Supabase bucket.
    "img-src": ["'self'", "data:", "blob:", ...GA_CSP.img, ...(opts.admin && supabase ? [supabase] : [])],
    "font-src": ["'self'"],
    // The home hero's film is fetched whole and played from memory, so a seek never waits on the network (scenes.ts).
    "media-src": ["'self'", "blob:"],
    "connect-src": ["'self'", supabase, turnstile, ...GA_CSP.connect, ...(dev ? ["ws:"] : [])].filter(Boolean),
    "frame-src": [turnstile, "https://www.google.com"],
    "worker-src": ["'self'", "blob:"],
    "object-src": ["'none'"],
    "base-uri": ["'self'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    "manifest-src": ["'self'"],
  };
  const csp = Object.entries(directives).map(([k, v]) => `${k} ${v.join(" ")}`);
  if (!dev) csp.push("upgrade-insecure-requests");
  return csp.join("; ");
}
