"use client";

import { useActionState } from "react";
import { importPrices, type ImportState } from "./actions";

export function ImportForm() {
  const [s, action, pending] = useActionState<ImportState, FormData>(importPrices, {});
  return (
    <form action={action} className="space-y-3">
      <input
        type="file"
        name="file"
        required
        accept=".csv,.xlsx,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        className="block w-full text-sm file:me-3 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:font-semibold file:text-primary-fg"
      />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="dry_run" defaultChecked /> Check only (don&apos;t save)
      </label>
      <button type="submit" aria-busy={pending} className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-fg aria-busy:opacity-60">
        {pending ? "Reading…" : "Import"}
      </button>
      {s.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-900">
          {s.error}
        </p>
      )}
      {s.done && (
        <div role="status" className="rounded-lg border border-border bg-surface p-3 text-sm">
          <p className="font-semibold">
            {s.file}: {s.valid} valid row(s){s.dryRun ? " — nothing saved (check only)." : `, ${s.written} saved (matched by SKU: existing items updated, new ones added).`}
          </p>
          {!!s.errorCount && (
            <>
              <p className="mt-2 text-red-800">{s.errorCount} row(s) skipped:</p>
              <ul className="mt-1 max-h-48 list-disc overflow-auto ps-5 text-xs">
                {s.errors?.map((e) => (
                  <li key={e.row}>
                    Row {e.row}: {e.message}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </form>
  );
}
