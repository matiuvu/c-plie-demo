/* ---------- Le surligneur ----------
   Une couleur, un sens, partout : lavande, ce qu'on te demande ; rose, attention (une date, une menace) ; menthe, bon pour toi.
   Dans nos phrases ici, sur la vraie lettre plus bas. Rien n'est inventé : tout vient de l'analyse. */
const SU_C = { l: 'sur sur-l', r: 'sur sur-r', m: 'sur sur-m' };
const su = (t, c, i = 0) => `<em class="${SU_C[c]}" style="--d:${i * 260}">${t}</em>`;
const EUR_X = '€\\s?\\d[\\d,.]*\\d|\\d[\\d\\s.]*(?:,\\d{1,2})?\\s?€', JOUR_X = '\\b\\d{1,2}(?:er)?\\s(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)';
/* surligne la première somme et la première date d'une phrase */
const traits = (t, c) => { let a = 0, b = 0, i = 0; return esc(nbsp(t)).replace(new RegExp(`(${EUR_X})|(${JOUR_X})`, 'gi'), (x, e) => { const v = x.replace(/\s/g, '\u00a0'); return e ? (a++ ? x : su(v, c, i++)) : b++ ? x : su(v, 'r', i++); }); };
const orgSujet = o => { const n = orgCourt(o, 26), i = ORG_ART.findIndex(k => k[0].test(n)); return [(["L'", 'La ', 'Les ', 'Le '][i] || '') + (i === 2 ? n.toLowerCase() : n), i === 2]; }; // « L'Urssaf », « La Caf », « Les impôts », « Le Cabinet… »
const finP = t => /[.!?؟。]$/.test(t) ? t : t + '.';
/* La grande phrase : ce qu'on te demande, puis ce que ça change pour toi */
function phraseDe(d, l) {
  const ti = finP(String(d.titre || d.type || 'Ton courrier').trim()), m = sous(d.montant || '').trim(), e = eurDe(d.montant), { G, g } = gainOf(d), c = d.sens === 'recevoir' ? 'm' : 'l';
  if (d.arnaque === true) return l === 'fr' ? `C'est sans doute une arnaque. ${su('Ne paie pas', 'r')}.` : traits(ti, 'r');
  if (l !== 'fr') return traits(ti, c);
  const M = m && su(esc(m).replace(/\s/g, '\u00a0'), c), am = e && d.sens === 'payer' && /amende|contravention|post-?stationnement/i.test(`${d.type} ${d.titre}`), [o, pl] = orgSujet(d.organisme);
  const a = am ? `Tu as une amende de ${M}.` : !e || eurDe(ti) === e || !/^(payer|recevoir)$/.test(d.sens) ? traits(ti, c) : d.sens === 'recevoir' ? `Tu vas recevoir ${M}.` : `${esc(o)} te réclame${pl ? 'nt' : ''} ${M}.`;
  const due = dueOf(d), D = due && new Date(due + 'T12:00:00'), h = hausseOf(d), p = String(G.phrase || '').trim();
  const b = g && Math.abs(g - e) < 1 && d.sens === 'payer' ? `Tu n'as ${G.sur ? '' : 'sans doute '}${su('rien à payer', 'm', 1)}.` // seulement si le gain est toute la somme
    : h && g > e ? `${am ? 'Elle' : 'La somme'} passe à ${su(fmtE(h), 'r', 1)} si tu ne fais rien.`
    : g && /^Tu /.test(p) && p.length < 62 && eurDe(p) === g ? traits(finP(p), 'm')
    : g ? `Tu peux ${{ recupere: 'récupérer', economise: 'économiser' }[G.sens] || 'en éviter'} ${G.sur ? '' : 'jusqu\'à '}${su(fmtE(g), 'm', 1)}.`
    : h ? `${am ? 'Elle' : 'La somme'} passe à ${su(fmtE(h), 'r', 1)} si tu ne fais rien.`
    : D && D >= NOW0() && d.sens === 'payer' && !new RegExp(JOUR_X, 'i').test(ti) ? `Tu peux répondre jusqu'au ${su(jourPlein(D), 'r', 1)}.`
    : d.sens === 'recevoir' && /rien à faire/i.test(String(d.en_clair)) ? 'Tu n\'as rien à faire.' : '';
  return a + (b ? ' ' + b : '');
}

/* ---------- La vraie lettre, surlignée ----------
   En haut de la page d'un courrier : sa photo, redressée et nettoyée comme un scan, posée de biais, avec les traits aux endroits que le scanner a trouvés.
   Une feuille prête = { cv, a, plein, L: [{ k couleur, l, t, w, h en % de la page }] }. Rien ne quitte le téléphone. */
const SU_H = { l: '#CDBBFF', r: '#FFA9C4', m: '#5CF0B4' }, SURS = new Map(); // les trois dernières feuilles préparées
/* La couleur d'un endroit de la lettre. « danger » : les points à vérifier de l'analyse, dans le même ordre. Menthe seulement si ce point dit que c'est bon pour toi (pas à payer, prescrit, une erreur de leur part) ; sinon rose. Qui écrit et la référence : pas de trait */
const SU_X = /menac|\bsaisies?\b|suspen|expuls|coupure|poursui|threat|seiz|amenaz|embarg/i, SU_B = /non dus?\b|pas à (?:toi|les|la|le) |pas (?:à )?payer|charge du cr[ée]ancier|prescri|trop ancien|abusi|ill[ée]gal|erreur|en trop|not owed|not yours|time.barred|unlawful|mistake|no debe|error/i;
const suZ = (z, d) => { const q = z && z.quoi, n = v => (Array.isArray(v) ? v : []).filter(Boolean); return q === 'montant' ? d.sens === 'recevoir' ? 'm' : d.arnaque ? 'r' : 'l' : q === 'date' ? 'r' : q !== 'danger' ? '' : !d.arnaque && (t => t && !SU_X.test(t) && SU_B.test(t))(n(d.a_verifier)[n(d.zones).filter(o => o.quoi === 'danger').indexOf(z)]) ? 'm' : 'r'; };
/* Comme une appli de scan : chaque endroit est ramené au blanc de son papier, l'ombre et la lampe s'en vont. En quatre petits morceaux : l'animation du scanner tourne pendant ce temps */
const souffle = () => new Promise(r => setTimeout(r, 0));
async function scanNet(src, plein) {
  const W = Math.min(1100, src.width), H = Math.round(W * src.height / src.width), c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, W, H); if (plein) return c;
  await souffle(); try {
    const w = 160, h = Math.round(w * H / W), s = document.createElement('canvas'); s.width = w; s.height = h; const x = s.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, w, h); await souffle();
    const P = x.getImageData(0, 0, w, h).data, gw = 40, gh = Math.ceil(h / 4), M = [0, 1, 2].map(() => new Float32Array(gw * gh)); let moy = 0;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j >> 2) * gw + (i >> 2), p = (j * w + i) * 4; for (let q = 0; q < 3; q++) if (P[p + q] > M[q][k]) M[q][k] = P[p + q]; } await souffle();
    const passe = (A, f) => { const o = new Float32Array(A.length); for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { let v = 0, n = 0; for (let b = Math.max(0, j - 2); b <= Math.min(gh - 1, j + 2); b++) for (let a = Math.max(0, i - 2); a <= Math.min(gw - 1, i + 2); a++) { const z = A[b * gw + a]; if (f) { v += z; n++; } else if (z > v) v = z; } o[j * gw + i] = f ? v / n : v; } return o; };
    const B = M.map(A => passe(passe(A, 0), 1)); B[1].forEach(v => { moy += v / B[1].length; }); if (moy < 110) return c;
    const t = document.createElement('canvas'); t.width = gw; t.height = gh; const y = t.getContext('2d'), D = y.createImageData(gw, gh); for (let k = 0; k < gw * gh; k++) { for (let q = 0; q < 3; q++) D.data[k * 4 + q] = 255 * (1 - Math.max(134, Math.min(250, B[q][k])) / 250); D.data[k * 4 + 3] = 255; } y.putImageData(D, 0, 0); await souffle();
    g.globalCompositeOperation = 'color-dodge'; g.drawImage(t, 0, 0, W, H); g.globalCompositeOperation = 'source-over';
  } catch (e) {}
  return c;
}
async function surDe(items, P, d) { // items [{ q, z, box, pg }], P[pg] = une page de rxPage → la feuille prête, ou null
  const B = items.filter(it => it.box && P[it.pg] && suZ(it.z, d)), m = ['montant', 'date', 'danger'].map(q => B.find(it => it.q === q)).find(Boolean), pg = m ? m.pg : 0, p = P[pg]; if (!p || !p.cv) return null;
  return { cv: await scanNet(p.cv, p.plein), a: p.cv.height / p.cv.width, plein: p.plein, L: B.filter(it => it.pg === pg).flatMap(it => { const b = it.box, ex = it.z && it.z.pb, n = ex && it.q === 'danger' && b.h > 4.6 ? 2 : 1, h = b.h / n, e = ex ? -.05 : .2; // un trait par ligne : un exemple mesuré donne parfois deux lignes d'un coup
    return [...Array(n)].map((_, i) => ({ k: suZ(it.z, d), q: it.q, l: Math.max(0, b.l - .7), t: b.t + h * (i - e), w: b.w + 1.4, h: h * (1 + 2 * e) })); }) };
}
async function feuilleCalc(pages, d, vit) { // la même feuille, sans repasser par le scanner : une photo gardée, un exemple rouvert
  const Z = (Array.isArray(d.zones) ? d.zones : []).filter(z => z && isFinite(+z.y) && suZ(z, d)), z0 = Z.find(z => z.quoi === 'montant') || Z.find(z => z.quoi === 'date') || Z[0], i = Math.max(0, Math.min(pages.length - 1, (z0 ? +z0.page || 1 : 1) - 1)), pg = pages[i]; if (!pg) return null;
  const img = new Image(), url = pg.url || URL.createObjectURL(pg.blob); img.src = url; try { await img.decode(); } catch (e) { return null; } finally { if (!pg.url) setTimeout(() => URL.revokeObjectURL(url), 2e4); } if (!vit()) return null;
  const iw = img.naturalWidth, ih = img.naturalHeight, bord = [[0, 0], [iw, 0], [iw, ih], [0, ih]], Q = Array.isArray(pg.quad) && pg.quad.length === 4 ? pg.quad.map(([x, y]) => [x / 100 * iw, y / 100 * ih]) : rxQuad(img, iw, ih) || bord, plein = !!pg.quad && !Q[0][0] && !Q[0][1] && Q[2][0] === iw && Q[2][1] === ih, cv = document.createElement('canvas');
  const [a, coins] = plein ? rxPlein(img, cv) : [await rxWarp(img, Q, cv, vit), PLEIN]; if (a == null || !vit()) return null;
  const p = { cv, plein, bands: textBands(cv, plein), toPage: rxH(Q.map(([x, y]) => [x / iw * 100, y / ih * 100]), coins) }, pris = new Set(), vus = new Set(), P = []; P[i] = p;
  return surDe(Z.filter(z => (+z.page || 1) - 1 === i && (z.quoi === 'danger' || (!vus.has(z.quoi) && vus.add(z.quoi)))).map(z => { const [x, y] = rxP(p.toPage, z.x, z.y); return { q: z.quoi, z, pg: i, box: z.pb ? { l: x - z.pb[0] / 2, t: y - z.pb[1] / 2, w: z.pb[0], h: z.pb[1] } : rxSnap(p, z, pris) }; }), P, d);
}
/* Un trait : le bout de la lettre, teinté au travers du trait dessiné. Tout est peint d'avance : à l'écran, il n'y a plus qu'une image à découvrir */
let TRM = null; // les trois dessins de trait (css/14-surligneur.css), décodés une fois
const traitsImg = () => TRM = TRM || Promise.all([1, 2, 3].map(async k => { const im = new Image(); im.src = getComputedStyle(document.documentElement).getPropertyValue('--tr' + k).trim().replace(/^url\(["']?|["']?\)$/g, ''); await im.decode(); return im; })).catch(() => null);
function trait(F, m, im) {
  const W = F.cv.width, H = F.cv.height, x = Math.round(m.l / 100 * W), y = Math.max(0, Math.round(m.t / 100 * H)), w = Math.max(8, Math.min(W - x, Math.round(m.w / 100 * W))), h = Math.max(6, Math.round(m.h / 100 * H)), t = document.createElement('canvas'), c = document.createElement('canvas'); t.width = c.width = w; t.height = c.height = h;
  const g = t.getContext('2d'), G = c.getContext('2d'), nuit = fondNoir(F.cv, m); if (im) { g.drawImage(im, 0, 0, w, h); g.globalCompositeOperation = 'source-in'; } g.fillStyle = SU_H[m.k]; g.fillRect(0, 0, w, h);
  const op = (o, f) => { G.globalCompositeOperation = o; if (f) { G.fillStyle = f; G.fillRect(0, 0, w, h); } else G.drawImage(t, 0, 0); };
  G.drawImage(F.cv, x, y, w, h, 0, 0, w, h); if (nuit) { op('difference', '#fff'); op('saturation', '#808080'); op('color-dodge', '#555'); } op('multiply'); if (nuit) op('destination-in'); // un bandeau sombre : ses lettres claires deviennent sombres sous le trait
  c.className = 'hero-s'; c.style.cssText = `left:${(x / W * 100).toFixed(2)}%;top:${(y / H * 100).toFixed(2)}%;width:${(w / W * 100).toFixed(2)}%;height:${(h / H * 100).toFixed(2)}%`; return c;
}
async function peins(el, F) { // la lettre et ses traits dans el ; les traits se posent l'un après l'autre
  const T = await traitsImg(); if (!el.isConnected) return; const c = document.createElement('canvas'); c.width = F.cv.width; c.height = F.cv.height; c.className = 'hero-c'; c.getContext('2d').drawImage(F.cv, 0, 0);
  el.replaceChildren(c, ...F.L.map((m, i) => { const s = trait(F, m, T && T[i % 3]); s.style.setProperty('--d', i); return s; }));
}
/* Sans photo (elle n'est gardée que si la personne le veut) : ses propres mots, recopiés par l'analyse, remis sur une feuille ou dans une bulle. Jamais un mot inventé */
function feuilleMots(d) {
  const X = (Array.isArray(d.extraits) ? d.extraits : []).map(x => String(x).trim()).filter(x => x.length > 2 && x.length < 320), c = d.sens === 'recevoir' ? 'm' : d.arnaque ? 'r' : 'l'; if (!X.length) return null;
  const e = eurDe(d.montant), due = dueOf(d), F = due ? [nrm(jourPlein(new Date(due + 'T12:00:00'))).replace(/\s/g, ' '), jFR(new Date(due + 'T12:00:00'))] : [], M = X.findIndex(x => e && eurDe(x) === e || e && [...x.matchAll(/\d[\d\s.]*(?:,\d{1,2})?\s*€/g)].some(y => eurDe(y[0]) === e)), t = citLigne(d);
  const li = X.map((x, i) => { let n = 0; const h = esc(nbsp(x)).replace(new RegExp(EUR_X, 'gi'), y => i === M && !n && eurDe(y) === e ? (n = 1, su(y.trim().replace(/\s/g, '\u00a0'), c, 1)) : y); return { i, h: x === t && i !== M ? su(esc(x), d.sens === 'recevoir' ? 'm' : 'r') : F.length && i !== M && F.some(f => nrm(x).replace(/\s/g, ' ').includes(f)) ? h.replace(new RegExp(JOUR_X + '(?:\\s20\\d\\d)?|\\b\\d\\d/\\d\\d/\\d{4}', 'i'), y => su(y.replace(/\s/g, '\u00a0'), 'r', 2)) : h, fort: x === t }; });
  return { sms: d.forme === 'sms', li, M: M < 0 ? Math.max(0, X.indexOf(t)) : M };
}
/* Le haut de la page : la place de la lettre. heroPose la remplit une fois la page affichée */
const motsHTML = (Z, d) => `<span class="hero-p hero-m ${Z.sms ? 'bulle' : 'pap'}" data-m="${Z.M}">${Z.sms ? '' : `<b>${esc(orgCourt(d.organisme || '', 34))}</b>`}${Z.li.map(l => `<span class="${l.fort ? 'fort' : ''}" data-l="${l.i}">${l.h}</span>`).join('')}</span>`;
const heroHTML = (d, pages) => { const Z = pages ? null : feuilleMots(d); return pages || Z ? `<button class="hero" data-act="malettre" aria-label="Voir ${fo({ forme: d.forme }, 4)}">${Z ? motsHTML(Z, d) : '<span class="hero-p"></span>'}</button>` : ''; };
async function heroPose(sc, quiet) {
  const h = sc.querySelector('.hero'); let el = h && h.firstElementChild; if (!h) return; const R = S.screen === 'reel' ? S.real : null, x = R ? dosGet(R.dosId) : dosGet(S.dosId), d = R ? R.data : (repGet(S.dosId) || {}).data, k = R ? R.dosId || R : S.dosId, vit = () => h.isConnected; if (!d) return;
  await new Promise(requestAnimationFrame); if (!vit()) return; // la page se met en place une seule fois, avec tout le reste : on mesure juste avant qu'elle s'affiche
  const W = h.clientWidth, H = h.clientHeight; let F = (R && R.sur) || SURS.get(k);
  if (!F) { const P = R ? R.pages || [] : x ? await docPages(x) : []; if (!vit()) return; if (P.length) { try { F = await feuilleCalc(P, d, vit); } catch (e) { F = null; } if (!vit()) return; } }
  if (quiet) h.classList.add('calme');
  if (F) { SURS.delete(k); SURS.set(k, F); if (SURS.size > 3) SURS.delete(SURS.keys().next().value); // on garde les trois dernières
    const m = F.L.find(z => z.q === 'montant') || F.L.find(z => z.q === 'date') || F.L[0] || { l: 6, t: 30, w: 50, h: 3 }, PW = Math.max(W, Math.min(W * (F.plein ? 1.12 : 1.2), (W - 30) / m.w * 100)), PH = PW * F.a, // la somme entière tient dans l'image
      top = Math.max(H + 30 - PH, Math.min(-10, H * .7 - (m.t + m.h / 2) / 100 * PH)); let left = -6;
    if (left + (m.l + m.w) / 100 * PW > W - 14) left = W - 14 - (m.l + m.w) / 100 * PW; if (left + m.l / 100 * PW < 12) left = 12 - m.l / 100 * PW; left = Math.min(-2, Math.max(W - PW + 4, left));
    el.className = 'hero-p'; el.style.cssText = `left:${left.toFixed(1)}px;top:${top.toFixed(1)}px;width:${PW.toFixed(1)}px;height:${PH.toFixed(1)}px;transform-origin:${((W / 2 - left) / PW * 100).toFixed(1)}% ${((H * .53 - top) / PH * 100).toFixed(1)}%`;
    await peins(el, F); if (vit()) h.classList.add('la'); return; }
  if (!el.dataset.m) { const Z = feuilleMots(d); if (!Z) return h.classList.add('la'); el.outerHTML = motsHTML(Z, d); el = h.firstElementChild; } // la photo attendue n'est plus là : ses mots
  const M = el.dataset.m; heroCale(h, el, el.querySelector(`[data-l="${M}"] .sur`) || el.querySelector(`[data-l="${M}"]`), el.classList.contains('bulle') ? 74 : 40); h.classList.add('la');
}
function heroCale(h, el, c, haut) { // une feuille de mots : la ligne qui compte arrive aux deux tiers de l'image
  const H = h.clientHeight, y = c ? c.offsetTop + c.offsetHeight / 2 + (c.offsetParent === el ? 0 : c.offsetParent.offsetTop) : 0, top = Math.max(Math.min(H + 20 - el.offsetHeight, haut), Math.min(haut, H * .66 - y));
  el.style.top = top.toFixed(1) + 'px'; el.style.transformOrigin = `50% ${(H * .53 - top).toFixed(0)}px`;
}
function parLignes(el, c) { // un trait par ligne, comme avec un vrai surligneur : on regarde où le texte passe à la ligne
  el.innerHTML = el.textContent.split(/[ \n]+/).map(w => `<u>${esc(w)}</u>`).join(' '); const L = []; let y = null;
  el.querySelectorAll('u').forEach(w => { const t = w.offsetTop; if (y == null || Math.abs(t - y) > 4) { L.push([]); y = t; } L[L.length - 1].push(w.textContent); });
  el.innerHTML = L.map((l, i) => su(esc(l.join(' ')), c, i + 1)).join('<br>');
}
/* Toute la lettre, avec ses traits et ce que veulent dire les couleurs */
function maLettre() {
  const R = S.screen === 'reel' ? S.real : null, k = R ? R.dosId || R : S.dosId, F = (R && R.sur) || SURS.get(k), d = R ? R.data : (repGet(S.dosId) || {}).data, n = R ? (R.pages || []).length : (dosGet(S.dosId) || {}).doc || 1, Z = !F && d && feuilleMots(d); if (!F && !Z) return;
  sheet(`<h3>${maj(FO[d.forme] ? FO[d.forme][4] : 'le courrier')}, en entier</h3><p class="ml-l"><span><i class="ml-k ml-1"></i>Ce qu'on te demande</span><span><i class="ml-k ml-2"></i>Attention</span><span><i class="ml-k ml-3"></i>Bon pour toi</span></p>${F ? `<div class="ml" style="aspect-ratio:1/${F.a.toFixed(4)}"></div>${n > 1 && !R ? `<button class="btn ghost" data-dosact="doc">Voir les ${n} pages</button>` : ''}` : `<div class="ml ml-m ${Z.sms ? 'bulle' : 'pap'}">${Z.li.map(l => `<span class="${l.fort ? 'fort' : ''}">${l.h}</span>`).join('')}</div><p class="small">Les phrases recopiées ${{ email: 'de ton e-mail', sms: 'de ton SMS' }[d.forme] || 'de ton courrier'}. Sa photo n'est pas gardée.</p>`}`, 'hi');
  const el = F && document.querySelector('#sheet .ml'); if (el) peins(el, F);
}
