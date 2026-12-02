// Serves the static site in public/. The only logic: send www to the bare
// domain, add security headers, and keep 404s out of browser caches.
const HEAD = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin"
};

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.hostname === "www.africamericas.org") {
      url.hostname = "africamericas.org";
      return Response.redirect(url.toString(), 301);
    }
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(HEAD)) out.headers.set(k, v);
    if (res.status === 404) out.headers.set("Cache-Control", "no-store");
    else if (/\.(png|jpg|ico|svg|webp)$/.test(url.pathname)) out.headers.set("Cache-Control", "public, max-age=2592000");
    return out;
  }
};
