/* Uso offline. Com internet, busca a versão mais nova; sem internet (ou lenta), usa a guardada. */
const CACHE = 'pericia-v2';
const ARQUIVOS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
    e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('pericia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
    e.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const guardado = await cache.match(e.request, { ignoreSearch: true });
        const rede = fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; });
        if (!guardado) return rede.catch(() => e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error());
        const espera = new Promise(ok => setTimeout(() => ok(guardado), 3000));
        return Promise.race([rede.then(r => r.ok ? r : guardado).catch(() => guardado), espera]);
    })());
});
