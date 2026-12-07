/** Zod-free constants shared by client forms and the server schema (keeps zod out of the browser bundle). */
export const FORM_TYPES = ["rfq", "contact", "calculator", "panel_builder", "generator", "callback"] as const;
export type FormType = (typeof FORM_TYPES)[number];

export const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const UPLOAD_PATH_RE = /^pending\/\d{4}-\d{2}-\d{2}\/[0-9a-f-]{36}\.(pdf|xlsx|docx|png|jpg|jpeg|webp|dwg)$/;

/** Minimum time a human needs to fill the form (ms). Faster submissions are treated as bots. */
export const MIN_FILL_MS = 3000;
