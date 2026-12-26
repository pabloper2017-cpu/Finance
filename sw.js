/* Finance PWA Service Worker v1.5 */
const CACHE = 'finance-v156-pwa';
const PRECACHE = [
  './',
  './index.html',
  './chart.umd.min.js',
  './pdf.min.js',
  './pdf.worker.min.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(PRECACHE.map((u) => cache.add(u).catch(() => null)))
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  event.respondWith((async () => {
    const url = new URL(req.url);

    // App shell: cache-first
    if (url.origin === self.location.origin) {
      const cached = await caches.match(req);
      if (cached) {
        // background refresh
        fetch(req).then((resp) => {
          if (resp && resp.ok) caches.open(CACHE).then((c) => c.put(req, resp.clone()));
        }).catch(() => {});
        return cached;
      }
      try {
        const resp = await fetch(req);
        if (resp && resp.ok) {
          const copy = resp.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return resp;
      } catch (e) {
        if (req.mode === 'navigate') {
          return (await caches.match('./index.html')) || (await caches.match('./'));
        }
        return new Response('Offline', { status: 503 });
      }
    }

    // CDN (Chart.js etc.): network first, cache fallback
    try {
      const resp = await fetch(req);
      if (resp && resp.ok) {
        caches.open(CACHE).then((c) => c.put(req, resp.clone())).catch(() => {});
      }
      return resp;
    } catch (e) {
      const cached = await caches.match(req);
      if (cached) return cached;
      return new Response('', { status: 503 });
    }
  })());
});


self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
