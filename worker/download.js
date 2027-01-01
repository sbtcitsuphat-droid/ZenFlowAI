// Only published installers can be fetched; everything else falls through to the static site.
const ALLOWED = /^\/download\/(ZenFlowAI_[A-Za-z0-9_.]+\.exe|mobile\/ZenFlowAI-[0-9.]+\.apk)$/;
// Next.js 16 static export writes per-route RSC payloads at /<route>/__next.<route>/__PAGE__.txt,
// while client prefetch requests /<route>/__next.<route>.__PAGE__.txt. Rewrite cleanly to avoid 404s.
const RSC_PAGE_RE = /^\/([a-z0-9_-]+)\/__next\.([a-z0-9_-]+)\.__PAGE__\.txt$/;
const BANGKOK_OFFSET_MS = 7 * 60 * 60 * 1000;

function bangkokDay(nowMs) {
  return new Date(nowMs + BANGKOK_OFFSET_MS).toISOString().slice(0, 10);
}

async function recordDownload(db, key) {
  if (!db) return;
  try {
    const nowMs = Date.now();
    const day = bangkokDay(nowMs);
    const nowIso = new Date(nowMs).toISOString();
    const platform = key.startsWith("mobile/") ? "mobile" : "desktop";
    const filename = key.split("/").pop() || key;
    await db
      .prepare(
        `INSERT INTO download_stats (day, platform, filename, downloads, updated_at)
         VALUES (?, ?, ?, 1, ?)
         ON CONFLICT(day, platform, filename)
         DO UPDATE SET downloads = downloads + 1, updated_at = excluded.updated_at`
      )
      .bind(day, platform, filename, nowIso)
      .run();
  } catch {
    // Analytics must never block or fail a customer's installer download.
  }
}

const worker = {
  async fetch(request, env, ctx) {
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
    const rangeHeader = request.headers.get("range") || "";
    const ranged = request.method === "GET" && Boolean(rangeHeader);
    const obj = request.method === "HEAD"
      ? await env.FILES.head(key)
      : await env.FILES.get(key, ranged ? { range: request.headers } : {});
    if (!obj) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    // Count only real GET starts (skip HEAD probes and mid-file Range resume chunks).
    if (request.method === "GET" && (!ranged || /^bytes=0-/i.test(rangeHeader))) {
      const task = recordDownload(env.DB, key);
      if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(task);
      else await task;
    }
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
