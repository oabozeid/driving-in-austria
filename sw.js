/* Austria driving guide — offline service worker */
const CACHE = 'austria-guide-v1';
const FONTS = 'austria-fonts-v1';

const ASSETS = [
  '/',
  '/index.html',
  '/en.html',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/icon-512.png',
  '/icon-512-maskable.png',
  '/apple-touch-icon.png',
  '/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k !== FONTS).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts (CSS + font files): cache-first, fetched once while online
  if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONTS).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          cache.put(req, res.clone());
          return res;
        } catch (e) {
          return hit || Response.error();
        }
      })
    );
    return;
  }

  // Same-origin: cache-first, fall back to network, then to the cached page for navigations
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((hit) => {
        return hit || fetch(req).then((res) => {
          return caches.open(CACHE).then((c) => { c.put(req, res.clone()); return res; });
        }).catch(() => caches.match('/index.html'));
      })
    );
  }
});
