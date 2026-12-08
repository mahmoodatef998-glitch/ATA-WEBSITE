"use server";

import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { adminConfigured, assertAdminRequest, checkCredentials, currentAdmin, logEvent } from "@/lib/admin/auth";
import { SESSION_COOKIE, safeNext, sessionCookieOptions, sessionSecret, signSession } from "@/lib/admin/session";
import { blockIp } from "@/lib/security/ip-block";
import { hit } from "@/lib/security/rate-limit";

export type LoginState = { error?: string; user?: string };

const schema = z.object({
  user: z.string().trim().min(1).max(100),
  password: z.string().min(1).max(200),
  next: z.string().max(300).optional(),
});

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const { ip, ipHash } = await assertAdminRequest();
  if (!adminConfigured()) return { error: "Admin sign-in is not configured on this server." };

  const parsed = schema.safeParse({ user: form.get("user"), password: form.get("password"), next: form.get("next") ?? undefined });
  const ok = parsed.success && (await checkCredentials(parsed.data.user, parsed.data.password));

  if (!ok) {
    const user = parsed.success ? parsed.data.user.slice(0, 100) : "";
    await logEvent("login_fail", { meta: { user } });
    // Failures only are counted: the 5th within 24 h bans this IP (404 everywhere) for a day.
    if (!(await hit(ipHash, "adminLogin"))) {
      await blockIp(ip, "admin_login_failed", 1);
      await logEvent("login_ban", { meta: { user } });
      notFound();
    }
    // React resets the form after an action; hand the username back so only the password is retyped.
    return { error: "Wrong username or password.", user };
  }

  (await cookies()).set(SESSION_COOKIE, await signSession(parsed.data.user.trim().toLowerCase(), sessionSecret()!), sessionCookieOptions);
  await logEvent("login_ok", { actor: parsed.data.user.trim().toLowerCase() });
  redirect(safeNext(parsed.data.next));
}

export async function logout() {
  const s = await currentAdmin();
  (await cookies()).delete(SESSION_COOKIE);
  if (s) await logEvent("logout", { actor: s.u });
  redirect("/admin/login");
}
