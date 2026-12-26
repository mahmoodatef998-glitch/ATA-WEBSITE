"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AMBIENT_FACTORS, MAX_GROUPED, sizeCable, type CalcInput } from "@/lib/cable-calc";
import { LeadForm } from "@/components/forms/LeadForm";
import { buttonClass } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const AMBIENTS = Object.keys(AMBIENT_FACTORS).map(Number);
const fmt = (n: number, d = 1) => (Number.isFinite(n) ? n.toFixed(d) : "–");

export function CableCalculator({ whatsappHref, privacyHref }: { whatsappHref: string; privacyHref: string }) {
  const t = useTranslations("calc");
  const [inp, setInp] = useState<CalcInput>({
    phases: 3,
    load: 30,
    loadUnit: "kW",
    powerFactor: 0.85,
    lengthM: 50,
    method: "E",
    conductor: "cu",
    ambientC: 40,
    grouped: 1,
    maxVdPct: 4,
  });
  const [verify, setVerify] = useState(false);
  const r = useMemo(() => sizeCable(inp), [inp]);
  const set = <K extends keyof CalcInput>(k: K, v: CalcInput[K]) => setInp((s) => ({ ...s, [k]: v }));
  const num = (k: "load" | "powerFactor" | "lengthM" | "maxVdPct") => (e: React.ChangeEvent<HTMLInputElement>) => set(k, Number(e.target.value));

  const label = "text-sm font-semibold";
  const input = "field mt-1 block w-full min-h-11 rounded-lg border border-border bg-elevated px-3 py-2 text-fg focus:border-brand-500 focus:outline-none";

  const seg = <V extends string | number>(name: string, value: V, opts: { v: V; label: string }[], onPick: (v: V) => void) => (
    <div role="radiogroup" aria-label={name} className="mt-1 grid auto-cols-fr grid-flow-col gap-1 rounded-lg border border-border bg-surface p-1">
      {opts.map((o) => (
        <button
          key={String(o.v)}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onPick(o.v)}
          className={cn("min-h-10 rounded-md px-2 text-sm font-semibold transition", value === o.v ? "bg-primary text-primary-fg shadow-sm" : "text-muted hover:text-fg")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );

  const summary = r.ok
    ? t("summary", {
        phases: inp.phases === 3 ? "3φ 400 V" : "1φ 230 V",
        load: inp.load,
        unit: inp.loadUnit,
        pf: inp.powerFactor,
        length: inp.lengthM,
        method: inp.method,
        conductor: inp.conductor === "cu" ? "Cu" : "Al",
        ambient: inp.ambientC,
        grouped: inp.grouped,
        maxVd: inp.maxVdPct,
        size: r.size,
        breaker: r.breaker,
        vdPct: fmt(r.vdPct, 2),
      })
    : "";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
      <form className="rounded-card border border-border bg-elevated p-5 sm:p-6" onSubmit={(e) => e.preventDefault()}>
        <h2 className="text-xl font-bold text-heading">{t("heading")}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <span className={label}>{t("phases")}</span>
            {seg(t("phases"), inp.phases, [{ v: 3, label: t("phase3") }, { v: 1, label: t("phase1") }], (v) => set("phases", v))}
          </div>
          <div>
            <label htmlFor="calc-load" className={label}>{t("load")}</label>
            <div className="flex gap-2">
              <input id="calc-load" type="number" inputMode="decimal" min={0.1} step="any" value={inp.load} onChange={num("load")} className={input} dir="ltr" />
              <div className="w-32 shrink-0">{seg(t("load"), inp.loadUnit, [{ v: "kW", label: t("unitKw") }, { v: "A", label: t("unitA") }], (v) => set("loadUnit", v))}</div>
            </div>
          </div>
          <div>
            <label htmlFor="calc-pf" className={label}>{t("pf")}</label>
            <input id="calc-pf" type="number" inputMode="decimal" min={0.5} max={1} step={0.01} value={inp.powerFactor} onChange={num("powerFactor")} className={input} dir="ltr" />
          </div>
          <div>
            <label htmlFor="calc-len" className={label}>{t("length")}</label>
            <input id="calc-len" type="number" inputMode="decimal" min={1} max={2000} step="any" value={inp.lengthM} onChange={num("lengthM")} className={input} dir="ltr" />
          </div>
          <div>
            <label htmlFor="calc-vd" className={label}>{t("maxVd")}</label>
            <input id="calc-vd" type="number" inputMode="decimal" min={0.5} max={10} step={0.5} value={inp.maxVdPct} onChange={num("maxVdPct")} className={input} dir="ltr" />
          </div>
          <div className="sm:col-span-2">
            <span className={label}>{t("method")}</span>
            {seg(t("method"), inp.method, [{ v: "E", label: t("methodE") }, { v: "C", label: t("methodC") }], (v) => set("method", v))}
          </div>
          <div>
            <span className={label}>{t("conductor")}</span>
            {seg(t("conductor"), inp.conductor, [{ v: "cu", label: t("cu") }, { v: "al", label: t("al") }], (v) => set("conductor", v))}
          </div>
          <div>
            <label htmlFor="calc-amb" className={label}>{t("ambient")}</label>
            <select id="calc-amb" value={inp.ambientC} onChange={(e) => set("ambientC", Number(e.target.value))} className={input}>
              {AMBIENTS.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="calc-grp" className={label}>{t("grouped")}</label>
            <select id="calc-grp" value={inp.grouped} onChange={(e) => set("grouped", Number(e.target.value))} className={input}>
              {Array.from({ length: MAX_GROUPED }, (_, i) => i + 1).map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </form>

      <div className="space-y-4">
        <section aria-live="polite" className="rounded-card border border-border border-t-4 border-t-volt-400 bg-surface p-5 sm:p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-muted">{t("result")}</h2>
          {r.ok ? (
            <>
              <p className="mt-2 text-sm text-muted">{t("size")}</p>
              <p className="text-4xl font-extrabold text-heading" dir="ltr">{t("sizeValue", { size: r.size, conductor: inp.conductor === "cu" ? "Cu" : "Al" })}</p>
              <p className="mt-1 text-sm text-muted">{r.governedBy === "current" ? t("governedCurrent") : t("governedVd", { from: r.sizeForCurrent })}</p>
              <dl className="mt-4 grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 text-sm">
                <dt className="text-muted">{t("designCurrent")}</dt><dd dir="ltr" className="font-semibold">{fmt(r.designCurrent)} A</dd>
                <dt className="text-muted">{t("breaker")}</dt><dd dir="ltr" className="font-semibold">{r.breaker} A</dd>
                <dt className="text-muted">{t("factors")}</dt><dd dir="ltr" className="font-semibold">{r.ambientFactor} × {r.groupingFactor}</dd>
                <dt className="text-muted">{t("required")}</dt><dd dir="ltr" className="font-semibold">{fmt(r.requiredTabulated)} A</dd>
                <dt className="text-muted">{t("capacity")}</dt><dd dir="ltr" className="font-semibold">{fmt(r.capacity)} A</dd>
                <dt className="text-muted">{t("vd")}</dt><dd dir="ltr" className="font-semibold">{fmt(r.vdVolts, 2)} V · {fmt(r.vdPct, 2)}%</dd>
              </dl>
            </>
          ) : (
            <p className="mt-3 text-sm">{r.reason === "invalid-input" ? t("invalid") : t("tooLarge")}</p>
          )}
          <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted">{t("disclaimer")}</p>
        </section>
        {!verify && (
          <button type="button" onClick={() => setVerify(true)} className={buttonClass("primary", "w-full")}>
            {t("verifyHeading")}
          </button>
        )}
      </div>

      {verify && (
        <section className="rounded-card border border-border bg-elevated p-5 sm:p-6 lg:col-span-2" aria-labelledby="verify-h">
          <h2 id="verify-h" className="text-xl font-bold text-heading">{t("verifyHeading")}</h2>
          <p className="mt-1 text-muted">{t("verifyBody")}</p>
          <div className="mt-4">
            <LeadForm
              formType="calculator"
              initialMessage={summary}
              messageRequired={false}
              payload={{ input: inp, result: r }}
              whatsappHref={whatsappHref}
              privacyHref={privacyHref}
            />
          </div>
        </section>
      )}
    </div>
  );
}
