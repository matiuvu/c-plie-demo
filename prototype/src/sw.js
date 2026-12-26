/* C-Plié — ouverture instantanée, même sans réseau.
   La page et le code viennent du téléphone (aucune attente). Quand une nouvelle version est en ligne, elle est téléchargée
   en entier à côté, puis prend la place de l'ancienne d'un seul coup ; la page se met à jour toute seule (js/95-depart.js). */
const VERSION = '__VERSION__', CACHE = 'cplie-app-' + VERSION, IMGS = 'cplie-img-__IMGV__';
const COEUR = __COEUR__, IMAGES = __IMAGES__;
const BASE = new URL('./', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE); await c.addAll(COEUR.map(u => new Request(u, { cache: 'reload' })));
    // la page et son code doivent aller ensemble : si l'hébergeur rend encore l'ancienne page, on abandonne, le téléphone réessaiera
    if (!(await (await c.match(BASE)).text()).includes(COEUR[2])) { await caches.delete(CACHE); throw new Error('page en retard'); }
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cplie-') && ![CACHE, IMGS, 'cplie-share'].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { // une fois l'appli affichée : les images de l'accueil, pour qu'elles soient toujours là
  if (e.data !== 'images') return;
  e.waitUntil(caches.open(IMGS).then(async c => { for (const u of IMAGES) if (!(await c.match(u))) await c.add(u).catch(() => {}); }));
});

async function duTelephone(req, nom, garder) {
  const c = await caches.open(nom), r = await c.match(req); if (r) return r;
  const res = await fetch(req); if (garder && res.ok && res.type === 'basic') c.put(req, res.clone()).catch(() => {});
  return res;
}
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // « Partager » d'Android vers C-Plié (texte d'un e-mail, SMS, PDF, photos) : on range le contenu sur le téléphone, puis l'appli l'ouvre
  if (req.method === 'POST' && url.searchParams.has('partage')) {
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
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const page = url.origin + url.pathname;
  if (req.mode === 'navigate') { // l'appli : du téléphone ; les autres pages (/tableau, /confidentialite…) : du réseau
    if (page === BASE || page === BASE + 'index.html') e.respondWith(duTelephone(BASE, CACHE).catch(() => fetch(req)));
    return;
  }
  if (/\/assets\/(app|langues)\.[0-9a-f]{8}\.(css|js)$|\/assets\/(fonts\/|syne-800|favicon)/.test(url.pathname)) return e.respondWith(duTelephone(req, CACHE, true));
  if (/\.(webp|jpg|png|json|webm|mp4)$/.test(url.pathname) && url.searchParams.has('v')) return e.respondWith(duTelephone(req, IMGS, true));
});
