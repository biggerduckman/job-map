/* Perimeter Roofs map service worker v3.
   Network-only for HTML and this file, so a stale worker cannot resurrect the old
   full-screen "Location is off" card. Other same-origin files are network-first. */
const VERSION = "perimeter-map-v3";
self.addEventListener("install", e => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith("perimeter-map-") && k !== VERSION).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
function isDocument(req, url) {
  const d = req.destination;
  const p = url.pathname;
  return d === "document" || d === "empty" && (p.endsWith("/") || p.endsWith(".html")) || /\/sw\.js(?:$|\?)/.test(p) || p.endsWith("/");
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const doc = isDocument(req, url);
  e.respondWith((async () => {
    try {
      const res = await fetch(req, { cache: doc ? "reload" : "no-cache" });
      if (res && res.ok && !doc) {
        const cache = await caches.open(VERSION);
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      if (doc) throw err;
      const cache = await caches.open(VERSION);
      const hit = await cache.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
