import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabaseConfigured } from "@/lib/supabase/rest";
import { getPrice } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { isUuid } from "@/lib/admin/query";
import { Card, Field, Flash, NotConfigured, PageHeader, Submit, input, when } from "@/components/admin/ui";
import { deletePrice, savePrice } from "../actions";

export const metadata: Metadata = { title: "Price item" };

export default async function PriceEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const { id } = await params;
  const isNew = id === "new";
  if (!isNew && !isUuid(id)) notFound();
  const r = isNew ? null : await getPrice(id);
  if (!isNew && !r) notFound();
  const sp = await searchParams;
  return (
    <>
      <PageHeader
        title={r ? `${r.sku ?? ""} ${r.description}` : "New price item"}
        sub={r ? `Last updated ${when(r.updated_at)}` : undefined}
        actions={
          <Link className="text-sm font-semibold text-primary hover:underline" href="/admin/prices">
            Back to price list
          </Link>
        }
      />
      <Flash ok={flash(sp.ok)} err={sp.err === "slug" ? "Another item already uses that SKU." : flash(sp.err)} />
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={savePrice} className="lg:col-span-2">
          {r && <input type="hidden" name="id" value={r.id} />}
          <Card>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="SKU / item code">
                <input name="sku" required maxLength={120} defaultValue={r?.sku ?? ""} className={input} />
              </Field>
              <Field label="Brand">
                <input name="brand" maxLength={80} defaultValue={r?.brand ?? ""} className={input} />
              </Field>
              <Field label="Description" className="sm:col-span-2">
                <input name="description" required maxLength={500} defaultValue={r?.description} className={input} />
              </Field>
              <Field label="Unit">
                <input name="unit" maxLength={20} defaultValue={r?.unit ?? ""} className={input} />
              </Field>
              <Field label="Currency">
                <input name="currency" required pattern="[A-Za-z]{3}" maxLength={3} defaultValue={r?.currency ?? "AED"} className={input} />
              </Field>
              <Field label="Cost">
                <input name="cost" type="number" step="0.01" min="0" defaultValue={r?.cost ?? ""} className={input} />
              </Field>
              <Field label="Price">
                <input name="price" type="number" step="0.01" min="0" defaultValue={r?.price ?? ""} className={input} />
              </Field>
              <Field label="Valid until">
                <input name="valid_until" type="date" defaultValue={r?.valid_until ?? ""} className={input} />
              </Field>
              <Field label="Notes" className="sm:col-span-2">
                <textarea name="notes" rows={3} maxLength={500} defaultValue={r?.notes ?? ""} className={input} />
              </Field>
            </div>
            <div className="mt-4">
              <Submit>{r ? "Save" : "Add item"}</Submit>
            </div>
          </Card>
        </form>
        {r && (
          <Card title="Delete">
            <form action={deletePrice}>
              <input type="hidden" name="id" value={r.id} />
              <Submit variant="danger">Delete item</Submit>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
