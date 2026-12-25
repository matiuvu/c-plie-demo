/* L'attente pendant l'analyse : un faux moteur répond au même rythme que le vrai (l'IA réfléchit d'abord, la recopie arrive avant l'analyse).
   Vérifie que les premières trouvailles s'animent pendant la réflexion, et mesure le temps jusqu'au résultat.
     node tests/attente.js <dossier des captures> [adresse] [cas,cas]   */
require('./sans-ia.js');
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [,, DIR = '/tmp/attente', ADR = 'http://localhost:8765/', QUI = ''] = process.argv; fs.mkdirSync(DIR, { recursive: true });
const lis = n => JSON.parse(fs.readFileSync(path.join(__dirname, 'reponses', n + '.json')));
const SMS = `<meta name=viewport content="width=device-width"><body style="margin:0;background:#0f1013;font:15px/24px Roboto,Arial;color:#e6e6ea"><div style="height:330px"></div><p style="text-align:center;font-size:12px">dimanche 8 nov. • 06:31</p><div style="margin:12px;padding:14px;width:250px;border-radius:18px;background:#202127"><span>Lumio Télécom</span> : ta facture de <span>24,99 EUR</span> est disponible. Prélèvement le 1er février. Détails dans ton espace client.</div><p style="margin:26px 30px">Impossible de répondre à ce numéro</p>`;
const CAS = { // nom : [réflexion, fin de la recopie, fin de l'analyse] en secondes ; « sms » = mesuré sur un vrai SMS le 25 déc. 2026
  sms: [12.5, 5, 18.9], caf: [8, 13, 17] };
let ko = 0; const ok = (v, t) => { if (!v) ko++; console.log(`  ${v ? 'bon ' : '!!  '} ${t}`); };
(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(CAS).filter(c => !QUI || QUI.split(',').includes(c[0])).flatMap(([n, T]) => [0, 1].map(async neuf => {
    const c = await b.newContext({ viewport: { width: 360, height: 648 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block', locale: 'fr-FR', colorScheme: 'dark' }), p = await c.newPage(), nom = `${n}${neuf ? ' (moteur au fil de l\'eau)' : ' (moteur actuel)'}`;
    p.on('pageerror', e => /gis is|sessionStorage/.test(e.message) || ok(0, `${nom} : ${e.message}`));
    let img, pos; if (n === 'sms') { const q = await c.newPage(); await q.setContent(SMS); pos = await q.evaluate(() => [...document.querySelectorAll('span')].map(e => { const r = e.getClientRects()[0]; return { x1: r.left / 3.6, y1: r.top / 6.48, x2: r.right / 3.6, y2: r.bottom / 6.48 }; })); img = (await q.screenshot()).toString('base64'); await q.close(); } else img = fs.readFileSync(path.join(__dirname, '../demo', n + '.webp')).toString('base64');
    const d = lis(n), B = {}, A = {}; const zp = (d.zones || []).filter(z => z.quoi !== 'danger').map(z => ({ quoi: z.quoi, page: 1, texte: z.texte || { organisme: d.organisme, montant: d.montant }[z.quoi] || z.quoi, x1: z.x - 6, y1: z.y - 1, x2: z.x + 6, y2: z.y + 1 }));
    if (n === 'sms') { zp.length = 0; zp.push({ quoi: 'organisme', page: 1, texte: 'Lumio Télécom', ...pos[0] }, { quoi: 'montant', page: 1, texte: '24,99 EUR', ...pos[1] }); }
    B.references = d.references || []; B.zones = zp; B.date_courrier = d.date_courrier || null; B.extraits = d.extraits || [];
    const AV = ['courrier', 'forme', 'arnaque', 'organisme', 'type', 'titre', 'en_clair', 'sens', 'montant', 'date_limite', 'date_note', 'urgence', 'a_verifier']; AV.forEach(k => { A[k] = d[k] ?? null; }); A.danger_zones = []; A.dates_cles = d.dates_cles || []; Object.keys(d).forEach(k => { if (!(k in A) && !(k in B)) A[k] = d[k]; });
    await p.addInitScript(([a, b, T, neuf]) => { localStorage.setItem('cplie-entree', '1'); const vrai = window.fetch;
      window.fetch = (u, o) => { if (!String(u).startsWith('https://c-plie.c-plie.workers.dev')) return vrai(u, o); if (new URL(u).pathname !== '/') return Promise.resolve(new Response('{}', { status: 503 }));
        const t0 = performance.now(), e = new TextEncoder(); let i = 0, j = 0; window.T0 = t0;
        return Promise.resolve(new Response(new ReadableStream({ start(k) { const h = setInterval(() => { const s = (performance.now() - t0) / 1000;
          const ni = Math.floor(Math.max(0, Math.min(1, (s - T[0]) / (T[2] - T[0]))) * a.length); 
          if (neuf) { const nj = Math.floor(Math.max(0, Math.min(1, (s - 2.5) / (T[1] - 2.5))) * b.length); if (nj > j) { k.enqueue(e.encode('\u0001' + b.slice(j, nj) + '\u0002')); j = nj; } } else if (s >= T[1] && !j) { j = 1; k.enqueue(e.encode('\u0001' + b + '\u0002')); }
          if (ni > i) { k.enqueue(e.encode(a.slice(i, ni))); i = ni; } if (i >= a.length && j) { clearInterval(h); k.close(); } }, 100); } }), { headers: { 'content-type': 'text/plain' } })); }; }, [JSON.stringify(A), JSON.stringify(B), T, neuf]);
    await p.goto(ADR + '?app'); await p.waitForTimeout(500);
    await p.evaluate(async ([i, cap]) => { const bl = await (await fetch('data:image/' + (cap ? 'png' : 'webp') + ';base64,' + i)).blob(), P = await feuilles(new File([bl], cap ? 'Screenshot_1.png' : 'x.webp', { type: bl.type })); S.real = { pages: P.map(pageDe), lang: 'fr', data: null }; go('lecture', 1); runReal(); }, [img, n === 'sms']);
    const vu = {}; let k = 0;
    for (;;) { const e = await p.evaluate(() => ({ s: (performance.now() - (window.T0 || performance.now())) / 1000, r: S.screen === 'reel', hl: document.querySelectorAll('.rx-hl').length, sc: !!document.querySelector('.rx-page.scan'), t: (document.querySelector('.an-status') || {}).textContent }));
      if (e.sc && !vu.scan) { vu.scan = e.s; } if (e.sc && k < 2 && e.s > (k ? 9 : vu.scan + .9)) await p.screenshot({ path: path.join(DIR, `${n}-${neuf}-attente${k++}.png`) });
      if (e.hl && !vu.hl) { vu.hl = e.s; await p.waitForTimeout(300); await p.screenshot({ path: path.join(DIR, `${n}-${neuf}-trouve.png`) }); }
      if (e.r) { vu.fin = e.s; break; } if (e.s > 45) { ok(0, nom + ' : le résultat n\'arrive pas'); break; } await p.waitForTimeout(60); }
    ok(vu.scan, `${nom} : la ligne de scan passe dès ${vu.scan && vu.scan.toFixed(1)} s`); ok(vu.hl < T[0] + 1 || T[1] > T[0], `${nom} : 1re trouvaille à ${vu.hl && vu.hl.toFixed(1)} s`); ok(vu.fin, `${nom} : résultat à ${vu.fin && vu.fin.toFixed(1)} s (le moteur finit à ${T[2]} s)`); await c.close();
  })));
  await b.close(); console.log(ko ? `${ko} défaut(s)` : 'Tout est bon'); process.exit(ko ? 1 : 0);
})();
