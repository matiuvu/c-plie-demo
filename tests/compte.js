/* L'inscription : il faut un compte gratuit pour lancer une analyse. La photo n'est jamais perdue, et l'analyse part toute seule ensuite.
   Faux Google, faux serveur : rien n'est dépensé.
     python3 -m http.server 8765      (à la racine du projet)
     NODE_PATH=$(npm root -g) node tests/compte.js [dossier des captures] [adresse] [cas,cas]   */
require('./sans-ia.js');
const { chromium } = require('playwright'), faux = require('./faux-google.js'), fs = require('fs'), path = require('path');
const [,, DIR = '', ADR = 'http://localhost:8765/', QUI = ''] = process.argv; if (DIR) fs.mkdirSync(DIR, { recursive: true });
const caf = JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses/caf.json'))), rep = () => [{ data: caf }], T = 'a'.repeat(64);
const SITE = 'https://app.c-plie.workers.dev/', TIKTOK = 'Mozilla/5.0 (Linux; Android 14; SM-A546B; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36 musical_ly_2024 BytedanceWebview/d8a21c6';
const etat = p => p.evaluate(() => ({ ecran: S.screen, pages: S.pages.length, fenetre: SH.classList.contains('open') && !!SH.querySelector('.au'), titre: (SH.querySelector('.au h3') || {}).textContent || '', bulle: (document.querySelector('.toast.on,.toast.show,#toast') || {}).textContent || '' }));
const attend = async (p, f, ms = 9000) => { try { await p.waitForFunction(f, null, { timeout: ms, polling: 60 }); return true; } catch (e) { return false; } };
const photo = async (p, n = 1) => { await p.evaluate(async n => { if (S.screen !== 'scan') go('scan', 1); for (let i = 0; i < n; i++) addPages(await feuilles(new File([await (await fetch('demo/caf.webp')).blob()], 'x.jpg', { type: 'image/jpeg' }))); }, n); await p.waitForTimeout(700); };
const google = p => p.click('.faux-g', { timeout: 6000 });

const CAS = {
  async photo(neuf, ok) { // le cas de tous les jours
    const { p, vu } = await neuf({ ia: rep }); await photo(p, 2); await p.click('.rs-done'); await p.waitForTimeout(900); let e = await etat(p);
    ok(e.fenetre && e.titre === 'Ton courrier est prêt', 'la fenêtre s\'ouvre au moment d\'analyser'); ok(e.ecran === 'scan' && !vu.ia.length, 'rien n\'est envoyé sans compte');
    ok(await p.evaluate(() => SH.querySelectorAll('.au-f img').length) === 2, 'ses deux photos sont dans la fenêtre');
    await p.click('.sh-x'); await p.waitForTimeout(500); e = await etat(p); ok(!e.fenetre && e.pages === 2 && e.ecran === 'scan', 'fermer la fenêtre garde les photos');
    await p.click('.rs-done'); await google(p); ok(await attend(p, () => S.screen === 'lecture' || S.screen === 'reel', 3000), 'l\'analyse part toute seule après l\'inscription');
    ok(await attend(p, () => S.screen === 'reel', 20000), 'le résultat arrive'); ok(vu.ia.length === 1 && vu.ia[0].t === T && vu.ia[0].n === 2, 'un seul appel, avec le compte et les deux pages');
    await p.evaluate(() => { const x = document.querySelector('.rv-x'); if (x) x.click(); S.pages = []; go('scan', 1); }); await photo(p); await p.click('.rs-done'); ok(await attend(p, () => S.screen === 'lecture' || S.screen === 'reel', 3000) && !(await etat(p)).fenetre, 'la fois suivante, rien n\'est demandé');
  },
  async lot(neuf, ok) { // plusieurs courriers d'un coup
    const { p, vu } = await neuf({ ia: rep }); await p.evaluate(async () => { const F = async n => new File([await (await fetch('demo/' + n + '.webp')).blob()], n + '.webp', { type: 'image/webp' }); lotAdd([await F('caf'), await F('amende'), await F('impots')]); });
    await p.waitForTimeout(700); await p.click('[data-act=lotrun]'); await p.waitForTimeout(700); const e = await etat(p); ok(e.fenetre && /3 courriers/.test(e.titre) && !vu.ia.length, 'la fenêtre parle des trois courriers');
    await google(p); ok(await attend(p, () => S.lot.every(x => x.st === 'ok'), 20000) && vu.ia.length === 3 && vu.ia.every(x => x.t === T), 'les trois sont lus après l\'inscription');
  },
  async connecte(neuf, ok) { const { p, vu } = await neuf({ ia: rep, moi: 1 }); await photo(p); await p.click('.rs-done'); ok(await attend(p, () => S.screen === 'lecture', 2500) && !(await etat(p)).fenetre, 'déjà inscrit : aucune fenêtre'); ok(await attend(p, () => S.screen === 'reel', 20000) && vu.ia[0].t === T, 'et son compte part avec l\'analyse'); ok(vu.google === 0, 'Google n\'est pas chargé pour rien'); },
  async exemple(neuf, ok) { const { p, vu } = await neuf(); await p.evaluate(() => startDemoReal('caf')); ok(await attend(p, () => S.screen === 'reel', 25000) && !(await etat(p)).fenetre, 'les exemples s\'ouvrent sans compte'); ok(!vu.ia.length && !vu.auth.length, 'sans rien envoyer'); },
  async expire(neuf, ok) { // la connexion n'est plus valable côté serveur
    const { p, vu } = await neuf({ moi: 'b'.repeat(64), ia: b => b.t === T ? rep() : [{ code: 'compte' }, 401] }); await photo(p); await p.click('.rs-done'); ok(await attend(p, () => SH.classList.contains('open') && !!SH.querySelector('.au-f'), 9000), 'le serveur ne reconnaît plus le compte : on repasse par la fenêtre');
    const e = await etat(p); ok(e.ecran === 'scan' && e.pages === 1, 'la photo est toujours là'); await google(p); ok(await attend(p, () => S.screen === 'reel', 20000) && vu.ia.at(-1).t === T, 'et l\'analyse repart avec la nouvelle connexion');
  },
  async recharge(neuf, ok) { // le téléphone a fermé l'onglet pendant la connexion
    const { p } = await neuf(); await photo(p, 2); await p.click('.rs-done'); await p.waitForTimeout(700); await p.reload(); await p.waitForTimeout(1500); let e = await etat(p); ok(e.ecran === 'scan' && e.pages === 2, 'page rechargée : les photos reviennent');
    await p.reload(); await p.waitForTimeout(1200); e = await etat(p); ok(e.pages === 0 && e.ecran === 'accueil', 'une seule fois, puis elles sont effacées du téléphone');
    await photo(p); await p.click('.rs-done'); await p.waitForTimeout(600); await p.goto(ADR + '?app&x=1'); await p.waitForTimeout(1200); e = await etat(p); ok(e.pages === 0, 'une nouvelle visite repart de zéro'); ok(await p.evaluate(async () => !localStorage.getItem('cplie-att') && !(await payDB('readonly', st => st.get('scan')))), 'et rien ne reste sur le téléphone');
  },
  async tiktok(neuf, ok) { // Google refuse la connexion dans TikTok : on passe dans Chrome avant la photo
    const { p, vu, c } = await neuf({ ua: TIKTOK, neuf: 1, site: '?s=video1' }); await p.click('[data-go=scan]'); await p.waitForTimeout(800); const e = await etat(p), h = await p.evaluate(() => (SH.querySelector('a.btn') || {}).href || '');
    ok(e.fenetre && /Chrome/.test(e.titre) && e.ecran !== 'scan', 'dans TikTok, on propose Chrome avant la photo'); ok(/^intent:\/\/app\.c-plie\.workers\.dev\/\?suite&s=video1#Intent;scheme=https;package=com\.android\.chrome;end$/.test(h), 'le lien garde la provenance'); ok(!vu.google, 'Google n\'est pas appelé');
    await c.grantPermissions(['clipboard-read', 'clipboard-write']); await p.click('[data-act=lien]'); await p.waitForTimeout(300); ok(/\?suite&s=video1$/.test(await p.evaluate(() => navigator.clipboard.readText())), 'le lien se copie'); await p.click('[data-act=importdemo]'); ok(await attend(p, () => S.screen === 'lecture' || S.screen === 'reel', 4000), 'et l\'exemple reste ouvert');
  },
  async suite(neuf, ok) { // la suite, dans Chrome
    const { p, vu } = await neuf({ neuf: 1, site: '?suite&s=video1', ia: rep }); ok((await etat(p)).ecran === 'accueil', 'arrivé dans Chrome : tout droit sur l\'accueil'); ok(/^video1\|/.test(await p.evaluate(() => localStorage.getItem('cplie-src') || '')), 'la vidéo reste comptée');
    await photo(p); await p.click('.rs-done'); await google(p); await attend(p, () => S.screen === 'reel', 20000); ok(['visit', 'porte', 'compte', 'scan', 'ok'].every(x => vu.hit.includes(x + ' video1')), 'chaque étape est comptée pour cette vidéo : ' + vu.hit.join(', ')); },
  async panne(neuf, ok) { const { p, vu } = await neuf({ ia: rep, panne: 1 }); await photo(p); await p.click('.rs-done'); await p.waitForTimeout(900); ok(/ne répond pas/.test(await p.evaluate(() => SH.textContent)), 'Google en panne : on le dit'); vu.panne = false; await p.click('[data-act=authre]'); await google(p); ok(await attend(p, () => S.screen === 'reel', 20000), '« Réessayer » reprend sans perdre la photo'); },
  async ferme(neuf, ok) { // il ferme la fenêtre pendant que la connexion se fait
    const { p, vu } = await neuf({ ia: rep, lentAuth: 900 }); await photo(p); await p.click('.rs-done'); await google(p); await p.waitForTimeout(150); await p.evaluate(() => closeSheet()); await p.waitForTimeout(1500); const e = await etat(p); ok(e.ecran === 'scan' && e.pages === 1 && !vu.ia.length, 'fermer pendant la connexion : l\'analyse ne part pas toute seule');
    await p.click('.rs-done'); ok(await attend(p, () => S.screen === 'lecture' || S.screen === 'reel', 3000), 'mais le compte est là : un toucher suffit'); },
};

(async () => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] }), file = Object.keys(CAS).filter(n => !QUI || QUI.split(',').includes(n)); let ko = 0, bon = 0;
  await Promise.all([1, 2, 3, 4].map(async () => { while (file.length) { const n = file.shift(), L = []; let P;
    const neuf = async (o = {}) => { const c = await b.newContext({ viewport: { width: 360, height: 648 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'fr-FR', colorScheme: 'dark', ...(o.ua ? { userAgent: o.ua } : {}) }), p = await c.newPage(); P = p; p.on('pageerror', e => L.push('erreur : ' + e.message)); const vu = await faux(p, o);
      if (o.site) { await p.route(SITE + '**', async r => { const x = await fetch(ADR + new URL(r.request().url()).pathname.slice(1)); r.fulfill({ status: x.status, contentType: x.headers.get('content-type'), body: Buffer.from(await x.arrayBuffer()) }); }); await p.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false })); } // la vraie adresse, servie d'ici : les statistiques s'y comptent, et restent ici
      await p.addInitScript(([neuf, moi]) => { if (!neuf) localStorage.setItem('cplie-entree', '1'); if (moi && !localStorage.getItem('vu')) { localStorage.setItem('vu', 1); localStorage.setItem('cplie-ses', moi); localStorage.setItem('cplie-me', '{"email":"ines.moreau@arvel.example","name":"Inès"}'); } }, [o.neuf, o.moi === 1 ? T : o.moi]); await p.goto(o.site ? SITE + o.site : ADR + '?app'); await p.waitForTimeout(700); return { p, vu, c }; };
    try { await CAS[n](neuf, (v, t) => { if (v) bon++; else L.push(t); }); } catch (e) { L.push('arrêté : ' + e.message.split('\n')[0]); }
    if (L.length) { ko += L.length; console.log(`  ${n} !! ${L.join('\n     !! ')}`); } else console.log(`  ${n} : bon`); if (DIR && P) await P.screenshot({ path: path.join(DIR, n + '.png') }).catch(() => {}); if (P) await P.context().close(); } }));
  await b.close(); console.log(`${bon} contrôles bons, ${ko} défaut(s)`); process.exitCode = ko ? 1 : 0;
})();
