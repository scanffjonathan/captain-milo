// Fonctionnement hors ligne : réseau d'abord (pour recevoir les mises à jour), cache sinon.
const CACHE = 'captain-milo-v12';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/app.js', 'js/store.js', 'js/content.js', 'js/engine.js', 'js/ateliers.js', 'js/art.js', 'js/sound.js',
  'js/mechanics.js', 'js/decors.js', 'js/referentiel.js', 'js/missions/index.js', 'js/missions/kit.js', 'js/missions/m01.js',
  'fonts/andika-400.woff2', 'fonts/andika-700.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'img/puzzle-ep1.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
