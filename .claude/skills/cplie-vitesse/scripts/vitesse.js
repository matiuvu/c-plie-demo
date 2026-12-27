/* Mesure la vitesse comme sur un téléphone lent, et compare avec la version d'avant, en alternance (une mesure seule bouge de 50 ms d'une fois à l'autre).
     node vitesse.js                      la version du dossier contre celle en ligne (origin/main), première visite puis usage : une minute et demie
     node vitesse.js premiere | usage     une seule des deux (45 s environ)          --avant <commit ou dossier>    --n 3 (répétitions)
   « premiere » : lien ouvert pour la première fois, 4G lente (1,6 Mb/s, 400 ms), processeur six fois plus lent que ce serveur.
   « usage » : appli déjà ouverte, mémoire pleine, même processeur : changer d'écran, faire défiler.
   Ne jamais lancer deux mesures en même temps, ni pendant des essais ou une construction : elles se gêneraient et les chiffres seraient faux. */
const fs = require('fs'), os = require('os'), path = require('path'), { execSync } = require('child_process'), { RACINE, chromium, serveur, reponse } = require('../../cplie-photos/scripts/base.js'), { memoire } = require('../../cplie-photos/scripts/courriers.js');
const A = process.argv.slice(2), opt = (n, d) => { const i = A.indexOf('--' + n); return i < 0 ? d : A.splice(i, 2)[1]; }, AVANT = opt('avant', 'origin/main'), N = +opt('n', 2), QUOI = A.length ? A : ['premiere', 'usage'];
const med = a => { a = a.filter(x => x != null).sort((x, y) => x - y); return a.length ? a[a.length >> 1] : null; };
/* Ce qu'il ne faut pas dépasser (mesuré le 26 déc. 2026, avec un peu de marge). Un dépassement seul ne veut rien dire : regarder aussi la version d'avant. */
const BUDGET = { 'titre affiché': 1100, 'appli prête': 4200, 'reste bloqué': 900, 'poids avant prêt (Ko)': 420, 'mise en page qui saute': .02, 'ouverture': 1500, 'À faire': 160, 'Papiers': 160, 'Profil': 160, 'Accueil': 170, 'fiche': 160, 'résultat': 170, 'scanner': 200, 'accueil img/s': -55, 'résultat img/s': -55 };
const extrait = ref => { if (fs.existsSync(path.join(ref, 'index.html'))) return ref; const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cplie-avant-')); execSync(`git archive ${JSON.stringify(ref)} | tar -x -C ${JSON.stringify(d)}`, { cwd: RACINE, shell: '/bin/bash' }); return d; };
const contexte = async b => { const c = await b.newContext({ viewport: { width: 360, height: 648 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: 'dark', serviceWorkers: 'block' }); await c.route(/workers\.dev|stripe|google|gstatic/, r => r.abort()); return c; };
async function premiere(b, url) {
  const c = await contexte(b), p = await c.newPage(), d = await c.newCDPSession(p); let ko = 0, fini = 0;
  await p.addInitScript(() => { window.__t = {}; const note = (k, v) => { if (!(k in __t) && v) __t[k] = Math.round(performance.now()); }; (function f() { const h = document.querySelector('.wel h1'); note('titre', h && parseFloat(getComputedStyle(h).fontSize) > 24); let g; try { g = typeof go === 'function' && S.screen && document.querySelector('.wel .aw-cta,.tabbar'); } catch (e) {} note('pret', g); requestAnimationFrame(f); })();
    window.__lt = 0; new PerformanceObserver(l => l.getEntries().forEach(e => __lt += e.duration - 50)).observe({ type: 'longtask', buffered: true }); window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { __cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
  await d.send('Network.enable'); d.on('Network.loadingFinished', e => { if (!fini) ko += e.encodedDataLength; }); await d.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); await d.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await p.goto(url, { waitUntil: 'commit' }); await p.waitForFunction(() => window.__t && __t.pret, null, { timeout: 30000, polling: 50 }); fini = 1; await p.waitForTimeout(1800);
  const r = await p.evaluate(() => ({ 'titre affiché': __t.titre, 'appli prête': __t.pret, 'reste bloqué': Math.round(__lt), 'mise en page qui saute': +__cls.toFixed(3) })); r['poids avant prêt (Ko)'] = Math.round(ko / 1024); await c.close(); return r;
}
async function usage(b, url) {
  const c = await contexte(b), p = await c.newPage(), d = await c.newCDPSession(p), r = {};
  await p.addInitScript(m => { localStorage.setItem('cplie-entree', '1'); for (const k in m) if (!localStorage.getItem(k)) localStorage.setItem(k, m[k]); }, memoire);
  await p.goto(url + '?app'); await p.waitForSelector('.tabbar'); await p.waitForTimeout(500); await d.send('Emulation.setCPUThrottlingRate', { rate: 6 });
  const t0 = Date.now(); await p.reload({ waitUntil: 'load' }); await p.waitForSelector('.tabbar'); r.ouverture = Date.now() - t0; await p.waitForTimeout(1500);
  const passe = async (nom, f, a) => { const x = await p.evaluate(([f, a]) => new Promise(ok => { let l = performance.now(), s = l, pire = 0; const k = t => { pire = Math.max(pire, t - l); l = t; t - s < 600 ? requestAnimationFrame(k) : ok(pire); }; (0, eval)('(' + f + ')')(a); requestAnimationFrame(k); }), [f, a]); r[nom] = Math.round(x); await p.waitForTimeout(350); };
  const defile = async nom => { r[nom + ' img/s'] = await p.evaluate(() => new Promise(ok => { const L = document.querySelectorAll('#app>.screen'), sc = L[L.length - 1].querySelector('.scroll'), s = performance.now(), H = sc.scrollHeight - sc.clientHeight; let n = 0; const k = t => { n++; const u = (t - s) / 1200; sc.scrollTop = H * (u < .5 ? u * 2 : 2 - u * 2); u < 1 ? requestAnimationFrame(k) : ok(Math.round(n / 1.2)); }; requestAnimationFrame(k); })); };
  await defile('accueil'); for (const [n, t] of [['À faire', 'calendrier'], ['Papiers', 'historique'], ['Profil', 'profil'], ['Accueil', 'accueil']]) await passe(n, `() => document.querySelector('[data-tab=${t}]').click()`);
  await passe('fiche', "() => document.querySelector('[data-dos]').click()"); await passe('retour', '() => back()'); await passe('résultat', "x => { S.real = { pages: [], lang: 'fr', data: x, vuJeu: 1 }; go('reel', 1); }", reponse('caf')); await defile('résultat'); await passe('scanner', "() => go('scan', 1)");
  await c.close(); return r;
}
(async () => {
  const D = [['avant', extrait(AVANT)], ['maintenant', RACINE]], SV = await Promise.all(D.map(x => serveur(x[1]))), b = await chromium.launch(), R = [{}, {}]; let ko = 0;
  for (const q of QUOI) { for (let i = 0; i < N; i++) for (const k of i % 2 ? [1, 0] : [0, 1]) { const m = await ({ premiere, usage })[q](b, SV[k].url); for (const n in m) (R[k][n] = R[k][n] || []).push(m[n]); }
    console.log(`\n${q === 'premiere' ? 'PREMIÈRE VISITE, 4G lente' : 'USAGE, téléphone lent (la plus longue image à chaque changement d\'écran)'} · ${N} mesures`.padEnd(30) + `\n${''.padEnd(26)}${'avant'.padStart(9)}${'maintenant'.padStart(12)}${'limite'.padStart(9)}`);
    for (const n of Object.keys(R[1])) { if (R[1][n].dit) continue; R[1][n].dit = 1; const a = med(R[0][n] || []), m = med(R[1][n]), l = BUDGET[n], trop = l != null && (l < 0 ? m < -l : m > l), pire = a != null && (l < 0 ? m < a * .92 : m > a * 1.15 && m - a > 25); if (trop && pire) ko++; console.log(`${n.padEnd(26)}${String(a ?? '-').padStart(9)}${String(m).padStart(12)}${String(l == null ? '' : Math.abs(l)).padStart(9)}  ${trop && pire ? '!! plus lent qu\'avant, au-delà de la limite' : pire ? '~ plus lent qu\'avant : refaire avec --n 5' : ''}`); } }
  console.log(ko ? '\nÀ CORRIGER avant de mettre en ligne.' : '\nRien de plus lent au-delà des limites.'); await b.close(); SV.forEach(s => s.ferme()); if (D[0][1] !== AVANT) fs.rmSync(D[0][1], { recursive: true, force: true }); process.exitCode = ko ? 1 : 0;
})();
