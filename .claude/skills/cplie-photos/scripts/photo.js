/* Photographie n'importe quel écran comme sur le téléphone du fondateur, sans IA et sans réseau, et signale ce qu'une machine sait voir.
     node photo.js <dossier> '<scène ou liste de scènes, en JSON>'      ou      node photo.js <dossier> scenes.json
   Mode d'emploi des scènes : SKILL.md, à côté. */
const fs = require('fs'), path = require('path'), { chromium, serveur, telephone, courrier, controle } = require('./base.js');
const [,, DIR, J = '{}'] = process.argv; if (!DIR) { console.log('node photo.js <dossier> \'{"nom":"accueil"}\''); process.exit(1); } fs.mkdirSync(DIR, { recursive: true });
const L = [].concat(JSON.parse(fs.existsSync(J) ? fs.readFileSync(J) : J)), PHOTOS = []; let ko = 0;
/* Une scène, une taille, un thème */
async function joue(b, url, s, taille, theme) {
  const p = await telephone(b, { taille: taille.split('x').map(Number), theme, z: s.z, calme: s.calme, memoire: { ...(s.grand ? { 'cplie-big': '1' } : {}), ...(s.courriers ? require('./courriers.js').memoire : {}), ...s.memoire } }), suite = [s.tailles && s.tailles.length > 1 ? taille : '', s.themes && s.themes.length > 1 ? theme : ''].filter(Boolean).join('-'); let n = 0, prise = false;
  const ou = q => q.startsWith('=') ? p.getByText(q.slice(1), { exact: false }).filter({ visible: true }).first() : p.locator(q).filter({ visible: true }).first();
  const photo = async (nom, page) => { const f = path.join(DIR, [s.nom || 'photo', nom || (n ? String(n + 1) : ''), suite].filter(Boolean).join('-') + '.png'); n++; prise = true; const im = await p.screenshot({ path: f, fullPage: page }), m = [...await controle(p, page ? null : im), ...new Set(p.erreurs.splice(0))]; ko += m.length; PHOTOS.push({ f, t: path.basename(f, '.png'), m }); };
  try {
    await p.goto(url + (s.page ?? '?app')); await p.waitForTimeout(s.arrivee ?? 700); if (s.js) await p.evaluate(s.js); if (s.reponse) { await courrier(p, s.reponse, { lang: s.lang, compte: s.compte, plus: s.plus, etape: s.etape }); await p.waitForTimeout(900); }
    for (const x of s.fais || []) { const [, v, a = ''] = x.match(/^(\S+)\s*([\s\S]*)$/);
      if (v === 'touche') await ou(a).tap({ timeout: 4000 }); else if (v === 'attends') await p.waitForTimeout(+a); else if (v === 'js') await p.evaluate(a); else if (v === 'va') await p.evaluate(e => go(e, 1), a);
      else if (v === 'vois') await ou(a).evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'instant' })); else if (v === 'photo') await photo(a); else if (v === 'page') await photo(a, true); else if (v === 'ecris') { const [q, ...t] = a.split(' | '); await ou(q).fill(t.join(' | ')); }
      else throw new Error('geste inconnu : ' + v); if (/^(touche|va|vois)$/.test(v)) await p.waitForTimeout(s.pause ?? 650); }
    if (!prise) await photo('');
  } catch (e) { ko++; await photo('arret').catch(() => {}); console.log(`!! ${s.nom || 'photo'} ${taille} ${theme} : ${e.message.split('\n')[0].slice(0, 220)}`); }
  await p.context().close();
}
(async () => {
  const sv = await serveur(), b = await chromium.launch(), F = L.flatMap(s => (s.tailles || ['360x648']).flatMap(t => (s.themes || ['sombre']).map(h => () => joue(b, sv.url, s, t, h))));
  await Promise.all([0, 1, 2, 3].map(async () => { while (F.length) await F.shift()(); }));
  /* Une seule image à regarder : toutes les photos côte à côte, avec leur nom */
  const rang = f => L.findIndex(s => path.basename(f).startsWith((s.nom || 'photo') + '-') || path.basename(f, '.png') === (s.nom || 'photo')); PHOTOS.sort((x, y) => rang(x.f) - rang(y.f) || x.f.localeCompare(y.f, 'fr', { numeric: true }));
  if (PHOTOS.length > 1) { const p = await b.newPage({ viewport: { width: 200, height: 200 }, deviceScaleFactor: 1 }), H = PHOTOS.length > 5 ? 760 : 1000, img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
    await p.setContent(`<style>*{margin:0}body{display:inline-flex;gap:14px;padding:12px;background:#777;font:600 17px/26px sans-serif}figure{color:#fff}img{display:block;height:${H}px}</style>${PHOTOS.map(x => `<figure>${x.t}<img src="${img(x.f)}"></figure>`).join('')}`); await p.waitForFunction(() => [...document.images].every(i => i.complete)); await p.locator('body').screenshot({ path: path.join(DIR, 'planche.png') }); }
  for (const x of PHOTOS) console.log(x.f + (x.m.length ? '\n   ' + x.m.join('\n   ') : '  · rien à signaler')); if (PHOTOS.length > 1) console.log('Tout ensemble : ' + path.join(DIR, 'planche.png'));
  await b.close(); sv.ferme(); process.exitCode = ko ? 1 : 0;
})();
