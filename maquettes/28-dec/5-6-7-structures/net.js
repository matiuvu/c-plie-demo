const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 900, height: 1300}, deviceScaleFactor: 3});
  for (const n of ['saisie', 'amende']) {
    await p.goto('file:///tmp/claude-0/s/058074136069/scratchpad/of/demo/src/' + n + '.html');
    await p.waitForTimeout(400);
    await p.screenshot({path: n + '-3.png', clip: {x: 0, y: 0, width: 794, height: 1123}});
  }
  await b.close();
})();
