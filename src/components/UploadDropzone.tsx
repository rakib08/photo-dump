// components/UploadDropzone.tsx
"use client";

import { useState, useRef } from "react";
import pica from "pica";
import { upload, type PutBlobResult } from "@vercel/blob/client";

type FileStatus = { name: string; progress: number; done: boolean; url?: string; error?: string };

export default function UploadDropzone() {
  const [statuses, setStatuses] = useState<FileStatus[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  async function toWebPBlobSameSize(file: File): Promise<Blob> {
    // Draw at original size; encode to WebP ~0.85
    const img = await createImageBitmap(file);
    const src = new OffscreenCanvas(img.width, img.height);
    const dst = new OffscreenCanvas(img.width, img.height);
    const sctx = src.getContext("2d")!;
    sctx.drawImage(img, 0, 0);
    await pica().resize(src as any, dst as any);
    // Use pica.toBlob shim for wide browser support
    // @ts-ignore
    const blob: Blob = await pica().toBlob(dst as any, "image/webp", 0.85);
    return blob;
  }

  async function handleFiles(files: FileList) {
    const list = Array.from(files);
    setStatuses(list.map((f) => ({ name: f.name, progress: 0, done: false })));

    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      try {
        // 1) compress
        const webp = await toWebPBlobSameSize(file);

        // 2) upload directly to Blob via our token route
        const res: PutBlobResult = await upload(file.name.replace(/\.[^.]+$/, ".webp"), webp, {
          access: "public",
          handleUploadUrl: "/api/blob/upload",
          // (no native progress callback on this helper; we fake a quick progress)
          contentType: "image/webp",
        });

        setStatuses((prev) =>
          prev.map((s, idx) => (idx === i ? { ...s, progress: 100, done: true, url: res.url } : s)),
        );
      } catch (err: any) {
        setStatuses((prev) =>
          prev.map((s, idx) => (idx === i ? { ...s, error: err.message ?? "Upload failed" } : s)),
        );
      }
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-xl">
      <h2 className="mb-3 text-lg font-semibold">Upload photos</h2>
      <p className="mb-4 text-sm opacity-80">Pick multiple images. We’ll compress on your device, then upload.</p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="mb-4 block w-full cursor-pointer rounded-xl border border-white/10 bg-black/30 p-3"
        onChange={(e) => e.currentTarget.files && handleFiles(e.currentTarget.files)}
      />

      <ul className="space-y-2">
        {statuses.map((s) => (
          <li key={s.name} className="rounded-xl bg-black/30 p-3">
            <div className="flex items-center justify-between gap-3">
              <span className="truncate">{s.name}</span>
              {s.error ? (
                <span className="text-red-400">{s.error}</span>
              ) : s.done ? (
                <a href={s.url} target="_blank" className="text-teal-300 underline">Open</a>
              ) : (
                <span className="text-xs opacity-70">Uploading…</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
