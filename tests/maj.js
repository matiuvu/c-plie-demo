/* La mise à jour de l'appli : une nouvelle version mise en ligne pendant qu'on s'en sert doit arriver toute seule, sans couper un résultat.
     node tests/maj.js      (il sert lui-même une copie du site, port 8790) */
require('./sans-ia.js');
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const T = { js: 'text/javascript', css: 'text/css', html: 'text/html', webmanifest: 'application/json', webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', svg: 'image/svg+xml' };
let v2 = false, ko = 0; const ok = (v, t) => { if (!v) ko++; console.log(`  ${v ? 'bon ' : '!!  '} ${t}`); };
const srv = http.createServer((q, r) => { const u = new URL(q.url, 'http://x').pathname, f = path.join(R, u === '/' ? 'index.html' : u); let b; try { b = fs.readFileSync(f); } catch (e) { r.writeHead(404); return r.end(); }
  if (v2 && u === '/sw.js') b = String(b).replace(/VERSION = '[^']*'/, "VERSION = 'nouvelle'"); if (v2 && u === '/') b = String(b).replace('<body', '<body data-v2="1"');
  r.writeHead(200, { 'content-type': T[path.extname(f).slice(1)] || 'application/octet-stream', 'cache-control': 'no-cache' }); r.end(b); }).listen(8790);
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 360, height: 648 }, isMobile: true, hasTouch: true, locale: 'fr-FR' }), p = await c.newPage(), nv = () => p.evaluate(() => document.body.dataset.v2 === '1').catch(() => null);
  await p.addInitScript(() => localStorage.setItem('cplie-entree', '1')); const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses/caf.json')));
  await p.goto('http://localhost:8790/?app'); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(1500); await p.reload(); await p.waitForTimeout(1500);
  await p.touchscreen.tap(180, 60); await p.evaluate(x => { S.real = { pages: [], lang: 'fr', data: x }; go('reel', 1); }, d); await p.waitForTimeout(500);
  v2 = true; await p.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await p.waitForTimeout(6000);
  ok(await p.evaluate(() => MAJ), 'la nouvelle version est téléchargée'); ok(await nv() === false && await p.evaluate(() => S.screen) === 'reel', 'le résultat affiché n\'est pas coupé');
  await p.touchscreen.tap(180, 60); await p.evaluate(() => { S.stack = []; go('accueil', -1); }); await p.waitForTimeout(1200); ok(await nv() === false, 'pas de coupure juste après un geste');
  await p.waitForTimeout(5000); ok(await nv() === true, 'au calme sur l\'accueil : la nouvelle version est là'); ok(await p.evaluate(() => S.screen) === 'accueil', 'et on est toujours sur l\'accueil');
  let n = 0; p.on('load', () => n++); await p.waitForTimeout(6000); ok(n === 0, 'elle ne se recharge pas en boucle');
  await b.close(); srv.close(); console.log(ko ? `${ko} défaut(s)` : 'Tout est bon'); process.exit(ko ? 1 : 0);
})();
