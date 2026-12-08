/**
 * Admin session token: base64url(JSON payload) + "." + base64url(HMAC-SHA256).
 * Web Crypto only, so the same code verifies in middleware (edge) and in server actions (node).
 */
export const SESSION_TTL_S = 12 * 60 * 60;

const secure = process.env.NODE_ENV === "production";
/** `__Host-` pins the cookie to this host, path "/" and HTTPS. */
export const SESSION_COOKIE = secure ? "__Host-ata_admin" : "ata_admin";
export const sessionCookieOptions = {
  httpOnly: true,
  secure,
  sameSite: "strict" as const,
  path: "/",
  maxAge: SESSION_TTL_S,
};

export type Session = { u: string; iat: number; exp: number };

const enc = new TextEncoder();

function b64url(bytes: Uint8Array): string {
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromB64url(s: string): Uint8Array<ArrayBuffer> {
  const bin = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (s.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

const hmacKey = (secret: string) =>
  crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

/** The signing secret, or null when it is missing or too short to be safe. */
export function sessionSecret(): string | null {
  const s = process.env.ADMIN_SESSION_SECRET ?? "";
  return s.length >= 32 ? s : null;
}

export async function signSession(user: string, secret: string, now = Date.now()): Promise<string> {
  const iat = Math.floor(now / 1000);
  const body = b64url(enc.encode(JSON.stringify({ u: user, iat, exp: iat + SESSION_TTL_S } satisfies Session)));
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(body)));
  return `${body}.${b64url(sig)}`;
}

/** Returns the session when the signature is valid and it has not expired; otherwise null. */
export async function verifySession(token: string | undefined, secret: string | null, now = Date.now()): Promise<Session | null> {
  if (!token || !secret || token.length > 1024) return null;
  const [body, sig, extra] = token.split(".");
  if (!body || !sig || extra !== undefined) return null;
  try {
    // crypto.subtle.verify compares in constant time.
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), fromB64url(sig), enc.encode(body));
    if (!ok) return null;
    const s = JSON.parse(new TextDecoder().decode(fromB64url(body))) as Session;
    const t = Math.floor(now / 1000);
    if (typeof s.u !== "string" || typeof s.exp !== "number" || typeof s.iat !== "number") return null;
    if (s.exp <= t || s.iat > t + 60 || s.exp - s.iat > SESSION_TTL_S) return null;
    return s;
  } catch {
    return null;
  }
}

/** UAE-only (Vercel sets x-vercel-ip-country). Local dev without the header is allowed. */
export function adminCountryAllowed(headers: Headers): boolean {
  const country = headers.get("x-vercel-ip-country");
  if (country === "AE") return true;
  return process.env.NODE_ENV !== "production" && !country;
}

/** Only same-site admin paths may be used as a post-login redirect. */
export function safeNext(next: unknown): string {
  return typeof next === "string" && /^\/admin(\/[\w\-/.]*)?(\?[\w\-=&%.]*)?$/.test(next) && !next.includes("..") ? next : "/admin";
}
