// Keeps an offline copy of the link test receiver. Serve-from-device first; refresh in the background when online.
const CACHE = 'linktest-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['linktest.html'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('linktest-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const stored = await cache.match(url.pathname.split('/').pop() || 'linktest.html', { ignoreSearch: true });
    const network = fetch(e.request).then(r => { if (r.ok) cache.put('linktest.html', r.clone()); return r; });
    if (stored) { e.waitUntil(network.catch(() => {})); return stored; }
    return network;
  })());
});
