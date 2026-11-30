// Cloudflare Worker: relays image prompts to Cloudflare's free Workers AI (FLUX.1 schnell).
// No API key is needed; the AI binding (named "AI") is added in the Cloudflare dashboard.
// Optional: put your site's address in ALLOWED (e.g. "https://yourname.github.io") so only your site can use it.
const ALLOWED = "https://serusu99.github.io";   // only this site may use the Worker ("" = allow any site)
const MAX_PROMPT = 700;
export default {
  async fetch(req, env, ctx) {
    const cors = {"access-control-allow-origin": ALLOWED || "*", "access-control-allow-methods": "GET", "cache-control": "public, max-age=86400"};
    if (req.method === "OPTIONS") return new Response(null, {headers: cors});
    const origin = req.headers.get("origin") || req.headers.get("referer") || "";
    if (ALLOWED && origin && !origin.startsWith(ALLOWED)) return new Response("forbidden", {status: 403});
    const u = new URL(req.url);
    const prompt = (u.searchParams.get("prompt") || "").slice(0, MAX_PROMPT);
    const seed = parseInt(u.searchParams.get("seed") || "1", 10) || 1;
    if (!prompt) return new Response("missing prompt", {status: 400, headers: cors});
    const cache = caches.default, key = new Request(u.toString(), {method: "GET"});
    const hit = await cache.match(key);
    if (hit) return hit;
    if (!env.AI) return new Response("The Workers AI binding is missing. Settings > Bindings > Add > Workers AI, variable name AI, then Deploy.", {status: 500, headers: cors});
    try {
      const out = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", {prompt});
      let bytes;
      if (out && typeof out.image === "string") bytes = Uint8Array.from(atob(out.image), c => c.charCodeAt(0));
      else if (out instanceof ReadableStream) bytes = new Uint8Array(await new Response(out).arrayBuffer());
      else if (out instanceof ArrayBuffer || ArrayBuffer.isView(out)) bytes = new Uint8Array(out.buffer || out);
      else throw new Error("Unexpected model output: " + JSON.stringify(out).slice(0, 200));
      const res = new Response(bytes, {headers: {...cors, "content-type": "image/jpeg"}});
      ctx.waitUntil(cache.put(key, res.clone()));
      return res;
    } catch (e) {
      return new Response("Image error: " + (e && e.message ? e.message : e), {status: 502, headers: cors});
    }
  }
};
