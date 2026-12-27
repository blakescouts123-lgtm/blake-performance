const CACHE_NAME = 'blake-performance-v1';
const ESSENTIAL = ['./', './index.html', './styles.css', './app.js', './manifest.webmanifest', './assets/icon-192.png', './assets/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ESSENTIAL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(response => {
    if(response.ok) {const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(e.request,copy));}
    return response;
  }).catch(() => caches.match(e.request).then(cached => cached || caches.match('./index.html'))));
});
