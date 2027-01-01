"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/services/productService";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/products/ProductCard";

const ALL = "সব";
const categoryName = (c: unknown) => (typeof c === "object" ? (c as { name?: string } | null)?.name : (c as string)) || "";

// The whole shop on the front page, with one button per category.
export function Collection() {
  const [active, setActive] = useState(ALL);
  const { data, isLoading, isError } = useQuery({
    queryKey: ["collection"],
    queryFn: () => getProducts({ limit: 60 }),
  });
  const products = data?.products || [];
  const categories = [ALL, ...new Set(products.map((p) => categoryName(p.category)).filter(Boolean))];
  const shown = active === ALL ? products : products.filter((p) => categoryName(p.category) === active);

  return (
    <section id="products" className="scroll-mt-20 py-14 sm:py-20">
      <Container>
        <div className="text-center mb-8">
          <p className="text-sm font-semibold text-coral">আমাদের কালেকশন</p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary">আপনার প্রয়োজন, আমাদের প্রোডাক্ট</h2>
          <p className="text-muted-foreground">ক্যাটাগরি বেছে নিন, প্রোডাক্টে ক্লিক করে বিস্তারিত দেখুন</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${active === c ? "bg-primary text-primary-foreground border-primary" : "border-border bg-paper"}`}
            >
              {c}
            </button>
          ))}
        </div>
        {isLoading && <p className="text-center text-muted-foreground">লোড হচ্ছে...</p>}
        {isError && <p className="text-center text-muted-foreground">প্রোডাক্ট লোড করতে সমস্যা হচ্ছে।</p>}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {shown.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
