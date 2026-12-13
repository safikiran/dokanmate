const CACHE_NAME = "dokanmate-v11"; // bump on every release
const CORE_ASSETS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png"];
const CDN_ASSETS = [
  "https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"
];
const API_HOST = /(^|\.)openfoodfacts\.org$|(^|\.)openbeautyfacts\.org$/;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // Each file is cached on its own, so one failure can't break the install.
    await Promise.allSettled([...CORE_ASSETS, ...CDN_ASSETS].map((u) => cache.add(u)));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE_NAME) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Product lookups are never cached.
  if (API_HOST.test(url.hostname)) {
    event.respondWith(fetch(req).catch(() =>
      new Response(JSON.stringify({ status: 0, error: "offline" }), { status: 503, headers: { "Content-Type": "application/json" } })));
    return;
  }

  // Page loads: network first, fall back to the cached app.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE_NAME).then((c) => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  // Everything else: stale-while-revalidate.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => undefined);
    if (cached) { event.waitUntil(network); return cached; }
    return (await network) || new Response("Offline", { status: 503 });
  })());
});
