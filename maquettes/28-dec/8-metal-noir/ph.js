const {chromium} = require('playwright');
(async () => {
  const [, , w = 360, h = 648, n = 'A', d = 2] = process.argv;
  const b = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const c = await b.newContext({viewport: {width: +w, height: +h}, deviceScaleFactor: +d, isMobile: true, hasTouch: true}), p = await c.newPage();
  p.on('pageerror', e => console.log('ERREUR', e.message));
  p.on('console', m => m.type() === 'error' && console.log(m.text()));
  await p.addInitScript(() => { window.NET = 1; });
  const s = k => p.screenshot({path: __dirname + '/' + n + k + '.png'});
  await p.goto('http://127.0.0.1:8799/index.html');
  await p.waitForTimeout(3200);
  await s(1);
  if (n === 'L') { await p.evaluate(() => { document.querySelector('.h').scrollTop = 9999; }); await p.waitForTimeout(900); await s(2); await b.close(); return; }
  await p.tap('#go');
  await p.waitForTimeout(1750);
  await s(2);
  await p.waitForTimeout(5200);
  await s(3);
  await b.close();
})();
