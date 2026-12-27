/* Dit QUI occupe la page : les moments où elle reste bloquée, et les fonctions responsables. À lancer quand vitesse.js montre un chiffre plus haut qu'avant.
     node bloque.js                                première visite, 4G lente
     node bloque.js "startDemoReal('saisie')"      un geste : du code lancé dans l'appli déjà ouverte, avec des courriers
     --avant <dossier>    la même chose sur une autre version (un dossier qui contient index.html), pour comparer
   Même téléphone simulé que vitesse.js (six fois plus lent que ce serveur) : jamais pendant une autre mesure, des essais ou une construction. */
const { RACINE, chromium, serveur, telephone } = require('../../cplie-photos/scripts/base.js'), { memoire } = require('../../cplie-photos/scripts/courriers.js');
const A = process.argv.slice(2), i = A.indexOf('--avant'), DIR = i < 0 ? [RACINE] : [A.splice(i, 2)[1], RACINE], GESTE = A[0];
(async () => { const b = await chromium.launch();
  for (const dir of DIR) { const sv = await serveur(dir), p = await telephone(b, { taille: [360, 648], theme: 'sombre', memoire: GESTE ? memoire : {} }), d = await p.context().newCDPSession(p), T = GESTE ? 3000 : 5200;
    await p.addInitScript(() => { window.__b = []; new PerformanceObserver(l => l.getEntries().forEach(e => __b.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ type: 'longtask', buffered: true }); });
    if (GESTE) { await p.goto(sv.url + '?app'); await p.waitForSelector('.tabbar'); await p.waitForTimeout(1500); }
    else { await d.send('Network.enable'); await d.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 }); }
    await d.send('Emulation.setCPUThrottlingRate', { rate: 6 }); await d.send('Profiler.enable'); await d.send('Profiler.setSamplingInterval', { interval: 200 }); await d.send('Profiler.start'); let t0 = 0;
    if (GESTE) { t0 = await p.evaluate(g => { const t = performance.now(); (0, eval)(g); return t; }, GESTE); } else await p.goto(sv.url, { waitUntil: 'commit' });
    await p.waitForTimeout(T); const { profile: P } = await d.send('Profiler.stop'), L = (await p.evaluate(() => __b)).filter(x => x[0] >= t0 - 60).map(x => [Math.round(x[0] - t0), x[1]]);
    console.log(`\n${dir === RACINE ? 'MAINTENANT' : 'AVANT'} · ${GESTE || 'première visite'} · bloqué ${L.reduce((s, x) => s + x[1] - 50, 0)} ms en trop\n  à (ms) : ${L.map(x => `${x[0]} pendant ${x[1]}`).join(', ') || 'jamais plus de 50 ms'}`);
    const N = new Map(P.nodes.map(x => [x.id, x])), par = new Map(), S = {}; P.nodes.forEach(x => (x.children || []).forEach(c => par.set(c, x.id)));
    P.samples.forEach((s, k) => { const c = []; for (let q = s; q && c.length < 4; q = par.get(q)) c.push(N.get(q).callFrame.functionName || '…'); if (/^\((idle|program|garbage)|^(evaluate|safeJson|jsonValue|serialize|innerSerialize|UtilityScript)/.test(c[0])) return; const n = c.filter(x => x !== '(root)').join(' ← '); S[n] = (S[n] || 0) + (P.timeDeltas[k] || 0) / 1000; });
    console.log(Object.entries(S).sort((x, y) => y[1] - x[1]).slice(0, 10).map(([n, t]) => `  ${String(Math.round(t)).padStart(5)} ms  ${n}`).join('\n')); await p.context().close(); sv.ferme(); }
  await b.close(); })();
