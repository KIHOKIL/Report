const CACHE_NAME = "kihokil-lab-v4-nofetch";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Intentionally no fetch interception:
// Lets Chrome / Samsung Internet handle all page navigations & GitHub Pages updates natively
// with zero stale-cache or navigate-mode TypeError blank screens.
