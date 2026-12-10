"use client";

import { useState } from "react";
import { renderMarkdown, markdownText, wordCount } from "@/lib/markdown";
import { cn } from "@/lib/utils";

const input =
  "w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";
const labelCls = "mb-1 block text-xs font-semibold uppercase tracking-wide text-muted";

/** Text input with a live length check against the SEO limits (title counts the " | ATA" suffix). */
export function CountedInput({
  name,
  label,
  defaultValue,
  min,
  max,
  suffix = "",
  dir,
  multiline,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string | null;
  min: number;
  max: number;
  suffix?: string;
  dir?: "rtl" | "ltr";
  multiline?: boolean;
  required?: boolean;
}) {
  const [v, setV] = useState(defaultValue ?? "");
  const n = (v.trim() + (v.trim() ? suffix : "")).length;
  const ok = n >= min && n <= max;
  const common = { name, value: v, dir, required, maxLength: 400, onChange: (e: { target: { value: string } }) => setV(e.target.value), className: input };
  return (
    <label className="block">
      <span className={labelCls}>{label}</span>
      {multiline ? <textarea rows={3} {...common} /> : <input {...common} />}
      <span className={cn("mt-1 block text-xs", ok ? "text-green-700" : "text-amber-700")}>
        {n} characters{suffix && ` with "${suffix.trim()}"`} · target {min}–{max}
      </span>
    </label>
  );
}

/** Markdown textarea with a live preview rendered by the same safe renderer the site uses. */
export function MarkdownField({ name, label, defaultValue, dir, minWords }: { name: string; label: string; defaultValue?: string | null; dir?: "rtl" | "ltr"; minWords?: number }) {
  const [v, setV] = useState(defaultValue ?? "");
  const [preview, setPreview] = useState(false);
  const words = wordCount(markdownText(v));
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className={labelCls}>{label}</span>
        <span className="flex items-center gap-3 text-xs">
          <span className={minWords && words < minWords ? "text-amber-700" : "text-muted"}>
            {words} words{minWords ? ` · target ≥ ${minWords}` : ""}
          </span>
          <button type="button" onClick={() => setPreview((p) => !p)} className="font-semibold text-primary hover:underline">
            {preview ? "Edit" : "Preview"}
          </button>
        </span>
      </div>
      <textarea name={name} value={v} onChange={(e) => setV(e.target.value)} dir={dir} rows={18} maxLength={40000} className={cn(input, "font-mono", preview && "hidden")} />
      {preview && (
        <div
          dir={dir}
          className="prose-ata min-h-64 rounded-lg border border-border bg-bg p-4 text-sm"
          // renderMarkdown escapes all input and only emits its own tags.
          dangerouslySetInnerHTML={{ __html: renderMarkdown(v) }}
        />
      )}
    </div>
  );
}
