import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getCategories, getProducts } from "@/services/productService";

// A category without its own picture borrows one from its first product.
export async function CategoryTiles() {
  const categories = (await getCategories().catch(() => [])).filter((c) => (c.productCount ?? 0) > 0);
  const tiles = await Promise.all(
    categories.slice(0, 8).map(async (c) => ({
      ...c,
      image: c.imageUrl || (await getProducts({ category: c.slug, limit: 1 }).catch(() => null))?.products[0]?.imageUrl,
    })),
  );
  if (!tiles.length) return null;

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-coral">ক্যাটাগরি</p>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">কী খুঁজছেন?</h2>
          </div>
          <Link href="/shop" className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold hover:underline">
            সব পণ্য <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {tiles.map((c) => (
            <li key={c.id}>
              <Link href={`/category/${c.slug}`} className="group relative block aspect-square overflow-hidden rounded-2xl bg-blackout text-white">
                {c.image && (
                  <Image src={c.image} alt="" fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <h3 className="text-lg sm:text-2xl font-bold">{c.name}</h3>
                  <p className="text-xs sm:text-sm opacity-85">{c.productCount}টি পণ্য</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
