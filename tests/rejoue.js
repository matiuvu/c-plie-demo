/* Rejoue de vraies réponses de l'IA, déjà payées, sur des courriers INVENTÉS : photo, scanner, gain, résultat, offre, questions, solution.
   Aucun appel à l'IA : c'est gratuit, et le résultat est toujours le même.
     python3 -m http.server 8765                                  (à la racine du projet)
     NODE_PATH=$(npm root -g) node tests/rejoue.js <dossier des captures> [adresse] [cas,cas]   */
require('./sans-ia.js');
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [,, DIR = '/tmp/rejoue', ADR = 'http://localhost:8765/', QUI = ''] = process.argv; fs.mkdirSync(DIR, { recursive: true });
const lis = n => JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses', n + '.json')));
const CAS = [ // nom, photo, écran, thème, réponses des étapes payantes
  ['saisie', 'demo/saisie.webp', 390, 633, 'light'],
  ['caf', 'demo/caf.webp', 360, 648, 'dark'],
  ['amende', 'demo/amende.webp', 360, 592, 'light'],
  ['impots', 'demo/impots.webp', 412, 780, 'dark'],
  ['rendez-vous', 'tests/rendez-vous.webp', 360, 648, 'dark', ['rendez-vous-1', 'rendez-vous-2', 'rendez-vous-3']],
].filter(c => !QUI || QUI.split(',').includes(c[0]));
const dors = ms => new Promise(r => setTimeout(r, ms)), H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };

// ce qui dépasse de l'écran, ou un texte coupé
const defauts = () => {
  const L = document.querySelectorAll('.screen'), sc = L[L.length - 1], o = [];
  sc.querySelectorAll('*').forEach(e => {
    if (e.closest('.car,.pcs,.rfl,svg,.scn-p,.rv,[aria-hidden=true]')) return; const r = e.getBoundingClientRect(); if (!r.width) return;
    if (e.closest('.hero') && !e.matches('.hero-s,.sur')) return; // la lettre du haut est penchée et plus large que l'écran, exprès : seul ce qui y est surligné doit se voir en entier
    if (r.right > innerWidth + 1 || r.left < -1) o.push(`dépasse : ${e.className || e.tagName} ${Math.round(r.left)}-${Math.round(r.right)}`);
    if (!e.children.length && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible') o.push(`coupé : « ${e.textContent.slice(0, 40)} »`);
  }); return o.slice(0, 5);
};

async function rejoue(b, [n, photo, w, h, th, suite]) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'fr-FR', colorScheme: th }), p = await c.newPage(), T0 = Date.now(); let k = 0, pas = 0, ko = 0;
  const dit = t => { ko++; console.log(`  ${n} !! ${t}`); }, cap = x => p.screenshot({ path: path.join(DIR, `${n}-${String(++k).padStart(2, '0')}-${x}.png`) });
  const vois = async x => { await cap(x); (await p.evaluate(defauts)).forEach(d => dit(`${x} : ${d}`)); };
  p.on('pageerror', e => /gis is|sessionStorage/.test(e.message) || dit(e.message));
  await p.route('https://c-plie.c-plie.workers.dev/**', async r => { // le faux moteur
    const q = r.request(), u = new URL(q.url()).pathname; if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
    if (u !== '/' || q.method() !== 'POST') return r.fulfill({ status: 503, headers: H, body: '{}' });
    const etape = JSON.parse(q.postData() || '{}').step; await dors(etape ? 900 : 2500);
    r.fulfill({ status: 200, headers: { ...H, 'content-type': 'application/json' }, body: JSON.stringify({ data: lis(etape ? suite[Math.min(pas++, suite.length - 1)] : n) }) });
  });
  await p.addInitScript(() => localStorage.setItem('cplie-entree', '1')); await p.goto(ADR + '?app'); await p.waitForTimeout(600);
  await p.evaluate(async f => { const P = await feuilles(new File([await (await fetch(f)).blob()], 'x.jpg', { type: 'image/jpeg' })); S.real = { pages: P.map(pageDe), lang: 'fr', data: null }; go('lecture', 1); runReal(); }, photo);
  for (let vu = 0; ;) { // le scanner : une image aux deux premières trouvailles, puis on attend le résultat
    const [e, m] = await p.evaluate(() => [S.screen, document.querySelectorAll('.rx-mk,.rx-m').length]); if (e === 'reel') break;
    if (m > vu && vu < 2) { vu++; await p.waitForTimeout(700); await cap('scanner'); }
    if (Date.now() - T0 > 45000) { dit('le résultat n\'arrive pas'); await cap('KO'); await c.close(); return ko; }
    await dors(100);
  }
  await p.waitForTimeout(2300); await cap('gain'); await p.evaluate(() => { const x = document.querySelector('.rv-x'); if (x) x.click(); }); await p.waitForTimeout(1500); await vois('resultat');
  const descend = async (x, max = 5) => { for (let i = 1; i <= max; i++) { const bas = await p.evaluate(i => { const L = document.querySelectorAll('.screen'), s = L[L.length - 1].querySelector('.scroll'), y = i * (s.clientHeight - 130); s.scrollTop = y; return s.scrollTop < y; }, i); await p.waitForTimeout(700); await vois(`${x}-${i}`); if (bas) break; } };
  await descend('resultat');
  if (suite) { // parcours payé : une réponse à chaque question, puis la solution
    await p.evaluate(() => { S.real.paid = true; openDossier(); });
    for (let i = 0; i < 8; i++) { await p.waitForTimeout(1900); const fini = await p.evaluate(() => !!(S.real.dossier && S.real.dossier.sol)); if (fini) break; await vois('question'); await p.evaluate(() => { const D = S.real.dossier; if (D.cur) answer((D.cur.choix || ['Oui'])[0] || 'Oui'); }); }
    await p.waitForTimeout(900); await vois('solution'); await descend('solution', 7);
  } else { const a = await p.evaluate(() => { const x = [...document.querySelectorAll('.screen:last-of-type .dock :is(.btn,.gl)')].pop(); if (x) x.click(); return !!x; }); if (a) { await p.waitForTimeout(1500); await cap('suite'); } }
  console.log(`  ${n} : ${k} images, ${ko ? ko + ' défaut(s)' : 'aucun défaut'}, ${Math.round((Date.now() - T0) / 1000)} s`); await c.close(); return ko;
}

(async () => {
  const b = await chromium.launch(), file = [...CAS]; let ko = 0; console.log('Rejoué sans appeler l\'IA :');
  await Promise.all([1, 2, 3].map(async () => { while (file.length) ko += await rejoue(b, file.shift()); })); // trois à la fois
  await b.close(); process.exitCode = ko ? 1 : 0;
})();
