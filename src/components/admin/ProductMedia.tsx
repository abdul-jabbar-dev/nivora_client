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

  // A product holds many photos and one video: a newer video takes its place.
  const add = (files: File[]) => {
    const photos = files.filter((f) => f.type.startsWith("image/"));
    const videos = files.filter((f) => !f.type.startsWith("image/"));
    if (!files.length) return;
    upload(videos.length ? "files" : "photos", async () => {
      if (videos.length > 1 || videos.some((v) => !["video/mp4", "video/webm"].includes(v.type))) {
        throw new Error("Choose one MP4 or WEBM video. Nothing was uploaded.");
      }
      if (photos.length) onImages([...images, ...(await send("/api/admin/upload", "files", photos, { folder: "product" })).urls]);
      if (videos.length) onVideo((await send("/api/admin/upload/video", "file", videos)).url);
    });
  };

  const input = "flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm";

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="media" className="text-sm font-medium">Photos and video</label>
        <p className="text-xs text-muted-foreground">Choose several photos and one MP4/WEBM video together (video up to 50MB).</p>
        <input
          id="media"
          type="file"
          accept="image/*,video/mp4,video/webm"
          multiple
          disabled={!!busy}
          className={input}
          onChange={(e) => {
            const files = Array.from(e.target.files || []);
            e.target.value = "";
            add(files);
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
        <label className="text-sm font-medium">Video link (a YouTube link, or the file uploaded above)</label>
        <input type="url" value={videoUrl} onChange={(e) => onVideo(e.target.value)} placeholder="https://youtu.be/..." className={input} />
        {videoUrl && !videoSource(videoUrl) && <p className="text-xs text-red-600">This link cannot be played. Use a YouTube link or an MP4/WEBM file.</p>}
      </div>
      {busy && <p className="text-sm">Uploading {busy}...</p>}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
