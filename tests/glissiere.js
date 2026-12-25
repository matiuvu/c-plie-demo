/* La glissière « Débloquer ma solution » : un toucher, un demi-geste, un geste complet et le clavier ouvrent l'offre ; faire défiler la page ne l'ouvre pas.
     node tests/glissiere.js <dossier des captures> [adresse]   */
require('./sans-ia.js');
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [,, DIR = '/tmp/glissiere', ADR = 'http://localhost:8765/'] = process.argv; fs.mkdirSync(DIR, { recursive: true });
const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses', 'caf.json'))); let ko = 0;
const ok = (v, t) => { if (!v) ko++; console.log(`  ${v ? 'bon ' : '!!  '} ${t}`); };
(async () => {
  const b = await chromium.launch();
  const page = async (w, h, th, lang = 'fr', big = 0) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'fr-FR', colorScheme: th }), p = await c.newPage();
    p.on('pageerror', e => /gis is|sessionStorage/.test(e.message) || ok(0, e.message));
    await p.route('https://c-plie.c-plie.workers.dev/**', r => r.fulfill({ status: 503, headers: { 'access-control-allow-origin': '*' }, body: '{}' }));
    await p.addInitScript(g => { localStorage.setItem('cplie-entree', '1'); if (g) localStorage.setItem('cplie-big', '1'); }, big); await p.goto(ADR + '?app'); await p.waitForTimeout(500);
    await p.evaluate(async ([d, l]) => { if (l !== 'fr' && typeof langLoad === 'function') await langLoad(l); S.real = { pages: [], lang: l, data: d }; go('reel', 1); }, [data, lang]); await p.waitForTimeout(1200);
    await p.evaluate(() => { const x = document.querySelector('.rv-x'); if (x) x.click(); }); await p.waitForTimeout(700); return p;
  };
  const ouvert = p => p.evaluate(() => !!document.querySelector('#sheet.open .cv-pw, .open .cv-pw'));
  const geste = async (p, dx, dy, nom) => { // un vrai doigt
    const k = await p.locator('.gl-k').last().boundingBox(), x = k.x + 25, y = k.y + 26, s = await p.context().newCDPSession(p), T = (type, X, Y) => s.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] });
    await T('touchStart', x, y); for (let i = 1; i <= 12; i++) { await T('touchMove', x + dx * i / 12, y + dy * i / 12); await p.waitForTimeout(16); }
    if (nom) await p.screenshot({ path: path.join(DIR, nom + '.png') }); await T('touchEnd'); };
  await Promise.all([
    (async () => { const p = await page(360, 648, 'dark'); await p.screenshot({ path: path.join(DIR, '1-repos.png') }); await p.locator('.gl').last().tap(); await p.waitForTimeout(330); await p.screenshot({ path: path.join(DIR, '3-bout.png') }); await p.waitForTimeout(900); ok(await ouvert(p), 'un simple toucher ouvre l\'offre'); await p.screenshot({ path: path.join(DIR, '4-offre.png') });
      await p.evaluate(() => closeSheet()); await p.waitForTimeout(800); ok(await p.evaluate(() => { const g = [...document.querySelectorAll('.gl')].pop(); return !g.dataset.va && Math.abs(g.querySelector('.gl-k').getBoundingClientRect().left - g.getBoundingClientRect().left - 6) < 16; }), 'elle revient au début quand on ferme'); await p.locator('.gl').last().tap(); await p.waitForTimeout(1200); ok(await ouvert(p), 'elle remarche une deuxième fois'); })(),
    (async () => { const p = await page(360, 648, 'dark'); await geste(p, 95, 0, '2-geste'); await p.waitForTimeout(1200); ok(await ouvert(p), 'un geste arrêté au milieu ouvre l\'offre'); })(),
    (async () => { const p = await page(390, 633, 'light'); await p.screenshot({ path: path.join(DIR, '5-clair.png') }); await geste(p, 330, 0); await p.waitForTimeout(1200); ok(await ouvert(p), 'un geste jusqu\'au bout ouvre l\'offre'); })(),
    (async () => { const p = await page(360, 592, 'dark'); await geste(p, 0, -160); await p.waitForTimeout(1200); ok(!await ouvert(p), 'faire défiler la page ne l\'ouvre pas'); })(),
    (async () => { const p = await page(360, 592, 'light'); await p.locator('.gl').last().focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(1200); ok(await ouvert(p), 'le clavier ouvre l\'offre'); })(),
    ...[['fr', 0, 320, 568], ['fr', 1, 360, 648], ['pt', 0, 320, 568], ['ro', 0, 360, 648], ['ar', 0, 360, 648], ['de', 1, 320, 568], ['si', 0, 320, 568]].map(async ([l, g, w, h]) => { const p = await page(w, h, 'dark', l, g); const d = await p.evaluate(() => { const g = [...document.querySelectorAll('.gl')].pop(), t = g.querySelector('.gl-t'), k = g.querySelector('.gl-k').getBoundingClientRect(), f = g.querySelector('.gl-f').getBoundingClientRect(), G = g.getBoundingClientRect(); return [...t.children].every(e => { const r = document.createRange(); r.selectNodeContents(e); const R = r.getBoundingClientRect(); return R.left >= k.right && R.right <= f.left + 1 && R.top >= G.top + 3 && R.bottom <= G.bottom - 3; }); }); ok(d, `texte entier dans la glissière : ${l} ${w}${g ? ' grand texte' : ''}`); await p.screenshot({ path: path.join(DIR, `6-${l}-${w}-${g}.png`) }); })
  ]);
  await b.close(); console.log(ko ? `${ko} défaut(s)` : 'Tout est bon'); process.exit(ko ? 1 : 0);
})();
