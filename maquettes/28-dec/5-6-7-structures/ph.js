const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 2340, height: 800}, deviceScaleFactor: 2});
  await p.goto('file://' + __dirname + '/mq.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  for (const n of ['p1', 'p2', 's1', 's2', 'h1', 'h2']) await (await p.$('#' + n)).screenshot({path: n + '.png'});
  await b.close();
})();
