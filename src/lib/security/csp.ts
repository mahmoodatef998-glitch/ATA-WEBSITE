export function buildCsp(nonce: string, opts: { admin?: boolean } = {}): string {
  const dev = process.env.NODE_ENV !== "production";
  const supabase = process.env.SUPABASE_URL ?? "";
  const turnstile = "https://challenges.cloudflare.com";
  const directives: Record<string, string[]> = {
    "default-src": ["'self'"],
    "script-src": ["'self'", `'nonce-${nonce}'`, "'strict-dynamic'", ...(dev ? ["'unsafe-eval'"] : [])],
    "style-src": ["'self'", "'unsafe-inline'"],
    // Admin shows project images from the public Supabase bucket.
    "img-src": ["'self'", "data:", "blob:", ...(opts.admin && supabase ? [supabase] : [])],
    "font-src": ["'self'"],
    "connect-src": ["'self'", supabase, turnstile, ...(dev ? ["ws:"] : [])].filter(Boolean),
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
