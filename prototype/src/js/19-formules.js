/* ---------- Les formules ----------
   L'écran de l'offre est une affiche : une grande phrase, une carte par formule qu'on fait glisser du doigt, et tout change avec elle
   (les mots, la couleur du ciel, la matière des lettres, la conversation, les prix). La carte de membre est en métal usiné en cercles
   autour du médaillon ; la lumière est un éventail de rayons centré dessus, qui tourne avec le doigt et le téléphone (css/34-offre.css).
   La vente repose sur des choses vraies : l'argent en jeu et la date lus dans SON courrier, la vraie remise de l'année, un prix de bienvenue
   proposé une seule fois. Jamais de faux compte à rebours ni de fausse promo (notes/FAITS-JURIDIQUES.md).
   On vend ce que C-Plié fait (arnaques, erreurs, relances), pas un nombre de lettres : la limite est écrite sous le bouton, avant de payer.
   Tout ce qui décrit une formule est ici : pour en ajouter une, une ligne dans OF, ses mots dans PW (20-offre.js), sa matière dans le style, son dos dans 22-plaque.js. Les prix sont en centimes. */
const OF = { // pret : la formule est vendue pour de vrai (prix chez Stripe, limite et droits dans le moteur). Sans « pret », on la montre avec « Bientôt » et on ne peut pas la payer : son bouton propose d'être prévenu.
  u: { prix: 199, pret: 1 },
  m: { cl: 'k-m', prix: 499, px: 699, an: 3999, bv: 2999, n: 10, pret: 1 }, // px : le prix au mois de l'essai ; bv : l'année au prix de bienvenue
  f: { cl: 'k-f', prix: 1199, an: 6999, n: 20, qui: 6 },
  a: { cl: 'k-a', prix: 1999, an: 12999, n: 20 }
};
const ofListe = () => ['u', 'm', 'f', 'a'].filter(k => k !== 'u' || pwCtx() === 'real');
const ofPret = k => !!(OF[k].pret || S.essai);
/* Ce que le moteur vend aujourd'hui (réponse de /pay/pk, gardée sur le téléphone) : an, l'année en centimes ; n, la limite par mois. L'appli n'annonce que ce qu'il confirme */
const vend = () => { try { return JSON.parse(ls.get('cplie-vend')) || {}; } catch (e) { return {}; } };
/* L'année se montre quand on peut la prendre (le moteur la vend, au même prix), ou quand il n'y a rien à payer : un exemple, un essai, une formule « Bientôt » */
const ofAnOk = k => !!(OF[k].an && (S.essai || !OF[k].pret || vend().an === OF[k].an || (pwCtx() === 'real' && freeDemo(S.real))));
const ofAn = k => !!(S.an && ofAnOk(k)); // payé pour un an
/* Tout est calculé d'ici : la remise annoncée est toujours la vraie (douze mois payés au mois, contre l'année) */
const ofPx = k => (S.essai && OF[k].px) || OF[k].prix;
const BV = 864e5, ofBv = () => S.bv && Date.now() < S.bv + BV ? S.bv + BV : 0; // le prix de bienvenue : l'heure exacte où il s'arrête, ou 0
const ofAnPx = k => k === 'm' && ofBv() ? OF.m.bv : OF[k].an;
const ofRem = k => Math.floor(100 * (1 - ofAnPx(k) / (12 * ofPx(k))));
const ofEur = (c, l = pwLang()) => { const e = l === 'en', n = (c / 100).toLocaleString(e ? 'en-GB' : 'fr-FR', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, '\u202f'); return e ? '€' + n : n + '\u00a0€'; };
const ofPrix = k => ofEur(ofAn(k) ? ofAnPx(k) : ofPx(k));
const ofFin = () => { const d = new Date(); return `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getFullYear() + 1).slice(2)}`; }; // gravé sur la carte à l'année

/* Le logo dans son médaillon (le même que sur la glissière), le C et son point menthe */
const logoC = () => { const id = 'c' + Math.random().toString(36).slice(2, 7); return `<svg width="35" height="35" viewBox="0 0 100 100"><defs><linearGradient id="${id}h" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient><linearGradient id="${id}b" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".5" stop-color="#7A52FF"/><stop offset="1" stop-color="#B9A3FF"/></linearGradient></defs><g transform="translate(-8 -7) scale(1.14)"><path d="${RUBAN[1]}" fill="url(#${id}b)"/><path d="${RUBAN[0]}" fill="url(#${id}h)"/><path d="M24 59.8 34.3 47.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="77.5" cy="74" r="5.4" fill="#3EF0B0"/><circle cx="76.1" cy="72.4" r="1.7" fill="#fff" opacity=".75"/></g></svg>`; };
/* Une carte en métal, un coin plié. nom : gravé en grand ; bas : le nom de la personne, si elle a un compte */
function ofCarte(k, nom, bas, d = 0) {
  const id = 'o' + Math.random().toString(36).slice(2, 7);
  return `<span class="ca ${OF[k].cl}"><i class="ca-o"></i>${k === 'f' ? '<i class="ca-d d1"><i></i></i><i class="ca-d d2"><i></i></i>' : ''}<i class="ca-e"></i><span class="ca-f"><i class="ca-r" data-d="${d}" style="${ofRai(d, 0)}"></i><i class="ca-b"></i><span class="ca-m">${logoC()}</span><b class="ca-w">C-<i>Plié</i></b><b class="ca-n">${nom}</b>${ofPret(k) ? ofAnOk(k) ? `<b class="ca-v">${ofFin()}</b>` : '' : `<b class="ca-v bt">${pwT('bt')}</b>`}<span class="ca-t">${bas}</span></span><svg class="ca-p" viewBox="0 0 25 25"><defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset=".48" stop-color="var(--pl3)"/><stop offset=".62" stop-color="var(--pl2)"/><stop offset=".86" stop-color="var(--pl1)"/></linearGradient><filter id="${id}f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.2"/></filter></defs><path d="M-2 3 L22 27 L9 27 Q-2 27 -2 16 Z" fill="rgba(8,0,50,.5)" filter="url(#${id}f)"/><path d="M0 0 L25 25 L6.5 25 Q0 25 0 18.5 Z" fill="url(#${id})"/><path d="M0 0 L25 25" stroke="#fff" stroke-opacity=".75" stroke-width=".9"/></svg></span>`;
}
/* Un seul courrier : ce n'est pas une carte de membre, c'est la réponse, adressée et timbrée. Le timbre dit le prix, on le voit même quand elle est sur le côté */
function ofPli(dest, nom) {
  const id = 'e' + Math.random().toString(36).slice(2, 7), g = (n, a, S) => `<linearGradient id="${id}${n}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">${S.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  let D = 'M165 13'; const pas = 6.4, dent = (n, x, y) => { for (let i = 0; i < n; i++) D += `l${1.1 * x} ${1.1 * y}a2.1 2.1 0 0 0 ${4.2 * x} ${4.2 * y}l${1.1 * x} ${1.1 * y}`; }; dent(11, 1, 0); dent(12, 0, 1); dent(11, -1, 0); dent(12, 0, -1); // les dents du timbre
  return `<span class="ca k-u"><i class="ca-o"></i><svg class="ca-s" viewBox="0 0 248 156"><defs>${g('a', [0, 0, .7, 1], [[0, '#FFFFFF'], [.5, '#F6F3FD'], [1, '#DED7F0']])}${g('t', [0, 0, .5, 1], [[0, '#5A42E0'], [.5, '#23136F'], [1, '#0A0530']])}<filter id="${id}s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.3" flood-color="#2A1670" flood-opacity=".38"/></filter></defs>
    <rect width="248" height="156" rx="13" fill="url(#${id}a)"/><g fill="#CFC5E9"><rect x="18" y="33" width="50" height="4" rx="2"/><rect x="18" y="41" width="34" height="4" rx="2"/></g>
    <g filter="url(#${id}s)"><path d="${D}z" fill="#fff"/></g><rect x="170" y="18" width="60.4" height="66.8" rx="2" fill="url(#${id}t)"/><path d="M170 62 230.4 26V20a2 2 0 0 0-2-2H172a2 2 0 0 0-2 2z" fill="#fff" opacity=".07"/>
    <g fill="none" stroke="#7F73AB" stroke-width="1.5" opacity=".7" stroke-linecap="round"><circle cx="134" cy="36" r="17"/><circle cx="134" cy="36" r="12.6" stroke-width="1"/><path d="M127 33.5h14M129.5 38.500h9" stroke-width="1.7"/><path d="M152.500 27q3.800-2.600 7.600 0t7.600 0M153.500 33q3.500-2.600 7 0t7 0M153.500 39q3.500-2.600 7 0t7 0M152.500 45q3.800-2.600 7.600 0t7.600 0"/></g>
    <rect x=".6" y=".6" width="246.8" height="154.8" rx="12.4" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.2"/></svg><span class="pl-l">${logoC()}</span><b class="pl-v" dir="ltr">${ofEur(OF.u.prix)}</b><span class="pl-n">${nom}</span><span class="pl-a"><b class="pl-d" dir="auto">${dest}</b><i></i><i></i></span></span>`;
}
/* La place d'une carte, d pas à droite (ou à gauche) de celle du milieu */
const OFP = 214; // l'écart entre deux cartes ; quand on regarde leur dos (OFV), une plaque prend toute la largeur : l'écart devient OFV (22-plaque.js)
let OFV = 0;
const ofPlace = d => { const a = Math.min(1.6, Math.abs(d)); if (OFV) return `transform:translate3d(${(d * OFV).toFixed(1)}px,0,0) scale(${(1 - Math.min(1, a) * .06).toFixed(3)});z-index:${20 - Math.round(a * 8)};visibility:${a < 1 ? 'visible' : 'hidden'}`; return `transform:translate3d(${(d * OFP).toFixed(1)}px,${(a * 3).toFixed(1)}px,0) perspective(760px) rotateY(${(-Math.max(-1.6, Math.min(1.6, d)) * 26).toFixed(1)}deg) scale(${(1 - a * .17).toFixed(3)});opacity:${Math.max(0, 1 - a * .42).toFixed(3)};z-index:${20 - Math.round(a * 8)}`; };
const ofRai = (d, x) => `transform:rotate(${(-d * 52 + x * 34).toFixed(1)}deg)`; // l'angle de la lumière : la place de la carte, plus l'inclinaison du téléphone (x)
function ofScene(L, at) {
  const nom = ((ME && ME.name) || '').trim(), qui = esc(nom.length > 20 ? prenom() : nom), org = () => esc(net(orgCourt(S.real.data.organisme || ''), 24));
  return `<div class="of-z" aria-hidden="true">${L.map((k, i) => { const d = i - at; return `<span class="of-k ${d ? '' : 'on'}" data-act="plan" data-p="${k}" style="${ofPlace(d)};--d:${Math.abs(d)}">${k === 'u' ? ofPli(estArn(S.real) ? 'Ta banque' : org(), qui) : ofCarte(k, pwT(k), qui, d)}</span>`; }).join('')}<span class="of-bs"></span></div>`;
}

/* La grande phrase parle à trois voix. Eux : une machine à écrire, sur une bande de papier. Toi : l'affiche, en blanc. Moi : le métal de ma carte,
   en trois couches (la tranche, l'arête claire, la feuille), et un éclat qui passe : une fenêtre qui glisse sur les mêmes mots, eux ne bougent pas */
const afM = t => `<span class="af"><i class="af-o" aria-hidden="true">${t}</i><i class="af-l" aria-hidden="true">${t}</i><i class="af-f">${t}</i><i class="af-s" aria-hidden="true"><i>${t}</i></i></span>`;
const afI = t => `<span class="frp">${/[\u0600-\u06ff]/.test(t) ? `<b>${t}</b>` : [...t].map((c, i) => `<b style="--i:${i};--y:${((i * 37) % 9 - 4) / 10}px;--o:${(.84 + ((i * 53) % 16) / 100).toFixed(2)}">${c === ' ' ? '&nbsp;' : c}</b>`).join('')}</span>`; // une frappe de machine : chaque lettre un peu plus haut, ou moins encrée
const afP = t => `<span class="af-p"><i class="af-a">${afM(t)}</i><i class="af-z" aria-hidden="true">${afM(t)}</i></span>`; // plié : le même mot en deux moitiés, le pli au milieu
const OFW = { u: 'w-u', m: 'w-m', f: 'w-f', a: 'w-a', x: 'w-x', g: 'w-g', n: 'w-n' }; // les matières et les ciels : une par formule, puis le danger, le gain, le neutre
const AF = { i: afI, b: t => `<span class="af-b">${t}</span>`, s: t => `<span class="af-b af-c">${t}</span>`, j: afM, p: afP };
const ofTi = (k, on, l = pwT('ti' + k.toUpperCase())) => `<h2 class="of-ti ${OFW[k]} ${on ? 'on' : ''}" data-p="${k}" aria-label="${esc(l.map(x => x[1]).join(' '))}" ${on ? '' : 'aria-hidden="true"'}>${l.map(([v, t]) => `<span class="of-l">${AF[v](t)}</span>`).join('')}</h2>`;
/* Une ligne prend toute la place qu'il lui faut, jamais plus que la page (toutes les mesures d'abord, puis toutes les tailles) */
function ofAjuste(w) {
  const L = [...w.querySelectorAll('.of-l>*,.of-en')]; L.forEach(e => e.style.removeProperty('--k'));
  L.map(e => [e, e.closest('.of-ts,.of-es').clientWidth / e.offsetWidth]).forEach(([e, r]) => { if (r < 1) e.style.setProperty('--k', (r * .992).toFixed(3)); });
}
/* La page est dessinée pour 360 × 640, puis agrandie ou réduite d'un bloc. Jamais sous 0,885 : un texte passerait sous 12 px */
let OFZ = 1;
const ofTaille = () => { const l = SH.clientWidth, h = SH.clientHeight; return OFZ = l && h ? +Math.max(.885, Math.min(1.4, l / 360, h / 640)).toFixed(4) : 1; };
addEventListener('resize', () => { const w = SH.querySelector('.po'); if (w) { w.style.zoom = ofTaille(); ofAjuste(w); } });
const ofPolices = () => document.fonts ? Promise.all(['400 40px Affiche', '700 20px Frappe', '700 20px Bricolage'].map(f => document.fonts.load(f))).catch(() => {}) : Promise.resolve(); // prêtes avant l'offre (walSoon), pour que la page s'ouvre finie

/* La conversation sur la carte : ce qu'on t'écrit, ou ce que tu te demandes, et ma réponse. Trois échanges au plus, puis le dernier reste */
let OFB = 0;
function ofParle(w, dl = 0) {
  clearTimeout(OFB); const b = w.querySelector('.of-bs'), E = pwT('ec' + S.plan.toUpperCase()); if (!b) return; let i = RM() ? E.length - 1 : 0; b.classList.toggle('bas', S.plan === 'u'); b.classList.remove('part'); b.style.opacity = ''; b.innerHTML = '';
  const dit = () => { if (!b.isConnected) return; const [v, q, r] = E[i]; b.classList.remove('part'); b.innerHTML = `<span class="of-q ${v === 'i' ? 'eux' : ''}" dir="auto">${q}</span><span class="of-r" dir="auto">${r}</span>`; finTxt(b); if (++i < E.length) OFB = setTimeout(suite, 2700); };
  const suite = () => { b.classList.add('part'); OFB = setTimeout(dit, 230); };
  if (dl && !RM()) OFB = setTimeout(dit, dl); else dit();
}

/* Tout suit la carte du milieu : la formule choisie, la phrase, le ciel, les deux prix, le bouton. x : la place du doigt, entre deux cartes */
function ofBouge(x, lache) {
  const w = SH.querySelector('.cv-pw.of'); if (!w) return; const K = [...w.querySelectorAll('.of-k')], n = Math.max(0, Math.min(K.length - 1, Math.round(x))), y = Math.max(0, Math.min(K.length - 1, lache ? n : x));
  if (lache) { x = n; w.classList.add('pose'); clearTimeout(OFT); OFT = setTimeout(() => { w.classList.remove('pose'); w.querySelectorAll('.of-fd>i').forEach(e => { if (!+e.style.opacity) e.style.visibility = 'hidden'; }); }, 850); } else w.classList.remove('pose'); OFX = x;
  K.forEach((e, i) => { const d = i - x; e.style.cssText = `${ofPlace(d)};--d:${Math.abs(i - n)}`; e.classList.toggle('on', i === n); e.querySelectorAll('.ca-r').forEach(r => { r.d = d; r.style.cssText = ofRai(d, PN.x); }); });
  w.querySelectorAll('.of-fd>i').forEach((e, i) => { const o = Math.max(0, 1 - Math.abs(i - y)); e.style.cssText = `opacity:${o.toFixed(3)};visibility:${o || lache ? 'visible' : 'hidden'}`; });
  const t = w.querySelector('.of-i'), b = w.querySelector('.of-bs'); if (t) t.style.transform = ofPoint(y);
  if (K[n].dataset.p !== S.plan) { S.plan = K[n].dataset.p; hap(8); ofMaj(w, 1); } if (b) b.style.opacity = lache ? '' : Math.max(0, 1 - Math.abs(x - n) * 5).toFixed(2);
}
let OFX = 0, OFT = 0;
const ofPoint = x => `translate3d(${(x * 100).toFixed(1)}%,0,0)`; // les onglets vont dans le sens des cartes, en arabe aussi
/* Un prix qui roule : chaque chiffre est une petite colonne de 0 à 9 qui glisse jusqu'au bon ; sa case prend la largeur du chiffre qui s'arrête (ROL). Le reste ne bouge pas */
const ROL = [.424, .244, .415, .4, .446, .422, .443, .36, .427, .434];
const roH = t => [...t].map(c => /\d/.test(c) ? `<i class="ro" style="width:${ROL[c]}em"><i style="transform:translate3d(0,${-c * 10}%,0)">${[...'0123456789'].map(n => `<b>${n}</b>`).join('')}</i></i>` : `<i class="ro-s ${c === '€' ? 'eu' : ''}">${/\s/.test(c) ? '&nbsp;' : c}</i>`).join('');
const roD = el => [...el.querySelectorAll('.ro>i')];
function roule(el, t, dur = 520) { // les centimes partent les premiers, comme sur un compteur
  const v = el.dataset.v; if (v === t) return; el.dataset.v = t; const N = [...t].filter(c => /\d/.test(c)); let A = roD(el);
  if (v == null || RM() || A.length !== N.length || v.replace(/\d/g, '0') !== t.replace(/\d/g, '0')) { const V = v == null || RM() ? null : [...v].filter(c => /\d/.test(c)); el.innerHTML = roH(t); if (!V) return; A = roD(el); // pas le même nombre de chiffres : on repart des anciens
    A.forEach((e, i) => { e.style.transform = `translate3d(0,${-(V[V.length - A.length + i] || 0) * 10}%,0)`; }); void el.offsetWidth; }
  A.forEach((e, i) => { e.parentElement.style.width = ROL[N[i]] + 'em'; e.style.transition = `transform ${dur}ms cubic-bezier(.2,.9,.2,1) ${(A.length - 1 - i) * 45}ms`; e.style.transform = `translate3d(0,${-N[i] * 10}%,0)`; });
}

/* Les prix de la carte du milieu : à gauche le petit engagement, à droite le meilleur prix. Si le moteur ne vend pas encore l'année : ce courrier ou Premium ; et depuis le profil, le mois seul, sur toute la largeur */
function ofDeux(k) {
  const T = pwT, y = k === 'u' ? 'm' : k;
  if (!ofAnOk(y)) return ofListe().includes('u') ? [{ p: 'u', l: T('u'), n: ofPx('u'), t: T('une'), on: k === 'u' }, { p: 'm', l: T('m'), n: ofPx('m'), s: 1, t: T('libre'), on: k !== 'u' }] : [{ p: k, an: 0, l: T('moT'), n: ofPx(k), s: 1, t: T('libre'), on: 1 }];
  const r = ofRem(y), h = y === 'm' && ofBv();
  return [k === 'u' ? { p: 'u', an: 1, l: T('u'), n: ofPx('u'), t: T('une'), on: 1 } : { p: k, an: 0, l: T('moT'), n: ofPx(k), t: T('libre'), on: !S.an },
    { p: y, an: 1, l: h ? T('bvL').replace('{h}', ofHM(h)) : k === 'u' ? T('anU') : T('anT'), n: Math.round(ofAnPx(y) / 12), s: 1, t: `<b dir="ltr">${ofEur(ofAnPx(y))}</b> <s dir="ltr">${ofEur(12 * ofPx(y))}</s>`, r, b: ofPx(y), on: k !== 'u' && S.an }];
}
const ofHM = t => { const d = new Date(t); return pwLang() === 'fr' ? `${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
const ofTuile = (t, i, w) => `<button class="of-p ${i ? 'of-pa' : ''}" role="radio" aria-checked="${!!t.on}" data-act="annee" data-p="${t.p}" data-an="${t.an}"><span class="of-pl" data-h="${esc(t.l)}">${t.l}</span><span class="of-pn" dir="ltr"><b class="of-px" data-v="${ofEur(w)}">${roH(ofEur(w))}</b><small data-h="${t.s ? pwT('month') : ''}">${t.s ? pwT('month') : ''}</small></span><span class="of-pt" data-h="${esc(t.t)}">${t.t}</span>${i ? `<i class="of-rem" dir="ltr" data-h="${t.r ? `\u2212${t.r}\u00a0%` : ''}">${t.r ? `\u2212${t.r}\u00a0%` : ''}</i>` : ''}</button>`;

function ofMaj(w, neuf) { // la formule (neuf) ou la durée a changé
  w.closest('.sheet-card').classList.remove('fx'); w.classList.add('dit'); const k = S.plan, T = pwT, B = [...w.querySelectorAll('.of-p')]; w.classList.toggle('an', ofAn(k));
  if (neuf) { w.className = w.className.replace(/\bw-\w\b/, OFW[k]); w.querySelectorAll('.of-ti').forEach(e => { const on = e.dataset.p === k; e.classList.toggle('on', on); e.classList.toggle('neuf', on && !RM()); e.setAttribute('aria-hidden', !on); }); ofTeinte(k); if (OFV) pqJoue(w, 260); else ofParle(w, 420); }
  w.querySelectorAll('.of-o button').forEach(b => b.setAttribute('aria-checked', b.dataset.p === k));
  const dit = (e, h) => { if (e && e.dataset.h !== h) { e.innerHTML = h; e.dataset.h = h; finTxt(e); if (!RM()) e.animate([{ opacity: 0 }, { opacity: 1 }], 220); } };
  const D = ofDeux(k); w.querySelector('.of-c').classList.toggle('of-1', !D[1]); D.forEach((t, i) => { const b = B[i]; b.dataset.p = t.p; b.dataset.an = t.an; b.setAttribute('aria-checked', !!t.on);
    [['.of-pl', t.l], ['.of-pt', t.t], ['small', t.s ? T('month') : ''], ['.of-rem', t.r ? `\u2212${t.r}\u00a0%` : '']].forEach(([s, h]) => dit(b.querySelector(s), h)); roule(b.querySelector('.of-px'), ofEur(t.n)); });
  dit(w.querySelector('.of-ph span'), T('ph' + k.toUpperCase())); w.querySelector('.of-ph').setAttribute('aria-label', ofDosL(k)); w.querySelector('.cv-pay b').textContent = ofBouton(k); w.querySelector('.cv-after').textContent = ofPied(k); w.classList.toggle('bientot', !ofPret(k)); finTxt(w.querySelector('.pw-f')); pwQuick();
}
const ofDosL = k => `${pwT('dosT')} : ${pwT('do' + k.toUpperCase()).join(', ')}`;
/* « Bientôt » : la formule n'est pas encore vendue. La personne peut demander à être prévenue ; c'est gardé sur son téléphone, et l'appli tient parole (ofTient) */
const ofVeut = () => (ls.get('cplie-veut') || '').split(',').filter(k => OF[k]);
function ofNote(k) { const w = SH.querySelector('.cv-pw.of'), V = ofVeut(), on = !V.includes(k); ls.set('cplie-veut', (on ? [...V, k] : V.filter(x => x !== k)).join(',') || null); hap(on ? [10, 40, 18] : 8); if (on && realPay()) cnt('veut' + k); toast(on ? pwT('btT') : pwT('btX')); if (w) ofMaj(w); }
function ofTient() { const V = ofVeut(), P = V.filter(k => OF[k].pret); if (!P.length) return; ls.set('cplie-veut', V.filter(k => !P.includes(k)).join(',') || null); S.after = 'stay'; S.plan = P[0]; setTimeout(() => { if (S.screen !== 'accueil' || SH.classList.contains('open')) return ls.set('cplie-veut', V.join(',')); toast(PW.fr.btR.replace('{f}', PW.fr[P[0]])); }, 1200); }
/* Le moteur vient de dire ce qu'il vend alors que la page est déjà ouverte : l'année apparaît à côté, sans prendre la place du prix choisi (le bouton ne change jamais de prix sous le doigt) */
function ofVendu() { const w = SH.querySelector('.cv-pw.of:not(.bv)'), n = w && w.querySelector('.k-m .ca-n'); if (!n) return; if (ofAnOk('m') && !w.querySelector('.k-m .ca-v')) { S.an = false; n.insertAdjacentHTML('afterend', `<b class="ca-v">${ofFin()}</b>`); } ofMaj(w); }
/* La barre du haut du téléphone prend la couleur de la page */
const ofTeinte = k => { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = { u: '#372B70', m: '#3B1F92', f: '#524781', a: '#0C5649', x: '#2A0B45' }[k]; };
/* Un prix touché : la formule, ou la durée. La carte se retourne et revient gravée (ou non) de sa date de fin */
function ofPrend(p, an) {
  const w = SH.querySelector('.cv-pw.of'), L = ofListe(); if (!w) return; const chg = p !== 'u' && ofAnOk(p) && an !== !!S.an; if (chg) S.an = an; hap(8);
  if (p !== S.plan) return ofBouge(L.indexOf(p), 1); if (!chg) return;
  const c = w.querySelector('.of-k.on .ca'); if (c && !OFV && !RM()) { c.classList.remove('tour'); void c.offsetWidth; c.classList.add('tour'); setTimeout(() => hap(10), 330); } ofMaj(w);
}
const ofBouton = k => ofVa()?.[0] ?? (!ofPret(k) ? pwT(ofVeut().includes(k) ? 'btO' : 'btN') : `${k === 'u' ? pwT('payU') : pwT({ m: 'payM', f: 'payF', a: 'payA' }[k])} · ${ofPrix(k)}${k === 'u' || ofAn(k) ? '' : pwT('month')}`);
const ofPied = k => !ofPret(k) ? pwT(ofVa() ? 'btD' : 'btP').replace('{f}', pwT(k)) : ofVa()?.[2] ?? (k === 'u' ? pwT('footU') : S.essai || vend().n ? `${pwT('quo').replace('{n}', S.essai ? OF[k].n : vend().n)}, ${pwT(ofAn(k) ? 'quA' : 'quL')}.` : pwT('foot')); // la limite se lit avant de payer (notes/FAITS-JURIDIQUES.md), et c'est celle que le moteur applique

/* Le temps qui reste, seconde par seconde : la vraie date limite lue sur le courrier (jusqu'à minuit), ou la vraie fin du prix de bienvenue */
let OFH = 0;
function ofReste(ms, co) { const T = pwT('tps'), s = Math.max(0, Math.floor(ms / 1000)), j = Math.floor(s / 86400), z = n => String(n).padStart(2, '0'); return j > 30 ? `${j}\u00a0${T[4]}` : co && j ? `${j}\u00a0${T[0]}\u00a0${Math.floor(s / 3600) % 24}\u00a0${T[1]}` : `${j ? `${j}\u00a0${T[0]}\u00a0` : ''}${z(Math.floor(s / 3600) % 24)}:${z(Math.floor(s / 60) % 60)}:${z(s % 60)}`; }
function ofHeure() {
  clearTimeout(OFH); const E = SH.classList.contains('open') ? [...SH.querySelectorAll('[data-fin]')] : []; if (!E.length) return; const n = Date.now();
  E.forEach(e => { const t = ofReste(+e.dataset.fin - n, e.dataset.co); if (e.textContent !== t) e.textContent = t; }); OFH = setTimeout(ofHeure, 1000 - n % 1000);
}
/* Le doigt fait glisser les cartes ; un petit coup suffit pour passer à la suivante */
document.addEventListener('pointerdown', e => {
  const z = e.target.closest && e.target.closest('.of-z'); if (!z) return; const x0 = e.clientX, y0 = e.clientY, i0 = OFX, n = z.querySelectorAll('.of-k').length - 1, pas = (OFV || OFP) * OFZ; let on = false, lx = x0, lt = e.timeStamp, v = 0;
  const va = m => { if (m.pointerId !== e.pointerId) return; const dx = m.clientX - x0, dy = m.clientY - y0;
    if (!on) { if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) return fin(); if (Math.abs(dx) < 7) return; on = true; z.setPointerCapture(e.pointerId); }
    m.stopPropagation(); const dt = m.timeStamp - lt; if (dt > 0) { v = .6 * v + .4 * (m.clientX - lx) / dt; lx = m.clientX; lt = m.timeStamp; }
    let x = i0 - dx / pas; if (x < 0) x *= .3; if (x > n) x = n + (x - n) * .3; ofBouge(x); };
  const fin = m => { removeEventListener('pointermove', va, true); removeEventListener('pointerup', fin, true); removeEventListener('pointercancel', fin, true); if (!on) return;
    if (m && m.timeStamp - lt > 90) v = 0; const d = OFX - i0, vite = -v * Math.sign(d); // un geste dans un sens : une carte ; assez loin, ou assez vif même s'il est court ; ramené en arrière : on revient
    ofBouge(Math.max(0, Math.min(n, Math.round(i0) + (vite > .22 && Math.abs(d) > .04 || (Math.abs(d) > .3 && vite > -.22) ? Math.sign(d) : 0))), 1);
    if (m && m.type === 'pointerup') { const stop = k => { k.stopPropagation(); k.preventDefault(); }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 60); } };
  addEventListener('pointermove', va, { capture: true, passive: true }); addEventListener('pointerup', fin, true); addEventListener('pointercancel', fin, true);
}, { passive: true });
