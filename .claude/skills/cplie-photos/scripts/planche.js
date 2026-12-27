/* Une image pour le fondateur : des captures côte à côte, avec un titre et une phrase, lisibles sur un téléphone (1440 px de large).
     node planche.js <sortie.png> '<JSON>'     (ou un fichier .json)
   { "titre": "…", "sous": "…", "col": 2, "cases": [{ "i": "avant.png", "t": "Avant" }, { "i": "apres.png", "t": "Maintenant", "k": "n", "s": "une phrase" }] }
   k "n" : légende menthe, pour ce qui est nouveau. gap, r (arrondi), w (largeur, 720) : facultatifs. Les images : chemin complet, ou à partir du dossier courant. */
const fs = require('fs'), path = require('path'), { RACINE, chromium } = require('./base.js'), [,, O, J] = process.argv; if (!O || !J) { console.log('node planche.js <sortie.png> \'{"titre":"…","cases":[{"i":"photo.png","t":"Avant"}]}\''); process.exit(1); }
const C = JSON.parse(fs.existsSync(J) ? fs.readFileSync(J) : J), b64 = f => fs.readFileSync(f).toString('base64'), police = n => `url(data:font/woff2;base64,${b64(path.join(RACINE, 'assets/fonts', n + '.woff2'))})`, w = C.w || 720;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: w, height: 200 }, deviceScaleFactor: 2 });
  const cases = C.cases.map(x => `<figure class="${x.k || ''}">${x.t ? `<figcaption>${x.t}</figcaption>` : ''}<div class="ph"><img src="data:image/${path.extname(x.i).slice(1).replace('jpg', 'jpeg')};base64,${b64(x.i)}"></div>${x.s ? `<p>${x.s}</p>` : ''}</figure>`).join('');
  await p.setContent(`<meta charset="utf-8"><style>@font-face{font-family:T;src:${police('titre')};font-weight:200 800}@font-face{font-family:F;src:${police('figtree')};font-weight:300 900}
*{margin:0;box-sizing:border-box}body{width:${w}px;padding:44px 32px 40px;font-family:F;color:#F5F2FF;background:radial-gradient(90% 420px at 12% -6%,rgba(110,69,255,.55),transparent),radial-gradient(70% 380px at 100% -4%,rgba(62,240,176,.26),transparent),#0B0718}
h1{font:700 46px/1.06 T;letter-spacing:-.045em;text-wrap:balance}h1+p{margin-top:12px;font-size:23px;line-height:31px;color:#C6BDE6;text-wrap:pretty}
main{display:grid;grid-template-columns:repeat(${C.col || C.cases.length},1fr);gap:${C.gap || 26}px;margin-top:30px;align-items:start}figure{min-width:0}figcaption{margin:0 0 14px 4px;font:700 25px/1.1 F;color:#A79CCB}figure.n figcaption{color:#3EF0B0}
.ph{border-radius:${C.r ?? 30}px;overflow:hidden;box-shadow:0 0 0 1.5px rgba(255,255,255,.14),0 26px 60px -26px #000}.ph img{display:block;width:100%}figure p{margin:14px 4px 0;font-size:20px;line-height:27px;color:#C6BDE6;text-wrap:pretty}</style><h1>${C.titre}</h1>${C.sous ? `<p>${C.sous}</p>` : ''}<main>${cases}</main>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150); fs.mkdirSync(path.dirname(path.resolve(O)), { recursive: true }); await p.screenshot({ path: O, fullPage: true }); console.log(O); await b.close();
})();
