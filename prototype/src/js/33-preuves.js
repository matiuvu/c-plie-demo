/* ---------- « Mon dossier de preuves » ----------
   Tout ce qui s'est passé avec un organisme, réuni dans un seul PDF : leur courrier (la photo entière), ta réponse telle qu'elle est partie, la preuve d'envoi, la relance, la suite.
   Une IA gratuite répond à une question, puis elle oublie. Le jour où ça bloque, c'est ce dossier qu'on montre (demande du fondateur, 26 déc. 2026 : devenir irremplaçable).
   Tout est fait sur le téléphone : pas d'IA, rien d'envoyé. Les preuves ajoutées sont rangées avec les photos (IndexedDB, clé « id:p »), leur nom est dans la fiche (x.pv, dans le même ordre).
   Rien n'est affirmé de plus que ce qu'on sait : la date d'envoi est celle que la personne a indiquée, et le PDF le dit. Essai : node tests/preuves.js */
const PV_T = { poste: ['receipt-euro', 'Reçu de La Poste', 'Le ticket ou la preuve de dépôt'], accuse: ['file-check', 'Accusé de réception', 'Signé, revenu dans ta boîte'], mail: ['mail', 'E-mail envoyé', 'Une capture, dans « Envoyés »'], autre: ['paperclip', 'Autre pièce', 'Photo, capture ou PDF'] };
const pvOn = x => affOf(x).some(y => y.sentAt); // un dossier existe dès qu'une réponse est partie
const pvVif = y => { const R = S.real; return !y.demo && !y.doc && R && R.dosId === y.id && (R.pages || []).length ? R.pages : null; }; // la photo est encore en mémoire, mais pas gardée
function pvPieces(x) { // toutes les pièces, dans l'ordre où c'est arrivé
  const L = affOf(x), P = [];
  L.forEach((y, i) => {
    const r = repGet(y.id) || {}, D = r.dossier, m0 = D && D.sol && D.sol.message, n = (y.rel && y.rel.n) || 0, mot = fo(y, 5);
    const copie = (c, m) => c || (m && m.corps ? { t: msgText(normMsg({ ...m })), a: '' } : null), papier = c => c.p == null ? !/^Objet\s*:/.test(c.t) : !!c.p; // avant le 27 déc. 2026, la façon d'envoyer n'était pas notée
    P.push({ k: 'eux', y, j: [affDay(y), (y.sentAt || '9').slice(0, 10)].sort()[0], ok: !!(y.demo || y.doc || pvVif(y)), t: L.length > 1 ? `Leur ${i ? i + 1 : 1}<sup>${i ? 'e' : 'er'}</sup> ${mot}` : `Leur ${mot}` });
    const e = y.sentAt && copie(r.envoi, m0); if (e) P.push({ k: 'toi', y, j: y.sentAt, ok: 1, txt: e.t, p: papier(e), a: e.a || '', t: 'Ta réponse', moi: 'Ma réponse' });
    let R = n ? (r.rl || []).slice(-n) : []; if (n && !R.length && r.rel && r.rel.sol) R = [copie(null, r.rel.sol.message)].filter(Boolean);
    R.forEach(c => { const re = /^relance/i.test(c.o || c.t.replace(/^[\s\S]*?Objet\s*:\s*/, '')); P.push({ k: 'rel', y, j: c.d || y.rel.at, ok: 1, txt: c.t, p: papier(c), a: c.a || '', t: re ? 'Ta relance' : 'Ta nouvelle lettre', moi: re ? 'Ma relance' : 'Ma nouvelle lettre' }); });
    (y.pv || []).forEach((q, i) => P.push({ k: 'pv', y, i, j: q.at, ok: 1, q: q.k, t: PV_T[q.k][1], moi: PV_T[q.k][1] }));
  });
  return P.sort((a, b) => a.j < b.j ? -1 : a.j > b.j ? 1 : 0);
}
function pvManque(P) { // ce qui manque encore : leur courrier d'abord, puis la preuve du dernier envoi
  const e = P.find(p => !p.ok); if (e) return e;
  const d = P.map(p => p.k === 'toi' || p.k === 'rel').lastIndexOf(true); return d >= 0 && !P.slice(d + 1).some(p => p.k === 'pv') ? { k: 'preuve', y: P[d].y, p: P[d].p } : null;
}
const pvDit = (P, M) => !M ? `${P.length} pièces, un seul PDF.` : M.k === 'preuve' ? 'Il manque ta preuve d\'envoi.' : `Il manque leur ${fo(M.y, 5)}.`;
const pvPorte = x => pvOn(x) ? (P => vfPorte('preuves', 'dossier', 'Mon dossier de preuves', pvDit(P, pvManque(P))))(pvPieces(x)) : '';
function pvDroite(t) { // dans une lettre déjà écrite : ce qui se place à droite (destinataire, « À …, le … », signature)
  const R = new Set(), B = t.split(/\n\s*\n/), L = t.split('\n'), d = B.findIndex(b => /^\s*À .+, le /.test(b)), met = b => b.split('\n').forEach(l => l.trim() && R.add(l.trim()));
  if (d > 0) met(B[d]); if (d > 1) met(B[d - 1]);
  const i = L.map(l => /salutations|agréer|sentiments/i.test(l)).lastIndexOf(true); if (i >= 0) L.slice(i + 1).forEach(l => { if (!l.trim()) return; if (!R.sig) R.sig = l.trim(); R.add(l.trim()); });
  return R;
}
const pvLettre = (t, D, sig) => t.split(/\n\s*\n/).map((b, i) => { const l = (b.split('\n')[0] || '').trim(); return `<div class="lpar ${/^objet\s*:/i.test(l) ? 'lp-obj' : D && D.has(l) && !(i === 0) ? 'lp-r' + (sig && l === D.sig ? ' lp-sig' : '') : ''}">${esc(nbsp(b))}</div>`; }).join('');

V.preuves = () => {
  const x = dosGet(S.dosId); if (!x || !pvOn(x)) return V.fiche();
  const P = pvPieces(x), M = pvManque(P), neuf = S.pvNeuf, F = P.map((p, i) => ({ ...p, n: i + 1 })).concat(M && M.k === 'preuve' ? [{ k: 'vide', n: P.length + 1 }] : []).slice(-5); S.pvNeuf = 0;
  const feuille = (p, i) => `<span class="pv-p ${p.k === 'vide' || !p.ok ? 'pv-v' : ''} ${neuf && p.k === 'pv' && neuf === `${p.y.id}|${p.i}` ? 'pv-x' : ''}" style="--k:${(i - (F.length - 1) / 2).toFixed(1)};--i:${i}" ${p.k === 'vide' ? 'data-pv="plus"' : ''}><i>${p.n}</i>${p.k === 'vide' ? I('plus', 30, 'currentColor', 2) : !p.ok ? I('camera', 30, 'currentColor', 1.8)
    : p.k === 'eux' ? (p.y.demo ? `<img src="demo/${p.y.demo}.webp?v=__DEMOV__" alt="">` : p.y.doc ? `<img data-ph="${esc(p.y.id)}" alt="">` : `<img src="${pvVif(p.y)[0].url}" alt="">`) : p.k === 'pv' ? `<img data-pvi="${esc(p.y.id)}|${p.i}" alt="">` : `<span class="pv-l ${p.p ? '' : 'pv-m'}">${pvLettre(p.txt.slice(0, 1500), p.p && pvDroite(p.txt))}</span>`}</span>`;
  const quand = p => !p.ok ? 'Sa photo n\'est pas gardée' : p.k === 'eux' ? (p.y.dc ? `Daté du ${dayFR(p.j)}` : `Ajouté le ${dayFR(p.j)}`) : p.k === 'pv' ? `Ajouté le ${fmtS(new Date(p.j))}` : `Partie le ${fmtS(new Date(p.j))}, ${p.p ? 'par courrier' : 'par message'}`;
  const dit = !M ? ['Tout y est.', 'Leur courrier, ta réponse et la preuve d\'envoi.'] : M.k === 'preuve' ? ['Il manque ta preuve d\'envoi.', M.p ? 'Le reçu de La Poste, ou l\'accusé signé.' : 'Une capture de ton message envoyé.'] : [`Il manque leur ${fo(M.y, 5)}.`, `C'est la première chose qu'on te demandera.`];
  return `
<section class="screen pvs">${hdrC(orgCourt(x.org, 24))}
  <div class="scroll pad">
    <h1 class="hl">Ton dossier de preuves</h1><p class="hl-s">Si ça bloque, tu montres tout.</p>
    <div class="poc pv-s"><span class="poc-e ${M ? 'e-a' : 'e-m'}">${P.length} pièce${P.length > 1 ? 's' : ''}</span>
      <div class="pv-f" aria-hidden="true" style="--e:${[0, 0, 24, 22, 15, 12][F.length]}%${F.length > 3 ? ';--pr:3.2deg' : ''}">${F.map(feuille).join('')}</div>
      <div class="poc-f metal nuit">${reflet}<b>${dit[0]}</b><span class="poc-g">${dit[1]}</span></div></div>
    <div class="bl nb rgs">${P.map((p, i) => `<button class="rg" data-pv="voir" data-i="${i}"><span class="pv-n">${i + 1}</span><span><b>${p.t}</b><small>${quand(p)}</small></span>${I('chevron-right', 20, 'currentColor', 2)}</button>`).join('')}
      ${M ? '' : `<button class="rg" data-pv="plus">${I('plus', 24, 'currentColor', 1.8)}<span><b>Ajouter une pièce</b><small>Un reçu, une capture, un PDF</small></span></button>`}</div>
    <p class="leg">Ton PDF est fait sur ton téléphone. Rien n'est envoyé, sauf si tu le partages.</p>
  </div>
  <div class="dock">${!M ? btn('data-pv="pdf"', 'file-down', 'Faire mon PDF') : `${M.k === 'preuve' ? btn('data-pv="plus"', 'plus', 'Ajouter ma preuve d\'envoi') : `<label class="btn">${I('camera', 20, 'currentColor', 2)}Ajouter leur ${fo(M.y, 5)}<input type="file" accept="image/*,application/pdf" multiple data-pvf="eux" hidden></label>`}<button class="lk" data-pv="pdf">Faire mon PDF quand même</button>`}</div>
</section>`;
};
const pvDoc = async y => { const v = y.pv && y.pv.length ? await docDB('readonly', st => st.get(y.id + ':p')) : null; return (v && v.L) || []; }; // les pages des preuves ajoutées, dans le même ordre que y.pv
async function pvPhotos(sc) { // les vignettes des preuves, une fois l'écran affiché
  for (const im of sc.querySelectorAll('img[data-pvi]')) { const [id, i] = im.dataset.pvi.split('|'), y = dosGet(id), p = y && ((await pvDoc(y))[i] || [])[0]; if (!p) { im.remove(); continue; } im.onload = () => URL.revokeObjectURL(im.src); im.src = URL.createObjectURL(p.blob); }
}
function pvPlus() {
  const x = dosGet(S.dosId), M = x && pvManque(pvPieces(x)), K = M && M.k === 'preuve' ? M.p ? ['poste', 'accuse', 'mail', 'autre'] : ['mail', 'poste', 'accuse', 'autre'] : ['poste', 'accuse', 'mail', 'autre'];
  sheet(`<h3>Quelle pièce tu ajoutes ?</h3><div class="sh-l">${K.map(k => `<label class="so"><span class="so-i">${I(PV_T[k][0], 22, 'currentColor', 1.8)}</span><span><b>${PV_T[k][1]}</b><small>${PV_T[k][2]}</small></span><input type="file" accept="image/*,application/pdf" multiple data-pvf="${k}" hidden></label>`).join('')}</div>${x && x.demo ? btn('data-pv="faux"', '', K[0] === 'mail' ? 'Essayer avec une fausse capture' : 'Essayer avec un faux reçu', 'ghost') : ''}`);
}
/* Avec un exemple, personne n'a de reçu sous la main : un faux, dessiné ici et marqué « exemple fictif », pour voir le dossier complet */
async function pvFaux() {
  const x = dosGet(S.dosId); if (!x || !x.demo) return; const p = pvPieces(x).filter(q => q.txt).pop() || {}, c = document.createElement('canvas'), g = c.getContext('2d'), jour = new Date(p.j || Date.now()).toLocaleDateString('fr-FR'); c.width = 900; c.height = 1273;
  const t = (s, X, Y, f, k = '#26222E') => { g.font = f; g.fillStyle = k; g.fillText(s, X, Y); }, M = '30px Frappe, monospace', B = 'bold 32px Helvetica, Arial, sans-serif', trait = Y => { g.fillStyle = '#A9A5B4'; for (let i = 0; i < 25; i++) g.fillRect(200 + i * 20, Y, 11, 2); };
  if (p.p) { // le ticket du guichet, posé sur une table
    const G = g.createLinearGradient(0, 0, 900, 1273); G.addColorStop(0, '#5B3E2B'); G.addColorStop(1, '#3A2619'); g.fillStyle = G; g.fillRect(0, 0, 900, 1273); for (let i = 0; i < 70; i++) { g.fillStyle = i % 3 ? 'rgba(20,8,0,.09)' : 'rgba(255,214,170,.05)'; g.fillRect((i * 137) % 900, 0, 3 + i % 9, 1273); }
    g.save(); g.translate(450, 640); g.rotate(-.028); g.translate(-450, -640); g.shadowColor = 'rgba(10,4,0,.6)'; g.shadowBlur = 60; g.shadowOffsetY = 26; const P = g.createLinearGradient(150, 100, 750, 1180); P.addColorStop(0, '#FEFDFA'); P.addColorStop(1, '#EFECE4'); g.fillStyle = P; g.fillRect(150, 100, 600, 1080); g.shadowColor = 'transparent';
    t('PREUVE DE DÉPÔT', 200, 190, 'bold 44px Helvetica, Arial, sans-serif'); t('Lettre recommandée', 200, 250, M); t('avec avis de réception', 200, 292, M); trait(334); t('Déposée le ' + jour, 200, 396, M); t('au guichet, à 10 h 42', 200, 438, M); t('Destinataire', 200, 526, B); t(orgCourt(x.org, 24), 200, 572, M); t('Numéro de suivi', 200, 660, B); t('1A 000 000 0000 0', 200, 712, '700 40px Frappe, monospace');
    g.fillStyle = '#1B1722'; for (let X = 200, i = 0; X < 690; i++) { const l = 3 + (i * 7) % 5 * 2; g.fillRect(X, 750, l, 104); X += l + 4 + (i * 5) % 4 * 2; } trait(906); t('EXEMPLE FICTIF', 200, 972, B, '#8A2036'); t('Reçu inventé pour essayer', 200, 1018, M); g.restore();
  } else { // la capture du message parti
    g.fillStyle = '#fff'; g.fillRect(0, 0, 900, 1273); g.fillStyle = '#F1EFF7'; g.fillRect(0, 0, 900, 120); t('Envoyés', 60, 78, 'bold 42px Helvetica, Arial, sans-serif'); t('Exemple fictif', 640, 76, 'bold 30px Helvetica, Arial, sans-serif', '#8A2036'); const N = '30px Helvetica, Arial, sans-serif'; let Y = 206;
    const L = String(p.txt || '').split('\n'), O = L[0].replace(/^Objet\s*:\s*/, ''); pdfLignes(O, 780, 38, 1).slice(0, 2).forEach(l => { t(l, 60, Y, 'bold 38px Helvetica, Arial, sans-serif'); Y += 50; }); t('À : ' + (p.a || orgTxt(x)), 60, Y + 16, N, '#5E586C'); t('Envoyé le ' + jour + ' à 10:42', 60, Y + 60, N, '#5E586C'); g.fillStyle = '#E2DEEC'; g.fillRect(60, Y + 92, 780, 2); Y += 150;
    for (const b of L.slice(1).join('\n').split(/\n\s*\n/)) { for (const l of pdfLignes(b.replace(/\n/g, ' ').trim(), 780, 30)) { if (Y > 1220) break; t(l, 60, Y, N); Y += 43; } Y += 22; }
  }
  const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)); pvAjoute(p.p ? 'poste' : 'mail', [new File([b], 'exemple-fictif.jpg', { type: 'image/jpeg' })]);
}
async function pvAjoute(k, files) { // une photo, une capture ou un PDF : rangé sur le téléphone, avec le dernier envoi
  const x = dosGet(S.dosId), L = x && affOf(x), y = x && (k === 'eux' ? (pvManque(pvPieces(x)) || {}).y : L.filter(z => z.sentAt).pop()); if (!y) return;
  closeSheet(); const fin = patience('Je prépare la pièce…'), B = [];
  for (const f of enOrdre(files)) { if (B.length > 9) break; if (lotPdf(f)) B.push(...await pdfPages(f, 10 - B.length)); else if (lotImg(f)) B.push(...await feuilles(f, 10 - B.length)); else toast('Je ne lis que les photos et les PDF', false); }
  fin(); if (!B.length) return;
  const V0 = k === 'eux' ? null : await pvDoc(y), pages = B.map(blob => ({ blob, quad: null })), ok = await docDB('readwrite', st => k === 'eux' ? st.put({ t: Date.now(), pages }, y.id) : st.put({ t: Date.now(), L: [...V0, pages] }, y.id + ':p'));
  if (!ok) return toast('Plus assez de place sur ce téléphone : la pièce n\'est pas gardée', false);
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
  const z = dosGet(y.id); if (!z) return; if (k === 'eux') { z.doc = pages.length; PHOTO.delete(z.id); } else { z.pv = [...(z.pv || []), { k, at: new Date().toISOString(), n: pages.length }]; S.pvNeuf = `${z.id}|${z.pv.length - 1}`; }
  dosUpd(z); hap([12, 40, 18]); toast('C\'est dans ton dossier'); if (S.screen === 'preuves') rerender();
}
async function pvVoir(i) {
  const x = dosGet(S.dosId), P = x && pvPieces(x), p = P && P[i]; if (!p) return;
  if (p.k === 'eux') { const v = pvVif(p.y); return p.y.demo || p.y.doc ? docSheet(p.y) : v ? pvImages(p.t, v.map(q => q.blob)) : sheet(`${shOb('lettres')}<h3>Sa photo n'est pas gardée</h3><p>Reprends-la : c'est la première chose qu'on te demandera.</p><label class="btn">${I('camera', 20, 'currentColor', 2)}Prendre en photo<input type="file" accept="image/*,application/pdf" multiple data-pvf="eux" hidden></label>`); }
  if (p.k === 'pv') return pvImages(p.t, ((await pvDoc(p.y))[p.i] || []).map(q => q.blob), btn(`data-pv="retire" data-i="${i}"`, '', 'Retirer cette pièce', 'ghost'));
  sheet(`<h3>${p.t}</h3><p>Partie le ${dLong(p.j)}${p.a && !p.p ? `, à ${esc(p.a)}` : ''}.</p><div class="ds-sheet ${p.p ? 'paper' : 'mail'}"><div class="ds-body" dir="ltr" lang="fr">${p.p ? pvLettre(p.txt, pvDroite(p.txt), 1) : esc(p.txt)}</div></div>`, 'hi');
}
const pvImages = (t, B, plus = '') => sheet(`<h3>${t}</h3><p>Touche la page pour zoomer.</p><div class="dv">${B.map((b, i) => `<button class="dv-p" data-dosact="zoom" aria-label="Zoomer sur la page ${i + 1}"><img src="${URL.createObjectURL(b)}" alt="Page ${i + 1}"></button>`).join('')}</div>${plus}`);
async function pvRetire(i) {
  const x = dosGet(S.dosId), p = x && pvPieces(x)[i]; if (!p || p.k !== 'pv') return; const y = dosGet(p.y.id), L = await pvDoc(y); L.splice(p.i, 1); y.pv.splice(p.i, 1);
  await docDB('readwrite', st => L.length ? st.put({ t: Date.now(), L }, y.id + ':p') : st.delete(y.id + ':p')); dosUpd(y); closeSheet(); toast('Pièce retirée'); rerender();
}

/* Une page du PDF, dessinée une seule fois : la même liste de tracés sert au fichier et à l'aperçu montré sur l'écran.
   ['t', gauche, bas, texte, taille, gras, couleur] · ['r', gauche, bas, largeur, hauteur, couleur] · ['f', points, couleur] */
const PV_N = [.09, .07, .17], PV_G = [.42, .39, .5], PV_L = [.86, .84, .92], PV_B = [1, 1, 1];
const pvTrace = O => O.map(([k, a, b, c, d, e, g]) => k === 't' ? `${(g || PV_N).join(' ')} rg\nBT\n${pdfMot(a, b, c, d, e)}ET\n` : k === 'r' ? `${e.join(' ')} rg\n${a} ${b} ${c} ${d} re f\n` : `${b.join(' ')} rg\n${a.map(([x, y], i) => `${x} ${y} ${i ? 'l' : 'm'}`).join(' ')} f\n`).join('');
function pvVue(O, L) { // l'aperçu : la vraie première page, en petit
  const c = document.createElement('canvas'), k = L * Math.min(3, window.devicePixelRatio || 1) / 595, g = c.getContext('2d'), col = v => `rgb(${v.map(z => Math.round(z * 255))})`; c.width = Math.round(595 * k); c.height = Math.round(842 * k); g.scale(k, k); g.fillStyle = '#fff'; g.fillRect(0, 0, 595, 842);
  O.forEach(([t, a, b, d, e, f, h]) => { if (t === 't') { g.font = `${f ? 'bold ' : ''}${e}px Helvetica, Arial, sans-serif`; g.fillStyle = col(h || PV_N); g.fillText(d, a, 842 - b); } else if (t === 'r') { g.fillStyle = col(f); g.fillRect(a, 842 - b - e, d, e); } else { g.fillStyle = col(b); g.beginPath(); a.forEach(([x, y]) => g.lineTo(x, 842 - y)); g.fill(); } });
  return c;
}
async function pvJpeg(blob) { // une photo prête pour le PDF : 1600 px au plus, sur fond blanc
  const bm = await createImageBitmap(blob), k = Math.min(1, 1600 / Math.max(bm.width, bm.height)), c = document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.imageSmoothingQuality = 'high'; g.drawImage(bm, 0, 0, c.width, c.height); bm.close && bm.close();
  const j = await new Promise(r => c.toBlob(r, 'image/jpeg', .82)); return [c.width, c.height, new Uint8Array(await j.arrayBuffer())];
}
const pvTient = (t, max, fs, b) => { const L = pdfLignes(t, max, fs, b); return L.length > 1 ? L[0].replace(/[\s,;:]+$/, '') + '…' : L[0] || ''; };
function pvGarde(x, P, N0) { // la première page : qui, quoi, combien, et la liste des pièces avec leur page
  const G = [], r = affOf(x).map(y => repGet(y.id)).filter(Boolean), m = r.map(q => q.dossier && q.dossier.sol && q.dossier.sol.message).filter(q => q && q.expediteur).pop(), fr = (x.lang || 'fr') === 'fr';
  const moi = m ? applyFill(m, blk(m.expediteur)).split('\n').filter(l => !/\[/.test(l)) : [], refs = [...new Set(affOf(x).flatMap(y => y.refs || []))].slice(0, 4).join(', '), d = dosDate(x);
  const F = [['De', moi.join(', ')], ['Face à', orgTxt(x)], ['Objet', fr && x.type], ['Références', refs], ['Montant', x.montant && sous(x.montant)], ['Date limite', d && dLong(d)]].filter(f => f[1]);
  const haut = () => [['f', [[523, 842], [595, 842], [595, 770]], [.95, .94, .98]], ['f', [[523, 842], [595, 770], [523, 770]], [.8, .76, .95]]];
  let O = [...haut(), ['t', 56, 752, 'Dossier de preuves', 30, 1], ['t', 56, 730, `Préparé le ${DATE_FR()}`, 11, 0, PV_G]], y = 686;
  F.forEach(([k, v]) => { O.push(['t', 56, y, k, 11, 0, PV_G]); pdfLignes(String(v), 370, 11.5, k === 'Face à').slice(0, 3).forEach(l => { O.push(['t', 150, y, l, 11.5, k === 'Face à']); y -= 16; }); y -= 7; });
  const tete = () => { O.push(['t', 56, y, 'N°', 9.5, 0, PV_G], ['t', 92, y, 'Pièce', 9.5, 0, PV_G], ['t', 380, y, 'Date', 9.5, 0, PV_G], ['t', 508, y, 'Page', 9.5, 0, PV_G]); y -= 9; };
  y -= 16; O.push(['t', 56, y, 'Les pièces', 17, 1]); y -= 28; tete(); let L = [];
  const pied = () => { ['Les dates d\'envoi sont celles indiquées par l\'expéditeur. Les photos sont entières.', x.demo ? 'Exemple fictif : courrier, noms et montants inventés pour essayer C-Plié.' : 'Fait avec C-Plié, qui n\'est lié à aucune administration ni aucun organisme.'].forEach((t, i) => O.push(['t', 56, 58 - i * 13, t, 9, 0, PV_G])); G.push({ O, liens: L }); };
  P.forEach((p, i) => {
    if (y < 124) { pied(); O = haut(); L = []; y = 760; tete(); }
    O.push(['r', 56, y, 483, .7, PV_L]); y -= 21; const n = N0(p); O.push(['t', 56, y, String(i + 1), 12, 1], ['t', 92, y, pvTient(p.nom, 270, 12, 1), 12, 1], ['t', 380, y, p.quand, 11], ['t', 508, y, String(n + 1), 11]);
    if (p.sous) O.push(['t', 92, y - 14, pvTient(p.sous, 420, 10), 10, 0, PV_G]); L.push([50, y - 20, 495, 38, n]); y -= 28;
  });
  O.push(['r', 56, y, 483, .7, PV_L]); pied(); return G;
}
async function pvPdf() {
  const x = dosGet(S.dosId); if (!x || pvPdf.on) return; pvPdf.on = 1; const bz = busy('Je fais ton PDF…');
  try {
    const P = pvPieces(x).filter(p => p.ok), fr = (x.lang || 'fr') === 'fr';
    for (const p of P) { // le contenu de chaque pièce, puis comment elle s'appelle sur la première page
      if (p.k === 'eux' || p.k === 'pv') { const B = p.k === 'pv' ? (await pvDoc(p.y))[p.i] || [] : pvVif(p.y) || await docPages(p.y); p.im = []; for (const q of B) p.im.push(await pvJpeg(q.blob)); if (!p.im.length) { p.vide = 1; continue; } }
      else { const T = p.p ? p.txt : (p.a ? `À : ${p.a}\n` : '') + p.txt; p.pg = letterPages(T, p.p ? pvDroite(p.txt) : null); }
      p.nom = p.k === 'eux' ? `${maj(fo(p.y, 5))} ${orgAvec(p.y.org || '', 'de')}` : p.moi; p.quand = p.k === 'eux' ? p.y.dc ? dLong(p.y.dc + 'T12:00') : `photo du ${fmtS(new Date(p.y.at))}` : p.k === 'pv' ? 'sur la pièce' : dLong(p.j);
      p.sous = p.k === 'eux' ? fr ? p.y.type || '' : '' : p.k === 'pv' ? '' : p.p ? `Lettre${p.a ? ' à ' + p.a.split(', ')[0] : ''}` : p.a ? `E-mail à ${p.a}` : 'Message';
    }
    const Q = P.filter(p => !p.vide); if (!Q.length) throw 0; let G = pvGarde(x, Q, () => 1), n = G.length; Q.forEach(p => { p.de = n; n += (p.im || p.pg).length; }); G = pvGarde(x, Q, p => p.de); // deux passes : le nombre de pages de la liste, puis les vrais numéros
    const pages = G.map(({ O, liens }) => ({ st: pvTrace(O), liens })), pied = i => ['t', 505, 26, `${i} / ${n}`, 9, 0, PV_G];
    Q.forEach((p, i) => (p.im || p.pg).forEach((g, j, A) => { // en haut de chaque page : le numéro de la pièce, comme un tampon
      const t = `Pièce ${i + 1}`, O = [['f', [[486, 826], [559, 826], [559, 811], [552, 804], [486, 804]], PV_N], ['t', 498, 811, t, 11, 1, PV_B], ['t', 36, 812, pvTient(`${p.nom}${p.k === 'pv' || /^photo/.test(p.quand) ? '' : ', ' + p.quand}${A.length > 1 ? ` (${j + 1} sur ${A.length})` : ''}`, 430, 10), 10, 0, PV_G], pied(pages.length + 1)];
      if (p.pg) return pages.push({ st: pvTrace(O) + '0 g\n' + letterTrace(g) });
      const k = Math.min(523 / g[0], 744 / g[1]), W = +(g[0] * k).toFixed(1), H = +(g[1] * k).toFixed(1), X = +((595 - W) / 2).toFixed(1), Y = +(790 - H).toFixed(1); pages.push({ st: pvTrace([...O, ['r', X - .6, Y - .6, W + 1.2, H + 1.2, PV_L]]) + `q ${W} 0 0 ${H} ${X} ${Y} cm /I Do Q\n`, im: g });
    }));
    const b = pdfFait(pages, { titre: `Dossier de preuves : ${orgTxt(x)}`, table: [['Les pièces', 0], ...Q.map((p, i) => [`Pièce ${i + 1} : ${p.nom}`, p.de])] });
    S.pvF = new File([b], `dossier-${pdfNom(orgTxt(x))}`, { type: 'application/pdf' });
    sheet(`<div class="pv-c" aria-hidden="true"><u></u><u></u></div><h3>Ton dossier est prêt</h3><p>${Q.length} pièce${Q.length > 1 ? 's' : ''}, ${pages.length} pages. À montrer à un conciliateur, à une association ou à un avocat.</p>${btn('data-pv="envoie"', 'share', 'L\'envoyer')}${btn('data-pv="charge"', 'file-down', 'Le télécharger', 'ghost')}`);
    SH.querySelector('.pv-c').appendChild(pvVue(G[0].O, 168)); hap([14, 40, 22]);
  } catch (e) { toast('Je n\'ai pas pu faire le PDF. Réessaie.', false); }
  bz.done(); pvPdf.on = 0;
}
async function pvEnvoie() { const f = S.pvF; if (!f) return; if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: 'Mon dossier de preuves' }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } pvCharge(); }
function pvCharge() { const f = S.pvF; if (!f) return; const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('Ton dossier est dans tes téléchargements'); }
document.addEventListener('click', e => { const b = e.target.closest('[data-pv]'); if (!b) return; const i = +b.dataset.i; ({ plus: pvPlus, faux: pvFaux, pdf: pvPdf, voir: () => pvVoir(i), retire: () => pvRetire(i), envoie: pvEnvoie, charge: pvCharge })[b.dataset.pv](); });
document.addEventListener('change', e => { const t = e.target, f = t.dataset && t.dataset.pvf && [...(t.files || [])]; if (!f) return; const k = t.dataset.pvf; t.value = ''; if (f.length) pvAjoute(k, f); });
