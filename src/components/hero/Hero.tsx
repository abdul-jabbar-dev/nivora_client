import { Container } from "@/components/ui/Container";
import Image from "next/image";
import { BRAND, telUrl } from "@/lib/brand";
import { HeroCarousel } from "./HeroCarousel";
import { ENV } from "@/lib/env";

export async function Hero() {
  let billboards = [];
  try {
    const res = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/billboards`, { next: { revalidate: 60 } });
    if (res.ok) {
      billboards = await res.json();
    }
  } catch (err) {
    console.error("Failed to fetch billboards for hero", err);
  }

  return (
    <>
      <section className="relative overflow-hidden bg-blackout text-[#faf3e7] pt-36 pb-24 md:pt-52 md:pb-36">
        <Image src="/hero.webp" alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-blackout via-blackout/70 to-transparent" />
        <Container className="relative">
          <div className="max-w-xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-3 leading-tight">{BRAND.name}</h1>
            <p className="text-xl md:text-2xl font-semibold text-glow-soft mb-4">{BRAND.headline}</p>
            <p className="text-base md:text-lg opacity-80 mb-8">{BRAND.intro}</p>
            <div className="flex flex-wrap gap-3">
              <a href="#products" className="rounded-full bg-glow px-7 py-3 font-semibold text-[#20150a]">পণ্য দেখুন</a>
              <a href={telUrl} className="rounded-full border border-[#faf3e7]/40 px-7 py-3 font-semibold">কল করুন</a>
            </div>
          </div>
        </Container>
      </section>
      {/* Offers the shop adds from the admin panel. */}
      {billboards.length > 0 && (
        <section className="pt-10">
          <Container>
            <HeroCarousel billboards={billboards} />
          </Container>
        </section>
      )}
    </>
  );
}
