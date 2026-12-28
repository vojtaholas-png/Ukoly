// "Nejdřív síť": appka vždy zkusí čerstvou verzi, bez internetu použije uloženou.
const PREFIX = 'kancelar-ukoly-';
const CACHE = PREFIX + 'v1';
const ASSETS = ['./index.html', './rozpis.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  // maže jen vlastní staré verze, ne úložiště ostatních appek na stejné adrese
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(async () => {
    const c = await caches.open(CACHE);
    return (await c.match(req)) || (req.mode === 'navigate' && await c.match('./index.html')) || Response.error();
  }));
});
