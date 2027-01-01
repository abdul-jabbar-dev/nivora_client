"use client";

import { useRouter } from "next/navigation";
import { Product } from "@/types/product";
import { useCartStore } from "@/store/useCartStore";

// Straight to checkout. What is already in the cart is not counted twice.
export function useBuyNow(product: Product) {
  const router = useRouter();
  return async (variant: string | undefined, quantity = 1) => {
    const { items, addItem, closeCart } = useCartStore.getState();
    const id = variant ? `${product.id}-${variant}` : product.id;
    if (!items.some((item) => item.id === id)) await addItem(product, variant, quantity);
    closeCart();
    router.push("/checkout");
  };
}
