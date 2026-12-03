// Nosso roteiro — service worker: app offline e fotos guardadas depois de vistas uma vez
const VERSION = 'roteiro-campos-v2';
const PHOTOS = 'roteiro-campos-fotos-v1';
const CORE = ['./', './index.html', './styles.css', './app.js', './data.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== PHOTOS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
async function trim(cache, max) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // HTML e dados: rede primeiro (pega atualizações), cache se estiver sem internet
    if (req.mode === 'navigate' || /\/(data|app)\.js$|styles\.css$/.test(url.pathname)) {
      e.respondWith(fetch(req).then(r => {
        if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req.mode === 'navigate' ? './index.html' : req, copy)); }
        return r;
      }).catch(() => caches.match(req.mode === 'navigate' ? './index.html' : req)));
      return;
    }
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
    return;
  }
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  const isPhoto = req.destination === 'image';
  if (isFont || isPhoto) {
    const name = isFont ? VERSION : PHOTOS;
    e.respondWith(caches.open(name).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === 'opaque') { c.put(req, r.clone()); if (isPhoto) trim(c, 150); }
        return r;
      } catch (err) { return hit || Response.error(); }
    }));
  }
});
