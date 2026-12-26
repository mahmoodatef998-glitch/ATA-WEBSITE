"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LeadForm } from "@/components/forms/LeadForm";
import { cn } from "@/lib/utils";

const DUTY = ["standby", "prime", "unsure"] as const;
const CANOPY = ["silent", "open", "unsure"] as const;
const SUPPLY = ["3ph", "1ph"] as const;
const PANEL = ["ats", "amf", "sync", "none"] as const;
const ENGINES = ["any", "Cummins", "Perkins", "Kubota", "Baudouin"] as const;
const ALTERNATORS = ["any", "Stamford", "Leroy-Somer"] as const;

type Spec = {
  kva: string;
  units: string;
  duty: (typeof DUTY)[number];
  canopy: (typeof CANOPY)[number];
  supply: (typeof SUPPLY)[number];
  panel: (typeof PANEL)[number];
  engine: (typeof ENGINES)[number];
  alternator: (typeof ALTERNATORS)[number];
  site: string;
};

/** Generator enquiry: structured spec → lead (form_type "generator"). */
export function GeneratorForm({ whatsappHref, privacyHref }: { whatsappHref: string; privacyHref: string }) {
  const t = useTranslations("generator");
  const [s, setS] = useState<Spec>({ kva: "", units: "1", duty: "standby", canopy: "silent", supply: "3ph", panel: "ats", engine: "any", alternator: "any", site: "" });
  const set = <K extends keyof Spec>(k: K, v: Spec[K]) => setS((x) => ({ ...x, [k]: v }));
  const input = "field mt-1 block w-full min-h-11 rounded-lg border border-border bg-elevated px-3 py-2 text-fg focus:border-brand-500 focus:outline-none";
  const lab = (v: string) => (v === "any" ? t("any") : v === "unsure" ? t("unsure") : (["standby", "prime", "silent", "open", "3ph", "1ph", "ats", "amf", "sync", "none"] as string[]).includes(v) ? t(`opt.${v}`) : v);

  const radio = <V extends string>(name: string, value: V, list: readonly V[], pick: (v: V) => void) => (
    <fieldset className="mt-1">
      <legend className="sr-only">{name}</legend>
      <div className="flex flex-wrap gap-2">
        {list.map((v) => (
          <label key={v} className={cn("inline-flex min-h-10 cursor-pointer items-center rounded-lg border px-3 text-sm font-semibold transition", value === v ? "border-brand-500 bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-white" : "border-border bg-elevated text-muted hover:text-fg")}>
            <input type="radio" name={`gen-${name}`} value={v} checked={value === v} onChange={() => pick(v)} className="sr-only" />
            {lab(v)}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const message = [
    `${t("summaryLabel")}: ${s.kva ? `${s.kva} kVA` : t("unsure")} × ${s.units || 1}`,
    `${t("duty")}: ${lab(s.duty)} · ${t("canopy")}: ${lab(s.canopy)} · ${t("supply")}: ${lab(s.supply)}`,
    `${t("panel")}: ${lab(s.panel)} · ${t("engine")}: ${lab(s.engine)} · ${t("alternator")}: ${lab(s.alternator)}`,
    s.site ? `${t("site")}: ${s.site}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div>
      <h2 id="enquiry-h" className="text-xl font-bold text-heading">{t("heading")}</h2>
      <p className="mt-1 text-sm text-muted">{t("intro")}</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="gen-kva" className="text-sm font-semibold">{t("kva")}</label>
          <input id="gen-kva" type="number" inputMode="numeric" min={5} max={5000} value={s.kva} onChange={(e) => set("kva", e.target.value)} className={input} dir="ltr" />
        </div>
        <div>
          <label htmlFor="gen-units" className="text-sm font-semibold">{t("units")}</label>
          <input id="gen-units" type="number" inputMode="numeric" min={1} max={20} value={s.units} onChange={(e) => set("units", e.target.value)} className={input} dir="ltr" />
        </div>
        <div><span className="text-sm font-semibold">{t("duty")}</span>{radio("duty", s.duty, DUTY, (v) => set("duty", v))}</div>
        <div><span className="text-sm font-semibold">{t("canopy")}</span>{radio("canopy", s.canopy, CANOPY, (v) => set("canopy", v))}</div>
        <div><span className="text-sm font-semibold">{t("supply")}</span>{radio("supply", s.supply, SUPPLY, (v) => set("supply", v))}</div>
        <div><span className="text-sm font-semibold">{t("panel")}</span>{radio("panel", s.panel, PANEL, (v) => set("panel", v))}</div>
        <div><span className="text-sm font-semibold">{t("engine")}</span>{radio("engine", s.engine, ENGINES, (v) => set("engine", v))}</div>
        <div><span className="text-sm font-semibold">{t("alternator")}</span>{radio("alternator", s.alternator, ALTERNATORS, (v) => set("alternator", v))}</div>
        <div className="sm:col-span-2">
          <label htmlFor="gen-site" className="text-sm font-semibold">{t("site")}</label>
          <input id="gen-site" type="text" maxLength={160} value={s.site} onChange={(e) => set("site", e.target.value)} placeholder={t("sitePlaceholder")} className={input} />
        </div>
      </div>
      <div className="mt-6 border-t border-border pt-6">
        <LeadForm formType="generator" withFiles messageRequired={false} initialMessage={message} payload={{ generator: s }} whatsappHref={whatsappHref} privacyHref={privacyHref} />
      </div>
    </div>
  );
}
