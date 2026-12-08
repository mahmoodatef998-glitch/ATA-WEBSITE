import type { Metadata } from "next";
import Link from "next/link";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { PRICE_PAGE, listPrices, priceBrands } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { pageParam } from "@/lib/admin/query";
import { Card, Flash, NotConfigured, PageHeader, Pager, Table, button, day, hrefWith, input, td } from "@/components/admin/ui";
import { ImportForm } from "./ImportForm";

export const metadata: Metadata = { title: "Price list" };

const money = (v: number | null, cur: string) => (v === null ? "—" : `${cur} ${v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

export default async function PricesPage({ searchParams }: { searchParams: Promise<{ q?: string; brand?: string; page?: string; ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const sp = await searchParams;
  const page = pageParam(sp.page);
  const [{ rows, total }, brands] = await Promise.all([listPrices({ q: sp.q, brand: sp.brand, page }), priceBrands()]);

  return (
    <>
      <PageHeader
        title="Price list"
        sub="Admin only. Prices are never shown on the website, never put in git, and never sent in emails."
        actions={
          <>
            <Link className={button("secondary")} href="/admin/prices/export">
              Export CSV
            </Link>
            <Link className={button()} href="/admin/prices/new">
              Add item
            </Link>
          </>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <div className="grid gap-6 xl:grid-cols-4">
        <div className="xl:col-span-3">
          <form action="/admin/prices" className="mb-4 flex flex-wrap gap-3">
            <input className={`${input} max-w-sm`} name="q" defaultValue={sp.q} placeholder="Search SKU, description, notes" aria-label="Search" />
            <select className={`${input} max-w-xs`} name="brand" defaultValue={sp.brand ?? ""} aria-label="Brand">
              <option value="">All brands</option>
              {brands.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            <button className={button()} type="submit">
              Filter
            </button>
          </form>
          <Table head={["SKU", "Brand", "Description", "Unit", "Cost", "Price", "Margin", "Valid until", "Updated"]} empty={!rows.length}>
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-surface">
                <td className={`${td} font-mono text-xs`}>
                  <Link className="text-primary hover:underline" href={`/admin/prices/${r.id}`}>
                    {r.sku ?? "—"}
                  </Link>
                </td>
                <td className={td}>{r.brand ?? "—"}</td>
                <td className={td}>{r.description}</td>
                <td className={td}>{r.unit ?? ""}</td>
                <td className={`${td} whitespace-nowrap tabular-nums`}>{money(r.cost, r.currency)}</td>
                <td className={`${td} whitespace-nowrap tabular-nums`}>{money(r.price, r.currency)}</td>
                <td className={`${td} tabular-nums`}>{r.cost && r.price ? `${Math.round(((r.price - r.cost) / r.price) * 100)}%` : "—"}</td>
                <td className={td}>{r.valid_until ? <span className={r.valid_until < new Date().toISOString().slice(0, 10) ? "text-red-700" : ""}>{r.valid_until}</span> : "—"}</td>
                <td className={td}>{day(r.updated_at)}</td>
              </tr>
            ))}
          </Table>
          <Pager page={page} total={total} perPage={PRICE_PAGE} href={(p) => hrefWith("/admin/prices", { q: sp.q, brand: sp.brand, page: p })} />
        </div>
        <Card title="Import CSV / XLSX">
          <p className="mb-3 text-xs text-muted">
            First row = header. Required: SKU (or Item code) and Description. Optional: Brand, Unit, Cost, Price, Currency (default AED), Valid until
            (dd/mm/yyyy or yyyy-mm-dd), Notes. Rows are matched by SKU.
          </p>
          <ImportForm />
        </Card>
      </div>
    </>
  );
}
