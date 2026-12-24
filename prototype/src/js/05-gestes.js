/* ---------- Gestes, vibrations, ouverture de l'appareil photo, « C'est plié » ---------- */
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const hap = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
/* « C'est plié » : même écran que la fin du paiement (papier qui se plie en enveloppe, logo, C-Plié), avec le reçu de l'envoi.
   o = { gain, org, lbl, sent } ; then = suite (navigation) quand on touche « Terminé ». */
const plieOf = x => ({ gain: +x.gain || 0, org: dosOrg(x).replace(/&amp;/g, '&'), lbl: x.sens === 'recupere' ? 'À récupérer' : x.sens === 'economise' ? 'Économisé' : 'Évité' });
function shareText(t) {
  const url = location.origin + location.pathname;
  (navigator.share ? navigator.share({ title: 'C-Plié', text: t, url }) : Promise.reject({ name: 'x' })).catch(er => {
    if (er && er.name === 'AbortError') return;
    (navigator.clipboard ? navigator.clipboard.writeText(t + ' ' + url) : Promise.reject()).then(() => toast('Texte copié : colle-le où tu veux.')).catch(() => toast('Partage impossible ici.', false));
  });
}
function plieFX(o = {}, then) {
  if (document.querySelector('.cv-cel')) return then && then();
  const g = +o.gain > 0 ? Math.round(+o.gain * 100) / 100 : 0, org = esc(String(o.org || 'l\'organisme'));
  const hh = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const row = (k, v) => `<div class="cl-row"><span>${k}</span><b>${v}</b></div>`;
  const rowsHTML = (g ? `<div class="cl-row"><span>${esc(o.lbl || 'Gardés')}</span><b class="cl-g" dir="ltr">${pwEur(g)}</b></div>` : '')
    + row(o.sent ? 'Envoyée' : 'Réglé', `Aujourd'hui, ${hh}`) + row('Statut', `${I('check', 14, 'currentColor', 2.8)}Plié`);
  cvCelebrate({ sub: o.sent ? `Ta lettre est partie chez ${org}.` : `Courrier de ${org} réglé.`, rowsHTML, cta: 'Terminé', hap: 1,
    share: g ? `J'ai gardé ${fmtE(g)} dans ma poche grâce à C-Plié, l'appli qui règle tes courriers.` : '' }, then);
}
document.addEventListener('click', e => { if (e.target.closest('.btn,.tab,.fab,.itr,.ck,.un-c,.op')) hap(6); }, { passive: true });
/* Le bouton photo grandit jusqu'à devenir l'écran de l'appareil : un seul rond, agrandi par la carte graphique (aucun calcul de page). */
document.addEventListener('click', e => {
  const src = e.target.closest('[data-go="scan"]'); if (!src || RM() || S.screen === 'scan' || !app.animate) return;
  e.stopPropagation(); e.preventDefault(); closeSheet();
  const from = src.querySelector('i') || src, r = from.getBoundingClientRect(), R = app.getBoundingClientRect(), x = r.left - R.left + r.width / 2, y = r.top - R.top + r.height / 2;
  const d = 56, k = 2 * Math.hypot(Math.max(x, R.width - x), Math.max(y, R.height - y)) / d + .5, m = document.createElement('div'); m.className = 'ouv'; m.innerHTML = '<i></i>';
  m.style.cssText = `left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px`; app.parentElement.appendChild(m); marche();
  const a = m.animate([{ transform: 'scale(.6)' }, { transform: `scale(${k.toFixed(2)})` }], { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' });
  m.firstChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 60, fill: 'both' });
  const ready = new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => { resetPages(); S.stack.push(S.screen); S.screen = 'scan'; render(null); requestAnimationFrame(ok); }))); // l'écran se prépare dessous, l'appareil photo s'ouvre déjà
  Promise.all([ready, a.finished.catch(() => {})]).then(() => { m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'forwards' }).onfinish = () => m.remove(); });
}, true);
