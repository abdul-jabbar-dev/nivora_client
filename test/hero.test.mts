import { test } from "node:test";
import assert from "node:assert/strict";
import { heroSlides } from "../src/lib/hero.ts";

const product = (id: string, price: number, offerPrice: number | null = null) =>
  ({ id, slug: id, name: id, price, offerPrice, imageUrl: `${id}.jpg`, status: "new" });

test("banners from the admin come first and are the whole slider", () => {
  const slides = heroSlides([{ id: "b", title: "Eid", subtitle: "Sale", imageUrl: "b.jpg", link: "/shop" }], [product("p", 10)]);
  assert.deepEqual(slides.map((s) => [s.title, s.text, s.href]), [["Eid", "Sale", "/shop"]]);
});

test("without banners: the shop's own slide, then products, offers first", () => {
  const slides = heroSlides([], [product("a", 100), product("b", 100, 80), product("c", 100), product("d", 100)]);
  assert.equal(slides[0].kind, "brand");
  assert.deepEqual(slides.slice(1).map((s) => s.href), ["/products/b", "/products/a", "/products/c"]);
  assert.equal(slides[1].price, 80);
  assert.equal(slides[1].oldPrice, 100);
});

test("upcoming products are not advertised as for sale", () => {
  const slides = heroSlides([], [{ ...product("soon", 5), status: "upcoming" }]);
  assert.equal(slides.length, 1);
});
