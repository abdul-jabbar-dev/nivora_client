import { create } from "zustand";

// The options picked on a product page, shared by every "Add to cart" button there.
interface VariantStore {
  chosen: Record<string, Record<string, string>>;
  choose: (productId: string, type: string, name: string) => void;
}

export const useVariantStore = create<VariantStore>((set) => ({
  chosen: {},
  choose: (productId, type, name) =>
    set((s) => ({ chosen: { ...s.chosen, [productId]: { ...s.chosen[productId], [type]: name } } })),
}));
