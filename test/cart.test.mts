import { test } from "node:test";
import assert from "node:assert/strict";
import { refreshed } from "../src/lib/cart.ts";

const item = (id: string, price: number) => ({ id, quantity: 2, product: { id, price, offerPrice: null as number | null } });

test("the cart takes today's price and offer", () => {
  const out = refreshed([item("a", 380)], new Map([["a", { id: "a", price: 380, offerPrice: 111 }]]));
  assert.equal(out[0].product.offerPrice, 111);
  assert.equal(out[0].quantity, 2);
});

test("a product that is gone leaves the cart, one that could not be checked stays", () => {
  const out = refreshed([item("gone", 1), item("offline", 2)], new Map([["gone", null]]));
  assert.deepEqual(out.map((i) => i.id), ["offline"]);
});
