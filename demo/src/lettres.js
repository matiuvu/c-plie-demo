// Rend les 5 courriers fictifs à plat (PNG, sans les dates) et mesure les zones [data-z] et les dates [data-d].
// node demo/src/lettres.js <dossier> → <nom>.png + mesures.json (unité : px CSS d'une page A4 de 794 × 1123)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => {
  const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch(), R = {};
  await Promise.all(['saisie', 'recouv', 'caf', 'amende', 'impots'].map(async n => {
    const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2.6 });
    await p.goto('file://' + path.join(__dirname, n + '.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${out}/${n}-dates.png` });
    R[n] = await p.evaluate(() => { const r = e => { const q = e.getBoundingClientRect(); return [q.left, q.top, q.width, q.height].map(v => +v.toFixed(2)); };
      return { z: Object.fromEntries([...document.querySelectorAll('[data-z]')].map(e => [e.dataset.z, r(e)])), d: [...document.querySelectorAll('[data-d]')].map(e => { const c = getComputedStyle(e), k = document.createElement('i'); k.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; e.prepend(k); const base = k.getBoundingClientRect().bottom; k.remove(); const q = r(e); return { k: e.dataset.d, x: q[0], y: +base.toFixed(2), w: q[2], s: parseFloat(c.fontSize), b: +c.fontWeight >= 600 ? 1 : 0, c: c.color, a: c.textAlign, f: /Mono/.test(c.fontFamily) ? 'mono' : '' }; }) }; });
    await p.evaluate(() => document.body.classList.add('vide')); await p.screenshot({ path: `${out}/${n}.png` }); await p.close();
  })); fs.writeFileSync(out + '/mesures.json', JSON.stringify(R, null, 1)); await b.close(); console.log('ok', Object.keys(R).join(' '));
})();
