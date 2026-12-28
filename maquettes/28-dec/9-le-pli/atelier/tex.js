/* les papiers : la lettre recue (encre plus dense), la reponse, la feuille du resultat */
const {chromium} = require('playwright'), fs = require('fs');
const src = fs.readFileSync(__dirname + '/../of/prototype/src/js/55-exemples.js', 'utf8');
const l = src.split('\n').slice(35, 37).join('\n');
const M = new Function(l + ';return DEMO_SAISIE_SOL.message')();
fs.writeFileSync(__dirname + '/msg.json', JSON.stringify(M, null, 1));
const f64 = fs.readFileSync(__dirname + '/Inter.ttf').toString('base64');
const css = `@font-face{font-family:I;src:url(data:font/ttf;base64,${f64});font-weight:100 900}*{margin:0;box-sizing:border-box}body{font-family:I;color:#17131F;background:#FCFBF9;-webkit-font-smoothing:antialiased}`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1000, height: 1414}, deviceScaleFactor: 1.6});
  const cor = M.corps.split('\n\n').map(x => `<p>${x.replace(/\n/g, '<br>')}</p>`).join('');
  await p.setContent(`<style>${css}body{padding:92px 96px;font-size:21.5px;line-height:33px}p{margin-top:20px}.a{line-height:30px}.d{margin:34px 0 0 520px;line-height:30px}.o{font-weight:650;margin-top:44px;font-size:23px}</style>
  <div class="a"><b style="font-weight:650">Inès Moreau</b><br>8 allée des Tilleuls<br>31000 Toulouse</div><div class="d"><b style="font-weight:650">Cabinet Varenne</b><br>41 avenue des Platanes<br>75012 Paris</div><div class="o">${M.objet}</div>${cor}`);
  console.log(await p.evaluate(() => document.body.scrollHeight));
  await p.screenshot({path: __dirname + '/reponse.png'});
  await p.setViewportSize({width: 1000, height: 2157});
  await p.setContent(`<style>${css}div{position:absolute;left:62px;right:62px;top:1126px;font-size:41px;line-height:62px;font-weight:450;letter-spacing:-.01em}</style><div>Madame, Monsieur,<br>Je conteste la somme que<br>vous me réclamez…</div>`);
  await p.screenshot({path: __dirname + '/feuille.png'});
  await b.close();
})();
