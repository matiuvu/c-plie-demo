/* Mesure la régularité du dessin, écran par écran : tailles de texte, arrondis, espaces entre les blocs, marges. Une grande appli en utilise peu, toujours les mêmes.
     node style.js [écran…]      sans rien : tous les écrans principaux. Les dessins (lettres, cartes, films) ne comptent pas. */
const { chromium, serveur, telephone, courrier } = require('../../cplie-photos/scripts/base.js'), { memoire } = require('../../cplie-photos/scripts/courriers.js');
const E = { accueil: [], afaire: ['calendrier'], papiers: ['historique'], profil: ['profil'], fiche: ['js', () => document.querySelector('[data-dos]').click()], resultat: ['r', 'saisie'], questions: ['r', 'saisie', 'question'], solution: ['r', 'mail', 'solution'], verif: ['verif'], garder: ['garder'] };
const Q = process.argv.slice(2), N = Object.keys(E).filter(n => !Q.length || Q.includes(n));
const mesure = () => { // seulement ce qui se voit, hors dessins
  const L = document.querySelectorAll('#app>.screen'), R = L[L.length - 1], T = {}, A = {}, G = {}, M = {}, plus = (o, k) => { o[k] = (o[k] || 0) + 1; }, DESSIN = 'svg,.scn-l,.a4,.pp,.ca,.aw-stage,.md-e,[class^=rx-],[aria-hidden=true],.tabbar', W = innerWidth;
  const t = document.createTreeWalker(R, NodeFilter.SHOW_TEXT), vu = new Set(); for (let n; (n = t.nextNode());) { const e = n.parentElement; if (!n.textContent.trim() || vu.has(e) || e.closest(DESSIN) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; vu.add(e); const s = getComputedStyle(e); plus(T, `${parseFloat(s.fontSize)}/${s.fontWeight}${/^"?Texte/i.test(s.fontFamily) ? '' : ' ' + s.fontFamily.split(',')[0]}`); }
  for (const e of R.querySelectorAll('*')) { if (e.closest(DESSIN) || !e.checkVisibility()) continue; const s = getComputedStyle(e), r = e.getBoundingClientRect(); if (r.width > 120 && r.height > 36 && (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.backgroundImage !== 'none')) { plus(A, Math.round(parseFloat(s.borderTopLeftRadius))); if (r.left > 0 && r.left < 40) plus(M, Math.round(r.left)); }
    if (r.width > W * .7 && e.nextElementSibling && e.nextElementSibling.checkVisibility()) { const g = Math.round(e.nextElementSibling.getBoundingClientRect().top - r.bottom); if (g > 0 && g < 60) plus(G, g); } }
  return { T, A, G, M }; };
(async () => {
  const sv = await serveur(), b = await chromium.launch(), TOT = { T: {}, A: {}, G: {}, M: {} }, dit = (o, num) => Object.entries(o).sort((x, y) => num ? parseFloat(x[0]) - parseFloat(y[0]) : y[1] - x[1]).map(([k, n]) => `${k}${n > 1 ? ' ×' + n : ''}`).join('  ');
  const un = async n => { const p = await telephone(b, { memoire }), [x, f, etape] = E[n]; await p.goto(sv.url + '?app'); await p.waitForTimeout(700);
    if (x === 'js') await p.evaluate(f); else if (x === 'r') await courrier(p, f, { etape }); else if (x) await p.evaluate(s => go(s, 1), x); await p.waitForTimeout(1600);
    const m = await p.evaluate(mesure); for (const k in m) for (const v in m[k]) TOT[k][v] = (TOT[k][v] || 0) + m[k][v]; await p.context().close(); return [n, m]; };
  const R = []; for (let i = 0; i < N.length; i += 4) R.push(...await Promise.all(N.slice(i, i + 4).map(un)));
  for (const [n, m] of R) console.log(`${n.padEnd(10)} textes ${Object.keys(m.T).length} : ${dit(m.T, 1)}\n${''.padEnd(10)} arrondis ${dit(m.A, 1)} | entre blocs ${dit(m.G, 1)} | marge ${dit(m.M, 1)}`);
  const tailles = [...new Set(Object.keys(TOT.T).map(k => parseFloat(k)))].sort((a, b) => a - b);
  console.log(`\nEN TOUT   ${tailles.length} tailles de texte : ${tailles.join(' ')}\n          ${Object.keys(TOT.T).length} combinaisons taille/graisse · ${Object.keys(TOT.A).length} arrondis : ${dit(TOT.A, 1)}\n          ${Object.keys(TOT.G).length} espaces entre blocs : ${dit(TOT.G, 1)}\n          marges de côté : ${dit(TOT.M, 1)}`);
  await b.close(); sv.ferme();
})();
