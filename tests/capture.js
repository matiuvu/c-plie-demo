// Une capture défilante d'un e-mail INVENTÉ (1080 px de large, très haute) : l'appli doit la couper en pages lisibles, jamais au milieu d'une ligne ou d'une image,
// et laisser une photo ordinaire comme elle est. Rien n'est envoyé à l'IA : on s'arrête à l'écran photo.
// python3 -m http.server 8765, puis : node tests/capture.js <dossier des captures> [adresse]
require('./sans-ia.js');
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const out = process.argv[2] || '/tmp/capture', U = process.argv[3] || 'http://localhost:8765/'; fs.mkdirSync(out, { recursive: true });
let ko = 0; const ok = (quoi, bon, plus = '') => { if (!bon) ko++; console.log(bon ? 'OK' : 'KO', quoi, plus); };
const mail = (fond, encre) => `<!doctype html><meta charset="utf-8"><body style="margin:0;background:${fond};color:${encre};font:15px/23px Arial,sans-serif"><h2 style="margin:0;padding:60px 16px 12px">Votre forfait évolue</h2>
  <div style="background:#0b7a75;color:#fff;padding:50px 20px;font-size:26px">Lumio Télécom</div><div style="padding:16px">${[1, 2, 3, 4, 5].map(i => `<h3>Partie ${i}</h3><p>Bonjour Inès Moreau, à compter du 1er février 2027, le prix de votre forfait Fibre Zen passe de 19,99 € à 24,99 € par mois. Cette modification s'applique automatiquement, sans action de votre part.</p>
  <div style="height:200px;border-radius:12px;background:linear-gradient(120deg,#ff8f5a,#7a2b8f)"></div><p>Vous pouvez résilier sans frais dans les quatre mois. Référence LT-4471-208-93. Document fictif, créé pour un essai.</p>`).join('')}</div>`;
(async () => {
  const b = await chromium.launch(), img = {};
  for (const [n, f, e] of [['clair', '#fff', '#222'], ['sombre', '#111316', '#e6e6ea']]) {
    const p = await (await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 3 })).newPage(); await p.setContent(mail(f, e));
    img[n] = await p.screenshot({ type: 'jpeg', quality: 92, fullPage: true }); if (n === 'clair') img.photo = await p.screenshot({ type: 'jpeg', quality: 92, clip: { x: 0, y: 0, width: 360, height: 480 } }); await p.close();
  }
  const c = await b.newContext({ viewport: { width: 360, height: 648 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'fr-FR', colorScheme: 'dark' }), p = await c.newPage();
  await p.addInitScript(() => localStorage.setItem('cplie-entree', '1')); await p.goto(U + '?app'); await p.waitForTimeout(600);
  const importe = (n, nom) => p.evaluate(async ([b64, nom]) => { // la vraie porte d'entrée des images : addFiles
    S.pages.length = 0; await addFiles([new File([Uint8Array.from(atob(b64), x => x.charCodeAt(0))], nom, { type: 'image/jpeg' })]);
    return Promise.all(S.pages.map(async pg => { const m = await createImageBitmap(pg.blob), W = m.width, H = m.height, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(m, 0, 0);
      const vide = y => { const d = g.getImageData(0, y, W, 1).data; let k = 0; for (let i = 4; i < d.length; i += 4) if (Math.abs(d[i] - d[i - 4]) > 40) k++; return k < 3 && Math.abs(d[(W * .2 | 0) * 4] - d[(W * .8 | 0) * 4]) < 12; }; // ni lettre ni image sur cette ligne de pixels : le fond, et rien d'autre
      return { W, H, droit: !!pg.quad, haut: vide(1), bas: vide(H - 2), url: cv.toDataURL('image/jpeg', .8) }; }));
  }, [img[n].toString('base64'), nom]);
  for (const n of ['clair', 'sombre']) {
    const P = await importe(n, 'Screenshot_20261225_140812_Gmail.jpg'); P.forEach((x, i) => fs.writeFileSync(path.join(out, `${n}-${i + 1}.jpg`), Buffer.from(x.url.split(',')[1], 'base64')));
    ok(`mail ${n} : coupé en pages`, P.length > 1 && P.every(x => x.W === 900 && x.H < 2250 && x.droit), P.map(x => `${x.W}×${x.H}`).join(' '));
    ok(`mail ${n} : ni ligne ni image coupée en deux`, P.every((x, i) => (!i || x.haut) && (i === P.length - 1 || x.bas)));
  }
  const F = await importe('photo', '20261225_140900.jpg'); ok('photo ordinaire : une page, coins cherchés', F.length === 1 && !F[0].droit, `${F[0].W}×${F[0].H}`);
  await b.close(); console.log(ko ? `${ko} à revoir` : 'aucun défaut'); process.exit(ko ? 1 : 0);
})();
