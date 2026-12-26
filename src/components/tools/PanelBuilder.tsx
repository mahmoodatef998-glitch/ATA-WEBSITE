"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { LeadForm } from "@/components/forms/LeadForm";
import { buttonClass } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const TYPES = ["mdb", "smdb", "mcc", "ats", "amf", "sync", "apfc", "control", "db"] as const;
const INCOMER_DEVICES = ["acb", "mccb", "switch", "unsure"] as const;
const FEEDER_DEVICES = ["mccb", "mcb", "starter", "switch"] as const;
const SOURCES = ["utility", "generator", "both"] as const;
const FAULT = ["25", "36", "50", "65", "unsure"] as const;
const FORMS = ["1", "2b", "3b", "4a", "4b", "unsure"] as const;
const IPS = ["IP31", "IP42", "IP54", "IP55", "IP65", "unsure"] as const;
const BRANDS = ["Schneider Electric", "ABB", "Eaton", "LS", "Legrand", "EKF", "any"] as const;
const MAX_ROWS = 30;

type Feeder = { rating: string; device: (typeof FEEDER_DEVICES)[number]; qty: string };
type Spec = {
  type: (typeof TYPES)[number] | "";
  incomer: { rating: string; device: (typeof INCOMER_DEVICES)[number]; poles: "3P" | "4P"; source: (typeof SOURCES)[number]; fault: (typeof FAULT)[number] };
  feeders: Feeder[];
  construction: { form: (typeof FORMS)[number]; ip: (typeof IPS)[number]; install: "indoor" | "outdoor"; mounting: "floor" | "wall"; brand: (typeof BRANDS)[number] };
  notes: string;
};

export function PanelBuilder({ whatsappHref, privacyHref }: { whatsappHref: string; privacyHref: string }) {
  const t = useTranslations("builder");
  const steps = t.raw("steps") as string[];
  const [step, setStep] = useState(0);
  const [spec, setSpec] = useState<Spec>({
    type: "",
    incomer: { rating: "", device: "unsure", poles: "4P", source: "utility", fault: "unsure" },
    feeders: [{ rating: "", device: "mccb", qty: "1" }],
    construction: { form: "unsure", ip: "unsure", install: "indoor", mounting: "floor", brand: "any" },
    notes: "",
  });

  const input = "field mt-1 block w-full min-h-11 rounded-lg border border-border bg-elevated px-3 py-2 text-fg focus:border-brand-500 focus:outline-none";
  const label = "text-sm font-semibold";
  const opt = (v: string) => (v === "unsure" ? t("unsure") : v === "any" ? t("anyBrand") : v);
  const setInc = <K extends keyof Spec["incomer"]>(k: K, v: Spec["incomer"][K]) => setSpec((s) => ({ ...s, incomer: { ...s.incomer, [k]: v } }));
  const setCon = <K extends keyof Spec["construction"]>(k: K, v: Spec["construction"][K]) => setSpec((s) => ({ ...s, construction: { ...s.construction, [k]: v } }));
  const setFeeder = (i: number, f: Partial<Feeder>) => setSpec((s) => ({ ...s, feeders: s.feeders.map((x, j) => (j === i ? { ...x, ...f } : x)) }));

  const feeders = spec.feeders.filter((f) => Number(f.rating) > 0);
  const incomerText = `${spec.incomer.rating ? `${spec.incomer.rating} A` : t("unsure")} ${t(`devices.${spec.incomer.device}`)} ${spec.incomer.poles}, ${t(`sources.${spec.incomer.source}`)}, ${spec.incomer.fault === "unsure" ? t("unsure") : `${spec.incomer.fault} kA`}`;
  const feedersText = feeders.length ? feeders.map((f) => `${f.qty || 1} × ${f.rating} A ${t(`devices.${f.device}`)}`).join(", ") : t("none");
  const c = spec.construction;
  const constructionText = `${t("form")}: ${opt(c.form)}, ${t("ip")}: ${opt(c.ip)}, ${t(c.install)}, ${t(c.mounting)}, ${t("brand")}: ${opt(c.brand)}`;
  const message = spec.type
    ? `${t("messageLabel")}: ${t(`types.${spec.type}`)}\n${t("summaryIncomer")}: ${incomerText}\n${t("summaryFeeders")}: ${feedersText}\n${t("summaryConstruction")}: ${constructionText}${spec.notes ? `\n${spec.notes}` : ""}`
    : "";

  const canNext = step !== 0 || spec.type !== "";
  const radio = <V extends string>(name: string, value: V, list: readonly V[], onPick: (v: V) => void, render: (v: V) => string = opt) => (
    <fieldset className="mt-1">
      <legend className="sr-only">{name}</legend>
      <div className="flex flex-wrap gap-2">
        {list.map((v) => (
          <label key={v} className={cn("inline-flex min-h-10 cursor-pointer items-center rounded-lg border px-3 text-sm font-semibold transition", value === v ? "border-brand-500 bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-white" : "border-border bg-elevated text-muted hover:text-fg")}>
            <input type="radio" name={name} value={v} checked={value === v} onChange={() => onPick(v)} className="sr-only" />
            {render(v)}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <div className="rounded-card border border-border bg-elevated p-5 sm:p-6">
      <ol className="flex flex-wrap gap-2 text-sm" aria-label="Progress">
        {steps.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className={cn("rounded-full px-3 py-1 font-semibold", i === step ? "bg-primary text-primary-fg" : i < step ? "bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-white" : "bg-surface text-muted")}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <div className="mt-6">
        {step === 0 && (
          <fieldset>
            <legend className="text-xl font-bold text-heading">{t("typeHeading")}</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {TYPES.map((ty) => (
                <label key={ty} className={cn("flex min-h-14 cursor-pointer items-center rounded-lg border p-3 font-semibold transition", spec.type === ty ? "border-brand-500 bg-brand-100 text-brand-900 dark:bg-brand-900 dark:text-white" : "border-border hover:border-brand-500")}>
                  <input type="radio" name="type" value={ty} checked={spec.type === ty} onChange={() => setSpec((s) => ({ ...s, type: ty }))} className="me-3 h-4 w-4 accent-[var(--color-brand-700)]" />
                  {t(`types.${ty}`)}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-heading">{t("incomerHeading")}</h2>
            <div className="max-w-xs">
              <label htmlFor="pb-rating" className={label}>{t("rating")}</label>
              <input id="pb-rating" type="number" inputMode="numeric" min={1} max={6300} value={spec.incomer.rating} onChange={(e) => setInc("rating", e.target.value)} className={input} dir="ltr" />
            </div>
            <div><span className={label}>{t("device")}</span>{radio("device", spec.incomer.device, INCOMER_DEVICES, (v) => setInc("device", v), (v) => t(`devices.${v}`))}</div>
            <div><span className={label}>{t("poles")}</span>{radio("poles", spec.incomer.poles, ["3P", "4P"] as const, (v) => setInc("poles", v))}</div>
            <div><span className={label}>{t("source")}</span>{radio("source", spec.incomer.source, SOURCES, (v) => setInc("source", v), (v) => t(`sources.${v}`))}</div>
            <div><span className={label}>{t("fault")}</span>{radio("fault", spec.incomer.fault, FAULT, (v) => setInc("fault", v))}</div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-heading">{t("feedersHeading")}</h2>
            <p className="mt-1 text-sm text-muted">{t("feedersHint")}</p>
            <ul className="mt-4 space-y-2">
              {spec.feeders.map((f, i) => (
                <li key={i} className="grid grid-cols-[1fr_1fr_5rem_auto] items-end gap-2">
                  <div>
                    <label htmlFor={`pb-fr-${i}`} className="text-xs font-semibold">{t("rating")}</label>
                    <input id={`pb-fr-${i}`} type="number" inputMode="numeric" min={1} value={f.rating} onChange={(e) => setFeeder(i, { rating: e.target.value })} className={input} dir="ltr" />
                  </div>
                  <div>
                    <label htmlFor={`pb-fd-${i}`} className="text-xs font-semibold">{t("device")}</label>
                    <select id={`pb-fd-${i}`} value={f.device} onChange={(e) => setFeeder(i, { device: e.target.value as Feeder["device"] })} className={input}>
                      {FEEDER_DEVICES.map((d) => <option key={d} value={d}>{t(`devices.${d}`)}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`pb-fq-${i}`} className="text-xs font-semibold">{t("qty")}</label>
                    <input id={`pb-fq-${i}`} type="number" inputMode="numeric" min={1} max={99} value={f.qty} onChange={(e) => setFeeder(i, { qty: e.target.value })} className={input} dir="ltr" />
                  </div>
                  <button type="button" onClick={() => setSpec((s) => ({ ...s, feeders: s.feeders.filter((_, j) => j !== i) }))} className="min-h-11 px-2 text-sm text-red-600" aria-label={`${t("removeRow")} ${i + 1}`}>
                    ✕
                  </button>
                </li>
              ))}
            </ul>
            {spec.feeders.length < MAX_ROWS && (
              <button type="button" onClick={() => setSpec((s) => ({ ...s, feeders: [...s.feeders, { rating: "", device: "mccb", qty: "1" }] }))} className={buttonClass("secondary", "mt-3")}>
                + {t("addRow")}
              </button>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-heading">{t("constructionHeading")}</h2>
            <div><span className={label}>{t("form")}</span>{radio("form", c.form, FORMS, (v) => setCon("form", v))}</div>
            <div><span className={label}>{t("ip")}</span>{radio("ip", c.ip, IPS, (v) => setCon("ip", v))}</div>
            <div><span className={label}>{t("install")}</span>{radio("install", c.install, ["indoor", "outdoor"] as const, (v) => setCon("install", v), (v) => t(v))}</div>
            <div><span className={label}>{t("mounting")}</span>{radio("mounting", c.mounting, ["floor", "wall"] as const, (v) => setCon("mounting", v), (v) => t(v))}</div>
            <div><span className={label}>{t("brand")}</span>{radio("brand", c.brand, BRANDS, (v) => setCon("brand", v))}</div>
            <div>
              <label htmlFor="pb-notes" className={label}>{t("notes")}</label>
              <textarea id="pb-notes" rows={3} maxLength={2000} value={spec.notes} onChange={(e) => setSpec((s) => ({ ...s, notes: e.target.value }))} className={input} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-heading">{t("sendHeading")}</h2>
            <div className="mt-4 rounded-lg border border-border bg-surface p-4 text-sm">
              <p className="font-bold text-heading">{t("summaryHeading")}: {spec.type && t(`types.${spec.type}`)}</p>
              <dl className="mt-2 grid gap-1 sm:grid-cols-[10rem_1fr]">
                <dt className="text-muted">{t("summaryIncomer")}</dt><dd>{incomerText}</dd>
                <dt className="text-muted">{t("summaryFeeders")}</dt><dd>{feedersText}</dd>
                <dt className="text-muted">{t("summaryConstruction")}</dt><dd>{constructionText}</dd>
              </dl>
            </div>
            <div className="mt-6">
              <LeadForm
                formType="panel_builder"
                withFiles
                messageRequired={false}
                initialMessage={message}
                payload={{ spec: { ...spec, feeders } }}
                whatsappHref={whatsappHref}
                privacyHref={privacyHref}
              />
            </div>
          </div>
        )}
      </div>

      {step < 4 && (
        <div className="mt-6 flex justify-between gap-3 border-t border-border pt-4">
          <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} className={buttonClass("secondary", "disabled:invisible")}>
            {t("back")}
          </button>
          <button type="button" onClick={() => canNext && setStep((s) => s + 1)} disabled={!canNext} className={buttonClass("primary", "disabled:opacity-50")}>
            {t("next")}
          </button>
        </div>
      )}
      {step === 4 && (
        <button type="button" onClick={() => setStep(3)} className={buttonClass("ghost", "mt-4")}>{t("back")}</button>
      )}
    </div>
  );
}
