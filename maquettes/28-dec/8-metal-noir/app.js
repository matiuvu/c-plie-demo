'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], app = $('.app'), home = $('.h'), det = $('.d');
const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---- la liste ---- */
const C = [
  ['voiture', 'Excès de vitesse', 'ANTAI, amende', '45 €', '68 € dimanche', '3 déc.', 83, '2 janv.', 'al'],
  ['saisie', 'Avis avant saisie', 'Cabinet Varenne', '1 248 €', '3 problèmes', '3 déc.', 100, 'fixé par eux', 'ou'],
  ['logement', 'Trop-perçu d’APL', 'Caf', '487,32 €', '36 jours', '2 déc.', 42, '2 févr.', ''],
  ['facture', 'Mise en demeure', 'Arvel', '289 €', 'à vérifier', '2 déc.', 100, 'fixé par eux', ''],
  ['impots', 'Remboursement', 'Impôts', '+214 €', 'pour toi', '', 0, '', 'me']];
$('.l').innerHTML = '<h2>À régler<span class="g">exemples fictifs</span></h2>' + C.map(([i, t, q, m, s, a, p, z, c]) =>
  `<button class="r v ${c}"><img src="ico-${i}.webp" alt=""><div><b>${t}</b><small class="g">${q}</small></div><div><b>${m}</b><small class="${c === 'me' || c === 'ou' ? 'me' : 'g'}">${s}</small></div>${a ? `<div class="tr"><span class="g">${a}</span><div><i style="width:${p}%"></i></div><span>${z}</span></div>` : ''}</button>`).join('');

/* ---- la scene ---- */
const T = THREE, cv = $('canvas');
let rd;
try { rd = new T.WebGLRenderer({canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance'}); } catch (e) {
  $('.ms').textContent = 'Ce navigateur n’affiche pas la 3D. Ouvre la page dans Chrome.';
  $('.ms').classList.add('on');
  throw e;
}
rd.toneMapping = T.ACESFilmicToneMapping;
rd.toneMappingExposure = 1.12;
const sc = new T.Scene(), cam = new T.PerspectiveCamera(26, 1, .1, 60), D = 9;
cam.position.z = D;
sc.environment = studio(T, rd);
const soleil = new T.DirectionalLight(0xffffff, 1.5);
soleil.position.set(-2, 4, 5);
const lampe = new T.PointLight(0x8f6bff, 0, 4, 1.6);
sc.add(soleil);

const LH = 2 * 1123 / 794, chg = new T.TextureLoader(), tx = (f, s) => {
  const t = chg.load(IMAGES[f], () => tic());
  if (s) t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};
const encre = tx('lettre.webp', 1), papier = tx('papier.webp', 1), mat = tx('matiere.webp'), brosse = tx('brosse.webp'), geo = plaque(T, 2, LH, .075, .03, .013);
const tranche = c => new T.MeshPhysicalMaterial({color: c, metalness: 1, roughness: .2, envMapIntensity: 2.4});
const R = new T.Group(), F = [];
sc.add(R);
for (let i = 0; i < 6; i++) {
  const g = new T.Group(), vif = i === 1;
  g.add(new T.Mesh(geo.corps, tranche(vif ? 0xc3a6ff : 0xb4adca)));
  const m = i ? new T.MeshPhysicalMaterial({color: vif ? 0x9d74ff : 0x1b1626, emissive: vif ? 0x5a2fd6 : 0, emissiveIntensity: .55, metalness: vif ? .85 : .7, roughness: 1, roughnessMap: brosse, clearcoat: .5, clearcoatRoughness: .25, envMapIntensity: vif ? 1.2 : 1.5})
    : new T.MeshPhysicalMaterial({map: encre, roughnessMap: mat, metalnessMap: mat, roughness: 1, metalness: 1, clearcoat: .22, clearcoatRoughness: .3, envMapIntensity: 1.7});
  const f = new T.Mesh(geo.face, m);
  f.position.z = geo.z;
  g.add(f);
  R.add(g);
  F.push(g);
}
F[0].add(lampe);

/* le trait de lumiere du scanner */
const deg = (() => {
  const c = document.createElement('canvas'), x = c.getContext('2d');
  c.width = 4; c.height = 256;
  const g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(110,70,255,0)'); g.addColorStop(.8, 'rgba(128,90,255,.42)'); g.addColorStop(.965, 'rgba(190,170,255,.95)'); g.addColorStop(.985, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  return new T.CanvasTexture(c);
})();
const trait = new T.Mesh(new T.PlaneGeometry(2.1, .95), new T.MeshBasicMaterial({map: deg, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: 0, toneMapped: false}));
F[0].add(trait);

/* les morceaux de la lettre qui se levent */
const px = x => x / 794 * 2 - 1, py = y => LH / 2 - y / 794 * 2;
const Z = [[56, 522, 552, 585, .95], [56, 585, 552, 647, .52], [56, 698, 738, 757, .2]].map(([a, b, c, d, h]) => {
  const w = (c - a) / 397, e = (d - b) / 397, g = new T.Group(), p = plaque(T, w, e, .035, .012, .006), u = p.face.attributes.uv;
  for (let i = 0; i < u.count; i++) u.setXY(i, (a + u.getX(i) * (c - a)) / 794, 1 - (d - u.getY(i) * (d - b)) / 1123);
  const verre = new T.MeshPhysicalMaterial({color: 0x5ff0b8, metalness: .9, roughness: .18, emissive: 0x2fd99a, emissiveIntensity: .75, transparent: true, opacity: 0});
  const face = new T.MeshBasicMaterial({map: papier, color: 0x9af7d0, transparent: true, opacity: 0, toneMapped: false});
  const m = new T.Mesh(p.face, face), v = new T.Mesh(p.corps, verre);
  m.position.z = p.z;
  const ombre = new T.Mesh(new T.PlaneGeometry(w + .03, e + .02), new T.MeshBasicMaterial({color: 0x35e0a1, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false}));
  const q = new Float32Array(24), fg = new T.BufferGeometry();
  fg.setAttribute('position', new T.BufferAttribute(q, 3));
  const fils = new T.LineSegments(fg, new T.LineBasicMaterial({color: 0x7df5c4, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false}));
  const cx = (px(a) + px(c)) / 2, cy = (py(b) + py(d)) / 2;
  g.position.set(cx, cy, geo.z + .004);
  ombre.position.set(cx, cy, geo.z + .003);
  fils.position.copy(ombre.position);
  g.add(v, m);
  F[0].add(g, ombre, fils);
  return {g, m, v, ombre, fils, q, w, e, h, k: 0};
});
function leve(z, k) {
  z.k = k;
  const o = Math.min(1, k * 4), l = z.h * k;
  z.m.material.opacity = z.v.material.opacity = o;
  z.g.visible = z.ombre.visible = z.fils.visible = k > .002;
  z.ombre.material.opacity = o * .22;
  z.fils.material.opacity = o * .5;
  z.g.position.z = geo.z + .004 + l;
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, y], i) => z.q.set([x * z.w / 2, y * z.e / 2, 0, x * z.w / 2, y * z.e / 2, l], i * 6));
  z.fils.geometry.attributes.position.needsUpdate = true;
}

/* ---- les poses, en points de l'ecran ---- */
let W = 0, H = 0, u = 1;
const pose = {}, ac = () => ({x: W / 2 - 16, y: Math.min(176, H * .222), l: Math.min(196, H * .262), rx: -.82, ry: .1, rz: .5, ev: 1, off: 0});
const lu = () => ({x: W / 2, y: H * .45, l: Math.min(W * .8, H * .44), rx: -.34, ry: 0, rz: 0, ev: 0, off: 1});
const ou = () => ({x: W * .5, y: H * .41, l: Math.min(W * .7, H * .37), rx: -.8, ry: .05, rz: .3, ev: 0, off: 1});
const g0 = {x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0};
let bal = 0, defile = 0, ouvert = 0;
const tws = new Set();
let vu = 0, prec = 0, avant = 0, lent = 16, qual = 2;
const S = {doux: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, sort: k => 1 - Math.pow(1 - k, 4), reb: k => 1 + 2.1 * Math.pow(k - 1, 3) + 1.1 * Math.pow(k - 1, 2), lin: k => k};
function tw(d, f, e, att) {
  const t = {t0: performance.now() + (att || 0), d: calme ? 1 : d, f, e: e || S.doux};
  tws.add(t);
  tic();
  return t;
}
function vers(b, d, e, att) {
  let a = null;
  return tw(d, k => {
    a = a || {...pose};
    for (const n in b) pose[n] = a[n] + (b[n] - a[n]) * k;
  }, e, att);
}
function tic() { if (!vu) vu = requestAnimationFrame(image); }
function image(t) {
  vu = 0;
  const dt = Math.min(.033, (t - prec) / 1000 || .016);
  prec = t;
  /* un telephone lent : moins de points, toujours fluide */
  if (tws.size || bal > 0) { lent = lent * .9 + Math.min(80, t - avant) * .1; if (lent > 26 && qual > 1.2 && t > 2500 && !self.NET) { qual -= .35; lent = 16; } }
  avant = t;
  for (const w of [...tws]) {
    const k = (t - w.t0) / w.d;
    if (k < 0) continue;
    w.f(w.e(Math.min(1, k)));
    if (k >= 1) tws.delete(w);
  }
  g0.vx += ((g0.tx - g0.x) * 120 - g0.vx * 15) * dt; g0.vy += ((g0.ty - g0.y) * 120 - g0.vy * 15) * dt;
  g0.x += g0.vx * dt; g0.y += g0.vy * dt;
  const bouge = tws.size || bal > 0 || Math.abs(g0.vx) + Math.abs(g0.vy) + Math.abs(g0.tx - g0.x) + Math.abs(g0.ty - g0.y) > .002;
  net(bouge ? qual : 2);
  dessine(t);
  if (bouge) tic();
}
function net(q) {
  q = Math.min(q, devicePixelRatio || 1);
  if (rd.getPixelRatio() === q) return;
  rd.setPixelRatio(q);
  rd.setSize(W, H, false);
}
function dessine(t) {
  const s = bal > 0 ? Math.sin(t / 1500) * bal : 0, c = bal > 0 ? Math.cos(t / 1900) * bal : 0;
  R.position.set((pose.x - W / 2) * u, (H / 2 - pose.y + defile * .55) * u, 0);
  R.scale.setScalar(pose.l * u / 2);
  R.rotation.set(pose.rx + g0.y + c * .07, pose.ry + g0.x + s * .13, pose.rz + g0.x * .35 + s * .05);
  F.forEach((f, i) => {
    const e = pose.ev, o = pose.off * i;
    f.rotation.z = -e * i * .235;
    f.position.set(e * i * .17, e * i * .05 - (i ? pose.off * (4.2 + i * .5) : 0), -i * (.075 + e * .035));
    f.visible = !i || pose.off < .98;
  });
  rd.render(sc, cam);
  if (ouvert) bulles();
}

/* ---- les bulles, accrochees a leur ligne ---- */
const B = $$('.bu'), fil = $('.fil'), vec = new T.Vector3();
fil.innerHTML = B.map(() => '<path fill="none" stroke="#7DF5C4" stroke-width="1.4" stroke-linecap="round" style="transition:opacity .35s"/><circle r="3.2" fill="#fff" style="transition:opacity .35s"/>').join('');
const place = [[1, 1], [-1, .5], [1, 0]];
function ecran(o, x, y, z) {
  o.localToWorld(vec.set(x, y, z)).project(cam);
  return [(vec.x + 1) * W / 2, (1 - vec.y) * H / 2];
}
function bulles() {
  Z.forEach((z, i) => {
    const b = B[i], [cote] = place[i], [x, y] = ecran(z.g, cote * z.w / 2, 0, .02), w = b.offsetWidth, h = b.offsetHeight;
    const bx = cote > 0 ? W - w - 12 : 12, bas = Math.min(H * .41 + Math.min(W * .7, H * .37) * .5 + 8, H - $('.pn').offsetHeight - 20 - h), by = i ? bas : Math.max(64, y - 74);
    b.style.transform = `translate(${bx}px,${by}px)`;
    const p = fil.children[i * 2], q = fil.children[i * 2 + 1], ax = Math.max(bx + 20, Math.min(bx + w - 20, x)), ay = by + (i ? 0 : h);
    p.setAttribute('d', `M${x} ${y}L${ax} ${ay}`);
    q.setAttribute('cx', x);
    q.setAttribute('cy', y);
    p.style.opacity = q.style.opacity = b.classList.contains('on') ? 1 : 0;
  });
}

/* ---- le montant ---- */
const nf = n => (n % 1 ? n.toFixed(2).replace('.', ',') : String(n)).replace(/^(\d)(\d{3})/, '$1\u00a0$2') + '\u00a0€';
let n0 = 1248;
function compte(a, att) {
  let de = null;
  tw(950, k => {
    if (de === null) de = n0;
    n0 = k < 1 ? Math.round(de + (a - de) * k) : a;
    $('#nb').textContent = nf(n0);
    $('#nb').classList.toggle('z', n0 === 0);
  }, S.sort, att);
}

/* ---- ouvrir, fermer ---- */
let minut = [];
const plus = (f, t) => minut.push(setTimeout(f, calme ? 0 : t));
function ouvre() {
  if (ouvert) return;
  ouvert = 1; bal = 0; tws.clear();
  g0.tx = g0.ty = 0;
  home.classList.add('off'); $('.hd').classList.add('off');
  tw(500, k => defile = home.scrollTop * (1 - k));
  vers(lu(), 1150);
  plus(() => det.classList.remove('off'), 450);
  const passe = (d, att) => tw(d, k => {
    const y = LH / 2 + .1 - (LH + .2) * k;
    trait.position.set(0, y + .45, geo.z + .03);
    lampe.position.set(0, y, .55);
    const o = Math.min(1, k * 8, (1 - k) * 8);
    trait.material.opacity = o; lampe.intensity = o * 9;
  }, S.lin, att);
  passe(1700, 1100);
  plus(() => $('.jl').classList.add('on'), 900);
  plus(() => $('.jl').classList.remove('on'), 2700);
  vers(ou(), 1300, S.doux, 2600);
  Z.forEach((z, i) => tw(950, k => leve(z, k), S.reb, 3150 + i * 380));
  plus(() => $('.pn').classList.remove('bas'), 3000);
  [0, 1, 2].forEach(i => plus(() => { B[i].classList.add('on'); tic(); }, 3850 + i * 700));
  compte(107.3, 4050); compte(0, 4800);
  plus(() => $('#pl').classList.add('br'), 5700);
  tw(1, () => 0, S.lin, 6200);
}
function ferme() {
  if (!ouvert) return;
  minut.forEach(clearTimeout); minut = []; tws.clear();
  B.forEach(b => b.classList.remove('on')); bulles();
  $('.jl').classList.remove('on'); $('.pn').classList.add('bas'); $('#pl').classList.remove('br'); det.classList.add('off');
  trait.material.opacity = lampe.intensity = 0;
  g0.tx = g0.ty = 0;
  const k0 = Z.map(z => z.k);
  tw(420, k => Z.forEach((z, i) => leve(z, k0[i] * (1 - k))), S.sort);
  vers(ac(), 1100, S.doux, 200);
  tw(1, () => { ouvert = 0; n0 = 1248; $('#nb').textContent = nf(1248); $('#nb').classList.remove('z'); defile = home.scrollTop; }, S.lin, 700);
  setTimeout(() => { home.classList.remove('off'); $('.hd').classList.remove('off'); }, 700);
}

/* ---- le doigt ---- */
let dg = null;
for (const z of [home, det]) {
  z.addEventListener('pointerdown', e => { dg = {x: e.clientX, y: e.clientY}; bal = 0; });
  z.addEventListener('pointermove', e => {
    if (!dg) return;
    g0.tx = Math.max(-.9, Math.min(.9, (e.clientX - dg.x) / 190));
    if (z === det) g0.ty = Math.max(-.5, Math.min(.5, (e.clientY - dg.y) / 320));
    tic();
  });
}
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { dg = null; g0.tx = g0.ty = 0; tic(); });
home.addEventListener('scroll', () => { $('.hd').style.transform = `translateY(${-home.scrollTop}px)`; if (!ouvert) { defile = home.scrollTop; tic(); } }, {passive: true});
let mt;
const dit = t => { const m = $('.ms'); m.textContent = t; m.classList.add('on'); clearTimeout(mt); mt = setTimeout(() => m.classList.remove('on'), 2200); };
$('#go').onclick = ouvre;
$('#bk').onclick = ferme;
$('#pl').onclick = () => dit('La maquette s’arrête ici.');
$$('.r').forEach((r, i) => r.onclick = i === 1 ? ouvre : () => dit('Dans la maquette, ouvre le « Dernier avis avant saisie ».'));
$$('.ac button').forEach(b => b.onclick = () => dit('Pas encore dans la maquette.'));

function taille() {
  W = app.clientWidth; H = app.clientHeight;
  rd.setPixelRatio(Math.min(qual, devicePixelRatio || 1));
  rd.setSize(W, H, false);
  cam.aspect = W / H;
  cam.updateProjectionMatrix();
  u = 2 * D * Math.tan(cam.fov * Math.PI / 360) / H;
  Object.assign(pose, ouvert ? ou() : ac());
  tic();
}
addEventListener('resize', taille);
taille();
Z.forEach(z => leve(z, 0));
/* a l'ouverture, les feuilles s'etalent */
Object.assign(pose, {ev: 0, rx: -1.35, rz: 1.25, l: ac().l * .7});
vers(ac(), 1700, S.sort, 150);
if (!calme) { tw(900, k => bal = k, S.doux, 1500); tw(2500, k => bal = 1 - k, S.doux, 10000); }
