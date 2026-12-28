/* Photographie n'importe quel écran comme sur le téléphone du fondateur, sans IA et sans réseau, et signale ce qu'une machine sait voir.
     node photo.js <dossier> '<scène ou liste de scènes, en JSON>'      ou      node photo.js <dossier> scenes.json
   Mode d'emploi des scènes : SKILL.md, à côté. */
const fs = require('fs'), path = require('path'), { chromium, serveur, telephone, courrier, controle } = require('./base.js');
const [,, DIR, J = '{}'] = process.argv; if (!DIR) { console.log('node photo.js <dossier> \'{"nom":"accueil"}\''); process.exit(1); } fs.mkdirSync(DIR, { recursive: true });
const L = [].concat(JSON.parse(fs.existsSync(J) ? fs.readFileSync(J) : J)), PHOTOS = []; let ko = 0;
/* Une page plus haute que l'écran : ses morceaux côte à côte, chacun de la hauteur du téléphone, pour rester lisible */
async function colonnes(b, f, v, h) {
  const n = Math.ceil(h / v.height), p = await b.newPage({ viewport: { width: n * (v.width + 12) + 12, height: v.height + 24 }, deviceScaleFactor: 1.5 }), u = 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  await p.setContent(`<style>*{margin:0}body{display:flex;gap:12px;padding:12px;background:#777}i{flex:none;width:${v.width}px;height:${v.height}px;background:url(${u}) 0 0/${v.width}px auto no-repeat}</style>${Array.from({ length: n }, (_, k) => `<i style="background-position:0 ${-k * v.height}px"></i>`).join('')}`);
  await p.waitForTimeout(200); await p.screenshot({ path: f }); await p.close();
}
/* Une scène, une taille, un thème */
async function joue(b, url, s, taille, theme) {
  const p = await telephone(b, { taille: taille.split('x').map(Number), theme, z: s.z, calme: s.calme, memoire: { ...(s.grand ? { 'cplie-big': '1' } : {}), ...(s.courriers ? require('./courriers.js').memoire : {}), ...s.memoire } }), suite = [s.tailles && s.tailles.length > 1 ? taille : '', s.themes && s.themes.length > 1 ? theme : ''].filter(Boolean).join('-'); let n = 0, prise = false;
  const ou = q => q.startsWith('=') ? p.getByText(q.slice(1), { exact: false }).filter({ visible: true }).first() : p.locator(q).filter({ visible: true }).first();
  const photo = async (nom, page) => { const f = path.join(DIR, [s.nom || 'photo', nom || (n ? String(n + 1) : ''), suite].filter(Boolean).join('-') + '.png'); n++; prise = true; const v = p.viewportSize(), h = page ? await p.evaluate(() => { const s = [...document.querySelectorAll('.scroll,.sheet-card,.pw-s')].filter(e => e.offsetWidth && e.scrollHeight > e.clientHeight + 4).pop(); return s ? innerHeight - s.clientHeight + s.scrollHeight : innerHeight; }) : 0;
    if (h > v.height) { await p.setViewportSize({ width: v.width, height: Math.ceil(h) }); await p.waitForTimeout(1500); } // toute la hauteur : l'écran s'allonge, puis l'image est coupée en colonnes
    const im = await p.screenshot({ path: f }), m = [...await controle(p, im), ...new Set(p.erreurs.splice(0))]; ko += m.length; if (h > v.height) { await p.setViewportSize(v); await colonnes(b, f, v, Math.ceil(h)); } PHOTOS.push({ f, t: path.basename(f, '.png'), m, l: h > v.height }); };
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
  const COURTES = PHOTOS.filter(x => !x.l); if (COURTES.length > 1) { const p = await b.newPage({ viewport: { width: 200, height: 200 }, deviceScaleFactor: 1 }), H = COURTES.length > 5 ? 760 : 1000, img = f => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
    await p.setContent(`<style>*{margin:0}body{display:inline-flex;gap:14px;padding:12px;background:#777;font:600 17px/26px sans-serif}figure{color:#fff}img{display:block;height:${H}px}</style>${COURTES.map(x => `<figure>${x.t}<img src="${img(x.f)}"></figure>`).join('')}`); await p.waitForFunction(() => [...document.images].every(i => i.complete)); await p.locator('body').screenshot({ path: path.join(DIR, 'planche.png') }); }
  for (const x of PHOTOS) console.log(x.f + (x.m.length ? '\n   ' + x.m.join('\n   ') : '  · rien à signaler')); if (COURTES.length > 1) console.log('Tout ensemble : ' + path.join(DIR, 'planche.png'));
  await b.close(); sv.ferme(); process.exitCode = ko ? 1 : 0;
})();
