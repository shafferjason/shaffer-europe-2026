// keeps this one small page available without a connection
const C = 'n1', HOME = new URL('./', self.location).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add(HOME))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.mode !== 'navigate') return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const q = r.clone(); caches.open(C).then(c => c.put(HOME, q)); } return r; }).catch(() => caches.match(HOME))); });
