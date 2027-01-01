import { test } from "node:test";
import assert from "node:assert/strict";
import { videoSource } from "../src/lib/video.ts";

test("a YouTube link in any form is played from YouTube's own player", () => {
  for (const url of ["https://youtu.be/dQw4w9WgXcQ", "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=5", "https://youtube.com/shorts/dQw4w9WgXcQ"]) {
    assert.deepEqual(videoSource(url), { kind: "youtube", src: "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ" }, url);
  }
});

test("an uploaded MP4 or WEBM file is played as it is", () => {
  assert.deepEqual(videoSource("https://cdn.example.com/product/a.mp4"), { kind: "file", src: "https://cdn.example.com/product/a.mp4" });
  assert.equal(videoSource("http://localhost:3005/uploads/b.webm")?.kind, "file");
});

test("anything else is not embedded", () => {
  for (const url of ["", null, "javascript:alert(1)//a.mp4", "https://evil.test/?u=youtu.be/dQw4w9WgXcQ", "https://example.com/page"]) {
    assert.equal(videoSource(url), null, String(url));
  }
});
