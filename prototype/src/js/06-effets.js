/* ---------- Les effets « waouh » ----------
   Seulement transform et opacity : c'est la carte graphique qui travaille. Rien ne tourne quand plus rien ne bouge.
   Tout reste immobile si la personne a demandé « moins d'animations » (RM). */

/* Le reflet du métal : un éclat passe à l'arrivée, puis il suit l'inclinaison du téléphone, comme sur une carte en métal */
const reflet = '<span class="rfl" aria-hidden="true"><i></i><u></u></span>';

/* Le téléphone penche, ou le doigt se pose sur un bloc : les reflets glissent, les objets (data-penche) se décollent un peu */
const PN = { tx: 0, ty: 0, x: 0, y: 0, b: null, raf: 0, L: [] };
function penchePas() {
  PN.x += (PN.tx - PN.x) * .13; PN.y += (PN.ty - PN.y) * .13;
  const fini = Math.abs(PN.tx - PN.x) + Math.abs(PN.ty - PN.y) < .006, x = PN.x, y = PN.y;
  PN.L.forEach(([el, o]) => { if (o === 2) { if (!el.closest('.pose')) el.style.cssText = ofRai(el.d ?? +el.dataset.d, x); return; } el.style.transform = o ? `perspective(620px) translate3d(${(x * 7).toFixed(2)}px,${(y * 5).toFixed(2)}px,0) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)` : `translate3d(${(x * 34).toFixed(2)}%,0,0)`; });
  PN.raf = fini ? 0 : requestAnimationFrame(penchePas);
}
function penche(x, y) {
  const b = v => Math.max(-1, Math.min(1, v)); PN.tx = b(x); PN.ty = b(y);
  if (!PN.raf && PN.L.length && Math.abs(PN.tx - PN.x) + Math.abs(PN.ty - PN.y) > .025) PN.raf = requestAnimationFrame(penchePas);
}
const pencheOn = sc => { PN.L = RM() ? [] : [...sc.querySelectorAll('[data-penche]')].map(e => [e, 1]).concat([...sc.querySelectorAll('.rfl>i')].map(e => [e, 0]), [...sc.querySelectorAll('.ca-r')].map(e => [e, 2])); if (PN.L.length && Math.abs(PN.x) + Math.abs(PN.y) > .01 && !PN.raf) PN.raf = requestAnimationFrame(penchePas); };
addEventListener('deviceorientation', e => {
  if (e.gamma == null || !PN.L.length || document.hidden) return;
  if (!PN.b) PN.b = [e.gamma, e.beta]; const b = PN.b; b[0] += (e.gamma - b[0]) * .02; b[1] += (e.beta - b[1]) * .02; // la position naturelle de la main devient le repos
  penche((e.gamma - b[0]) / 16, (e.beta - b[1]) / 18);
});
document.addEventListener('pointerdown', e => {
  const z = e.target.closest('.scn,.pr,.gn,.jg,.so-g'); if (!z || !PN.L.length) return;
  const r = z.getBoundingClientRect(), pos = v => penche(((v.clientX - r.left) / r.width - .5) * 1.7, ((v.clientY - r.top) / r.height - .5) * 1.5), fin = () => { penche(0, 0); ['pointerup', 'pointercancel'].forEach(k => removeEventListener(k, fin)); removeEventListener('pointermove', pos); };
  pos(e); addEventListener('pointermove', pos, { passive: true }); ['pointerup', 'pointercancel'].forEach(k => addEventListener(k, fin));
}, { passive: true });

/* La lettre du bloc violet se fait lire : la lumière descend, le surligneur passe, la coche arrive. Quatre fois au plus, puis elle reste lue. */
function lettreLue(sc) {
  const l = sc.querySelector('.scn-l'), h = sc.querySelector('.scroll'); if (!l) return; if (RM()) return l.classList.add('lu');
  const plus = (f, t) => timers.push(setTimeout(f, t)); let n = 0;
  const tour = () => {
    if (!l.isConnected) return; if (document.hidden || h.scrollTop > 260) return plus(tour, 2500);
    l.classList.remove('lu', 'lit'); void l.offsetWidth; l.classList.add('lit'); plus(() => l.classList.add('lu'), 1750);
    if (++n < 4) plus(() => { l.classList.remove('lu', 'lit'); plus(tour, 700); }, 8200);
  };
  plus(tour, 750);
}

/* Un titre qui se dit mot après mot */
const mots = t => esc(finT(nbsp(t))).split(' ').map((m, i) => `<span class="mo" style="--i:${Math.min(i, 16)}">${m}</span>`).join(' ');

/* Ce qui est plus bas dans la page ne s'anime qu'au moment où on le voit (data-vu) : à moitié visible ou, s'il est plus grand que l'écran, dès qu'il en remplit une bonne part (sinon il resterait caché) */
function quandVu(sc, quiet) {
  const L = [...sc.querySelectorAll('[data-vu]')]; if (!L.length) return;
  if (quiet || RM() || !window.IntersectionObserver) return L.forEach(e => e.classList.add('vu', 'calme'));
  const o = new IntersectionObserver(E => E.forEach(e => { if (e.intersectionRatio > .48 || e.intersectionRect.height > innerHeight * .4) { e.target.classList.add('vu'); o.unobserve(e.target); e.target.querySelectorAll('[data-countint]').forEach(compte); } }), { threshold: [.1, .2, .3, .4, .5] }); L.forEach(e => o.observe(e));
}
/* Un nombre qui monte de zéro (le compteur de vitesse) */
function compte(el) { const to = +el.dataset.countint, t0 = performance.now(), st = t => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }

/* La jauge d'« À faire » : un arc par courrier, le plus gros d'abord, et la somme qui monte au milieu */
const JG = [130, 122, 106, 198]; // centre x, centre y, rayon, ouverture en degrés
function arc(a, b) { const [x, y, r, o] = JG, p = t => { const g = (90 + o / 2 - t * o) * Math.PI / 180; return `${(x + r * Math.cos(g)).toFixed(2)} ${(y - r * Math.sin(g)).toFixed(2)}`; }; return `M${p(a)}A${r} ${r} 0 ${(b - a) * o > 180 ? 1 : 0} 1 ${p(b)}`; }
function jauge() {
  const L = dosOpen().concat(relDue()).map(x => +x.gain || 0).filter(g => g > 0).sort((a, b) => b - a), T = L.reduce((s, g) => s + g, 0); if (!T) return '';
  const P = L.slice(0, 3); if (L.length > 3) P.push(L.slice(3).reduce((s, g) => s + g, 0));
  const W = P.map(g => Math.max(.09, g / T)), som = W.reduce((s, w) => s + w, 0), n = P.length, esp = n > 1 ? .052 : 0; let at = 0;
  const S0 = W.map((w, k) => { const l = w / som * (1 - esp * (n - 1)), s = arc(at, at + l); at += l + esp; return `<path class="${['ja', 'jb', 'jc', 'jd'][k]}" pathLength="1" style="--k:${k}" d="${s}"/>`; }).join('');
  return `<div class="jg metal nuit">${reflet}<svg viewBox="0 0 260 146" width="260" height="146" aria-hidden="true"><path class="jf" d="${arc(0, 1)}"/>${S0}</svg><p><small>À gagner</small><b dir="ltr" data-monte="${Math.round(T)}">${fmtE(Math.round(T))}</b><span>avec ${L.length > 1 ? `${L.length} courriers` : 'un courrier'}</span></p></div>`;
}
