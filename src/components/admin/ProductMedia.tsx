"use client";

import { useState } from "react";
import { videoSource } from "@/lib/video";

async function send(url: string, field: string, files: File[], extra: Record<string, string> = {}) {
  const form = new FormData();
  files.forEach((file) => form.append(field, file));
  Object.entries(extra).forEach(([k, v]) => form.append(k, v));
  const res = await fetch(url, { method: "POST", body: form });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Upload failed");
  return data;
}

// Several photos (the first is the main one) and one video for a product.
export function ProductMedia({ images, onImages, videoUrl, onVideo }: {
  images: string[];
  onImages: (images: string[]) => void;
  videoUrl: string;
  onVideo: (url: string) => void;
}) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const upload = async (what: string, work: () => Promise<void>) => {
    setBusy(what);
    setError("");
    try {
      await work();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy("");
    }
  };

  const input = "flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Product photos (you can choose several)</label>
        <input
          type="file"
          accept="image/*"
          multiple
          disabled={!!busy}
          className={input}
          onChange={(e) => {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            if (files.length) upload("photos", async () => onImages([...images, ...(await send("/api/admin/upload", "files", files, { folder: "product" })).urls]));
          }}
        />
        <div className="flex flex-wrap gap-3">
          {images.map((src, i) => (
            <figure key={src} className="w-28 text-center text-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className={`h-28 w-28 rounded-lg border-2 object-cover ${i === 0 ? "border-primary" : "border-border"}`} />
              <figcaption className="mt-1 flex justify-center gap-2">
                {i === 0 ? <b>MAIN</b> : <button type="button" className="underline" onClick={() => onImages([src, ...images.filter((x) => x !== src)])}>Make main</button>}
                <button type="button" className="text-red-600 underline" onClick={() => onImages(images.filter((x) => x !== src))}>Remove</button>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Video (optional): a YouTube link, or upload MP4/WEBM up to 50MB</label>
        <input type="url" value={videoUrl} onChange={(e) => onVideo(e.target.value)} placeholder="https://youtu.be/..." className={input} />
        <input
          type="file"
          accept="video/mp4,video/webm"
          disabled={!!busy}
          className={input}
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) upload("video", async () => onVideo((await send("/api/admin/upload/video", "file", [file])).url));
          }}
        />
        {videoUrl && !videoSource(videoUrl) && <p className="text-xs text-red-600">This link cannot be played. Use a YouTube link or an MP4/WEBM file.</p>}
      </div>
      {busy && <p className="text-sm">Uploading {busy}...</p>}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
