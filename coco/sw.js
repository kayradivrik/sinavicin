const CACHE_NAME = "guvenlik-sinav-v19";
const ASSETS = [
  "/coco/",
  "/coco/index.html",
  "/coco/style.css?v=19",
  "/coco/questions.js?v=19",
  "/coco/app.js?v=19",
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

// Network-First: İnternet varsa her zaman en güncel sürümü çeker, yoksa önbellekten açar
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
