"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { useLocale, useTranslations } from "next-intl";
import { ACCEPT_ATTR, MAX_FILE_BYTES, MAX_FILES, kindFromDeclared } from "@/lib/security/upload-sniff";
import { EMAIL_RE, PHONE_RE, type FormType } from "@/lib/forms/patterns";
import { buttonClass } from "@/components/ui/primitives";
import { CheckIcon, UploadIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Turnstile, turnstileEnabled } from "./Turnstile";
import { cn } from "@/lib/utils";

type Fields = { name: string; company: string; email: string; phone: string; message: string };
type FieldKey = keyof Fields;
const EMPTY: Fields = { name: "", company: "", email: "", phone: "", message: "" };

export type LeadFormProps = {
  formType: FormType;
  withFiles?: boolean;
  payload?: Record<string, unknown>;
  initialMessage?: string;
  messageRequired?: boolean;
  whatsappHref: string;
  privacyHref: string;
  id?: string;
};

export function LeadForm({ formType, withFiles = false, payload, initialMessage, messageRequired = true, whatsappHref, privacyHref, id }: LeadFormProps) {
  const t = useTranslations("form");
  const locale = useLocale();
  const draftKey = `ata_draft_${formType}`;
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<FieldKey | "files" | "form", string>>>({});
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");
  const [progress, setProgress] = useState("");
  const [ref, setRef] = useState("");
  const [token, setToken] = useState<string>();
  const [draftSaved, setDraftSaved] = useState(false);
  const startedAt = useRef(Date.now());
  const honeypot = useRef<HTMLInputElement>(null);

  // Restore draft once (never files).
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey) ?? "null") as Partial<Fields> | null;
      if (saved) setFields((f) => ({ ...f, ...saved }));
    } catch {}
  }, [draftKey]);

  // Tool-generated message (calculator/builder) wins over the saved draft and follows the tool's inputs.
  useEffect(() => {
    if (initialMessage) setFields((f) => ({ ...f, message: initialMessage }));
  }, [initialMessage]);

  // Autosave draft locally.
  useEffect(() => {
    if (status === "done" || fields === EMPTY) return;
    const h = setTimeout(() => {
      try {
        localStorage.setItem(draftKey, JSON.stringify(fields));
        setDraftSaved(true);
      } catch {}
    }, 600);
    return () => clearTimeout(h);
  }, [fields, draftKey, status]);

  const validate = useCallback(
    (k: FieldKey, v: string): string | undefined => {
      const s = v.trim();
      if (k === "name" && s.length < 2) return t("required");
      if (k === "email" && !EMAIL_RE.test(s)) return s ? t("invalidEmail") : t("required");
      if (k === "phone" && !PHONE_RE.test(s)) return s ? t("invalidPhone") : t("required");
      if (k === "message" && messageRequired && files.length === 0 && s.length < 5) return s ? t("tooShort") : t("required");
      return undefined;
    },
    [t, messageRequired, files.length],
  );

  const onBlur = (k: FieldKey) => setErrors((e) => ({ ...e, [k]: validate(k, fields[k]) }));
  const set = (k: FieldKey) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setFields((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: validate(k, v) }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files];
    let err: string | undefined;
    for (const f of Array.from(list)) {
      if (next.length >= MAX_FILES) { err = t("fileCount"); break; }
      if (!kindFromDeclared(f.name, f.type)) { err = t("fileType", { name: f.name }); continue; }
      if (f.size > MAX_FILE_BYTES) { err = t("fileSize", { name: f.name }); continue; }
      next.push(f);
    }
    setFiles(next);
    setErrors((e) => ({ ...e, files: err }));
  };

  async function upload(f: File): Promise<{ path: string; name: string }> {
    const sign = await fetch("/api/uploads/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: f.name, size: f.size, type: f.type }),
    });
    if (sign.status === 429) throw new Error("rate");
    if (!sign.ok) throw new Error(sign.status === 503 ? "uploads" : "generic");
    const { path, url } = (await sign.json()) as { path: string; url: string };
    const put = await fetch(url, { method: "PUT", body: f, headers: { "Content-Type": f.type || "application/octet-stream", "x-upsert": "false" } });
    if (!put.ok) throw new Error("uploads");
    return { path, name: f.name };
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    (Object.keys(EMPTY) as FieldKey[]).forEach((k) => (next[k] = validate(k, fields[k])));
    setErrors(next);
    const firstBad = (Object.keys(next) as FieldKey[]).find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`${formType}-${firstBad}`)?.focus();
      return;
    }
    setStatus("busy");
    try {
      const uploaded = [];
      for (const f of files) {
        setProgress(t("uploading", { name: f.name }));
        uploaded.push(await upload(f));
      }
      setProgress(t("sending"));
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType,
          locale,
          sourcePage: location.pathname,
          ...fields,
          payload: payload ?? {},
          files: uploaded,
          website: honeypot.current?.value ?? "",
          elapsedMs: Date.now() - startedAt.current,
          turnstileToken: token,
        }),
      });
      if (res.status === 429) throw new Error("rate");
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; ref?: string; error?: string; name?: string };
      if (!res.ok || !data.ok) throw new Error(data.error === "file" ? `file:${data.name}` : "generic");
      try { localStorage.removeItem(draftKey); } catch {}
      setRef(data.ref ?? "");
      setStatus("done");
      trackEvent("generate_lead", { form_type: formType });
    } catch (err) {
      const m = (err as Error).message;
      setErrors({
        form: m === "rate" ? t("errorRate") : m === "uploads" ? t("errorUploads") : m.startsWith("file:") ? t("fileType", { name: m.slice(5) }) : t("errorGeneric"),
      });
      setStatus("idle");
      setProgress("");
    }
  }

  const waHref = useMemo(() => whatsappHref, [whatsappHref]);

  if (status === "done") {
    return (
      <div role="status" className="success-pop rounded-card border border-border bg-surface p-6">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-100 dark:bg-brand-900">
          <CheckIcon className="check-draw h-7 w-7 text-brand-700 dark:text-brand-300" />
        </span>
        <h3 className="mt-3 text-xl font-bold text-heading">{t("successTitle")}</h3>
        <p className="mt-2 text-muted">{t("successBody", { ref })}</p>
        <a href={waHref} data-track="whatsapp" data-label={`form-success-${formType}`} target="_blank" rel="nofollow noopener" className={buttonClass("whatsapp", "mt-4")}>
          <WhatsAppIcon className="h-4 w-4" />
          {t("successWhatsapp")}
        </a>
      </div>
    );
  }

  const input = "field mt-1 block w-full min-h-11 rounded-lg border border-border bg-elevated px-3 py-2 text-fg placeholder:text-muted/70 focus:border-brand-500 focus:outline-none";
  const field = (k: FieldKey, label: string, opts: { type?: string; autoComplete?: string; optional?: boolean; dir?: "ltr" } = {}) => (
    <div>
      <label htmlFor={`${formType}-${k}`} className="text-sm font-semibold">
        {label} {opts.optional && <span className="font-normal text-muted">({t("optional")})</span>}
      </label>
      <input
        id={`${formType}-${k}`}
        name={k}
        type={opts.type ?? "text"}
        autoComplete={opts.autoComplete}
        dir={opts.dir}
        value={fields[k]}
        onChange={set(k)}
        onBlur={() => !opts.optional && onBlur(k)}
        aria-invalid={Boolean(errors[k])}
        aria-describedby={errors[k] ? `${formType}-${k}-err` : undefined}
        className={cn(input, errors[k] && "border-red-500")}
      />
      {errors[k] && <p id={`${formType}-${k}-err`} className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[k]}</p>}
    </div>
  );

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", t("name"), { autoComplete: "name" })}
        {field("company", t("company"), { autoComplete: "organization", optional: true })}
        {field("email", t("email"), { type: "email", autoComplete: "email", dir: "ltr" })}
        {field("phone", t("phone"), { type: "tel", autoComplete: "tel", dir: "ltr" })}
      </div>
      <div>
        <label htmlFor={`${formType}-message`} className="text-sm font-semibold">{t("message")}</label>
        <textarea
          id={`${formType}-message`}
          name="message"
          rows={5}
          value={fields.message}
          onChange={set("message")}
          onBlur={() => onBlur("message")}
          placeholder={t("messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          className={cn(input, errors.message && "border-red-500")}
        />
        {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
      </div>

      {withFiles && (
        <div>
          <span className="text-sm font-semibold">{t("files")}</span>
          <label className="mt-1 flex min-h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-border bg-surface p-4 text-center hover:border-brand-500">
            <UploadIcon className="h-6 w-6 text-brand-500" />
            <span className="font-semibold text-primary">{t("filesAdd")}</span>
            <span className="text-xs text-muted">{t("filesHint")}</span>
            <input type="file" multiple accept={ACCEPT_ATTR} className="sr-only" onChange={(e) => { addFiles(e.target.files); e.target.value = ""; }} />
          </label>
          {files.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm">
              {files.map((f, i) => (
                <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-2 rounded border border-border px-3 py-1.5">
                  <span className="truncate" dir="ltr">{f.name} · {(f.size / 1048576).toFixed(1)} MB</span>
                  <button type="button" className="min-h-9 text-sm text-red-600" onClick={() => setFiles(files.filter((_, j) => j !== i))}>{t("remove")}</button>
                </li>
              ))}
            </ul>
          )}
          {errors.files && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.files}</p>}
        </div>
      )}

      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>Website<input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {turnstileEnabled && <Turnstile onToken={setToken} locale={locale} />}

      {errors.form && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/50 dark:text-red-300">{errors.form}</p>}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "busy"} aria-busy={status === "busy"} className={buttonClass("primary", "disabled:opacity-70")}>
          {status === "busy" && <span className="spinner" aria-hidden="true" />}
          {status === "busy" ? progress || t("sending") : t("submit")}
        </button>
        {draftSaved && <span className="text-xs text-muted">{t("draftSaved")}</span>}
      </div>
      <p className="text-xs text-muted">
        <a href={privacyHref} className="underline">{t("privacyNote")}</a>
      </p>
    </form>
  );
}
