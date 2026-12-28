(() => {
const R = matchMedia('(prefers-reduced-motion:reduce)').matches, ap = document.getElementById('ap'), pq = document.getElementById('pq'), N = '\u202f';
const f = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const joue = () => { ap.classList.remove('jo'); void ap.offsetWidth; ap.classList.add('jo');
  if (R) return; const b = ap.querySelectorAll('[data-n]'), t0 = performance.now() + 350;
  const pas = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1100)), e = 1 - Math.pow(1 - k, 4); b.forEach(x => { const n = +x.dataset.n; x.textContent = f(Math.round(n * e)) + (n > 99 ? '\u00a0€' : ''); }); if (k < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
/* le reflet suit la main : le telephone qu'on penche, le doigt, ou la page qui defile */
let v = -.18, c = -.18, tourne = 0; const suit = () => { c += (v - c) * .14; pq.style.setProperty('--rx', c.toFixed(4)); if (Math.abs(v - c) > .001) requestAnimationFrame(suit); else tourne = 0; }, va = x => { v = Math.max(-.42, Math.min(.42, x)); if (!tourne && !R) { tourne = 1; requestAnimationFrame(suit); } };
addEventListener('deviceorientation', e => { if (e.gamma != null) va(e.gamma / 70); }); pq.addEventListener('pointermove', e => { const r = pq.getBoundingClientRect(); va(((e.clientX - r.left) / r.width - .5) * .8); });
document.getElementById('df').addEventListener('scroll', e => va(-.18 + e.target.scrollTop / 500), {passive: true});
const mo = document.querySelector('.mo'); let tm; ap.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.matches('.tb.on')) { document.getElementById('df').scrollTo({top: 0, behavior: 'smooth'}); return joue(); } mo.classList.add('vu'); clearTimeout(tm); tm = setTimeout(() => mo.classList.remove('vu'), 1700); });
window.AC = {joue}; if (document.readyState === 'complete') joue(); else addEventListener('load', joue);
})();
