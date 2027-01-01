// Only published installers can be fetched; everything else falls through to the static site.
const ALLOWED = /^\/download\/(ZenFlowAI_[A-Za-z0-9_.]+\.exe|mobile\/ZenFlowAI-[0-9.]+\.apk)$/;
// Next.js 16 static export writes per-route RSC payloads at /<route>/__next.<route>/__PAGE__.txt,
// while client prefetch requests /<route>/__next.<route>.__PAGE__.txt. Rewrite cleanly to avoid 404s.
const RSC_PAGE_RE = /^\/([a-z0-9_-]+)\/__next\.([a-z0-9_-]+)\.__PAGE__\.txt$/;

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const rscMatch = RSC_PAGE_RE.exec(url.pathname);
    if (rscMatch) {
      const rewritten = new URL(request.url);
      rewritten.pathname = `/${rscMatch[1]}/__next.${rscMatch[2]}/__PAGE__.txt`;
      return env.ASSETS.fetch(new Request(rewritten.toString(), request));
    }
    const m = ALLOWED.exec(url.pathname);
    if (!m) return env.ASSETS.fetch(request);
    if (request.method !== "GET" && request.method !== "HEAD")
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    const key = m[1];
    const ranged = request.method === "GET" && request.headers.has("range");
    const obj = request.method === "HEAD"
      ? await env.FILES.head(key)
      : await env.FILES.get(key, ranged ? { range: request.headers } : {});
    if (!obj) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    const h = new Headers();
    obj.writeHttpMetadata(h);
    h.set("ETag", obj.httpEtag);
    h.set("Last-Modified", obj.uploaded.toUTCString());
    h.set("Accept-Ranges", "bytes");
    h.set("Content-Disposition", `attachment; filename="${key.split("/").pop()}"`);
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Cache-Control", "public, max-age=3600");
    let status = 200, length = obj.size;
    if (ranged && obj.range) {
      const start = obj.range.suffix !== undefined ? Math.max(0, obj.size - obj.range.suffix) : (obj.range.offset || 0);
      length = obj.range.suffix !== undefined ? obj.size - start : (obj.range.length ?? obj.size - start);
      if (start !== 0 || length !== obj.size) {
        status = 206;
        h.set("Content-Range", `bytes ${start}-${start + length - 1}/${obj.size}`);
      }
    }
    h.set("Content-Length", String(length));
    return new Response(obj.body ?? null, { status, headers: h });
  },
};

export default worker;
