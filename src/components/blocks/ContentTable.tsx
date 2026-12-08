import type { Table } from "@/content/types";

export function ContentTable({ table }: { table: Table }) {
  return (
    <figure className="my-6">
      {/* Focusable so keyboard users can scroll a table wider than the screen. */}
      <div tabIndex={0} role="region" aria-label={table.caption} className="overflow-x-auto rounded-card border border-border focus-visible:outline-2 focus-visible:outline-brand-500">
        <table className="w-full min-w-[32rem] border-collapse text-start text-sm">
          <caption className="bg-surface px-4 py-3 text-start text-sm font-semibold text-heading">{table.caption}</caption>
          <thead>
            <tr className="border-y border-border bg-surface/60">
              {table.head.map((h, i) => (
                <th key={i} scope="col" className="px-4 py-2.5 text-start font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((r, i) => (
              <tr key={i} className="border-b border-border last:border-0 even:bg-surface/40">
                {r.map((c, j) =>
                  j === 0 ? (
                    <th key={j} scope="row" className="px-4 py-2.5 text-start font-medium">{c}</th>
                  ) : (
                    <td key={j} className="px-4 py-2.5">{c}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <figcaption className="mt-2 text-xs text-muted">{table.note}</figcaption>}
    </figure>
  );
}
