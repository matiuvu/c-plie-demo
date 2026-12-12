// Rend le courrier fictif à plat (PNG 2x) et mesure les éléments data-z. Appelé par photo.py.
const { chromium } = require('playwright');
(async () => {
  const [html, png, json] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
  const z = await p.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-z]')].map(e => { const r = e.getBoundingClientRect(); return [e.dataset.z, [r.left, r.top, r.width, r.height]]; })));
  require('fs').writeFileSync(json, JSON.stringify(z)); await p.screenshot({ path: png }); await b.close();
})();
