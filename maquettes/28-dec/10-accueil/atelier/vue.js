const {chromium} = require('playwright');
(async () => { const [,, pre, ...T] = process.argv, b = await chromium.launch();
  await Promise.all(T.map(async t => { const [w, h] = t.split('x').map(Number), p = await b.newPage({viewport: {width: w, height: h}, deviceScaleFactor: 3, isMobile: true, hasTouch: true}); const er = []; p.on('pageerror', e => er.push(e.message)); p.on('response', r => r.status() > 399 && er.push(r.url()));
    await p.goto('file://' + __dirname + '/page/appli.html'); await p.waitForTimeout(5800); await p.screenshot({path: `${__dirname}/../ph/${pre}-${t}.png`});
    const q = await p.evaluate(() => { const r = s => { const x = document.querySelector(s).getBoundingClientRect(); return [Math.round(x.top), Math.round(x.bottom)]; }; return {un: r('.un'), nav: r('nav'), large: document.querySelector('.df').scrollWidth - document.querySelector('.df').clientWidth, coupe: [...document.querySelectorAll('b,small,h1,h2,h3,p,em')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline').map(e => e.textContent)}; });
    await p.evaluate(() => { document.querySelector('.df').scrollTop = 520; }); await p.waitForTimeout(500); await p.screenshot({path: `${__dirname}/../ph/${pre}-${t}-bas.png`}); console.log(t, JSON.stringify(q), er.join(' ') || 'ok'); }));
  await b.close(); })();
