// Caché independiente para standalone.
const PREFIX = "urbanstyle-standalone-";
const CACHE = PREFIX + "896875d38882";
const ASSETS = [
    "./",
    "./index.html",
    "./manifest.json",
    "./css/estilos.css",
    "./css/icons.css",
    "./img/icon-192.png",
    "./img/icon-512.png",
    "./img/icons/bag-shopping.svg",
    "./img/icons/cart-shopping.svg",
    "./img/icons/check.svg",
    "./img/icons/credit-card.svg",
    "./img/icons/envelope-open-text.svg",
    "./img/icons/envelope.svg",
    "./img/icons/facebook.svg",
    "./img/icons/instagram.svg",
    "./img/icons/plus.svg",
    "./img/icons/tiktok.svg",
    "./img/icons/trash.svg",
    "./img/logo.svg",
    "./img/product.png",
    "./js/app.js",
    "./js/pwa.js"
];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
    event.respondWith((async () => {
        const cache = await caches.open(CACHE);
        if (request.mode === 'navigate') {
            try { return await fetch(request); }
            catch { return await cache.match('./index.html'); }
        }
        return (await cache.match(request)) || fetch(request);
    })());
});
