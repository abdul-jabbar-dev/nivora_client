// What the product page can play: a YouTube link or an MP4/WEBM file.
export function videoSource(url?: string | null): { kind: "youtube" | "file"; src: string } | null {
  let u: URL;
  try {
    u = new URL(url || "");
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.replace(/^(www|m)\./, "");
  const id =
    host === "youtu.be" ? u.pathname.slice(1)
    : host === "youtube.com" ? (u.searchParams.get("v") ?? u.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1])
    : undefined;
  if (id && /^[\w-]{11}$/.test(id)) return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}` };
  return /\.(mp4|webm)$/i.test(u.pathname) ? { kind: "file", src: u.href } : null;
}
