export interface Slide {
  id: string;
  kind: "banner" | "brand" | "product";
  title: string;
  text: string;
  image: string;
  href: string;
  price?: number;
  oldPrice?: number;
}

interface Banner { id: string; title: string; subtitle?: string | null; imageUrl: string; link: string }
interface Item { id: string; slug: string; name: string; price: number; offerPrice?: number | null; imageUrl: string; status?: string }

// The admin's banners are the slider. Until there are some, the shop fills it itself.
export function heroSlides(banners: Banner[], products: Item[], brand = { title: "", text: "" }): Slide[] {
  if (banners.length) {
    return banners.map((b) => ({ id: b.id, kind: "banner", title: b.title, text: b.subtitle || "", image: b.imageUrl, href: b.link }));
  }
  const forSale = products.filter((p) => p.status !== "upcoming" && p.imageUrl);
  const picked = [...forSale.filter((p) => p.offerPrice), ...forSale.filter((p) => !p.offerPrice)].slice(0, 3);
  return [
    { id: "brand", kind: "brand", title: brand.title, text: brand.text, image: "/hero.webp", href: "/shop" },
    ...picked.map((p): Slide => ({
      id: p.id,
      kind: "product",
      title: p.name,
      text: "",
      image: p.imageUrl,
      href: `/products/${p.slug || p.id}`,
      price: p.offerPrice ?? p.price,
      oldPrice: p.offerPrice ? p.price : undefined,
    })),
  ];
}
