"use client";

import { useId, useState } from "react";
import Link from "next/link";

/** [code, locale-prefixed href, family index, prime kVA, standby kVA, hz] */
export type FinderRow = [string, string, number, number, number, number];

export type FinderText = {
  heading: string;
  intro: string;
  load: string;
  duty: string;
  prime: string;
  standby: string;
  engine: string;
  any: string;
  results: string;
  none: string;
  noneLink: string;
  noneHref: string;
  hint: string;
  kva: string;
};

/**
 * Range finder: the smallest sets that cover a load, at prime or standby duty. Small island: the rows are
 * plain tuples and the result list is at most eight links; without JS the family pages list every model.
 */
export function GensetFinder({ rows, families, text }: { rows: FinderRow[]; families: string[]; text: FinderText }) {
  const [kva, setKva] = useState("");
  const [duty, setDuty] = useState<"prime" | "standby">("prime");
  const [family, setFamily] = useState(-1);
  const id = useId();
  const need = Number(kva);
  const valid = kva !== "" && Number.isFinite(need) && need > 0;
  const rating = (r: FinderRow) => (duty === "prime" ? r[3] : r[4]);
  const hits = valid
    ? rows
        .filter((r) => r[5] === 50 && (family < 0 || r[2] === family) && rating(r) >= need)
        .sort((a, b) => rating(a) - rating(b) || a[2] - b[2])
        .slice(0, 8)
    : [];

  return (
    <section aria-labelledby={`${id}-h`} className="not-prose mt-10 rounded-card border border-border bg-elevated p-5 sm:p-6">
      <h2 id={`${id}-h`} className="text-2xl font-bold text-heading">{text.heading}</h2>
      <p className="mt-2 text-muted">{text.intro}</p>
      <form className="mt-5 grid gap-4 sm:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <label className="grid gap-1.5 text-sm font-semibold">
          {text.load}
          <input
            type="number"
            inputMode="decimal"
            min={1}
            step="any"
            value={kva}
            onChange={(e) => setKva(e.target.value)}
            placeholder="250"
            className="min-h-11 rounded-lg border border-border bg-bg px-3 font-normal"
          />
        </label>
        <fieldset className="grid gap-1.5 text-sm">
          <legend className="mb-1.5 font-semibold">{text.duty}</legend>
          <div className="flex gap-2">
            {(["prime", "standby"] as const).map((d) => (
              <label key={d} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-border px-3 has-[:checked]:border-primary has-[:checked]:bg-brand-100/60 dark:has-[:checked]:bg-brand-900/40">
                <input type="radio" name={`${id}-duty`} value={d} checked={duty === d} onChange={() => setDuty(d)} />
                {text[d]}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1.5 text-sm font-semibold">
          {text.engine}
          <select value={family} onChange={(e) => setFamily(Number(e.target.value))} className="min-h-11 rounded-lg border border-border bg-bg px-3 font-normal">
            <option value={-1}>{text.any}</option>
            {families.map((f, i) => (
              <option key={f} value={i}>{f}</option>
            ))}
          </select>
        </label>
      </form>

      <div aria-live="polite" className="mt-5">
        {!valid ? (
          <p className="text-sm text-muted">{text.hint}</p>
        ) : hits.length ? (
          <>
            <p className="text-sm font-semibold text-heading">{text.results}</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {hits.map((r) => (
                <li key={r[0]}>
                  <Link href={r[1]} className="flex items-center justify-between gap-3 rounded-lg border border-border px-4 py-3 hover:border-primary hover:text-primary">
                    <span dir="ltr" className="font-bold">{r[0]}</span>
                    <span className="text-sm text-muted">
                      {families[r[2]]} · <span dir="ltr">{rating(r).toLocaleString("en-US")} {text.kva}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm">
            {text.none} <Link href={text.noneHref} className="font-semibold text-primary underline">{text.noneLink}</Link>
          </p>
        )}
      </div>
    </section>
  );
}
