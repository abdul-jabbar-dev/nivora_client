"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { videoSource } from "@/lib/video";

interface ProductGalleryProps {
  images: string[];
  alt: string;
  videoUrl?: string | null;
  activeIndex?: number;
  setActiveIndex?: (index: number) => void;
  overrideImage?: string | null;
}

// Photos first, then the video. Arrows, swipe or the small pictures.
export function ProductGallery({ images, alt, videoUrl, activeIndex: controlled, setActiveIndex: setControlled, overrideImage }: ProductGalleryProps) {
  const [local, setLocal] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);
  const video = videoSource(videoUrl);
  const count = (images?.length || 0) + (video ? 1 : 0);
  const active = controlled ?? local;
  const select = setControlled || setLocal;
  const step = (by: number) => select((active + by + count) % count);

  if (!count) return null;
  const showVideo = !overrideImage && video && active >= images.length;
  const arrow = "absolute top-1/2 -translate-y-1/2 rounded-full bg-paper/90 p-2 shadow";

  return (
    <div className="flex flex-col gap-3">
      <div
        className="relative aspect-square bg-muted rounded-2xl overflow-hidden"
        onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const moved = touchX === null ? 0 : e.changedTouches[0].clientX - touchX;
          if (Math.abs(moved) > 40 && count > 1) step(moved > 0 ? -1 : 1);
        }}
      >
        {showVideo ? (
          video.kind === "youtube" ? (
            <iframe src={video.src} title={`${alt} ভিডিও`} className="h-full w-full" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
          ) : (
            <video src={video.src} poster={images[0]} controls playsInline preload="metadata" className="h-full w-full bg-black object-contain" />
          )
        ) : (
          <Image
            src={overrideImage || images[active] || images[0]}
            alt={`${alt} - ছবি ${active + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
            className="object-cover"
          />
        )}
        {count > 1 && !showVideo && (
          <>
            <button type="button" aria-label="আগের ছবি" onClick={() => step(-1)} className={`${arrow} left-2`}><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" aria-label="পরের ছবি" onClick={() => step(1)} className={`${arrow} right-2`}><ChevronRight className="h-5 w-5" /></button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex gap-3 overflow-x-auto p-1 snap-x">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={i < images.length ? `ছবি ${i + 1}` : "ভিডিও"}
              onClick={() => select(i)}
              className={cn("relative h-20 w-20 shrink-0 snap-start overflow-hidden rounded-xl bg-muted ring-2", active === i ? "ring-primary" : "ring-transparent opacity-70")}
            >
              <Image src={images[i] || images[0]} alt="" fill sizes="80px" className="object-cover" />
              {i >= images.length && <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white"><Play className="h-7 w-7 fill-current" /></span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
