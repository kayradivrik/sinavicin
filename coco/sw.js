const CACHE_NAME = "coco-offline-v23";
const ASSETS = [
  "/coco",
  "/coco/",
  "/coco/index.html",
  "/coco/style.css?v=23",
  "/coco/questions.js?v=23",
  "/coco/app.js?v=23",
  "/coco/manifest.json",
  "/coco/icon.svg",
  "/coco/icon-192.png",
  "/coco/icon-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-First + tam Offline fallback (uçak modunda /coco ve /coco/ sorunsuz açılır)
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (!url.pathname.startsWith("/coco")) return;

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(e.request, { ignoreSearch: false });
        if (cached) return cached;
        const cachedNoQuery = await caches.match(e.request, { ignoreSearch: true });
        if (cachedNoQuery) return cachedNoQuery;
        if (e.request.mode === "navigate") {
          return caches.match("/coco/index.html");
        }
      })
  );
});
