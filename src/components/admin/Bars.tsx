/** Labelled horizontal bars for small counts (no chart library). */
export function Bars({ rows, empty = "No data yet." }: { rows: [string, number][]; empty?: string }) {
  if (!rows.length) return <p className="text-sm text-muted">{empty}</p>;
  const max = Math.max(...rows.map((r) => r[1]), 1);
  return (
    <ul className="space-y-2 text-sm">
      {rows.map(([label, n]) => (
        <li key={label}>
          <div className="flex justify-between gap-3">
            <span className="truncate" title={label}>
              {label}
            </span>
            <span className="font-semibold tabular-nums">{n}</span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-surface">
            <div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${(n / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Daily counts as a compact column strip with the total per day in the title attribute. */
export function DayStrip({ days, label }: { days: { day: string; n: number }[]; label: string }) {
  const max = Math.max(...days.map((d) => d.n), 1);
  return (
    <figure>
      <div className="flex h-24 items-end gap-1" role="img" aria-label={`${label}: ${days.map((d) => `${d.day} ${d.n}`).join(", ")}`}>
        {days.map((d) => (
          <div key={d.day} title={`${d.day}: ${d.n}`} className="flex-1 rounded-t bg-brand-500/80" style={{ height: `${Math.max(2, (d.n / max) * 100)}%` }} />
        ))}
      </div>
      <figcaption className="mt-1 flex justify-between text-xs text-muted">
        <span>{days[0]?.day}</span>
        <span>{days.at(-1)?.day}</span>
      </figcaption>
    </figure>
  );
}
