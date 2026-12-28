const {chromium} = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage({viewport: {width: 360, height: 648}, deviceScaleFactor: 2, isMobile: true, hasTouch: true});
  await p.goto('file://' + __dirname + '/page/index.html'); const t0 = Date.now(); for (const t of [500, 1000, 1700]) { await p.waitForTimeout(Math.max(0, t - (Date.now() - t0))); await p.screenshot({path: `${__dirname}/../ph/f-${t}.png`}); }
  await p.waitForTimeout(3500); await p.evaluate(() => { document.querySelector('.df').scrollTop = 9999; }); await p.waitForTimeout(300); await p.tap('.ex'); await p.waitForTimeout(450); await p.screenshot({path: `${__dirname}/../ph/f-bas.png`});
  await p.evaluate(() => { document.querySelector('.df').scrollTop = 300; }); await p.waitForTimeout(2200); await p.screenshot({path: `${__dirname}/../ph/f-mil.png`}); await b.close(); })();
