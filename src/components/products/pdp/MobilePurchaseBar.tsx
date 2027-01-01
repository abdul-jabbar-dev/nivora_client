"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/useCartStore";
import { useVariantStore } from "@/store/useVariantStore";
import { variantLabel } from "@/lib/variants";
import { useBuyNow } from "./useBuyNow";

interface MobilePurchaseBarProps {
  product: Product;
}

export function MobilePurchaseBar({ product }: MobilePurchaseBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const chosen = useVariantStore((s) => s.chosen[product.id]);
  const buyNow = useBuyNow(product);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky bar after scrolling past the main purchase actions
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible || product.status === "upcoming" || !product.stock) return null;

  return (
    <div className="fixed bottom-16 left-0 right-0 p-3.5 bg-background/95 backdrop-blur-md border-t border-border z-40 md:hidden animate-in slide-in-from-bottom-2 duration-300 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">দাম</span>
          <span className="text-xl font-bold">৳{(product.offerPrice ?? product.price).toLocaleString("en-US")}</span>
        </div>
        <Button 
          onClick={() => addItem(product, variantLabel(product.variants, chosen))}
          size="lg"
          variant="outline"
          className="h-12 px-4"
        >
          + কার্ট
        </Button>
        <Button onClick={() => buyNow(variantLabel(product.variants, chosen))} size="lg" className="flex-1 h-12 shadow-md">
          অর্ডার করুন
        </Button>
      </div>
    </div>
  );
}
