import type { SeoRow } from "@/lib/admin/gsc";
import { Table, td } from "./ui";

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

export function SeoTable({ rows, prev }: { rows: SeoRow[]; prev?: Map<string, SeoRow> }) {
  return (
    <Table head={["Query", "Clicks", "Impressions", "CTR", "Position", ...(prev ? ["Change"] : [])]} empty={!rows.length}>
      {rows.map((r) => {
        const before = prev?.get(`${r.query}\u0000${r.page}`);
        const move = before ? Math.round((before.position - r.position) * 10) / 10 : null;
        return (
          <tr key={`${r.query}|${r.page}`}>
            <td className={td}>
              {r.query}
              {r.page && <span className="block truncate text-xs text-muted">{r.page}</span>}
            </td>
            <td className={`${td} tabular-nums`}>{r.clicks}</td>
            <td className={`${td} tabular-nums`}>{r.impressions}</td>
            <td className={`${td} tabular-nums`}>{pct(r.ctr)}</td>
            <td className={`${td} tabular-nums`}>{r.position.toFixed(1)}</td>
            {prev && (
              <td className={`${td} tabular-nums`}>
                {move === null ? <span className="text-muted">new</span> : move > 0 ? <span className="text-green-700">▲ {move}</span> : move < 0 ? <span className="text-red-700">▼ {-move}</span> : "—"}
              </td>
            )}
          </tr>
        );
      })}
    </Table>
  );
}
