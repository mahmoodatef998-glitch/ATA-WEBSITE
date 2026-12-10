"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { db, storage, supabaseConfigured, SupabaseError } from "@/lib/supabase/rest";
import { logEvent, requireAdmin } from "@/lib/admin/auth";
import { EMIRATES, IMAGE_BUCKET, getProject } from "@/lib/admin/content";
import { eq, isUuid } from "@/lib/admin/query";
import { bytesMatch, extOf, type FileKind } from "@/lib/security/upload-sniff";

const MAX_IMAGE = 10 * 1024 * 1024;
const IMAGE_KINDS: Record<string, FileKind> = { png: "png", jpg: "jpeg", jpeg: "jpeg", webp: "webp" };
const IMAGE_MIME: Record<string, string> = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };

const text = (max: number) => z.string().trim().max(max);
const schema = z.object({
  id: z.string().optional(),
  slug: z.string().trim().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).max(80),
  title_en: text(160).min(3),
  title_ar: text(160).min(3),
  summary_en: text(400),
  summary_ar: text(400),
  body_en: text(20000),
  body_ar: text(20000),
  emirate: z.enum(["", ...EMIRATES]),
  city: text(80),
  sector: text(80),
  scope: text(400),
  client_named: z.boolean(),
  published: z.boolean(),
});

const conflict = (e: unknown) => e instanceof SupabaseError && (e.status === 409 || e.message.includes("23505"));

export async function saveProject(form: FormData) {
  const s = await requireAdmin();
  if (!supabaseConfigured()) redirect("/admin/projects?err=config");
  const parsed = schema.safeParse({ ...Object.fromEntries(form), client_named: form.get("client_named") === "on", published: form.get("published") === "on" });
  const id = String(form.get("id") ?? "");
  const back = isUuid(id) ? `/admin/projects/${id}` : "/admin/projects/new";
  if (!parsed.success) redirect(`${back}?err=invalid`);
  const d = parsed.data;
  const row = {
    slug: d.slug,
    title_en: d.title_en,
    title_ar: d.title_ar,
    summary_en: d.summary_en || null,
    summary_ar: d.summary_ar || null,
    body_en: d.body_en || null,
    body_ar: d.body_ar || null,
    emirate: d.emirate || null,
    city: d.city || null,
    sector: d.sector || null,
    scope: d.scope ? d.scope.split(",").map((x) => x.trim()).filter(Boolean).slice(0, 20) : null,
    client_named: d.client_named,
    published: d.published,
    updated_at: new Date().toISOString(),
  };
  let target = id;
  try {
    if (isUuid(id)) {
      const prev = await getProject(id);
      if (!prev) redirect("/admin/projects?err=notfound");
      await db.update("projects", eq("id", id), { ...row, published_at: d.published ? (prev.published_at ?? new Date().toISOString()) : prev.published_at });
    } else {
      const [created] = await db.insert<{ id: string }>("projects", { ...row, published_at: d.published ? new Date().toISOString() : null }, true);
      target = created.id;
    }
  } catch (e) {
    if (conflict(e)) redirect(`${back}?err=slug`);
    throw e;
  }
  await logEvent(isUuid(id) ? "project_update" : "project_create", { actor: s.u, target });
  redirect(`/admin/projects/${target}?ok=saved`);
}

export async function deleteProject(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!isUuid(id) || form.get("confirm") !== "on") redirect(`/admin/projects/${isUuid(id) ? id : ""}?err=invalid`);
  const p = await getProject(id);
  if (p?.images?.length) await storage.remove(IMAGE_BUCKET, p.images);
  await db.remove("projects", eq("id", id));
  await logEvent("project_delete", { actor: s.u, target: id, meta: { slug: p?.slug } });
  redirect("/admin/projects?ok=deleted");
}

/** Step 1 of an image upload: a signed URL the browser PUTs the file to. */
export async function signProjectImage(input: { projectId: string; name: string; type: string; size: number }) {
  await requireAdmin();
  const ext = extOf(input.name);
  const kind = IMAGE_KINDS[ext];
  if (!isUuid(input.projectId) || !kind || input.type !== IMAGE_MIME[kind] || !(input.size > 0 && input.size <= MAX_IMAGE)) {
    return { error: "PNG, JPEG or WebP up to 10 MB only." };
  }
  const path = `projects/${input.projectId}/${crypto.randomUUID()}.${ext === "jpeg" ? "jpg" : ext}`;
  return { path, url: await storage.createSignedUploadUrl(IMAGE_BUCKET, path) };
}

/** Step 2: the server checks the uploaded bytes, then adds the image to the project (or deletes it). */
export async function attachProjectImage(input: { projectId: string; path: string }) {
  const s = await requireAdmin();
  const m = /^projects\/([0-9a-f-]{36})\/[0-9a-f-]{36}\.(png|jpg|webp)$/.exec(input.path);
  if (!m || m[1] !== input.projectId) return { error: "Unexpected upload path." };
  const project = await getProject(input.projectId);
  if (!project) return { error: "Project not found." };
  const { bytes } = await storage.download(IMAGE_BUCKET, input.path);
  const kind = IMAGE_KINDS[m[2]];
  if (bytes.length === 0 || bytes.length > MAX_IMAGE || !bytesMatch(kind, bytes)) {
    await storage.remove(IMAGE_BUCKET, [input.path]);
    return { error: "The file is not a valid PNG, JPEG or WebP image." };
  }
  const images = [...(project.images ?? []), input.path].slice(0, 24);
  await db.update("projects", eq("id", project.id), { images, updated_at: new Date().toISOString() });
  await logEvent("project_image_add", { actor: s.u, target: project.id });
  return { ok: true };
}

export async function updateProjectImage(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id") ?? "");
  const path = String(form.get("path") ?? "");
  const op = form.get("op");
  const project = isUuid(id) ? await getProject(id) : null;
  if (!project || !project.images?.includes(path)) redirect("/admin/projects?err=notfound");
  let images = project.images;
  if (op === "remove") {
    images = images.filter((p) => p !== path);
    await storage.remove(IMAGE_BUCKET, [path]);
  } else if (op === "cover") {
    images = [path, ...images.filter((p) => p !== path)];
  }
  await db.update("projects", eq("id", id), { images, updated_at: new Date().toISOString() });
  await logEvent(`project_image_${op === "remove" ? "remove" : "cover"}`, { actor: s.u, target: id });
  redirect(`/admin/projects/${id}?ok=saved`);
}
