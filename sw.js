/* C-Plié — ouverture instantanée, même sans réseau.
   La page et le code viennent du téléphone (aucune attente). Quand une nouvelle version est en ligne, elle est téléchargée
   en entier à côté, puis prend la place de l'ancienne d'un seul coup ; la page se met à jour toute seule (js/95-depart.js). */
const VERSION = '5eea223f', CACHE = 'cplie-app-' + VERSION, IMGS = 'cplie-img-eec36ef0';
const COEUR = ["./", "assets/app.55690277.css", "assets/app.b7f5f5ff.js", "manifest.webmanifest", "assets/fonts/figtree.woff2", "assets/fonts/titre.woff2", "assets/syne-800.woff2", "assets/favicon.svg"], IMAGES = ["assets/o/aides.webp?v=24f69373", "assets/o/alerte.webp?v=24f69373", "assets/o/autre.webp?v=24f69373", "assets/o/avion.webp?v=24f69373", "assets/o/banque.webp?v=24f69373", "assets/o/bouclier.webp?v=24f69373", "assets/o/calcul.webp?v=24f69373", "assets/o/calendrier.webp?v=24f69373", "assets/o/camera.webp?v=24f69373", "assets/o/cloche.webp?v=24f69373", "assets/o/corbeille.webp?v=24f69373", "assets/o/couronne.webp?v=24f69373", "assets/o/dette.webp?v=24f69373", "assets/o/diamant.webp?v=24f69373", "assets/o/dossier.webp?v=24f69373", "assets/o/ecole.webp?v=24f69373", "assets/o/energie.webp?v=24f69373", "assets/o/impots.webp?v=24f69373", "assets/o/justice.webp?v=24f69373", "assets/o/lettres.webp?v=24f69373", "assets/o/logement.webp?v=24f69373", "assets/o/loupe.webp?v=24f69373", "assets/o/perso.webp?v=24f69373", "assets/o/pile.webp?v=24f69373", "assets/o/plie.webp?v=24f69373", "assets/o/sablier.webp?v=24f69373", "assets/o/sante.webp?v=24f69373", "assets/o/telecom.webp?v=24f69373", "assets/o/travail.webp?v=24f69373", "assets/o/voiture.webp?v=24f69373", "demo/carte-amende.webp?v=9dac52ff", "demo/carte-caf.webp?v=9dac52ff", "demo/carte-impots.webp?v=9dac52ff", "demo/carte-recouv.webp?v=9dac52ff", "demo/carte-saisie.webp?v=9dac52ff"];
const BASE = new URL('./', self.location).href;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(COEUR.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
