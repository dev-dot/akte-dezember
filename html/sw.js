// Offline-Speicher für den Adventskalender.
// Bei jeder inhaltlichen Änderung VERSION hochzählen, damit Handys die neue Fassung laden.
const VERSION = 'advent-2026-v26';

const PRECACHE = [
  './',
  'index.html',
  'styles.css',
  'script.js',
  'snow.js',
  'season.js',
  'test.html',
  'case.js',
  'cases/testfall.js',
  'fall1.html',
  'cases/fall1.js',
  'cases/fall1-extra.js',
  'fall2.html',
  'cases/fall2.js',
  'fall3.html',
  'cases/fall3.js',
  'fall4.html',
  'cases/fall4.js',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Netz zuerst (damit Updates sofort ankommen), bei fehlendem Netz der gespeicherte Stand.
// Nach 4 Sekunden ohne Antwort (z. B. schwaches Roaming-Netz) wird ebenfalls der gespeicherte Stand genutzt.
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (!sameOrigin && !isFont) return; // z. B. Spotify: nur online
  if (sameOrigin && url.pathname.startsWith('/api/')) return; // Push-Server: nie aus dem Speicher

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = () => cache.match(req, { ignoreSearch: sameOrigin });
    // Eigene Dateien immer beim Server nachfragen (nicht den Browser-Cache nehmen)
    const network = (sameOrigin ? fetch(url.href, { cache: 'no-cache' }) : fetch(req)).then((res) => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
      return res;
    });
    const timeout = new Promise((resolve) => setTimeout(resolve, 4000));
    try {
      const res = await Promise.race([network, timeout]);
      if (res) return res;
      return (await cached()) || network;
    } catch {
      return (await cached()) || Response.error();
    }
  })());
});

// ---------- Push-Mitteilungen (tägliche Akte um 9 Uhr) ----------
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { body: event.data && event.data.text() }; }
  const title = data.title || 'Die Akte Dezember';
  event.waitUntil(self.registration.showNotification(title, {
    body: data.body || 'Eine neue Akte ist offen.',
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: data.tag || 'akte',
    data: { url: data.url || 'index.html' },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const target = new URL(event.notification.data?.url || 'index.html', self.registration.scope).href;
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if ('navigate' in w) {
        await w.focus();
        return w.navigate(target);
      }
    }
    return self.clients.openWindow(target);
  })());
});
