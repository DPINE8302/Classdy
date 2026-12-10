const SCOPE = self.registration.scope;
const PREFIX = `classdy:${new URL(SCOPE).pathname}:`;
const CACHE = `${PREFIX}d09f0c5473274365`;
const SHELL = ["index.html","manifest.json","icon.svg","icon-192.png","icon-512.png","assets/charts-BNjkH8ER.js","assets/dates-DXrWohlt.js","assets/index-B1T1LKTn.js","assets/index-CDZ7WINZ.css"];
const urls = SHELL.map(file => new URL(file, SCOPE).href);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(SCOPE)) return;
  if (request.mode === 'navigate') {
    // Keep the HTML and hashed assets from the same installed release together.
    event.respondWith(caches.open(CACHE).then(cache => cache.match(urls[0])).then(response => response || fetch(request)));
  } else if (urls.includes(request.url)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(response => response || fetch(request)));
  }
});
