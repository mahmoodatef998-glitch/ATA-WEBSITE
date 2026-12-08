import type { ReactNode } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { logout } from "../login/actions";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const session = await requireAdmin();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b print:hidden border-border bg-elevated/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
          <Link href="/admin" className="font-bold text-heading">
            ATA <span className="font-normal text-muted">Admin</span>
          </Link>
          <AdminNav />
          <div className="ms-auto flex items-center gap-3 text-sm">
            <span className="text-muted">{session.u}</span>
            <form action={logout}>
              <button type="submit" className="font-semibold text-primary hover:underline">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-7xl px-4 py-8">
        {children}
      </main>
    </div>
  );
}
