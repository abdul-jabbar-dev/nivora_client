import { ProductVariant } from "@/types/product";

// "Color: Red, Size: M": what the cart, the order and the invoice show.
export function variantLabel(variants: ProductVariant[] | undefined | null, chosen: Record<string, string> = {}) {
  const parts = (variants || [])
    .filter((v) => v.options?.length)
    .map((v) => `${v.type}: ${chosen[v.type] ?? v.options[0].name}`);
  return parts.length ? parts.join(", ") : undefined;
}
