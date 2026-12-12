/* C-Plié IA — service worker « réseau d'abord ».
   Réseau disponible : on sert TOUJOURS la version en ligne (jamais une vieille copie), et on la garde en réserve.
   Hors ligne : on sert la dernière copie gardée, pour que l'appli s'ouvre quand même. */
const CACHE = 'cplie-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'assets/favicon.svg', 'assets/icon-192.png', 'assets/syne-800.woff2',
  'assets/fonts/caveat-600-latin.woff2', 'demo/courrier-fictif.jpg', 'demo/avis-saisie.jpg'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'no-cache' })).catch(() => {})))));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Une seule copie par adresse (sans ?paramètres pour les pages) ; « / » et « /index.html » = la même appli
const key = req => { const u = new URL(req.url); if (req.mode !== 'navigate') return req; u.search = ''; u.hash = ''; if (u.pathname.endsWith('/')) u.pathname += 'index.html'; return u.href; };

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || req.headers.has('range')) return;
  const page = req.mode === 'navigate';
  e.respondWith((async () => {
    try {
      // La page : on redemande toujours au serveur (pas de copie du cache HTTP) => la mise à jour est visible dès le rechargement
      const res = await fetch(page ? new Request(req, { cache: 'no-cache' }) : req);
      if (res.ok && res.type === 'basic') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key(req), copy))); }
      return res;
    } catch (err) {
      const c = await caches.open(CACHE);
      return (await c.match(key(req))) || (page && (await c.match('index.html') || await c.match('./'))) || Response.error();
    }
  })());
});
