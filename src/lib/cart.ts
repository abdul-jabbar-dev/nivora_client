// The cart keeps a copy of each product; prices and offers change after that.
// fresh: the product as it is now, null when it is gone, absent when not known.
export function refreshed<P extends { id: string }, T extends { product: P }>(items: T[], fresh: Map<string, P | null>): T[] {
  return items.flatMap((item) => {
    const now = fresh.get(item.product.id);
    if (now === null) return [];
    return [now ? { ...item, product: now } : item];
  });
}
