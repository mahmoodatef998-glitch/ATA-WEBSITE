import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { adminConfigured, currentAdmin, requestInfo } from "@/lib/admin/auth";
import { safeNext } from "@/lib/admin/session";
import { isBlocked } from "@/lib/security/ip-block";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  // Fresh lookup: a ban from a failed login applies here at once, not after the middleware cache expires.
  const { ip } = await requestInfo();
  if (await isBlocked(ip, { fresh: true })) notFound();
  const { next } = await searchParams;
  if (await currentAdmin()) redirect(safeNext(next));

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-elevated p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">ATA</p>
        <h1 className="mb-6 text-2xl font-bold text-heading">Admin sign-in</h1>
        {adminConfigured() ? (
          <LoginForm next={next ? safeNext(next) : undefined} />
        ) : (
          <p className="text-sm text-muted">Sign-in is not configured. Set ADMIN_USER, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET (see docs/admin.md).</p>
        )}
      </div>
    </main>
  );
}
