"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { attachProjectImage, signProjectImage } from "./actions";

/** Uploads straight to Storage with a signed URL, then asks the server to verify and attach. */
export function ImageUpload({ projectId }: { projectId: string }) {
  const router = useRouter();
  const ref = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string>("");

  async function uploadOne(f: File): Promise<string | null> {
    const signed = await signProjectImage({ projectId, name: f.name, type: f.type, size: f.size });
    if (signed.error !== undefined) return signed.error;
    const put = await fetch(signed.url, { method: "PUT", body: f, headers: { "Content-Type": f.type, "x-upsert": "false" } });
    if (!put.ok) return `upload failed (${put.status}).`;
    const res = await attachProjectImage({ projectId, path: signed.path });
    return res.error ?? null;
  }

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    for (const f of Array.from(files)) {
      setStatus(`Uploading ${f.name}…`);
      let error: string | null;
      try {
        error = await uploadOne(f);
      } catch {
        error = "upload failed (connection). Check the network and try again.";
      }
      if (error) {
        setStatus(`${f.name}: ${error}`);
        router.refresh();
        return;
      }
    }
    setStatus("Done.");
    if (ref.current) ref.current.value = "";
    router.refresh();
  }

  return (
    <div>
      <input
        ref={ref}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        multiple
        onChange={(e) => upload(e.target.files)}
        className="block w-full text-sm file:me-3 file:rounded-lg file:border-0 file:bg-primary file:px-4 file:py-2 file:font-semibold file:text-primary-fg"
      />
      <p className="mt-2 text-xs text-muted" role="status" data-upload-status>
        {status || "PNG, JPEG or WebP, up to 10 MB each. Use real photos only, with the client's approval if the site is recognisable."}
      </p>
    </div>
  );
}
