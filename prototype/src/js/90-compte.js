/* ---------- Reçu par « Partager » (Android) : texte d'un e-mail ou d'un SMS, PDF, photos ----------
   Le texte est mis en page comme une feuille (image) : l'analyse le lit comme un courrier. */
function textPages(text, title) {
  const W = 1240, H = 1754, P = 110, FS = 30, LH = 46, maxW = W - 2 * P, out = [];
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  x.font = `${FS}px Figtree, Arial, sans-serif`;
  const lines = [];
  (title ? title + '\n\n' : '').concat(text).replace(/\r/g, '').split('\n').forEach(par => {
    if (!par.trim()) return lines.push('');
    let cur = '';
    par.split(/\s+/).forEach(w => { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    lines.push(cur);
  });
  const per = Math.floor((H - 2 * P) / LH);
  for (let p = 0; p < lines.length && p < 6 * per; p += per) {
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = '#16131F'; x.font = `${FS}px Figtree, Arial, sans-serif`;
    lines.slice(p, p + per).forEach((l, i) => x.fillText(l, P, P + FS + i * LH));
    out.push(new Promise(r => cv.toBlob(b => r(new File([b], 'texte-partage-' + (out.length + 1) + '.png', { type: 'image/png' })), 'image/png')));
  }
  return Promise.all(out);
}
async function shareIn() {
  if (!/[?&]partage=1\b/.test(location.search)) return;
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  try {
    const c = await caches.open('cplie-share'), r = await c.match('/__partage/infos'); if (!r) return;
    const inf = await r.json(), files = [];
    for (let i = 0; i < inf.n; i++) { const f = await c.match('/__partage/f' + i); if (f) files.push(new File([await f.blob()], decodeURIComponent(f.headers.get('x-name') || 'fichier'), { type: f.headers.get('content-type') || '' })); }
    for (const k of await c.keys()) await c.delete(k);
    const txt = [inf.text, inf.url].filter(Boolean).join('\n').trim();
    if (txt.length > 15) files.push(...await textPages(txt, inf.title));
    if (!files.length) return toast('Rien à lire dans ce partage', false);
    if (S.screen === 'bienvenue') { S.stack = []; S.screen = 'accueil'; render(null); }
    await addFiles(files);
    if (txt.length > 15) toast('Il manque la fin ou une image ? Fais plutôt une capture d\'écran.'); // un texte sélectionné dans un mail est souvent coupé
  } catch (e) { console.warn('partage', e && e.message); }
}
/* ---------- Compte : avec Google, sans mot de passe ----------
   Il faut un compte (gratuit) pour lancer une analyse : demande du fondateur, 25 déc. 2026. La fenêtre s'ouvre quand la personne touche « Analyser », avec sa photo dedans.
   La photo n'est jamais perdue, et l'analyse part toute seule dès que le compte est créé. Les exemples restent ouverts à tous.
   Le serveur vérifie la connexion (worker, /auth). Le compte retrouve aussi le Premium sur un autre téléphone. L'administrateur voit « Mon tableau ». */
const GID = '__GID__'; // identifiant public de l'appli chez Google (prototype/src/google-id.txt) ; vide = comptes masqués
let ME = (() => { try { return GID && ls.get('cplie-ses') ? JSON.parse(ls.get('cplie-me')) : null; } catch (e) { return null; } })();
const authApi = b => payApi('/auth', { ...b, ...(b.a === 'google' ? {} : { t: ls.get('cplie-ses') }) });
function meSet(u) { // u : compte renvoyé par le serveur, ou null
  ME = u ? { email: u.email, name: u.name, admin: !!u.admin } : null; ls.set('cplie-me', ME ? JSON.stringify(ME) : null);
  if (!u) return ls.set('cplie-ses', null);
  if (u.t) ls.set('cplie-ses', u.t); if (u.admin) ls.set('cplie-moi', '1');
  if (u.cus && u.cus !== ls.get('cplie-cus')) { ls.set('cplie-cus', u.cus); premSync(); }
}
const premSync = () => payApi('/pay/premium', { customer: ls.get('cplie-cus') }).then(r => { // l'abonnement est-il toujours actif ?
  if (!!r.active === !!S.premium) return; S.premium = !!r.active; ls.set('cplie-premium', r.active ? '1' : null); rerender();
}).catch(() => {});
const meLink = cus => { if (ME && cus) authApi({ a: 'link', cus }).catch(() => {}); };
let gsiJs = null;
const loadGsi = () => gsiJs || (gsiJs = new Promise((ok, ko) => { const t = document.createElement('script'); t.src = 'https://accounts.google.com/gsi/client'; t.onload = ok; t.onerror = () => { gsiJs = null; ko(); }; document.head.appendChild(t); }));
const inApp = /musical_ly|bytedance|trill|tiktok|instagram|FBAN|FBAV|snapchat|pinterest|linkedinapp|twitter for|; wv\)/i.test(navigator.userAgent); // Google refuse la connexion dans ces navigateurs
let AU = null; // { f : l'analyse qui attend le compte, v : les pages à montrer }
const sansCompte = () => !!GID && !ME;
function avecCompte(f, v) { if (!sansCompte()) return f(); AU = { f, v }; cnt('porte'); scanGarde(); return void authOpen(); }
/* Pendant la connexion, le téléphone peut fermer l'onglet pour gagner de la mémoire : les photos sont rangées à côté, et reviennent si la page se recharge */
const scanVide = () => { if (!ls.get('cplie-att')) return; ls.set('cplie-att', null); return payDB('readwrite', st => st.delete('scan')); };
function scanGarde() { if (S.screen !== 'scan' || !S.pages.length) return; ls.set('cplie-att', '1'); payDB('readwrite', st => st.put({ t: Date.now(), p: S.pages.map(p => ({ b: p.blob, plein: !!p.quad, src: p.blob.src })) }, 'scan')); }
async function scanRend() {
  if (!ls.get('cplie-att')) return; const v = await payDB('readonly', st => st.get('scan')), n = (performance.getEntriesByType('navigation')[0] || {}).type; scanVide();
  if (!v || Date.now() - v.t > 3600e3 || (n === 'navigate' && !document.wasDiscarded) || S.screen !== 'accueil' || S.stack.length) return;
  S.pages = v.p.map(({ b, plein, src }) => { if (plein) b.plein = 1; b.src = src; return pageDe(b); }); S.stack = ['accueil']; S.screen = 'scan'; render(null); toast(S.pages.length > 1 ? 'Tes photos sont là' : 'Ta photo est là');
}
const auVue = v => `<div class="au-ph" aria-hidden="true">${v.slice(0, 3).reverse().map(u => `<span class="au-f">${u ? `<img src="${u}" alt="">` : '<u></u><u></u><u></u><u></u><u></u>'}<i></i></span>`).join('')}${ob('loupe', 104)}</div>`;
const authSheet = () => { const n = AU && S.screen === 'lot' ? AU.v.length : 1; return `<div class="au">${AU ? auVue(AU.v) : brandIcon(76)}
    <h3>${!AU ? 'Retrouve C-Plié partout' : n > 1 ? `Tes ${n} courriers sont prêts` : estCap({ pages: S.pages }) ? 'Ton message est prêt' : 'Ton courrier est prêt'}</h3><p>${!AU ? 'Ton Premium te suit sur tous tes téléphones.' : `Crée ton compte gratuit, je ${n > 1 ? 'les' : 'le'} lis juste après.`}</p>
    <div class="au-g" aria-live="polite"><span class="au-ld"><span class="spin"></span></span></div>
    <p class="small">Sans mot de passe. Je garde ton prénom et ton e-mail, jamais tes courriers. En continuant, tu acceptes les <a href="conditions" target="_blank" rel="noopener">conditions</a>. <a href="confidentialite" target="_blank" rel="noopener">Tes données, en clair</a></p></div>`; };
async function authOpen() {
  if (inApp) return ailleurs();
  sheet(authSheet()); const box = SH.querySelector('.au-g');
  try {
    await loadGsi(); if (!box.isConnected) return;
    google.accounts.id.initialize({ client_id: GID, callback: authIn, ux_mode: 'popup' });
    box.textContent = ''; google.accounts.id.renderButton(box, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'fr', width: Math.min(400, Math.round(box.clientWidth)) });
  } catch (e) { if (box.isConnected) box.innerHTML = '<span class="au-ld">Google ne répond pas. Vérifie ton réseau.</span><button class="btn ghost" data-act="authre">Réessayer</button>'; }
}
async function authIn(r) {
  const box = SH.querySelector('.au-g'), g = AU; if (box) box.classList.add('att');
  try {
    const u = await authApi({ a: 'google', cred: r.credential, cus: ls.get('cplie-cus') }), la = SH.classList.contains('open'); meSet(u); AU = null; scanVide(); closeSheet(); hap([16, 40, 24]);
    if (g) cnt('compte');
    if (g && la) return g.f(); // l'analyse demandée part toute seule
    toast(u.name ? `Bienvenue ${esc(u.name)}` : 'Tu es connecté'); rerender();
  } catch (e) { if (box) box.classList.remove('att'); toast('Connexion impossible. Réessaie.', false); }
}
/* Dans le navigateur de TikTok, d'Instagram… Google refuse la connexion : on passe dans celui du téléphone AVANT la photo, pour ne pas la perdre.
   Le bouton n'ouvre Chrome que si l'appli le permet ; copier le lien marche partout. ?suite : on arrive tout droit sur l'accueil ; ?s= : la provenance reste comptée. */
const RESO = [[/musical_ly|bytedance|trill|tiktok/i, 'TikTok'], [/instagram/i, 'Instagram'], [/FBAN|FBAV/, 'Facebook'], [/snapchat/i, 'Snapchat']].filter(([r]) => r.test(navigator.userAgent)).map(x => x[1])[0] || '';
const suiteUrl = () => `${SITE_URL}?suite&s=${(ls.get('cplie-src') || '').split('|')[0] || RESO.toLowerCase() || 'autre'}`;
function ailleurs() {
  const u = suiteUrl(), nav = IOS ? 'Safari' : 'Chrome';
  sheet(`<div class="au">${ob('telecom', 112)}<h3>On continue dans ${nav}&nbsp;?</h3><p>${RESO ? `Dans ${RESO}, Google` : 'Ici, Google'} bloque la création de ton compte gratuit.</p>
    ${IOS ? '' : `<a class="btn mt" href="intent://${u.replace(/^https:\/\//, '')}#Intent;scheme=https;package=com.android.chrome;end">Ouvrir dans Chrome</a>`}
    <button class="btn ${IOS ? 'mt' : 'ghost'}" data-act="lien">${I('copy', 20, 'currentColor', 2)}Copier le lien</button>
    <p class="small">Tu peux aussi toucher ⋯ en haut, puis « Ouvrir dans le navigateur ».</p><button class="lk" data-act="importdemo">Voir un exemple d'abord</button></div>`);
}
const meSheet = () => sheet(`<div class="au"><span class="av g">${esc((ME.name || ME.email).slice(0, 1).toUpperCase())}</span><h3>${esc(ME.name || 'Ton compte')}</h3><p>${esc(ME.email)}</p>
    ${btn('data-act="authout"', '', 'Se déconnecter', 'ghost')}<button class="lk" data-act="authdel">Supprimer mon compte</button></div>`);
/* Installer C-Plié sur l'écran d'accueil (Chrome Android) : l'appli apparaît alors dans « Partager » */
let INSTALL = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (S.screen === 'profil') rerender(); instChip(); mdMaj(); });
addEventListener('appinstalled', () => { INSTALL = null; MD.ok = 1; toast('C-Plié est installé ✓'); if (S.screen === 'profil') rerender(); instChip(); mdMaj(); });
const instBtn = () => INSTALL ? `<button class="ins" data-act="install">${I('download', 16, 'currentColor', 2.2)}Installer</button>` : '';
function instChip() { // bouton « Installer » dans l'en-tête de l'accueil, quand Chrome le propose
  const sc = scr(), h = sc && sc.querySelector('.ins'), b = sc && sc.querySelector('.acc-home .dz-bell, .dz-bell'); if (!INSTALL) return h && h.remove();
  if (!h && b && S.screen === 'accueil') b.insertAdjacentHTML('beforebegin', instBtn());
}
if (ls.get('cplie-premium') === '1') S.premium = true;
if (ls.get('cplie-big') === '1') S.big = true;
/* Où s'ouvre l'appli ? Le lien ouvre toujours la page de bienvenue : c'est la vitrine. On arrive directement à l'accueil si la personne est déjà entrée une fois ET :
   l'appli est installée sur le téléphone, ou l'onglet était déjà dans l'appli (page rechargée, onglet endormi par le téléphone, retour en arrière, retour de paiement), ou le lien le demande (?app). */
function directe() {
  const q = location.search, o = onglet(), nav = (performance.getEntriesByType('navigation')[0] || {}).type;
  if (/[?&]suite\b/.test(q)) return true; // la personne arrive de TikTok, d'Instagram… (ailleurs) : elle a déjà vu la page de bienvenue
  if (ls.get('cplie-entree') !== '1' || /[?&]bienvenue\b/.test(q)) return false;
  return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true || !!SID || o === '2' || (o === '1' && (nav !== 'navigate' || document.wasDiscarded)) || /[?&](app|partage|testpaie|diag)\b/.test(q);
}
if (S.screen === 'bienvenue' && directe()) S.screen = 'accueil';
try { // juste après une mise à jour (95-depart.js) : le même écran qu'avant
  const [t, s, d] = JSON.parse(sessionStorage.getItem('cplie-ici') || '[0]'); sessionStorage.removeItem('cplie-ici');
  if (Date.now() - t < 60e3) { if (isTab(s) || s === 'bienvenue') S.screen = s; else { S.screen = 'accueil'; if (s === 'fiche' && dosGet(d)) { S.stack = ['accueil']; S.screen = 'fiche'; S.dosId = d; } } }
} catch (e) {}
render(null);
shareIn();
scanRend();
pubBoot();
if (SID) payBackSid();
else if (ls.get('cplie-cus')) premSync();
if (ME) authApi({ a: 'me' }).then(meSet).catch(e => { if (e && e.code === 'session') { meSet(null); rerender(); } });

