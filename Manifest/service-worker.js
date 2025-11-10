const CACHE_NAME = 'galeria-cache-v1';
const urlsToCache = [
  '/vistas/index.html',
  '/activos/css/style.css',
  '/activos/js/app.js',
  '/activos/images/icon-192.png',
  '/activos/images/icon-512.png',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
