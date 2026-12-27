/* Base commune des outils du projet : trouve le dossier, sert le site comme en ligne, ouvre un faux téléphone, et coupe tout ce qui coûte de l'argent.
   Utilisée par photo.js, vitesse.js et essais.mjs. Le dossier essayé est celui où se trouve ce fichier ; CPLIE=/autre/dossier pour en essayer un autre. */
const fs = require('fs'), path = require('path'), http = require('http'), zlib = require('zlib'), { execSync } = require('child_process');
const RACINE = path.resolve(process.env.CPLIE || path.join(__dirname, '../../../..'));
if (!fs.existsSync(path.join(RACINE, 'prototype/build.py'))) { console.error('Projet introuvable : ' + RACINE + ' (donne le dossier avec CPLIE=…)'); process.exit(2); }

/* Playwright est installé pour toute la machine, pas dans le projet. Le verrou (tests/sans-ia.js) doit le trouver aussi, sinon il ne verrouille rien. */
process.env.NODE_PATH = [process.env.NODE_PATH, execSync('npm root -g').toString().trim()].filter(Boolean).join(path.delimiter); require('module').Module._initPaths();
const { chromium } = require('playwright'); require(path.join(RACINE, 'tests/sans-ia.js'));
if (!chromium.sansIA) { console.error('Le verrou contre les appels à l\'IA n\'est pas en place : arrêt.'); process.exit(2); }

const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', svg: 'image/svg+xml', webp: 'image/webp', avif: 'image/avif', png: 'image/png', jpg: 'image/jpeg', woff2: 'font/woff2', json: 'application/json', webmanifest: 'application/manifest+json' };
/* Le site, compressé et mis en mémoire comme en ligne. port 0 : le premier port libre, donc deux outils peuvent tourner en même temps. */
function serveur(dossier = RACINE, port = 0) {
  const M = new Map(), base = path.resolve(dossier);
  const s = http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; let f = path.join(base, path.normalize(u));
    if (!f.startsWith(base)) { r.writeHead(404); return r.end(); } if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html'; // /verif, /garder
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    const e = f.split('.').pop(), k = f + fs.statSync(f).mtimeMs, c = /^(html|js|css|svg|json|webmanifest)$/.test(e); let b = M.get(k);
    if (!b) { b = fs.readFileSync(f); if (c) b = zlib.brotliCompressSync(b, { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } }); M.set(k, b); }
    r.writeHead(200, { 'content-type': TYPES[e] || 'application/octet-stream', 'content-length': b.length, ...(c ? { 'content-encoding': 'br' } : {}), 'cache-control': /\.[0-9a-f]{8}\.(js|css)$/.test(f) ? 'public, max-age=31536000, immutable' : 'no-cache' }); r.end(b);
  });
  return new Promise(ok => s.listen(port, '127.0.0.1', () => ok({ url: `http://localhost:${s.address().port}/`, ferme: () => { s.closeAllConnections(); s.close(); } })));
}

const REPONSES = path.join(RACINE, 'tests/reponses');
const reponse = n => { const f = path.join(REPONSES, n + '.json'); if (!fs.existsSync(f)) throw new Error(`réponse gardée inconnue : ${n}. Il y a : ${fs.readdirSync(REPONSES).map(x => x.replace('.json', '')).join(', ')}`); const d = JSON.parse(fs.readFileSync(f)); return d.data || d; };

/* Un téléphone : sombre, tactile, sans service worker. Le moteur répond « en panne » (aucun appel ne part), Stripe et Google sont coupés.
   o : taille [360, 648], theme, z (netteté), locale, memoire { clé: valeur }, calme (moins d'animations), moteur (route Playwright pour répondre à la place du moteur) */
async function telephone(b, o = {}) {
  const [w, h] = o.taille || [360, 648], c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: o.z || 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: o.locale || 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: o.theme === 'clair' ? 'light' : 'dark', reducedMotion: o.calme ? 'reduce' : 'no-preference' });
  await c.route('https://c-plie.c-plie.workers.dev/**', o.moteur || (r => r.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '{}' })));
  await c.route(/stripe\.com|google\.com|gstatic\.com|googleapis\.com/, r => r.abort());
  await c.addInitScript(m => { try { for (const k in m) if (localStorage.getItem(k) === null) localStorage.setItem(k, m[k]); } catch (e) {} }, { 'cplie-entree': '1', ...o.memoire });
  const p = await c.newPage(); p.erreurs = []; p.on('pageerror', e => p.erreurs.push('erreur : ' + e.message.slice(0, 200)));
  p.on('console', m => { if (m.type() === 'error' && !/Failed to load|ERR_|503/.test(m.text())) p.erreurs.push('console : ' + m.text().slice(0, 200)); });
  return p;
}
/* Ouvre un courrier gardé comme si la personne venait de le scanner : page du résultat. Une personne inventée est connectée.
   etape : 'question' = la première question ; 'solution' = la réponse prête (seulement mail, sms, rendez-vous et faux-sms : les seules gardées). Le moteur n'est jamais appelé. */
const FIN = { mail: 'mail-1', sms: 'sms-1', 'rendez-vous': 'rendez-vous-3', 'faux-sms': 'faux-sms-1' };
async function courrier(p, nom, { lang = 'fr', compte = 'Inès Moreau', plus = {}, etape = '' } = {}) {
  if (etape === 'solution' && !FIN[nom]) throw new Error(`pas de solution gardée pour « ${nom} » : ${Object.keys(FIN).join(', ')}`);
  await p.evaluate(async ([d, lang, nom, etape, sol]) => { if (lang !== 'fr') await langLoad(lang); ME = nom ? { name: nom, email: 'ines@exemple.example' } : ME; S.real = { data: d, lang, pages: [], won: true, seen: true, vuJeu: 1 }; S.stack = ['accueil']; S.screen = 'accueil';
    if (!etape) return go('reel', 1); S.real.paid = true; S.screen = 'reel'; S.stack = ['accueil'];
    if (sol) { if (sol.message && sol.message.corps) normMsg(sol.message); S.real.dossier = { qa: [{ q: 'Tu veux répondre comment ?', a: 'Par écrit' }], cur: null, sol, err: null, busy: false, done: {}, tr: false }; go('dossier', 1); } else openDossier(); }, [{ ...reponse(nom), ...plus }, lang, compte, etape, etape === 'solution' ? reponse(FIN[nom]) : null]);
}

/* Ce qu'une machine sait voir : texte trop petit, coupé, hors de l'écran ou trop pâle, bouton trop petit pour un doigt, image cassée.
   Le reste (un objet posé sur un mot, une phrase molle, une couleur fausse) se voit seulement à l'œil : regarder la photo reste obligatoire.
   image : la capture (Buffer) prise juste avant, pour lire le contraste sur les vrais pixels, dégradés compris. */
const DOIGT = 40; // px : la zone qui répond au doigt, bords invisibles compris (Android conseille 48, Apple 44)
async function controle(p, image) {
  const { m, T } = await p.evaluate(DOIGT => {
    const PAPIER = '.aw-stage,.md-e,.bell,[class^=rx-],.a4,.pp,.ca-w'; // un courrier dessiné en petit, le film du téléphone, la pastille de la cloche et les étiquettes du scanner ont le droit d'être petits
    const m = [], T = [], W = innerWidth, H = innerHeight, mot = e => (e.getAttribute('aria-label') || e.textContent).trim().replace(/\s+/g, ' ').slice(0, 44), dit = (t, e) => m.push(`${t} : « ${mot(e)} »`), vu = new Set();
    const F = document.querySelector('#sheet.open,.sheet.open'), E = document.querySelectorAll('#app>.screen'), R0 = F || E[E.length - 1] || document.body, visible = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const t = document.createTreeWalker(R0, NodeFilter.SHOW_TEXT); for (let n; (n = t.nextNode());) {
      const e = n.parentElement; if (!n.textContent.trim() || vu.has(e) || !visible(e) || e.closest('svg,.of-k:not(.on)')) continue; /* la carte d'à côté dépasse exprès */ vu.add(e);
      const g = document.createRange(); g.selectNodeContents(n); const R = g.getBoundingClientRect(); if (R.width < 2 || R.height < 2) continue; const cs = getComputedStyle(e), px = parseFloat(cs.fontSize) * (e.currentCSSZoom || 1), dessin = e.closest(PAPIER);
      if (px < 11.95 && !dessin) dit(`texte de ${px.toFixed(1)} px`, e);
      let coupe = false, defile = false; for (let a = e; a && a !== document.documentElement; a = a.parentElement) { const s = getComputedStyle(a); if (/auto|scroll/.test(s.overflowX)) { defile = true; break; } if (s.overflowX !== 'visible' && s.webkitLineClamp === 'none') { const b = a.getBoundingClientRect(); if (b.width > 0 && (R.right > b.right + 1.5 || R.left < b.left - 1.5) && R.left < b.right && R.right > b.left) { coupe = true; break; } } }
      if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) dit('coupé par « … »', e); else if (coupe) dit('coupé sur le côté', e); else if (!defile && (R.left < -1 || R.right > W + 1) && R.right > 0 && R.left < W) dit('sort de l\'écran', e);
      const c = document.elementFromPoint(R.left + R.width / 2, R.top + R.height / 2); if (!dessin && R.top >= 0 && R.bottom <= H && R.left >= 0 && R.right <= W && c && (e.contains(c) || c.contains(e)) && !e.closest('[disabled],[aria-disabled=true]')) T.push({ t: mot(e), x: R.left, y: R.top, w: R.width, h: R.height, gros: px >= 24 || (px >= 18.6 && +cs.fontWeight >= 700) });
    }
    for (const e of R0.querySelectorAll('button,a[href],summary,input,select,textarea,[role=button],[role=tab],[role=radio],[data-act],[data-go],[data-dos],[data-dosact],[data-tab]')) { // on cherche jusqu'où le doigt est compris, dans les quatre directions
      const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (!visible(e) || r.width < 2 || r.height < 2 || x < 0 || y < 0 || x > W || y > H || e.closest('[disabled],[aria-hidden=true]')) continue;
      const ici = (a, b) => { const c = document.elementFromPoint(a, b); return c && e.contains(c); }; if (!ici(x, y)) continue; const va = (dx, dy) => { let k = 0; while (k < 30 && ici(x + dx * (k + 1), y + dy * (k + 1))) k++; return k; };
      const l = r.width >= DOIGT ? DOIGT : va(-1, 0) + va(1, 0) + 1, h = va(0, -1) + va(0, 1) + 1; if (Math.min(l, h) < DOIGT && y > 24 && y < H - 24 && !e.closest('p')) dit(`bouton de ${Math.round(Math.min(l, h))} px pour le doigt`, e); }
    for (const i of document.images) if (i.complete && !i.naturalWidth && i.src && i.checkVisibility()) m.push('image cassée : ' + i.src.split('/').pop().slice(0, 60));
    if (document.documentElement.scrollWidth > W + 1) m.push(`la page dépasse de ${document.documentElement.scrollWidth - W} px en largeur`);
    return { m, T };
  }, DOIGT);
  if (image && T.length) { const o = await p.context().browser().newPage(); m.push(...await o.evaluate(async ([src, T, W]) => { // sur les vrais pixels : le fond = la valeur du milieu, le texte = ce qui s'en éloigne le plus
    const i = await createImageBitmap(await (await fetch(src)).blob()), c = new OffscreenCanvas(i.width, i.height).getContext('2d', { willReadFrequently: true }), z = i.width / W, f = v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4, m = []; c.drawImage(i, 0, 0);
    for (const t of T) { const w = Math.floor(t.w * z), h = Math.floor(t.h * z); if (w < 4 || h < 4) continue; const d = c.getImageData(Math.ceil(t.x * z), Math.ceil(t.y * z), w, h).data, L = []; for (let k = 0; k < d.length; k += 4) L.push(.2126 * f(d[k]) + .7152 * f(d[k + 1]) + .0722 * f(d[k + 2])); L.sort((a, b) => a - b);
      const q = x => L[Math.min(L.length - 1, Math.floor(L.length * x))], r = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05), k = Math.max(r(q(.5), q(.012)), r(q(.5), q(.988))); if (k < (t.gros ? 3 : 4.5) - .15) m.push(`texte pâle (contraste ${k.toFixed(1)}) : « ${t.t} »`); }
    return m; }, ['data:image/png;base64,' + image.toString('base64'), T, p.viewportSize().width])); await o.context().close(); }
  return [...new Set(m)];
}
module.exports = { RACINE, chromium, serveur, telephone, courrier, controle, reponse };
