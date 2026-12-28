/* Maquette « Le pli » : une seule lettre, du début à la fin. Rien n'est envoyé, rien n'est payé. */
(() => {
const app = document.querySelector('.app'), $ = s => app.querySelector(s), RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const sc = $('.scene'), cv = $('canvas'), cx = cv.getContext('2d'), NO = 25, NP = 16, C = 9, PLAT = 24;
const im = {o: [], p: []}, hd = {};
let W = 360, H = 648, ecran = 'accueil', pose = ['o', C], occupe = false, tour = 0;
const deux = n => String(n).padStart(2, '0'), born = (v, a, b) => Math.min(b, Math.max(a, v)), mel = (a, b, k) => a + (b - a) * k;
const doux = k => 1 - Math.pow(1 - k, 3), lisse = k => k * k * (3 - 2 * k);
const vib = n => { try { navigator.vibrate && navigator.vibrate(n); } catch (e) {} };
function charge(s, n) { const i = new Image(); i.src = `i/${s}${deux(n)}.webp`; im[s][n] = i; return i.decode().catch(() => {}); }
function dessine(s, n) { n = born(Math.round(n), 0, (s === 'o' ? NO : NP) - 1); const i = im[s][n]; pose = [s, n]; if (i && i.complete && i.naturalWidth) cx.drawImage(i, 0, 0, cv.width, cv.height); net(null); }
function net(n) { for (const k in hd) hd[k].classList.toggle('la', k === n && hd[k].complete); }
function anime(ms, f, c = x => x) { if (RM) ms = Math.min(ms, 1); return new Promise(ok => { const t0 = performance.now(); (function pas(t) { const k = born((t - t0) / ms, 0, 1); f(c(k)); k < 1 ? requestAnimationFrame(pas) : ok(); })(t0); }); }
/* ressort sans rebond : repart de la vitesse du doigt */
function ressort(x, v, but, f, rep = .36) { const w = 2 * Math.PI / rep; let stop = false; const p = new Promise(ok => { if (RM) { f(but); return ok(); } let t = performance.now(); (function pas(n) { if (stop) return; const d = Math.min(.032, (n - t) / 1000); t = n; for (let i = 0; i < 4; i++) { v += (-w * w * (x - but) - 2 * w * v) * d / 4; x += v * d / 4; } if (Math.abs(x - but) < .002 && Math.abs(v) < .02) { f(but); ok(); } else { f(x); requestAnimationFrame(pas); } })(t); }); p.arrete = () => { stop = true; }; return p; }

/* tailles : la scène suit la largeur, la pochette reste sous le pouce */
const FE = {haut: 57 / 464, pli: 206 / 464, rabat: 184 / 360};
let G = {}, dec = 0;
function taille() {
  W = app.clientWidth; H = app.clientHeight; const e = Math.min(3, devicePixelRatio || 1);
  cv.width = 540; cv.height = 972; app.style.setProperty('--w', W + 'px');
  const sous = Math.round(W * FE.rabat), haut = Math.round((H - sous) * FE.haut), pli = Math.round((H - sous) * FE.pli);
  app.style.setProperty('--sous', sous + 'px'); app.style.setProperty('--haut', haut + 'px'); app.style.setProperty('--pli', pli + 'px'); app.style.setProperty('--ecart', born((H - sous - 37 - pli - 14 - 129 - 18) / 2, 8, 20) + 'px');
  app.style.setProperty('--air', born((pli - haut - 102) * .55, 14, 28) + 'px'); app.style.setProperty('--dec', '0px');
  let l = $('.liste').offsetTop + 14; dec = born(l + 128 - (H - 82), 0, 30); if (l + 128 - dec > H - 81) dec = 0; app.style.setProperty('--dec', dec + 'px'); l -= dec; $('.mur').style.transform = sc.style.transform = `translateY(${-dec}px)`; const n = Math.max(1, Math.floor((H - 81 - l) / 64)); app.style.setProperty('--fondu', Math.max(84, H - l - n * 64 + 6) + 'px');
  const l0 = W * .84, l1 = Math.min(W * .9445, (H - haut - 98) / 1.414);
  G = {sous, haut, l0, l1, bas: H - sous, y0: H - sous - Math.round(W * .84 * .121), y1: haut};
  $('.rep').style.width = W * .9445 + 'px'; $('.rep').style.left = (W - W * .9445) / 2 + 'px';
  $('.fin').style.top = Math.round(W * 1.09) + 'px';
  tire(ecran === 'reponse' ? 1 : 0); dessine(...pose); repos();
}
function repos() { const [s, n] = pose; net(s === 'o' ? (n === C ? 'c' : n === PLAT ? 'plat' : null) : (n === 0 ? 'rep' : n === NP - 1 ? 'fin' : null)); }

/* accueil : on tire la lettre pour l'ouvrir */
const acc = $('.acc'), qui = $('.qui'), liste = $('.liste'), barre = $('.barre'), tete = $('.acc .tete');
let k0 = 0;
function ouvre(k) { k0 = k; dessine('o', C + k * (PLAT - C)); const f = born(1 - k * 2.4, 0, 1); for (const e of [qui, liste, tete]) { e.style.opacity = f; } qui.style.transform = liste.style.transform = `translateY(${k * 60}px)`; barre.style.transform = `translateY(${k * 150}px)`; if (k < .004) repos(); }
let res = null, prise = null;
$('.prise').addEventListener('pointerdown', e => { if (ecran !== 'accueil' || occupe) return; res && res.arrete(); tour++; prise = {y: e.clientY, k: k0, t: e.timeStamp, d: 0, v: 0, ly: e.clientY}; $('.prise').setPointerCapture(e.pointerId); });
$('.prise').addEventListener('pointermove', e => { if (!prise) return; const dy = e.clientY - prise.y, dt = Math.max(1, e.timeStamp - prise.t); prise.v = .6 * prise.v + .4 * (e.clientY - prise.ly) / dt * 1000; prise.ly = e.clientY; prise.t = e.timeStamp; prise.d = Math.max(prise.d, Math.abs(dy)); let k = prise.k + dy / (W * .62); if (k < 0) k = k * .15; ouvre(born(k, 0, 1)); });
const lache = e => { if (!prise) return; const p = prise; prise = null; const v = p.v / (W * .62), va = p.d < 6 || k0 + v * .18 > .42; va ? lit(v) : (res = ressort(k0, v, 0, ouvre)); };
$('.prise').addEventListener('pointerup', lache); $('.prise').addEventListener('pointercancel', lache);
$('.prise').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lit(0); } });
async function respire() { const moi = ++tour; await new Promise(r => setTimeout(r, 1500)); if (moi !== tour || ecran !== 'accueil' || RM) return; await anime(420, k => { if (moi === tour) ouvre(.2 * lisse(k)); }); if (moi === tour) { res = ressort(k0, 0, 0, ouvre, .5); } }

/* la lettre s'ouvre, la lumière passe, les mots compliqués deviennent simples */
const rs = $('.res'), fa = $('.faisceau');
async function lit(v = 0) {
  if (occupe || ecran !== 'accueil') return; occupe = true; tour++; res && res.arrete();
  const cale = G.haut - W * FL.haut, k1 = k0; await ressort(k0, Math.max(v, 1.2), 1, k => { ouvre(k); sc.style.transform = `translateY(${mel(-dec, cale, born((k - k1) / (1 - k1 || 1), 0, 1))}px)`; }, .55); acc.style.visibility = barre.style.visibility = 'hidden'; repos(); vib(8);
  ecran = 'courrier'; await new Promise(r => setTimeout(r, RM ? 0 : 420));
  const traits = [...app.querySelectorAll('.eux svg')], y = traits.map(t => t.closest('li').getBoundingClientRect().top - app.getBoundingClientRect().top + 10);
  traits.forEach(t => t.style.setProperty('--d', 1)); rs.style.visibility = 'visible'; fa.style.opacity = 1; const a = G.haut * .8, b = H + 20;
  await anime(1900, k => { const p = mel(a, b, k); rs.style.clipPath = `inset(0 0 ${Math.max(0, H - p)}px 0)`; fa.style.transform = `translateY(${p}px)`; fa.style.opacity = k > .9 ? (1 - k) * 10 : Math.min(1, k * 12); }, k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
  rs.style.clipPath = ''; fa.style.opacity = 0; sc.style.visibility = 'hidden';
  for (const t of traits) { await anime(260, k => t.style.setProperty('--d', 1 - k), doux); vib(4); }
  occupe = false;
}

/* la réponse sort de la pochette */
const ta = $('.t-a'), tb = $('.t-b'), rep = $('.rep'), rabat = $('.rabat'), papier = $('.papier'), clair = $('.clair');
let kr = 0;
function tire(k) { kr = k; const l = W * .9445, s = mel(G.l0, G.l1, born(k * 1.2, 0, 1)) / l, y = mel(G.y0, G.y1, k); rep.style.transform = `translateY(${y}px) scale(${s})`; rabat.style.transform = `translateY(${born((k - .28) / .6, 0, 1) * (G.sous + 40)}px)`; clair.style.opacity = papier.style.opacity = born(1.35 - k * 1.5, 0, 1); const b = born(k * 3 - 2, 0, 1); ta.style.opacity = 1 - b; tb.style.opacity = b; }
let pr = null;
rep.addEventListener('pointerdown', e => { if (ecran !== 'courrier' || occupe) return; pr = {y: e.clientY, k: kr, v: 0, ly: e.clientY, t: e.timeStamp, d: 0}; rep.setPointerCapture(e.pointerId); });
rep.addEventListener('pointermove', e => { if (!pr) return; const dt = Math.max(1, e.timeStamp - pr.t); pr.v = .6 * pr.v + .4 * (pr.ly - e.clientY) / dt * 1000; pr.ly = e.clientY; pr.t = e.timeStamp; const d = pr.y - e.clientY; pr.d = Math.max(pr.d, Math.abs(d)); tire(born(pr.k + d / (G.y0 - G.y1), 0, 1)); });
const lr = () => { if (!pr) return; const p = pr; pr = null; const v = p.v / (G.y0 - G.y1); p.d < 6 || kr + v * .18 > .34 ? sort(v) : ressort(kr, v, 0, tire); };
rep.addEventListener('pointerup', lr); rep.addEventListener('pointercancel', lr);
async function sort(v = 0) { if (occupe) return; occupe = true; vib(8); await ressort(kr, Math.max(v, .6), 1, tire, .62); ecran = 'reponse'; const e = $('.env'); e.style.visibility = 'visible'; await anime(260, k => { e.style.opacity = k; e.style.transform = `translateY(${(1 - k) * 18}px)`; }, doux); occupe = false; }

/* la feuille du bas suit le doigt */
const fe = $('.feuille'), vo = $('.voile'); let ff = 1, pf = null, rf = null;
function feuille(k) { ff = k; fe.style.transform = `translateY(${Math.max(-.02, k) * 100}%)`; vo.style.opacity = .56 * (1 - born(k, 0, 1)); fe.style.visibility = vo.style.visibility = k > .995 ? 'hidden' : 'visible'; }
const monte = v => { rf && rf.arrete(); return rf = ressort(ff, v || 0, 0, feuille, .4); }, baisse = v => { rf && rf.arrete(); return rf = ressort(ff, v || 0, 1, feuille, .36); };
fe.addEventListener('pointerdown', e => { rf && rf.arrete(); pf = {y: e.clientY, k: ff, ly: e.clientY, t: e.timeStamp, v: 0, d: 0, id: e.pointerId}; });
fe.addEventListener('pointermove', e => { if (!pf) return; const h = fe.offsetHeight, d = e.clientY - pf.y; if (!pf.d && Math.abs(d) > 7) { pf.d = 1; fe.setPointerCapture(pf.id); } if (!pf.d) return; pf.v = .6 * pf.v + .4 * (e.clientY - pf.ly) / Math.max(1, e.timeStamp - pf.t) * 1000; pf.ly = e.clientY; pf.t = e.timeStamp; const k = pf.k + d / h; feuille(k < 0 ? k * .06 : k); });
const lf = () => { if (!pf) return; const p = pf; pf = null; if (!p.d) return monte(); const v = p.v / fe.offsetHeight; ff > .45 || p.v > 500 ? baisse(v) : monte(v); };
fe.addEventListener('pointerup', lf); fe.addEventListener('pointercancel', lf);

/* tout se replie : c'est plié */
const fin = $('.fin');
async function plie() {
  if (occupe || ecran !== 'reponse') return; occupe = true; await baisse(); const s = G.l1 / (W * .9445), dy = G.haut - W * FL.haut * s; dessine('p', 0); repos(); sc.style.visibility = '';
  const place = k => { sc.style.transform = `translateY(${mel(dy, 0, k)}px) scale(${mel(s, 1, k)})`; }; place(0);
  await anime(180, k => { rs.style.opacity = $('.env').style.opacity = 1 - k; }); rs.style.visibility = $('.env').style.visibility = 'hidden'; rs.style.opacity = '';
  await anime(1050, k => { place(k); dessine('p', k * (NP - 1)); }, lisse); vib([14, 30, 10]); repos();
  ecran = 'fin'; fin.style.visibility = 'visible'; await anime(380, k => { fin.style.opacity = k; fin.style.transform = `translateY(${(1 - k) * 14}px)`; }, doux); occupe = false;
}
const FL = {haut: 52 / 360};
async function maison(d) {
  if (occupe) return; occupe = true; const vis = ecran; ecran = 'accueil';
  await anime(200, k => { for (const e of [rs, fin, $('.env'), sc]) e.style.opacity = 1 - k; });
  for (const e of [rs, fin, $('.env')]) { e.style.visibility = 'hidden'; e.style.opacity = ''; } sc.style.visibility = ''; sc.style.transform = $('.mur').style.transform = `translateY(${-dec}px)`; tire(0); ouvre(0); acc.style.visibility = barre.style.visibility = ''; acc.scrollTop = 0;
  await anime(240, k => { sc.style.opacity = acc.style.opacity = barre.style.opacity = k; }); occupe = false; respire();
}
async function arrive() { occupe = true; for (const e of [qui, liste, tete, barre]) e.style.opacity = 0; dessine('o', 0); await new Promise(r => setTimeout(r, RM ? 0 : 260)); await anime(860, k => dessine('o', k * C), doux); repos(); await anime(300, k => { for (const e of [qui, liste, tete, barre]) e.style.opacity = k; }); occupe = false; respire(); }
app.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a; if (a === 'ouvrir') lit(0); if (a === 'preparer') sort(0); if (a === 'choisir') monte(); if (a === 'fermer') baisse(); if (a === 'envoyer') plie(); if (a === 'retour') maison(); });
acc.addEventListener('scroll', () => { sc.style.transform = $('.mur').style.transform = `translateY(${-dec - acc.scrollTop}px)`; }, {passive: true});

window.PLI = {feuille, image: n => im.o[n], taille, lit, sort, plie, maison, ouvre, tire, etat: () => ({ecran, occupe, pose, G}), arrive,
  pret: (async () => { for (const [k, f] of [['c', 'h-o09'], ['plat', 'h-o24'], ['rep', 'h-p00'], ['fin', 'h-p15']]) { const i = new Image(); i.src = `i/${f}.webp`; i.alt = ''; hd[k] = i; sc.append(i); }
    const d = []; for (let n = 0; n < NO; n++) d.push(charge('o', n)); for (let n = 0; n < NP; n++) d.push(charge('p', n)); await Promise.all([document.fonts.ready, ...d]); taille(); })()};
addEventListener('resize', taille);
})();
