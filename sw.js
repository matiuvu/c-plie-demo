/* C-Plié IA — service worker « réseau d'abord ».
   Réseau disponible : on sert TOUJOURS la version en ligne (jamais une vieille copie), et on la garde en réserve.
   Hors ligne : on sert la dernière copie gardée, pour que l'appli s'ouvre quand même. */
const CACHE = 'cplie-v2';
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
  // « Partager » d'Android vers C-Plié (texte d'un e-mail, SMS, PDF, photos) : on range le contenu sur le téléphone, puis l'appli l'ouvre
  if (req.method === 'POST' && url.origin === location.origin && url.searchParams.has('partage')) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData(), c = await caches.open('cplie-share');
        for (const k of await c.keys()) await c.delete(k);
        const files = fd.getAll('f').filter(f => f && f.size);
        await c.put('/__partage/infos', new Response(JSON.stringify({ title: fd.get('title') || '', text: fd.get('text') || '', url: fd.get('url') || '', n: files.length, t: Date.now() })));
        for (let i = 0; i < files.length; i++) await c.put('/__partage/f' + i, new Response(files[i], { headers: { 'content-type': files[i].type || 'application/octet-stream', 'x-name': encodeURIComponent(files[i].name || 'fichier') } }));
      } catch (err) {}
      return Response.redirect('./?partage=1', 303);
    })());
    return;
  }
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
