import { z } from "zod";

import { EMAIL_RE, FORM_TYPES, PHONE_RE, UPLOAD_PATH_RE } from "./patterns";

export * from "./patterns";

export const leadSchema = z.object({
  formType: z.enum(FORM_TYPES),
  locale: z.enum(["en", "ar"]),
  sourcePage: z.string().max(200).regex(/^\/[\w\-/]*$/),
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).default(""),
  email: z.string().trim().max(200).regex(EMAIL_RE),
  phone: z.string().trim().regex(PHONE_RE),
  country: z.string().trim().max(80).default(""),
  city: z.string().trim().max(80).default(""),
  message: z.string().trim().max(5000).default(""),
  payload: z
    .record(z.string(), z.unknown())
    .refine((p) => JSON.stringify(p).length <= 10_000, "payload too large")
    .default({}),
  files: z
    .array(z.object({ path: z.string().regex(UPLOAD_PATH_RE), name: z.string().trim().min(1).max(200) }))
    .max(5)
    .default([]),
  website: z.string().max(500).default(""), // honeypot: must stay empty
  elapsedMs: z.number().int().nonnegative(),
  turnstileToken: z.string().max(4096).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export const uploadSignSchema = z.object({
  name: z.string().trim().min(1).max(200),
  size: z.number().int().positive(),
  type: z.string().max(120),
});

export const trackSchema = z.object({
  type: z.enum(["whatsapp", "call"]),
  label: z.string().max(60).default(""),
  page: z.string().max(200).default("/"),
  locale: z.enum(["en", "ar"]).default("en"),
});
