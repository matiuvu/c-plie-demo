/* C-Plié — ouverture instantanée, même sans réseau.
   La page et le code viennent du téléphone (aucune attente). Quand une nouvelle version est en ligne, elle est téléchargée
   en entier à côté, puis prend la place de l'ancienne d'un seul coup ; la page se met à jour toute seule (js/95-depart.js). */
const VERSION = '60b1a953', CACHE = 'cplie-app-' + VERSION, IMGS = 'cplie-img-90aff3ea';
const COEUR = ["./", "assets/app.165c7a3d.css", "assets/app.626cd779.js", "manifest.webmanifest", "assets/fonts/figtree.woff2", "assets/fonts/titre.woff2", "assets/fonts/affiche.woff2", "assets/fonts/frappe.woff2", "assets/syne-800.woff2", "assets/favicon.svg"], IMAGES = ["assets/o/aides.webp?v=41bb8f12", "assets/o/alerte.webp?v=41bb8f12", "assets/o/assurance.webp?v=41bb8f12", "assets/o/autre.webp?v=41bb8f12", "assets/o/banque.webp?v=41bb8f12", "assets/o/bouclier.webp?v=41bb8f12", "assets/o/cadenas.webp?v=41bb8f12", "assets/o/calcul.webp?v=41bb8f12", "assets/o/calendrier.webp?v=41bb8f12", "assets/o/camera.webp?v=41bb8f12", "assets/o/cloche.webp?v=41bb8f12", "assets/o/colis.webp?v=41bb8f12", "assets/o/corbeille.webp?v=41bb8f12", "assets/o/credit.webp?v=41bb8f12", "assets/o/dette.webp?v=41bb8f12", "assets/o/dossier.webp?v=41bb8f12", "assets/o/ecole.webp?v=41bb8f12", "assets/o/energie.webp?v=41bb8f12", "assets/o/envoi.webp?v=41bb8f12", "assets/o/facture.webp?v=41bb8f12", "assets/o/huissier.webp?v=41bb8f12", "assets/o/identite.webp?v=41bb8f12", "assets/o/impots.webp?v=41bb8f12", "assets/o/justice.webp?v=41bb8f12", "assets/o/lettres.webp?v=41bb8f12", "assets/o/logement.webp?v=41bb8f12", "assets/o/loupe.webp?v=41bb8f12", "assets/o/perso.webp?v=41bb8f12", "assets/o/pile.webp?v=41bb8f12", "assets/o/plie.webp?v=41bb8f12", "assets/o/premium.webp?v=41bb8f12", "assets/o/recouv.webp?v=41bb8f12", "assets/o/sablier.webp?v=41bb8f12", "assets/o/saisie.webp?v=41bb8f12", "assets/o/sante.webp?v=41bb8f12", "assets/o/sms.webp?v=41bb8f12", "assets/o/stylo.webp?v=41bb8f12", "assets/o/telecom.webp?v=41bb8f12", "assets/o/travail.webp?v=41bb8f12", "assets/o/urssaf.webp?v=41bb8f12", "assets/o/voiture.webp?v=41bb8f12", "demo/carte-amende.webp?v=f83605b0", "demo/carte-caf.webp?v=f83605b0", "demo/carte-impots.webp?v=f83605b0", "demo/carte-recouv.webp?v=f83605b0", "demo/carte-saisie.webp?v=f83605b0", "assets/metal.webp?v=17678dfc"];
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
