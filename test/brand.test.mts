import { test } from "node:test";
import assert from "node:assert/strict";
import { orderWhatsAppUrl } from "../src/lib/brand.ts";

test("the order goes to the shop's number with everything needed to deliver it", () => {
  const url = orderWhatsAppUrl({
    ref: "NTY-AB12CD",
    name: "রহিম & করিম",
    phone: "01712345678",
    address: "বাড়ি ৫, রোড #২, ঢাকা",
    area: "ঢাকা সিটির ভিতরে",
    lines: [{ name: "YAGE ল্যাম্প", variant: "রঙ: সাদা", quantity: 2, price: 650 }],
    delivery: 70,
    total: 1370,
  });
  assert.ok(url.startsWith("https://wa.me/8801723502740?text="));
  const text = decodeURIComponent(url.split("?text=")[1]);
  for (const part of ["NTY-AB12CD", "রহিম & করিম", "01712345678", "রোড #২", "ঢাকা সিটির ভিতরে", "YAGE ল্যাম্প (রঙ: সাদা) × 2 = ৳1300", "৳70", "৳1370"]) {
    assert.ok(text.includes(part), part);
  }
});
