/** Admin UI kit: plain server components, no client JS. */
import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const input =
  "w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
export const label = "mb-1 block text-xs font-semibold uppercase tracking-wide text-muted";

const btn = {
  primary: "bg-primary text-primary-fg hover:brightness-110",
  secondary: "border border-border bg-elevated text-fg hover:border-brand-500",
  danger: "bg-red-600 text-white hover:bg-red-700",
  ghost: "text-primary hover:underline",
} as const;
export const button = (v: keyof typeof btn = "primary", className?: string) =>
  cn("inline-flex min-h-9 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-4 py-1.5 text-sm font-semibold transition disabled:opacity-50", btn[v], className);

export function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold text-heading">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ title, children, className, actions }: { title?: string; children: ReactNode; className?: string; actions?: ReactNode }) {
  return (
    <section className={cn("rounded-xl border border-border bg-elevated p-5", className)}>
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-base font-bold text-heading">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ label: l, value, hint, href }: { label: string; value: ReactNode; hint?: ReactNode; href?: string }) {
  const body = (
    <>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{l}</p>
      <p className="mt-1 text-2xl font-bold text-heading">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </>
  );
  const cls = "block rounded-xl border border-border bg-elevated p-4";
  return href ? (
    <Link href={href} className={cn(cls, "hover:border-brand-500")}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function Table({ head, children, empty }: { head: ReactNode[]; children: ReactNode; empty?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-elevated">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-surface text-xs uppercase tracking-wide text-muted">
          <tr>
            {head.map((h, i) => (
              <th key={i} className="whitespace-nowrap px-3 py-2 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {empty ? (
            <tr>
              <td colSpan={head.length} className="px-3 py-8 text-center text-muted">
                Nothing here yet.
              </td>
            </tr>
          ) : (
            children
          )}
        </tbody>
      </table>
    </div>
  );
}

export const td = "px-3 py-2 align-top";

const tones = {
  neutral: "bg-surface text-fg",
  blue: "bg-blue-100 text-blue-900 dark:bg-blue-900/40 dark:text-blue-100",
  amber: "bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-100",
  green: "bg-green-100 text-green-900 dark:bg-green-900/40 dark:text-green-100",
  red: "bg-red-100 text-red-900 dark:bg-red-900/40 dark:text-red-100",
  violet: "bg-violet-100 text-violet-900 dark:bg-violet-900/40 dark:text-violet-100",
} as const;
export type Tone = keyof typeof tones;

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return <span className={cn("inline-flex rounded-full px-2 py-0.5 text-xs font-semibold", tones[tone])}>{children}</span>;
}

/** Result banner after an action (?ok=… / ?err=…). Messages are fixed strings chosen by the server. */
export function Flash({ ok, err }: { ok?: string; err?: string }) {
  if (!ok && !err) return null;
  return (
    <p
      role={err ? "alert" : "status"}
      className={cn(
        "mb-6 rounded-lg border px-4 py-3 text-sm",
        err ? "border-red-300 bg-red-50 text-red-900 dark:bg-red-950 dark:text-red-100" : "border-green-300 bg-green-50 text-green-900 dark:bg-green-950 dark:text-green-100",
      )}
    >
      {err ?? ok}
    </p>
  );
}

export function NotConfigured({ what = "Supabase (SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY)" }: { what?: string }) {
  return (
    <p className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:bg-amber-950 dark:text-amber-100">
      {what} is not configured, so there is no data to show. See docs/admin.md.
    </p>
  );
}

export function Field({ label: l, hint, children, className }: { label: string; hint?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className={label}>{l}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function Pager({ page, total, perPage, href }: { page: number; total: number; perPage: number; href: (p: number) => string }) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  if (pages <= 1) return null;
  return (
    <nav aria-label="Pagination" className="mt-4 flex items-center justify-between text-sm">
      <span className="text-muted">
        Page {page} of {pages} · {total} rows
      </span>
      <span className="flex gap-2">
        {page > 1 && (
          <Link className={button("secondary")} href={href(page - 1)}>
            Previous
          </Link>
        )}
        {page < pages && (
          <Link className={button("secondary")} href={href(page + 1)}>
            Next
          </Link>
        )}
      </span>
    </nav>
  );
}

export function Submit({ children, variant = "primary", className, ...p }: ComponentProps<"button"> & { variant?: keyof typeof btn }) {
  return (
    <button type="submit" className={button(variant, className)} {...p}>
      {children}
    </button>
  );
}

const dtf = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", dateStyle: "medium", timeStyle: "short" });
const df = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", dateStyle: "medium" });
export const when = (iso: string | null | undefined) => (iso ? dtf.format(new Date(iso)) : "—");
export const day = (iso: string | null | undefined) => (iso ? df.format(new Date(iso)) : "—");

/** Builds "/admin/x?a=1&b=2" from params, dropping empty values. */
export function hrefWith(base: string, params: Record<string, string | number | undefined | null>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") q.set(k, String(v));
  const s = q.toString();
  return s ? `${base}?${s}` : base;
}
