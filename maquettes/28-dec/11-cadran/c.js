const $ = s => document.querySelector(s), RM = matchMedia('(prefers-reduced-motion:reduce)').matches, N = ' ';
const ic = (n, t) => `<svg width="${t}" height="${t}" viewBox="0 0 256 256">${IC[n]}</svg>`;
document.querySelectorAll('svg[data-i]').forEach(s => { const w = s.getAttribute('width'); s.outerHTML = ic(s.dataset.i, w); });
const eur = (a, b) => `<span>${a.replace(/ /g, N)}</span><small>${b ? ',' + b : ''}${N}€</small>`;

/* les courriers en cours : j = jours depuis aujourd'hui (lundi 28 décembre 2026) */
const L = [
  {j: 5, ic: 'car', c: '#2F6BE4', n: 'Amende', m: ['45'], p: 'Dès dimanche, ce sera 68' + N + '€', k: 'o', d: 'Samedi 2 janvier', arc: '#FFAE57'},
  {j: 11, ic: 'coins', c: '#A8417F', n: 'Arvel Recouvrement', m: ['289', '00'], p: '69' + N + '€ sont en trop', k: 'm', d: 'Vendredi 8 janvier', arc: '#4AE3A5'},
  {j: 18, ic: 'fam', c: '#1787B8', n: 'Caf', m: ['487', '32'], p: 'Demande à payer en plusieurs fois', k: '', d: 'Vendredi 15 janvier', arc: '#B7A3FF'},
  {j: 25, ic: 'bank', c: '#B4690E', n: 'Banque', m: ['2', '50'], par: '/mois', p: 'Tu peux refuser et partir sans frais', k: '', d: 'Vendredi 22 janvier', arc: '#B7A3FF'}];
const F = [
  {ic: 'rec', c: '#5A6787', n: 'Finances publiques', p: 'Remboursé le 21 décembre', v: '+214,00' + N + '€', m: 1},
  {ic: 'heart', c: '#1F8F63', n: 'Mutuelle Horizon', p: 'Répondu le 18 décembre', v: '140,00' + N + '€'},
  {ic: 'home', c: '#7A56C9', n: 'Agence immobilière', p: 'Répondu le 9 décembre', v: '112,00' + N + '€'}];
$('#txt').innerHTML = L.map(x => `<div><h1>${x.n}</h1><div class="mt">${x.par ? '+' : ''}${eur(...x.m)}${x.par ? `<small>${x.par}</small>` : ''}</div><p class="${x.k}">${x.p}</p></div>`).join('');
$('#dat').innerHTML = L.map(x => `<div><b>${x.d}</b><span>dans ${x.j} jours</span></div>`).join('');
$('#fini').innerHTML = F.map(x => `<button class="li"><span class="av" style="flex:none;background:${x.c}">${ic(x.ic, 22)}<u>${ic('check', 11)}</u></span><span><b>${x.n}</b><small>${x.p}</small></span><strong class="${x.m ? 'm' : ''}">${x.v}</strong></button>`).join('');

/* le cadran : 3 degrés par jour */
const R = 310, DEG = 3, D2 = Math.PI / 180;
function toile(c) { const k = Math.min(3, Math.max(2, devicePixelRatio || 2)); c.width = c.height = 620 * k; const x = c.getContext('2d'); x.scale(k, k); x.translate(R, R); return x; }
function guilloche(x, sens) { /* le motif gravé des cadrans de montre et des papiers officiels : des rayons ondulés, croisés avec leur miroir */
  x.lineWidth = .8; const n = 200, r0 = R - 35, r1 = 96;
  for (let i = 0; i < n; i++) { const a0 = i / n * Math.PI * 2; x.beginPath();
    for (let r = r0; r >= r1; r -= 1.500) { const a = a0 + sens * .0157 * Math.sin((r0 - r) / 13 * Math.PI) - Math.PI / 2; r === r0 ? x.moveTo(r * Math.cos(a), r * Math.sin(a)) : x.lineTo(r * Math.cos(a), r * Math.sin(a)); }
    x.stroke(); } }
function teinte(x, a) { const g = x.createRadialGradient(0, 0, 96, 0, 0, R - 35); g.addColorStop(0, 'rgba(139,108,255,0)'); g.addColorStop(.55, `rgba(139,108,255,${a * .55})`); g.addColorStop(1, `rgba(150,121,255,${a})`); return g; }
{ const x = toile($('#fond canvas')); x.strokeStyle = teinte(x, .5); guilloche(x, 1); }
{ const x = toile($('#roue canvas')); x.strokeStyle = teinte(x, .5); guilloche(x, -1);
  x.strokeStyle = '#4B3B93'; x.lineWidth = 1; x.beginPath(); x.arc(0, 0, R - 34.500, 0, 7); x.stroke();
  for (let j = -34; j < 80; j++) { const a = (j * DEG - 90) * D2, lun = ((j % 7) + 7) % 7 === 0, c = Math.cos(a), s = Math.sin(a), h = lun ? 15 : 8;
    x.strokeStyle = j < 0 ? '#5A4C95' : lun ? '#F6F4FC' : '#A394DD'; x.lineWidth = lun ? 2 : 1.500; x.lineCap = 'round'; x.beginPath(); x.moveTo((R - 10) * c, (R - 10) * s); x.lineTo((R - 10 - h) * c, (R - 10 - h) * s); x.stroke(); } }
const pins = $('#pins');
pins.style.pointerEvents = 'none';
pins.innerHTML = [-14, -7, 0, 7, 14, 21, 28, 35].map(j => { const d = new Date(2026, 11, 28 + j); return `<div class="pin num" data-j="${j}" style="transform:rotate(${j * DEG}deg)"><span>${d.getDate()}</span></div>`; }).join('') + `<div class="pin auj"><span>aujourd’hui</span></div>` + L.map((x, i) => `<div class="pin" style="transform:rotate(${x.j * DEG}deg)"><button data-p="${i}" style="pointer-events:auto" aria-label="${x.n}"><span class="av" style="background:${x.c}">${ic(x.ic, 28)}</span></button></div>`).join('');
const AJ = $('.auj span'), NB = [...pins.querySelectorAll('.num')], T = [...$('#txt').children], DD = [...$('#dat').children], P = [...pins.querySelectorAll('.av')], H = L.map(x => x.j * DEG);
let ang = 0, sel = 0, jour = 0, raf = 0;
const pt = (a, r) => [R + r * Math.sin(a * D2), R - r * Math.cos(a * D2)].map(v => v.toFixed(2)).join(' ');
function pose() {
  $('#roue').style.transform = `rotate(${-ang}deg)`; pins.style.transform = `rotate(${-ang}deg)`; $('#fond').style.transform = `rotate(${ang * .55}deg)`;
  const a0 = Math.max(-ang, -60); $('#arc').setAttribute('d', ang > 1 ? `M${pt(a0, R - 2)}A${R - 2} ${R - 2} 0 0 1 ${pt(0, R - 2)}` : '');
  let b = 0; H.forEach((h, i) => { if (Math.abs(h - ang) < Math.abs(H[b] - ang)) b = i; });
  H.forEach((h, i) => { const e = (h - ang) / 18, v = Math.max(0, 1 - Math.abs(e) * 1.900);
    T[i].style.opacity = DD[i].style.opacity = v; T[i].style.transform = `translate3d(${(e * 150).toFixed(1)}px,0,0)`; DD[i].style.transform = `translate3d(${(e * 90).toFixed(1)}px,0,0)`; T[i].style.visibility = DD[i].style.visibility = v ? 'visible' : 'hidden';
    P[i].style.transform = `rotate(${(ang - h).toFixed(2)}deg) scale(${(.68 + .32 * Math.max(0, 1 - Math.abs(e) * 1.300)).toFixed(3)})`; });
  AJ.style.opacity = Math.max(0, Math.min(1, (ang - 12) / 3, (25 - ang) / 4));
  NB.forEach(e => { const g = Math.abs(e.dataset.j * DEG - ang); e.firstChild.style.opacity = Math.max(0, Math.min(1, (g - 17) / 5)); });
  $('#arc').style.stroke = L[b].arc; sel = b;
  const j = Math.round(ang / DEG); if (j !== jour) { jour = j; if (tient) try { navigator.vibrate(4); } catch (e) {} }
}
function ressort(but, v = 0) { cancelAnimationFrame(raf); if (RM) { ang = but; return pose(); } let t0 = performance.now(); const w = 13;
  (function pas(t) { const dt = Math.min(.032, Math.max(0, (t - t0) / 1000)); t0 = t; const x = ang - but, a = -w * w * x - 2 * w * v; v += a * dt; ang += v * dt; if (Math.abs(ang - but) < .02 && Math.abs(v) < .3) { ang = but; return pose(); } pose(); raf = requestAnimationFrame(pas); })(t0); }
let tient = false, x0, a0, der = [], bouge = false;
const cad = $('#cad');
cad.addEventListener('pointerdown', e => { if (e.target.closest('#voir')) return; cancelAnimationFrame(raf); tient = true; bouge = false; x0 = e.clientX; a0 = ang; der = [[e.timeStamp, ang]]; });
addEventListener('pointermove', e => { if (!tient) return; const d = e.clientX - x0; if (!bouge && Math.abs(d) < 5) return; if (!bouge) { bouge = true; try { cad.setPointerCapture(e.pointerId); } catch (z) {} } let a = a0 - d / R / D2 * 1.150; const lo = H[0], hi = H[H.length - 1]; if (a < lo) a = lo + (a - lo) * .35; if (a > hi) a = hi + (a - hi) * .35; ang = a; der.push([e.timeStamp, ang]); if (der.length > 5) der.shift(); pose(); });
function lache() { if (!tient) return; tient = false; if (!bouge) return; const [t1, p1] = der[0], [t2, p2] = der[der.length - 1], v = t2 > t1 ? (p2 - p1) / (t2 - t1) * 1000 : 0, vise = ang + v * .12; let b = 0; H.forEach((h, i) => { if (Math.abs(h - vise) < Math.abs(H[b] - vise)) b = i; }); ressort(H[b], v); }
addEventListener('pointerup', lache); addEventListener('pointercancel', lache);
pins.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b || bouge) return; +b.dataset.p === sel ? ouvre(sel) : ressort(H[+b.dataset.p]); });

/* la page d'un courrier */
const lg = (a, b, c, k = '', p = '') => `<div class="lg ${k}">${p}<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span><strong>${c}</strong></div>`;
const e2 = v => v + N + '€', mini = n => `<img class="mini" src="m-${n}.webp" alt="">`;
const G = [
  {s: 'Avis de contravention', v: 'Paie avant dimanche, ou conteste.', b: 'Contester l’amende',
    g: `<div class="col"><div><b>${e2(45)}</b><i style="height:25px;background:#F6F4FC"></i></div><div><b>${e2(68)}</b><i style="height:38px;background:#FFAE57"></i></div><div><b>${e2(180)}</b><i style="height:100px;background:#FF7088"></i></div></div><div class="cl"><span>d’ici samedi</span><span>ensuite</span><span>après 45 jours</span></div>`,
    k: [['Dernier jour à 45' + N + '€', 'sam. 2 janvier'], ['Motif', 'Excès de vitesse'], ['Ton permis', '1 point en moins'], ['La lettre', mini('amende')]]},
  {s: 'Mise en demeure, reçue le 22 décembre', v: `Ne paie pas tout. ${e2(69)} sont en trop.`, b: 'Préparer ma réponse',
    g: `<div class="brr"><i style="flex:220"></i><i style="flex:69"></i></div>${lg('Facture Lumio Télécom', 'Vérifie qu’elle est juste', e2('220,00'), '', '<i></i>')}${lg('Frais de recouvrement', 'Ce n’est pas à toi de payer', e2('69,00'), '', '<i class="o"></i>')}${lg('Reste à payer', '', e2('220,00'), 'tot')}`,
    k: [['Répondre avant', 'ven. 8 janvier'], ['Dossier', 'ARV-55120'], ['La lettre', mini('recouv')]]},
  {s: 'Notification de dette, APL', v: 'Demande avant de tout payer d’un coup.', b: 'Préparer ma demande',
    g: lg('Payer en plusieurs fois', 'La Caf peut dire oui ou non', '') + lg('Demander une remise', 'Si l’argent manque en ce moment', '') + lg('Contester le calcul', 'Tu as 2 mois, c’est gratuit', ''),
    k: [['Répondre avant', 'ven. 15 janvier'], ['Référence', '2026-IND-4821'], ['La lettre', mini('caf')]]},
  {s: 'Nouveaux tarifs, reçus le 22 décembre', v: `Si tu ne dis rien, tu paieras ${e2(30)} de plus par an.`, b: 'Préparer ma lettre',
    g: lg('Aujourd’hui', 'Frais de compte par mois', e2('2,00')) + lg('À partir du 1er mars', 'Si tu ne réponds pas', e2('4,50')),
    k: [['Répondre avant', 'ven. 22 janvier'], ['Partir', 'sans frais']]}];
function remplit(i) { const x = L[i], g = G[i]; $('#fdf').innerHTML = `<div class="fh"><button class="rd" id="fx" aria-label="Fermer">${ic('x', 18)}</button><i></i><button class="rd" aria-label="Plus">${ic('dots', 22)}</button></div>
<div class="fi"><div><div class="mt">${x.par ? '+' : ''}${eur(...x.m)}${x.par ? `<small>${x.par}</small>` : ''}</div><b>${x.n}</b><span>${g.s}</span></div><span class="av" style="background:${x.c}">${ic(x.ic, 30)}</span></div>
<h2 class="fr">${g.v}</h2><div class="gr">${g.g}</div><div class="gr">${g.k.map(z => lg(z[0], '', z[1], 'k')).join('')}</div>`;
  $('.go').firstChild.textContent = g.b; $('#fx').onclick = ferme; }
const fiche = $('#fiche'), home = $('#home'), voile = $('#voile');
let ouv = false;
function ouvre() { if (ouv) return; ouv = true; remplit(sel); fiche.style.visibility = 'visible'; $('#fdf').scrollTop = 0; fiche.style.transition = RM ? 'none' : 'transform .5s var(--e)'; void fiche.offsetWidth; fiche.style.transform = 'none'; home.classList.add('recule'); voile.style.opacity = .5;
  fiche.querySelectorAll('.brr i').forEach((e, i) => RM || e.animate([{transform: 'scaleX(0)'}, {transform: 'none'}], {duration: 520, delay: 260 + i * 120, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards'}));
  fiche.querySelectorAll('.col i').forEach((e, i) => RM || e.animate([{transform: 'scaleY(0)'}, {transform: 'none'}], {duration: 620, delay: 260 + i * 110, easing: 'cubic-bezier(.2,.9,.25,1)', fill: 'backwards'})); }
function ferme() { ouv = false; fiche.style.transition = 'transform .38s var(--e)'; fiche.style.transform = 'translateY(102%)'; home.classList.remove('recule'); voile.style.opacity = 0; setTimeout(() => { if (!ouv) fiche.style.visibility = 'hidden'; }, 400); }
$('#voir').onclick = ouvre;
{ let y0 = null, dy = 0, t0; const z = $('#fdf'); z.addEventListener('touchstart', e => { y0 = z.scrollTop <= 0 ? e.touches[0].clientY : null; dy = 0; t0 = e.timeStamp; }, {passive: true});
  z.addEventListener('touchmove', e => { if (y0 === null) return; dy = e.touches[0].clientY - y0; if (dy > 0 && z.scrollTop <= 0) { if (e.cancelable) e.preventDefault(); fiche.style.transition = 'none'; fiche.style.transform = `translateY(${dy}px)`; } else dy = 0; }, {passive: false});
  z.addEventListener('touchend', e => { if (y0 === null || dy <= 0) return; if (dy > 120 || dy / (e.timeStamp - t0) > .5) ferme(); else { fiche.style.transition = 'transform .3s var(--e)'; fiche.style.transform = 'none'; } }); }

/* le scanner */
const cam = $('#cam'), an = (e, k, o) => e.animate(k, {fill: 'both', easing: 'cubic-bezier(.32,.72,0,1)', ...o});
let camA = [];
function scanne() { const r = $('#scan').getBoundingClientRect(), a = $('#app').getBoundingClientRect(), d = RM ? 1 : 460; cam.style.visibility = 'visible'; $('#mot').textContent = 'Je cherche ta lettre'; camA.forEach(x => x.cancel());
  const dep = `inset(${r.top - a.top}px ${a.right - r.right}px ${a.bottom - r.bottom}px ${r.left - a.left}px round 16px)`; cam.dataset.dep = dep;
  camA = [an(cam, [{clipPath: dep}, {clipPath: 'inset(0px 0px 0px 0px round 0px)'}], {duration: d})];
  const h = $('.vue').offsetHeight + 130, S = [...document.querySelectorAll('.vue s')], y = [.14, .5, .54];
  camA.push(an($('.coin'), [{transform: 'scale(1.12)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 520, delay: 380}));
  camA.push($('#lum').animate([{transform: 'none', opacity: 1}, {transform: `translateY(${h}px)`, opacity: 1}], {duration: 1700, delay: 900, easing: 'cubic-bezier(.45,.05,.55,.95)'}));
  S.forEach((s, i) => camA.push(an(s, [{opacity: 0, transform: 'scale(1.06)'}, {opacity: 1, transform: 'none'}], {duration: 220, delay: 900 + 1700 * (y[i] * .8 + .12)})));
  const w = ++tour; setTimeout(() => w === tour && ($('#mot').textContent = 'Je lis ta lettre'), 900); setTimeout(() => w === tour && ($('#mot').textContent = '69' + N + '€ en trop trouvés'), 2700);
  setTimeout(() => { if (w !== tour) return; ang = H[1]; pose(); ouvre(); setTimeout(() => { cam.style.visibility = 'hidden'; camA.forEach(x => x.cancel()); }, 520); }, 3700); }
let tour = 0;
$('#scan').onclick = scanne;
$('#camx').onclick = () => { tour++; an(cam, [{clipPath: 'inset(0px 0px 0px 0px round 0px)'}, {clipPath: cam.dataset.dep}], {duration: RM ? 1 : 340}).onfinish = e => { cam.style.visibility = 'hidden'; e.target.cancel(); camA.forEach(x => x.cancel()); }; };

/* arrivée : le cadran tourne d'aujourd'hui jusqu'au premier courrier, le trait du scanner passe deux fois */
const q = new URLSearchParams(location.search);
if (q.has('i')) { ang = H[+q.get('i')]; pose(); } else { pose(); setTimeout(() => ressort(H[0]), 350); }
if (q.has('fiche')) ouvre();
RM || $('#trait').animate([{transform: 'translateY(-15px)'}, {transform: 'translateY(15px)'}, {transform: 'translateY(-15px)'}, {transform: 'translateY(15px)'}, {transform: 'none'}], {duration: 3200, delay: 700, easing: 'ease-in-out'});
