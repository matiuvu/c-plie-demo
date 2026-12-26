/* La mise à jour de l'appli : une nouvelle version mise en ligne doit être là dès l'ouverture, même pour qui touche vite, sans jamais couper un scan ou un résultat.
     node tests/maj.js            (il sert lui-même deux copies du site, ports 8790 à 8797 : « ancienne » dans le téléphone, « nouvelle » en ligne) */
require('./sans-ia.js');
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), R = path.join(__dirname, '..');
const T = { js: 'text/javascript', css: 'text/css', html: 'text/html; charset=utf-8', webmanifest: 'application/json', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', svg: 'image/svg+xml', json: 'application/json' };
const caf = JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses/caf.json'))); let ko = 0; const ok = (v, t) => { if (!v) ko++; console.log(`  ${v ? 'bon ' : '!!  '} ${t}`); };
/* un faux hébergeur : o.v2 = la nouvelle version est en ligne ; o.rtt = aller-retour (ms) ; o.debit = octets par seconde ; o.coupe = plus de réseau ; o.retard = la page rendue est encore l'ancienne */
function site(port) {
  const o = { v2: false, rtt: 0, debit: 0, coupe: false, retard: false }, z = {}, js = fs.readFileSync(path.join(R, 'index.html'), 'utf8').match(/assets\/app\.\w{8}\.js/)[0], js2 = js.replace(/\w{8}\.js/, '0123abcd.js');
  http.createServer(async (q, r) => {
    if (o.coupe) return q.socket.destroy(); const u = new URL(q.url, 'http://x').pathname, f = path.join(R, u === '/' ? 'index.html' : u === '/maj' ? 'maj.html' : u.slice(1) === js2 ? js : u); let b;
    if (o.rtt) await new Promise(n => setTimeout(n, o.rtt)); try { b = fs.readFileSync(f); } catch (e) { r.writeHead(404); return r.end(); }
    const e = path.extname(f).slice(1), neuf = o.v2 && !(u === '/' && o.retard);
    if (neuf && u === '/sw.js') b = String(b).replace(/VERSION = '[^']*'/, "VERSION = 'nouvelle'").replace(js, js2);
    if (neuf && u === '/') b = String(b).replace('<body', '<body data-v2="1"').replace(js, js2);
    const h = { 'content-type': T[e] || 'application/octet-stream', 'cache-control': 'no-cache', 'last-modified': new Date(neuf ? '2026-12-26T03:04:00Z' : '2026-12-20T10:00:00Z').toUTCString() };
    if (/js|css|html/.test(e)) { const k = u + neuf; b = z[k] || (z[k] = zlib.gzipSync(b)); h['content-encoding'] = 'gzip'; }
    if (o.debit) await new Promise(n => setTimeout(n, b.length / o.debit * 1000)); r.writeHead(200, h); r.end(b);
  }).listen(port).unref(); return o;
}
(async () => {
  const b = await chromium.launch(); let port = 8790;
  const tel = async () => { // un téléphone où l'ancienne version est déjà gardée
    const P = port++, o = site(P), A = `http://localhost:${P}/`, c = await b.newContext({ viewport: { width: 360, height: 648 }, isMobile: true, hasTouch: true, locale: 'fr-FR' }), p = await c.newPage();
    await p.goto(A + '?app'); await p.evaluate(() => localStorage.setItem('cplie-entree', '1')); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500); await p.reload(); await p.waitForTimeout(1200);
    return { o, A, c, p, nv: q => (q || p).evaluate(() => document.body.dataset.v2 === '1').catch(() => null), ecran: q => (q || p).evaluate(() => S.screen).catch(() => null), voile: q => (q || p).evaluate(() => !!document.getElementById('maj')).catch(() => null) };
  };
  const cache = (p, v) => p.evaluate(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v).catch(() => {}); // quitter l'appli des yeux, y revenir
  const jusque = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await f()) return Date.now() - t; await new Promise(n => setTimeout(n, 60)); } return -1; };
  const resultat = async p => { await p.evaluate(x => { S.real = { pages: [], lang: 'fr', data: x }; go('reel', 1); }, caf); await p.waitForTimeout(500); };
  await Promise.all([
    (async () => { // 1. il ouvre et touche tout de suite l'exemple (4G faible)
      const t = await tel(); t.o.v2 = true; t.o.rtt = 200; t.o.debit = 25e4; await t.p.close(); const p = await t.c.newPage(); await p.goto(t.A + '?app', { waitUntil: 'commit' });
      const m = await jusque(() => t.nv(p), 9000); ok(m >= 0 && m < 5000, `ouverture : la nouvelle version est là en ${(m / 1000).toFixed(1)} s, sans rien faire`);
      const x = p.getByText('Dette internet').first(); await x.waitFor(); await x.tap(); ok(await jusque(async () => await t.ecran(p) === 'lecture', 5000) >= 0 && await t.nv(p) === true, 'et l\'exemple s\'ouvre dans la nouvelle version');
      let n = 0; p.on('load', () => n++); await p.waitForTimeout(6000); ok(n === 0, 'elle ne se recharge pas en boucle'); })(),
    (async () => { // 2. un vrai résultat n'est jamais coupé ; elle se pose au retour sur l'accueil, même après un scan (photos encore en mémoire)
      const t = await tel(), p = t.p; await p.evaluate(() => { S.pages = [{ url: 'x', blob: new Blob() }]; }); await p.evaluate(() => { vuA = -1e5; }); await resultat(p); t.o.v2 = true; await p.evaluate(() => majCherche()); await jusque(() => p.evaluate(() => S.maj === 2), 6000); await p.waitForTimeout(2500);
      ok(await p.evaluate(() => S.maj) === 2 && await t.nv() === false && await t.ecran() === 'reel', 'le résultat affiché n\'est pas coupé'); await cache(p, true); await p.waitForTimeout(600); await cache(p, false); await p.waitForTimeout(900); ok(await t.nv() === false && await t.ecran() === 'reel', 'même en quittant l\'appli et en revenant');
      await p.evaluate(() => { S.stack = []; S.screen = 'historique'; render(0); }).catch(() => {}); const m = await jusque(() => t.nv(), 5000); await p.waitForTimeout(500); ok(m >= 0 && await t.ecran() === 'historique', 'elle s\'ouvre dès qu\'on change d\'onglet, sur le bon onglet'); })(),
    (async () => { // 3. l'onglet était resté ouvert sur l'exemple : au retour, la nouvelle version
      const t = await tel(), p = t.p; await p.getByText('Dette internet').first().tap(); await p.waitForSelector('.gl', { timeout: 30000 }); await p.waitForTimeout(500); await cache(p, true); t.o.v2 = true; t.o.rtt = 150; await p.waitForTimeout(400); await cache(p, false);
      const v = await jusque(() => t.voile(), 2500), m = await jusque(() => t.nv(), 6000); await p.waitForTimeout(600); ok(v >= 0 && m >= 0, 'retour dans l\'onglet resté sur un exemple : « Je me mets à jour », puis la nouvelle'); ok(await t.ecran() === 'fiche' && await p.evaluate(() => S.dosId) === 'ex-recouv', 'et on retrouve la fiche de cet exemple'); })(),
    (async () => { // 4. réseau très lent : on n'attend pas plus de 7 s, l'appli reste utilisable, la mise à jour vient après
      const t = await tel(); t.o.v2 = true; t.o.rtt = 500; t.o.debit = 14e3; await t.p.close(); const p = await t.c.newPage(); await p.goto(t.A + '?app', { waitUntil: 'commit' }); ok(await jusque(() => t.voile(p), 4000) >= 0, 'réseau lent : on le dit');
      const m = await jusque(async () => await t.voile(p) === false, 9000); ok(m >= 0 && await t.nv(p) === false && await t.ecran(p) === 'accueil', 'réseau lent : on rend la main au bout de 7 s'); t.o.debit = 0; ok(await jusque(() => t.nv(p), 16000) >= 0, 'et elle se pose au calme sur l\'accueil'); })(),
    (async () => { // 5. sans réseau : l'appli s'ouvre normalement ; 6. page et code dépareillés chez l'hébergeur : on garde l'ancienne, entière
      const t = await tel(); t.o.coupe = true; await t.p.close(); let p = await t.c.newPage(); await p.goto(t.A + '?app'); await p.waitForTimeout(1500); ok(await t.ecran(p) === 'accueil' && !await t.voile(p), 'sans réseau : l\'appli s\'ouvre, sans attendre'); await p.close();
      t.o.coupe = false; t.o.v2 = true; t.o.retard = true; p = await t.c.newPage(); await p.goto(t.A + '?app'); await p.waitForTimeout(3500); ok(await t.ecran(p) === 'accueil' && !await t.voile(p) && await t.nv(p) === false, 'hébergeur en retard : on garde l\'ancienne version, entière'); t.o.retard = false; await p.reload(); ok(await jusque(() => t.nv(p), 7000) >= 0, 'et on réessaie à l\'ouverture suivante'); })(),
    (async () => { // 7. le lien de secours, et la version écrite dans Profil
      const t = await tel(), p = t.p; await p.evaluate(() => localStorage.setItem('cplie-temoin', 'ici')); t.o.v2 = true; await p.goto(t.A + 'maj'); ok(await jusque(() => t.nv(), 6000) >= 0 && await p.evaluate(() => localStorage.getItem('cplie-temoin')) === 'ici', 'le lien /maj ouvre la nouvelle version, sans rien effacer'); await p.waitForTimeout(1500);
      await p.evaluate(() => { S.screen = 'profil'; render(0); }); ok(/26\sdéc\.\sà\s\d+\sh\s04/.test(await p.locator('.ver').innerText()), 'Profil donne la date de la version'); await p.locator('.ver').tap(); await p.waitForTimeout(700); ok(/dernière version/.test(await p.locator('#toasts').innerText()), '« Vérifier » répond'); })(),
    (async () => { // 8. appli quittée des yeux sur la fiche d'un courrier : elle change derrière, on retrouve la fiche
      const t = await tel(), p = t.p; await p.getByText('Dette internet').first().tap(); await p.waitForSelector('.gl', { timeout: 30000 }); await p.evaluate(() => { S.stack = ['accueil']; S.dosId = 'ex-recouv'; S.screen = 'fiche'; render(null); vuA = -1e5; }); t.o.v2 = true; await p.evaluate(() => majCherche()); await jusque(() => p.evaluate(() => S.maj === 2), 6000); await p.waitForTimeout(1500); ok(await t.nv() === false, 'fiche ouverte : rien ne bouge sous les yeux');
      await cache(p, true); ok(await jusque(() => t.nv(), 5000) >= 0, 'elle se pose quand on quitte l\'appli des yeux'); await p.waitForTimeout(500); ok(await t.ecran() === 'fiche', 'et la fiche est toujours là'); await p.evaluate(() => back()); ok(await t.ecran() === 'accueil', '« retour » ramène à l\'accueil'); })()
  ]);
  await b.close(); console.log(ko ? `${ko} défaut(s)` : 'Tout est bon'); process.exit(ko ? 1 : 0);
})().catch(e => { console.log('!!  essai interrompu :', e.message.slice(0, 300)); process.exit(1); });
