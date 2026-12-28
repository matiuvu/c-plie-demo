const {chromium} = require('playwright'), fs = require('fs');
const L = {voiture: ['car-profile'], saisie: ['gavel'], logement: ['house-line'], facture: ['receipt'], impots: ['coins'], camera: ['camera'], message: ['chat-circle-text'], papiers: ['folder-simple'], calendrier: ['calendar-dots']};
(async () => {
  const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const p = await b.newPage({viewport: {width: 300, height: 300}});
  p.on('pageerror', e => console.log('ERREUR', e.message));
  p.on('console', m => m.type() === 'error' && console.log(m.text()));
  await p.goto('http://127.0.0.1:8799/ico.html');
  await p.waitForFunction(() => window.pret, null, {timeout: 15000});
  for (const [n, [g]] of Object.entries(L)) {
    const u = await p.evaluate(([g]) => icone(g, 0xe9e6f5), [g]);
    fs.writeFileSync(__dirname + '/ico-' + n + '.png', Buffer.from(u.split(',')[1], 'base64'));
  }
  await b.close();
})();
