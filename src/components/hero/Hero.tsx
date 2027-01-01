import { BRAND } from "@/lib/brand";
import { ENV } from "@/lib/env";
import { heroSlides } from "@/lib/hero";
import { getProducts } from "@/services/productService";
import { HeroSlider } from "./HeroSlider";

export async function Hero() {
  const [banners, { products }] = await Promise.all([
    fetch(`${ENV.NEXT_PUBLIC_API_URL}/billboards`, { next: { revalidate: 60 } })
      .then((res) => (res.ok ? res.json() : []))
      .catch(() => []),
    getProducts({ limit: 24 }).catch(() => ({ products: [] })),
  ]);

  return <HeroSlider slides={heroSlides(banners, products, { title: BRAND.headline, text: BRAND.intro })} />;
}
