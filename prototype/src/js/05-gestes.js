/* ---------- Gestes, vibrations, ouverture de l'appareil photo, « C'est plié » ---------- */
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hap = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
/* « C'est plié » : même écran que la fin du paiement (papier qui se plie en enveloppe, logo, C-Plié), avec le reçu de l'envoi.
   o = { gain, org, lbl, sent } ; then = suite (navigation) quand on touche « Terminé ». */
const plieOf = x => ({ f: formeOf(x), arn: !!x.arn, gain: +x.gain || 0, org: dosOrg(x).replace(/&amp;/g, '&'), lbl: x.sens === 'recupere' ? 'À récupérer' : x.sens === 'economise' ? 'Économisé' : 'Évité' });
function shareText(t, url = location.origin + location.pathname) {
  (navigator.share ? navigator.share({ title: 'C-Plié', text: t, url }) : Promise.reject({ name: 'x' })).catch(er => {
    if (er && er.name === 'AbortError') return;
    (navigator.clipboard ? navigator.clipboard.writeText(t + ' ' + url) : Promise.reject()).then(() => toast('Texte copié : colle-le où tu veux.')).catch(() => toast('Partage impossible ici.', false));
  });
}
function plieFX(o = {}, then) {
  if (document.querySelector('.cv-cel')) return then && then();
  const g = +o.gain > 0 ? Math.round(+o.gain * 100) / 100 : 0, org = p => o.org ? ' ' + esc(orgAvec(o.org, p)) : '';
  const hh = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const row = (k, v) => `<div class="cl-row"><span>${k}</span><b>${v}</b></div>`;
  const rowsHTML = (g ? `<div class="cl-row"><span>${esc(o.lbl || 'Gardés')}</span><b class="cl-g" dir="ltr">${pwEur(g)}</b></div>` : '')
    + row(o.sent ? 'Envoyée' : 'Réglé', `Aujourd'hui, ${hh}`) + row('Statut', `${I('check', 14, 'currentColor', 2.8)}Plié`);
  cvCelebrate({ sub: o.arn ? o.sent ? 'Ta lettre est partie à ta banque.' : 'Arnaque évitée. Bien joué !' : o.sent ? `Ta ${(o.f || 'courrier') === 'courrier' ? 'lettre' : 'réponse'} est partie${org('à')}.` : (o.f || 'courrier') === 'courrier' ? `Courrier${org('de')} réglé.` : `Ton ${FO[o.f][5]} est réglé.`, rowsHTML, cta: 'Terminé', hap: 1,
    share: g ? `J'ai gardé ${fmtE(g)} dans ma poche grâce à C-Plié, l'appli qui règle tes courriers.` : '' }, then);
}
document.addEventListener('click', e => { if (e.target.closest('.btn,.gl,.tab,.fab,.itr,.ck,.poc-c,.op')) hap(6); }, { passive: true });
/* La glissière (60-resultat.js) : elle suit le doigt ; dès qu'on la lâche, où qu'on soit, elle finit seule et l'offre s'ouvre. Clavier et lecteur d'écran : un bouton normal. */
const glPos = (g, x, ms) => { const [k, r, d, t] = ['.gl-k', '.gl-l', '.gl-g>i', '.gl-t'].map(s => g.querySelector(s)), m = g.clientWidth - k.offsetWidth - 2 * k.offsetLeft, v = Math.max(0, Math.min(m, x)), w = ms ? `transform ${ms}ms cubic-bezier(.3,.9,.3,1),opacity ${ms}ms` : 'none';
  [k, r, d, t].forEach(e => { e.style.transition = w; }); k.style.transform = `translate3d(${v}px,0,0)${g.classList.contains('tenu') && !ms ? ' scale(.965)' : ''}`; r.style.transform = v ? `translate3d(${v - m}px,0,0)` : ''; d.style.transform = v ? `translate3d(${v / m * -18}px,0,0)` : ''; t.style.opacity = v ? Math.max(0, 1 - v / m * 1.9) : ''; return v / m; };
function glVa(g) {
  if (g.dataset.va) return; g.dataset.va = 1; const ms = RM() ? 1 : 260;
  g.classList.add('tenu'); glPos(g, 1e4, ms); setTimeout(() => { g.classList.add('ouvert'); hap([10, 30, 16]); }, ms * .7);
  setTimeout(() => { if (!g.isConnected) return; g.dataset.va = 2; g.click(); setTimeout(() => { delete g.dataset.va; g.classList.remove('ouvert', 'tenu'); glPos(g, 0, 300); }, 700); }, ms + 130);
}
document.addEventListener('pointerdown', e => {
  const g = e.target.closest('.gl'); if (!g || g.dataset.va || e.button) return;
  let cran = 0; const x0 = e.clientX, id = e.pointerId, bouge = v => { if (v.pointerId !== id) return; const n = glPos(g, (v.clientX - x0) * g.offsetWidth / g.getBoundingClientRect().width) * 6 | 0; if (n !== cran) { cran = n; hap(5); } };
  const fin = v => { if (v.pointerId !== id) return; removeEventListener('pointermove', bouge); ['pointerup', 'pointercancel'].forEach(k => removeEventListener(k, fin)); v.type === 'pointerup' ? glVa(g) : (g.classList.remove('tenu'), glPos(g, 0, 240)); };
  g.classList.add('tenu'); addEventListener('pointermove', bouge, { passive: true }); ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, fin));
}, { passive: true });
document.addEventListener('click', e => { const g = e.target.closest('.gl'); if (!g || g.dataset.va === '2') return; e.stopPropagation(); e.preventDefault(); glVa(g); }, true);
/* Ce qu'on touche (la carte Scanner, le bouton du bas, « Scanner mon premier courrier ») s'agrandit jusqu'à remplir l'écran : violet, puis nuit, puis l'appareil photo apparaît dedans.
   L'écran photo se prépare dessous pendant ce temps : l'appareil est déjà en train de s'ouvrir. */
document.addEventListener('click', e => {
  const src = e.target.closest('[data-go="scan"]'); if (!src || RM() || (inApp && sansCompte()) || S.screen === 'scan' || !app.animate || (S.screen === 'bienvenue' && S.stack[S.stack.length - 1] === 'scan')) return; // mode d'emploi ouvert depuis le scanner : 80-noyau.js y retourne
  e.stopPropagation(); e.preventDefault(); closeSheet();
  const o = src.querySelector('[data-ouv]') || src, r = o.getBoundingClientRect(), R = app.getBoundingClientRect(), c = getComputedStyle(o).borderTopLeftRadius, rad = Math.min(/%/.test(c) ? 99 : parseFloat(c) || 20, r.width / 2, r.height / 2), px = v => Math.max(0, v).toFixed(1) + 'px';
  const m = document.createElement('div'), old = scr(); m.className = 'ouv'; m.innerHTML = '<i></i>';
  resetPages(); S.stack.push(S.screen); S.screen = 'scan'; marche(); render('dessous'); app.parentElement.appendChild(m);
  m.firstChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 340, delay: 130, easing: 'ease', fill: 'both' });
  const a = m.animate([{ clipPath: `inset(${px(r.top - R.top)} ${px(R.right - r.right)} ${px(R.bottom - r.bottom)} ${px(r.left - R.left)} round ${px(rad)})` }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' });
  const fin = () => { old && old.remove(); m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = () => m.remove(); }; a.finished.then(fin, fin);
}, true);
