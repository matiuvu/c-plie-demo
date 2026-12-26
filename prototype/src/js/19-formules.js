/* ---------- Les formules ----------
   L'écran de l'offre : une carte par formule, qu'on fait glisser du doigt. La carte de membre est en métal usiné en cercles autour
   du médaillon ; la lumière est un éventail de rayons centré dessus, qui tourne avec le doigt et avec le téléphone (css/34-offre.css).
   Tout ce qui décrit une formule est ici : pour en ajouter une, une ligne dans OF et ses mots dans PW (20-offre.js). Les prix sont en centimes. */
const OF = { // pret : la formule est vendue pour de vrai (prix chez Stripe, limite et droits dans le moteur). Sans « pret », elle ne s'affiche que dans un essai (S.essai).
  u: { prix: 199, pret: 1 },
  m: { cl: 'k-m', prix: 499, an: 4990, n: 10, pret: 1 },
  f: { cl: 'k-f', prix: 999, an: 9990, n: 20, qui: 6 },
  a: { cl: 'k-a', prix: 1499, an: 14990, n: 20 }
};
const ofListe = () => ['u', 'm', 'f', 'a'].filter(k => (k !== 'u' || pwCtx() === 'real') && (OF[k].pret || (S.essai && (k !== 'a' || S.essai > 1))));
const ofAnOk = () => !!S.essai; // le paiement à l'année n'existe pas encore chez Stripe
const ofAn = k => !!(S.an && ofAnOk() && OF[k].an); // payé pour un an
const ofEur = c => pwLang() === 'en' ? '€' + (c / 100).toFixed(2) : (c / 100).toLocaleString('fr-FR', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 }).replace(/\s/g, '\u202f') + '\u00a0€';
const ofPrix = k => ofEur(ofAn(k) ? OF[k].an : OF[k].prix);

/* Le logo dans son médaillon (le même que sur la glissière), le C et son point menthe */
const logoC = () => { const id = 'c' + Math.random().toString(36).slice(2, 7); return `<svg width="35" height="35" viewBox="0 0 100 100"><defs><linearGradient id="${id}h" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient><linearGradient id="${id}b" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".5" stop-color="#7A52FF"/><stop offset="1" stop-color="#B9A3FF"/></linearGradient></defs><g transform="translate(-8 -7) scale(1.14)"><path d="${RUBAN[1]}" fill="url(#${id}b)"/><path d="${RUBAN[0]}" fill="url(#${id}h)"/><path d="M24 59.8 34.3 47.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="77.5" cy="74" r="5.4" fill="#3EF0B0"/><circle cx="76.1" cy="72.4" r="1.7" fill="#fff" opacity=".75"/></g></svg>`; };
/* Une carte en métal, un coin plié. nom : gravé en grand ; bas : le nom de la personne, si elle a un compte */
function ofCarte(k, nom, bas, d = 0) {
  const id = 'o' + Math.random().toString(36).slice(2, 7);
  return `<span class="ca ${OF[k].cl}"><i class="ca-o"></i>${k === 'f' ? '<i class="ca-d d1"><i></i></i><i class="ca-d d2"><i></i></i>' : ''}<i class="ca-e"></i><span class="ca-f"><i class="ca-r" data-d="${d}" style="${ofRai(d, 0)}"></i><i class="ca-b"></i><span class="ca-m">${logoC()}</span><b class="ca-w">C-<i>Plié</i></b><b class="ca-n">${nom}</b><span class="ca-t">${bas}</span></span><svg class="ca-p" viewBox="0 0 25 25"><defs><linearGradient id="${id}" x1="1" y1="0" x2="0" y2="1"><stop offset=".48" stop-color="var(--pl3)"/><stop offset=".62" stop-color="var(--pl2)"/><stop offset=".86" stop-color="var(--pl1)"/></linearGradient><filter id="${id}f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.2"/></filter></defs><path d="M-2 3 L22 27 L9 27 Q-2 27 -2 16 Z" fill="rgba(8,0,50,.5)" filter="url(#${id}f)"/><path d="M0 0 L25 25 L6.5 25 Q0 25 0 18.5 Z" fill="url(#${id})"/><path d="M0 0 L25 25" stroke="#fff" stroke-opacity=".75" stroke-width=".9"/></svg></span>`;
}
/* Un seul courrier : ce n'est pas une carte de membre, c'est une enveloppe scellée */
function ofPli(mot) {
  const id = 'e' + Math.random().toString(36).slice(2, 7), g = (n, a, S) => `<linearGradient id="${id}${n}" x1="${a[0]}" y1="${a[1]}" x2="${a[2]}" y2="${a[3]}">${S.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  return `<span class="ca k-u"><i class="ca-o"></i><svg class="ca-s" viewBox="0 0 248 156"><defs>${g('a', [0, 0, 1, 0], [[0, '#F7F4FF'], [.46, '#D3CBE9']])}${g('b', [1, 0, 0, 0], [[0, '#EEEAFA'], [.46, '#CBC2E4']])}${g('c', [0, 0, 0, 1], [[0, '#FFFFFF'], [1, '#E4DFF2']])}${g('d', [0, 0, 0, 1], [[0, '#FFFFFF'], [.6, '#F6F3FD'], [1, '#E9E4F6']])}<clipPath id="${id}k"><rect width="248" height="156" rx="13"/></clipPath><filter id="${id}s" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="2.4" stdDeviation="3" flood-color="#2A1670" flood-opacity=".42"/></filter></defs><g clip-path="url(#${id}k)"><path fill="url(#${id}a)" d="M0 0H124V156H0z"/><path fill="url(#${id}b)" d="M124 0H248V156H124z"/><path fill="url(#${id}c)" filter="url(#${id}s)" d="M-6 162 112 78Q124 70 136 78L254 162z"/><path d="M-6 162 112 78Q124 70 136 78L254 162" fill="none" stroke="#fff" stroke-width="1.1"/><path fill="url(#${id}d)" filter="url(#${id}s)" d="M-6-6 111 86Q124 96 137 86L254-6z"/><path d="M-6-6 111 86Q124 96 137 86L254-6" fill="none" stroke="#fff" stroke-width="1.2"/></g><rect x=".6" y=".6" width="246.8" height="154.8" rx="12.4" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="1.2"/></svg><span class="ca-m">${logoC()}</span><span class="ca-t">${mot}</span></span>`;
}
/* La place d'une carte, d pas à droite (ou à gauche) de celle du milieu */
const OFP = 206; // l'écart entre deux cartes
const ofPlace = d => { const a = Math.min(1.6, Math.abs(d)); return `transform:translate3d(${(d * OFP).toFixed(1)}px,${(a * 3).toFixed(1)}px,0) perspective(760px) rotateY(${(-Math.max(-1.6, Math.min(1.6, d)) * 26).toFixed(1)}deg) scale(calc(var(--z)*${(1 - a * .17).toFixed(3)}));opacity:${Math.max(0, 1 - a * .42).toFixed(3)};z-index:${20 - Math.round(a * 8)}`; };
const ofRai = (d, x) => `transform:rotate(${(-d * 52 + x * 34).toFixed(1)}deg)`; // l'angle de la lumière : la place de la carte, plus l'inclinaison du téléphone (x)
function ofScene(L, at) {
  const nom = ((ME && ME.name) || '').trim(), qui = esc(nom.length > 20 ? prenom() : nom);
  return `<div class="of-z" aria-hidden="true">${L.map((k, i) => { const d = i - at; return `<span class="of-k ${d ? '' : 'on'}" data-act="plan" data-p="${k}" style="${ofPlace(d)};--d:${Math.abs(d)}">${k === 'u' ? ofPli(estArn(S.real) ? 'Ta banque' : esc(net(orgCourt(S.real.data.organisme || ''), 28))) : ofCarte(k, pwT(k), qui, d)}</span>`; }).join('')}</div>`;
}
/* Tout suit la carte du milieu : la formule choisie, ce qui est compris, le bouton. x : la place du doigt, entre deux cartes */
function ofBouge(x, lache) {
  const w = SH.querySelector('.cv-pw.of'); if (!w) return; const K = [...w.querySelectorAll('.of-k')], n = Math.max(0, Math.min(K.length - 1, Math.round(x)));
  if (lache) { x = n; w.classList.add('pose'); clearTimeout(OFT); OFT = setTimeout(() => w.classList.remove('pose'), 850); } else w.classList.remove('pose'); OFX = x;
  K.forEach((e, i) => { const d = i - x; e.style.cssText = `${ofPlace(d)};--d:${Math.abs(i - n)}`; e.classList.toggle('on', i === n); const r = e.querySelector('.ca-r'); if (r) { r.d = d; r.style.cssText = ofRai(d, PN.x); } });
  const t = w.querySelector('.of-t'); if (t) t.style.transform = `translate3d(${(Math.max(0, Math.min(K.length - 1, x)) * 100).toFixed(2)}%,0,0)`;
  if (K[n].dataset.p !== S.plan) { S.plan = K[n].dataset.p; hap(8); ofMaj(w); }
}
let OFX = 0, OFT = 0;
function ofMaj(w) { // les mots de la formule choisie
  const k = S.plan, an = ofAn(k); w.classList.toggle('an', !!S.an);
  w.querySelectorAll('.of-c button').forEach(b => b.setAttribute('aria-checked', b.dataset.p === k));
  w.querySelectorAll('[data-of]').forEach(e => e.classList.toggle('on', e.dataset.of.split(' ').includes(k)));
  const s = w.querySelector('.of-an'); if (s) { s.setAttribute('aria-checked', !!S.an); s.querySelector('.itr').classList.toggle('on', !!S.an); }
  const b = w.querySelector('.cv-pay b'); b.textContent = ofBouton(k); const f = w.querySelector('.cv-after'); f.textContent = ofPied(k); const g = w.querySelector('.cv-wal'); if (g) g.outerHTML = walHint(); finTxt(w.querySelector('.pw-f')); pwQuick();
}
const ofBouton = k => k === 'u' ? pwT('payU') : `${pwT({ m: 'payM', f: 'payF', a: 'payA' }[k])} · ${ofPrix(k)}${ofAn(k) ? '' : pwT('month')}`;
const ofPied = k => k === 'u' ? pwT('footU') : ofAn(k) ? pwT('footA') : pwT('foot');
/* Le doigt fait glisser les cartes ; un petit coup suffit pour passer à la suivante */
document.addEventListener('pointerdown', e => {
  const z = e.target.closest && e.target.closest('.of-z'); if (!z) return; const x0 = e.clientX, y0 = e.clientY, i0 = OFX, n = z.children.length - 1; let on = false, lx = x0, lt = e.timeStamp, v = 0;
  const va = m => { if (m.pointerId !== e.pointerId) return; const dx = m.clientX - x0, dy = m.clientY - y0;
    if (!on) { if (Math.abs(dy) > 9 && Math.abs(dy) > Math.abs(dx)) return fin(); if (Math.abs(dx) < 7) return; on = true; z.setPointerCapture(e.pointerId); }
    m.stopPropagation(); const dt = m.timeStamp - lt; if (dt > 0) { v = .6 * v + .4 * (m.clientX - lx) / dt; lx = m.clientX; lt = m.timeStamp; }
    let x = i0 - dx / OFP; if (x < 0) x *= .3; if (x > n) x = n + (x - n) * .3; ofBouge(x); };
  const fin = m => { removeEventListener('pointermove', va, true); removeEventListener('pointerup', fin, true); removeEventListener('pointercancel', fin, true); if (!on) return;
    const c = OFX - v * .9, r = Math.round(c); ofBouge(Math.max(0, Math.min(n, Math.max(Math.round(i0) - 1, Math.min(Math.round(i0) + 1, r)))), 1);
    if (m && m.type === 'pointerup') { const stop = k => { k.stopPropagation(); k.preventDefault(); }; addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => removeEventListener('click', stop, true), 60); } };
  addEventListener('pointermove', va, { capture: true, passive: true }); addEventListener('pointerup', fin, true); addEventListener('pointercancel', fin, true);
}, { passive: true });
