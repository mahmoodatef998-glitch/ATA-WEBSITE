import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { storage, supabaseConfigured } from "@/lib/supabase/rest";
import { EMIRATES, IMAGE_BUCKET, getProject } from "@/lib/admin/content";
import { flash } from "@/lib/admin/flash";
import { isUuid } from "@/lib/admin/query";
import { industries } from "@/content/industries";
import { Card, Field, Flash, NotConfigured, PageHeader, Submit, input } from "@/components/admin/ui";
import { MarkdownField } from "@/components/admin/fields";
import { deleteProject, saveProject, updateProjectImage } from "../actions";
import { ImageUpload } from "../ImageUpload";

export const metadata: Metadata = { title: "Project" };

export default async function ProjectEdit({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; err?: string }> }) {
  if (!supabaseConfigured()) return <NotConfigured />;
  const { id } = await params;
  const isNew = id === "new";
  if (!isNew && !isUuid(id)) notFound();
  const p = isNew ? null : await getProject(id);
  if (!isNew && !p) notFound();
  const sp = await searchParams;

  return (
    <>
      <PageHeader
        title={p ? p.title_en : "New project"}
        actions={
          <Link className="text-sm font-semibold text-primary hover:underline" href="/admin/projects">
            Back to projects
          </Link>
        }
      />
      <Flash ok={flash(sp.ok)} err={flash(sp.err)} />
      <div className="grid gap-6 lg:grid-cols-3">
        <form action={saveProject} className="space-y-6 lg:col-span-2">
          {p && <input type="hidden" name="id" value={p.id} />}
          <Card title="Basics">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Title (English)">
                <input name="title_en" required minLength={3} maxLength={160} defaultValue={p?.title_en} className={input} />
              </Field>
              <Field label="Title (Arabic)">
                <input name="title_ar" required minLength={3} maxLength={160} defaultValue={p?.title_ar} dir="rtl" className={input} />
              </Field>
              <Field label="Slug" hint="Lowercase words joined by hyphens, e.g. mdb-warehouse-sharjah">
                <input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={80} defaultValue={p?.slug} className={input} />
              </Field>
              <Field label="Sector">
                <select name="sector" defaultValue={p?.sector ?? ""} className={input}>
                  <option value="">—</option>
                  {industries.map((i) => (
                    <option key={i.slug} value={i.slug}>
                      {i.content.en.navLabel}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Emirate">
                <select name="emirate" defaultValue={p?.emirate ?? ""} className={input}>
                  <option value="">—</option>
                  {EMIRATES.map((e) => (
                    <option key={e}>{e}</option>
                  ))}
                </select>
              </Field>
              <Field label="City / area">
                <input name="city" maxLength={80} defaultValue={p?.city ?? ""} className={input} />
              </Field>
              <Field label="Scope" hint="Comma-separated, e.g. MDB, ATS panel, armoured cable" className="sm:col-span-2">
                <input name="scope" maxLength={400} defaultValue={p?.scope?.join(", ") ?? ""} className={input} />
              </Field>
              <Field label="Summary (English)">
                <textarea name="summary_en" rows={3} maxLength={400} defaultValue={p?.summary_en ?? ""} className={input} />
              </Field>
              <Field label="Summary (Arabic)">
                <textarea name="summary_ar" rows={3} maxLength={400} defaultValue={p?.summary_ar ?? ""} dir="rtl" className={input} />
              </Field>
            </div>
          </Card>
          <Card title="Write-up">
            <div className="space-y-6">
              <MarkdownField name="body_en" label="English (Markdown)" defaultValue={p?.body_en} />
              <MarkdownField name="body_ar" label="Arabic (Markdown)" defaultValue={p?.body_ar} dir="rtl" />
            </div>
          </Card>
          <Card title="Publishing">
            <div className="space-y-3 text-sm">
              <label className="flex items-start gap-2">
                <input type="checkbox" name="client_named" defaultChecked={p?.client_named} className="mt-1" />
                <span>The client is named or recognisable, and we have their written approval.</span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="published" defaultChecked={p?.published} className="mt-1" />
                <span>Published (shown on the site once the projects page is live).</span>
              </label>
            </div>
            <div className="mt-4">
              <Submit>{p ? "Save" : "Create project"}</Submit>
            </div>
          </Card>
        </form>

        <div className="space-y-6">
          {p ? (
            <Card title={`Images (${p.images?.length ?? 0})`}>
              <ImageUpload projectId={p.id} />
              <ul className="mt-4 grid grid-cols-2 gap-3">
                {(p.images ?? []).map((path, i) => (
                  <li key={path} className="rounded-lg border border-border p-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element -- admin preview from Storage */}
                    <img src={storage.publicUrl(IMAGE_BUCKET, path)} alt="" className="aspect-[4/3] w-full rounded object-cover" />
                    <div className="mt-1 flex justify-between text-xs">
                      {i === 0 ? (
                        <span className="font-semibold">Cover</span>
                      ) : (
                        <form action={updateProjectImage}>
                          <input type="hidden" name="id" value={p.id} />
                          <input type="hidden" name="path" value={path} />
                          <button name="op" value="cover" className="text-primary hover:underline">
                            Make cover
                          </button>
                        </form>
                      )}
                      <form action={updateProjectImage}>
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="path" value={path} />
                        <button name="op" value="remove" className="text-red-700 hover:underline">
                          Remove
                        </button>
                      </form>
                    </div>
                  </li>
                ))}
              </ul>
            </Card>
          ) : (
            <Card title="Images">
              <p className="text-sm text-muted">Create the project first, then add images.</p>
            </Card>
          )}
          {p && (
            <Card title="Delete">
              <form action={deleteProject} className="space-y-3 text-sm">
                <input type="hidden" name="id" value={p.id} />
                <label className="flex items-start gap-2">
                  <input type="checkbox" name="confirm" required className="mt-1" />
                  <span>Delete this project and its images permanently.</span>
                </label>
                <Submit variant="danger">Delete project</Submit>
              </form>
            </Card>
          )}
        </div>
      </div>
    </>
  );
}
