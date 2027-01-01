import { test } from "node:test";
import assert from "node:assert/strict";
import { decodeSlug } from "../src/lib/slug.ts";

test("a Bangla slug arrives encoded from the address bar", () => {
  assert.equal(decodeSlug(encodeURIComponent("অ্যালার্ম-ঘড়ি")), "অ্যালার্ম-ঘড়ি");
  assert.equal(decodeSlug("table-lamp"), "table-lamp");
  assert.equal(decodeSlug("50%"), "50%");
});
