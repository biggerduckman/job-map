/* Perimeter Roofs map service worker v2. Network-first so visitors always get the latest
   build and pins; falls back to the last good copy when offline. Map tiles are not cached. */
const VERSION = "perimeter-map-v2";
self.addEventListener("install", e => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith("perimeter-map-") && k !== VERSION).map(k => caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener("message", e => {
  if (e.data === "skip") self.skipWaiting();
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    try {
      const res = await fetch(req, { cache: "no-cache" });
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req);
      if (hit) return hit;
      throw err;
    }
  })());
});
