// Cache offline: dopo la prima apertura il gioco funziona senza internet.
// Ad ogni nuova versione del gioco cambia il numero qui sotto (v27 -> v28 ...).
const CACHE = 'kill-all-v27';
// Le immagini stanno in un deposito a parte: cambiano nome quando cambiano, quindi non si riscaricano a ogni versione.
const IMAGES = 'kill-all-images';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
const PACKS = ['./pack-1-a4c482063a.js', './pack-2-3dcbe29273.js', './pack-3-b4ffd0b691.js', './pack-4-548e7a1dbd.js'];
const packUrls = () => PACKS.map(p => new URL(p, self.registration.scope).href);

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    await (await caches.open(CACHE)).addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    const img = await caches.open(IMAGES);
    for (const u of packUrls()) if (!(await img.match(u))) await img.add(u);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== IMAGES) await caches.delete(k);
    const keep = packUrls(), img = await caches.open(IMAGES);
    for (const r of await img.keys()) if (!keep.includes(r.url)) await img.delete(r);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // Immagini: prima la copia salvata sul telefono.
  if (/\/pack-\d+-[0-9a-f]+\.js$/.test(u.pathname)) {
    e.respondWith((async () => {
      const img = await caches.open(IMAGES), hit = await img.match(u.href);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) { const copy = r.clone(); e.waitUntil(img.put(u.href, copy).catch(() => {})); }
      return r;
    })());
    return;
  }
  // Tutto il resto: prima la rete (così prendi subito gli aggiornamenti), se sei offline usa la cache.
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(e.request);
      if (r.ok) { const copy = r.clone(); e.waitUntil(c.put(e.request, copy).catch(() => {})); }
      return r;
    } catch (err) {
      return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? await c.match('./index.html') : null) || Response.error();
    }
  })());
});
