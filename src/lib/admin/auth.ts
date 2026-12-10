/**
 * Admin auth (server only): one admin account from env (ADMIN_USER + bcrypt ADMIN_PASSWORD_HASH),
 * a signed httpOnly session cookie (12 h), UAE geo-lock and the IP blocklist.
 * Server actions are reachable from any path, so every action calls requireAdmin() itself
 * instead of relying on middleware.
 */
import bcrypt from "bcryptjs";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { db, supabaseConfigured } from "@/lib/supabase/rest";
import { clientIp, hashIp } from "@/lib/security/hash";
import { isBlocked } from "@/lib/security/ip-block";
import { SESSION_COOKIE, adminCountryAllowed, sessionSecret, verifySession, type Session } from "./session";

// Compared against when the username is wrong, so both paths cost one bcrypt round.
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO5xUbzh6r1F9yB0Rkq3h1oN3x1e4Z5yG";

export function adminConfigured(): boolean {
  return Boolean(process.env.ADMIN_USER && process.env.ADMIN_PASSWORD_HASH?.startsWith("$2") && sessionSecret());
}

async function digest(s: string): Promise<Uint8Array> {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}

/** Constant-time string comparison via fixed-length digests. */
async function sameText(a: string, b: string): Promise<boolean> {
  const [x, y] = await Promise.all([digest(a), digest(b)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

export async function checkCredentials(user: string, password: string): Promise<boolean> {
  const expectedUser = process.env.ADMIN_USER ?? "";
  const hash = process.env.ADMIN_PASSWORD_HASH ?? "";
  const userOk = await sameText(user.trim().toLowerCase(), expectedUser.trim().toLowerCase());
  const passOk = await bcrypt.compare(password, userOk && hash ? hash : DUMMY_HASH);
  return userOk && passOk && Boolean(expectedUser && hash);
}

/** Request context for logging and bans. */
export async function requestInfo() {
  const h = await headers();
  const ip = clientIp(h);
  return { h, ip, ipHash: await hashIp(ip) };
}

/** Geo-lock + blocklist, checked again here because actions can be posted to any path. */
export async function assertAdminRequest(): Promise<{ ip: string; ipHash: string }> {
  const { h, ip, ipHash } = await requestInfo();
  if (!adminCountryAllowed(h) || (await isBlocked(ip))) notFound();
  return { ip, ipHash };
}

export async function currentAdmin(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return verifySession(token, sessionSecret());
}

/** For admin pages and actions: the session, or a redirect to the login page. */
export async function requireAdmin(): Promise<Session> {
  await assertAdminRequest();
  const s = await currentAdmin();
  if (!s) redirect("/admin/login");
  return s;
}

/** Audit log (admin_events). Never throws. */
export async function logEvent(action: string, opts: { actor?: string | null; target?: string; meta?: object } = {}) {
  if (!supabaseConfigured()) return;
  try {
    const { ipHash } = await requestInfo();
    await db.insert("admin_events", {
      action,
      actor: opts.actor ?? null,
      target: opts.target?.slice(0, 200) ?? null,
      ip_hash: ipHash,
      meta: opts.meta ?? null,
    });
  } catch {
    /* logging must not break the admin */
  }
}
