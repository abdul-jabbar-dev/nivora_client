"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BRAND, telUrl } from "@/lib/brand";
import type { Slide } from "@/lib/hero";
import { cn } from "@/lib/utils";

const ACTION = { banner: "অফার দেখুন", brand: "পণ্য দেখুন", product: "বিস্তারিত ও অর্ডার" };

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const many = slides.length > 1;
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  useEffect(() => {
    if (!many || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [index, paused, many, slides.length]);

  return (
    <section
      aria-roledescription="carousel"
      className="relative overflow-hidden bg-blackout text-[#faf3e7]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid">
        {slides.map((slide, i) => {
          const active = i === index % slides.length;
          const product = slide.kind === "product";
          return (
            <div
              key={slide.id}
              inert={!active}
              className={cn("relative col-start-1 row-start-1 transition-opacity duration-700", active ? "opacity-100" : "opacity-0")}
            >
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="100vw"
                className={cn("object-cover", product ? "scale-110 opacity-25 blur-2xl" : slide.kind === "banner" ? "opacity-90" : "opacity-55")}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blackout via-blackout/70 to-blackout/10" />
              <Container className="relative flex min-h-[34rem] md:min-h-[42rem] flex-col justify-center gap-8 pt-28 pb-20 md:flex-row md:items-center md:justify-between">
                <div className="max-w-xl">
                  <p className="mb-4 inline-block rounded-full border border-glow/40 bg-glow/10 px-4 py-1 text-sm font-semibold text-glow-soft">
                    {slide.oldPrice ? "বিশেষ অফার" : BRAND.tagline}
                  </p>
                  {i === 0 ? (
                    <h1 className="mb-4 text-4xl md:text-6xl font-bold leading-tight text-balance">{slide.title}</h1>
                  ) : (
                    <h2 className="mb-4 text-4xl md:text-6xl font-bold leading-tight text-balance">{slide.title}</h2>
                  )}
                  {slide.text && <p className="mb-6 text-base md:text-lg opacity-85">{slide.text}</p>}
                  {slide.price !== undefined && (
                    <p className="mb-6 flex items-baseline gap-3">
                      <span className="text-4xl font-bold text-glow">৳{slide.price}</span>
                      {slide.oldPrice && <span className="text-xl line-through opacity-60">৳{slide.oldPrice}</span>}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-3">
                    <Link href={slide.href} className="inline-flex items-center gap-2 rounded-full bg-glow px-7 py-3 font-semibold text-[#20150a] transition-transform hover:scale-105">
                      {ACTION[slide.kind]} <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a href={telUrl} className="inline-flex items-center gap-2 rounded-full border border-[#faf3e7]/40 px-6 py-3 font-semibold hover:bg-[#faf3e7]/10">
                      <Phone className="h-4 w-4" /> কল করুন
                    </a>
                  </div>
                </div>
                {product && (
                  <Link href={slide.href} className="relative mx-auto aspect-square w-56 shrink-0 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/20 md:mx-0 md:w-[26rem]">
                    <Image src={slide.image} alt={slide.title} fill sizes="(max-width: 768px) 14rem, 26rem" className="object-cover" />
                  </Link>
                )}
              </Container>
            </div>
          );
        })}
      </div>

      {many && (
        <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4">
          <button type="button" onClick={() => go(-1)} aria-label="আগেরটি" className="rounded-full border border-white/30 p-2 hover:bg-white/10">
            <ChevronLeft className="h-4 w-4" />
          </button>
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`স্লাইড ${i + 1}`}
              aria-current={i === index}
              className={cn("h-2 rounded-full transition-all", i === index ? "w-8 bg-glow" : "w-2 bg-white/40")}
            />
          ))}
          <button type="button" onClick={() => go(1)} aria-label="পরেরটি" className="rounded-full border border-white/30 p-2 hover:bg-white/10">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </section>
  );
}
