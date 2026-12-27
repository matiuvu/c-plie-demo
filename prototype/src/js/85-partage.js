/* ==========================================================================
   Zone « viral » : 1) carte de partage du gain (image 1080×1920, sans donnée perso)
                    2) mode pub (?pub=1 ou #pub) pour filmer des TikTok
   ========================================================================== */
const SITE_URL = 'https://app.c-plie.workers.dev/';
/* Type de courrier en mots génériques : jamais l'organisme, le nom ou la référence */
function gainCat(d) {
  const t = ' ' + [d.type, d.titre].map(x => String(x || '')).join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + ' ';
  const C = [
    [/amende|contravention|radar|exces de vitesse|stationnement|\bfps\b/, 'Une amende'],
    [/impot|taxe d|taxe fonciere|fiscal|\bdgfip\b/, 'Un avis d\'impôt'],
    [/\bcaf\b|\bapl\b|\brsa\b|allocation|prime d.activite|trop.percu|\bmsa\b|france travail|pole emploi|chomage/, 'Un courrier d\'aides'],
    [/recouvrement|mise en demeure|relance|impaye|dette|creance|huissier|commissaire de justice/, 'Une relance pour une dette'],
    [/facture|abonnement|electricite|\bgaz\b|internet|telephone|\bbox\b|operateur|mobile/, 'Une facture'],
    [/loyer|\bbail\b|proprietaire|logement|syndic|charges locatives/, 'Un courrier de logement'],
    [/banque|bancaire|credit|\bpret\b|assurance|mutuelle/, 'Un courrier de banque ou d\'assurance'],
    [/sante|\bcpam\b|ameli|securite sociale|hopital/, 'Un courrier de santé']
  ];
  const m = C.find(([r]) => r.test(t)); return m ? m[1] : 'Un courrier administratif';
}
const gainPart = d => { const { g, t } = gainOf(d || {}); return !!g || (t && formeOf({ data: d }) !== 'sms'); };
/* « Partager » : l'explication à un proche (texte), ou le gain en image, sans aucune donnée personnelle */
const partTexte = R => { const d = R.data, t = document.createElement('i'); t.innerHTML = phraseDe(d, R.lang || 'fr'); return `${orgCourt(d.organisme || '', 40)} : ${t.textContent}\n\n${phrases(d.en_clair).join(' ')}\n\nExpliqué par C-Plié :`; };
function partage() {
  const R = S.real, d = R && R.data; if (!d) return; if (!gainPart(d)) return shareText(partTexte(R));
  const o = (a, ic, t, p) => `<button class="so" data-act="${a}"><span class="so-i">${I(ic, 21, 'currentColor', 1.9)}</span><span><b>${t}</b><small>${p}</small></span>${I('chevron-right', 20, 'currentColor', 2)}</button>`;
  sheet(`<h3>Partager</h3><div class="sh-l">${o('partexte', 'message-square-text', 'L\'explication, à un proche', 'Le message part avec les détails du courrier')}${o('share-gain', 'image', 'Mon gain, en image', 'Sans ton nom ni ton courrier')}</div>`);
}
const VG = { blob: null, url: null };
function vgLoadImg(src) { return new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; }); }
/* Dessine l'image : le moment du gain (la nuit, la lueur menthe, les pièces), puis une feuille blanche en bas (l'invitation). Rien d'autre du courrier. */
async function shareCard(d, demo) {
  const { G, g, t } = gainOf(d || {}), W = 1080, H = 1920, B = 1430, F = 'Figtree, system-ui, sans-serif', FT = 'Bricolage, ' + F, M = W / 2, Y0 = 560;
  try { await Promise.all(['800 64px Syne', '500 40px Figtree', '600 40px Figtree', '700 100px Bricolage'].map(f => document.fonts.load(f))); } catch (e) {}
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const sp = v => { if ('letterSpacing' in x) x.letterSpacing = v + 'px'; }, tx = (s, X, Y, f, col, ls = 0, al = 'center', fam = F) => { x.font = f + ' ' + fam; sp(ls); x.textAlign = al; x.fillStyle = col; x.fillText(s, X, Y); };
  const lueur = (X, Y, rx, ry, cols) => { x.save(); x.translate(X, Y); x.scale(1, ry / rx); const q = x.createRadialGradient(0, 0, 0, 0, 0, rx); cols.forEach(([p, v]) => q.addColorStop(p, v)); x.fillStyle = q; x.fillRect(-rx, -rx, 2 * rx, 2 * rx); x.restore(); };
  const pave = (X, Y, w, h, r, col) => { x.fillStyle = col; x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); x.fill(); };
  x.fillStyle = '#0A0718'; x.fillRect(0, 0, W, H);
  lueur(M, B + 170, 1250, 900, [[0, '#5A2BEA'], [.42, 'rgba(74,34,200,.55)'], [1, 'rgba(40,18,110,0)']]); lueur(M, -60, 900, 720, [[0, 'rgba(92,46,230,.55)'], [1, 'rgba(92,46,230,0)']]); lueur(M, Y0, 620, 620, [[0, 'rgba(62,240,176,.42)'], [.46, 'rgba(62,240,176,.13)'], [1, 'rgba(62,240,176,0)']]);
  [[330, .34, 5], [455, .2, 4], [600, .1, 3]].forEach(([r, o, l]) => { x.beginPath(); x.arc(M, Y0, r, 0, 7); x.lineWidth = l; x.strokeStyle = `rgba(111,255,203,${o})`; x.stroke(); });
  [[142, 420, 17], [236, 742, 11], [330, 318, 9], [748, 300, 13], [868, 452, 9], [934, 700, 18], [812, 812, 10], [196, 566, 8], [980, 560, 8], [92, 812, 12]].forEach(([X, Y, r], k) => { const q = x.createRadialGradient(X - r * .3, Y - r * .4, 0, X, Y, r); (k % 3 === 2 ? [[0, '#D9FFF1'], [1, '#5BFFC2']] : [[0, '#FFF3C4'], [.52, '#FFC93E'], [1, '#D98A12']]).forEach(([p, v]) => q.addColorStop(p, v)); x.fillStyle = q; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); });
  // la marque
  const L = 84; try { const u = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100">${BRAND_SVG.replace(/@@/g, 'vg')}</svg>`], { type: 'image/svg+xml' })), im = await vgLoadImg(u); x.drawImage(im, L, 108, 100, 100); URL.revokeObjectURL(u); } catch (e) {}
  x.textAlign = 'left'; x.font = '800 62px Syne, ' + F; sp(-3); const wm = x.measureText('C-Plié').width, q = x.createLinearGradient(L + 128, 0, L + 128 + wm, 0); q.addColorStop(0, '#FFFFFF'); q.addColorStop(.5, '#CBB9FF'); q.addColorStop(1, '#5EF2BE'); x.fillStyle = q; x.fillText('C-Plié', L + 128, 180);
  if (demo) { x.font = '600 32px ' + F; sp(0); const s = 'Exemple fictif', w = x.measureText(s).width + 56; pave(W - L - w, 126, w, 64, 32, 'rgba(255,255,255,.18)'); tx(s, W - L - w / 2, 169, '600 32px', '#fff'); }
  // le gain
  try { const im = await vgLoadImg(`assets/o/g/${g ? 'aides' : 'sablier'}.webp?v=__OBJV__`); x.drawImage(im, M - 250, Y0 - 250, 500, 500); } catch (e) {}
  tx(gainCat(d || {}), M, 910, '500 44px', 'rgba(236,232,255,.8)');
  tx(!g ? 'C-Plié m\'a fait gagner' : G.sens === 'recupere' ? 'Je peux récupérer' : G.sens === 'economise' ? 'Je peux économiser' : 'Je peux éviter de payer', M, 988, '700 68px', '#fff', -2.7, 'center', FT);
  const amt = g ? rlEur(g, g % 1 ? 2 : 0) : dur(t), u = g ? '€' : ''; let fs = 300; const wd = () => { x.font = `700 ${fs}px ${FT}`; sp(-fs * .06); const a = x.measureText(amt).width; x.font = `700 ${Math.round(fs * .54)}px ${FT}`; sp(0); return [a, u ? x.measureText(u).width + fs * .16 : 0]; };
  let [a, b] = wd(); while (a + b > W - 2 * L && fs > 110) { fs -= 8; [a, b] = wd(); }
  const yb = 1016 + fs * .8, or = x.createLinearGradient(0, yb - fs * .74, 0, yb + fs * .06); or.addColorStop(.1, '#FFFFFF'); or.addColorStop(.55, '#A6FFDD'); or.addColorStop(1, '#3EF0B0');
  tx(amt, M - (a + b) / 2, yb, `700 ${fs}px`, or, -fs * .06, 'left', FT); if (u) tx(u, M - (a + b) / 2 + a + fs * .16, yb, `700 ${Math.round(fs * .54)}px`, or, 0, 'left', FT);
  if (g && t) tx(`et environ ${dur(t)} de paperasse en moins`, M, yb + 84, '500 40px', 'rgba(236,232,255,.85)');
  // l'invitation
  x.fillStyle = '#F6F4FC'; x.beginPath(); x.moveTo(0, H); x.lineTo(0, B + 84); x.arcTo(0, B, 84, B, 84); x.lineTo(W - 84, B); x.arcTo(W, B, W, B + 84, 84); x.lineTo(W, H); x.fill();
  tx('Un courrier qui t\'angoisse ?', L, B + 134, '700 72px', '#17151F', -2.9, 'left', FT); tx('Une photo, et c\'est plié.', L, B + 200, '500 44px', '#5E5B6B', 0, 'left');
  const host = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''); const pg = x.createLinearGradient(L, B + 244, L + 60, B + 362); pg.addColorStop(0, '#7547FA'); pg.addColorStop(.5, '#5822EA'); pg.addColorStop(1, '#4314CB'); pave(L, B + 244, W - 2 * L, 118, 36, pg); tx(host, M, B + 318, '650 44px', '#fff', -.6);
  tx('Analyse gratuite. C-Plié n\'est affilié à aucun organisme.', M, B + 424, '500 28px', '#6E6A7C');
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function shareGain(v) {
  const R = S.real; if (!R || !R.data) return;
  const name = 'c-plie-gain.png';
  if (v === 'go' || v === 'dl') {
    if (!VG.blob) return;
    const f = new File([VG.blob], name, { type: 'image/png' });
    if (v === 'go' && navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], text: `C-Plié m'a aidé avec un courrier. Essaie : ${SITE_URL}` }); } catch (e) {}
      return;
    }
    const a = document.createElement('a'); a.href = VG.url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    return toast('Image enregistrée dans tes téléchargements');
  }
  const canFiles = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/png' })], name, { type: 'image/png' })] })); } catch (e) { return false; } })();
  const b = (v, ic, x, c = '') => `<button class="btn ${c}" data-act="share-gain" data-v="${v}" disabled>${I(ic, 20, 'currentColor', 2)}${x}</button>`;
  sheet(`<h3>Partage ton gain</h3><p>Ni ton nom, ni ton adresse, ni ta référence : juste le montant et le type de courrier.</p><div class="vg-prev" data-vgprev><span class="spin"></span></div>${canFiles ? b('go', 'share', 'Partager l\'image') + b('dl', 'download', 'Enregistrer', 'ghost') : b('dl', 'download', 'Enregistrer l\'image')}`);
  const blob = await shareCard(R.data, !!(R.demo || R.data.demo));
  if (VG.url) URL.revokeObjectURL(VG.url); VG.blob = blob; VG.url = URL.createObjectURL(blob);
  const box = document.querySelector('#sheet [data-vgprev]'); if (!box) return;
  box.innerHTML = `<img src="${VG.url}" alt="Aperçu de l'image à partager">`; box.classList.add('on');
  document.querySelectorAll('#sheet [data-act="share-gain"]').forEach(b => b.disabled = false);
}

/* ---------- Mode pub : ?pub=1 ou #pub ---------- */
const PUB = (() => { try { const q = new URLSearchParams(location.search); return q.get('pub') === '1' || /^#pub\b/.test(location.hash); } catch (e) { return false; } })();
const pubSleep = ms => new Promise(ok => setTimeout(ok, ms));
async function pubUntil(f, ms = 40000) { const t0 = Date.now(); while (!f()) { if (Date.now() - t0 > ms) throw new Error('pub: délai dépassé'); await pubSleep(80); } }
const pubQ = sel => scr().querySelector(sel);
function pubFinger() {
  let f = document.getElementById('pubf');
  if (!f) { f = document.createElement('div'); f.id = 'pubf'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<i></i>'; app.parentElement.appendChild(f); const r = app.getBoundingClientRect(); f.style.transform = `translate(${r.width * .78}px,${r.height + 60}px)`; }
  return f;
}
/* Le faux doigt glisse jusqu'à l'élément, appuie (onde), puis l'action se fait */
async function pubTap(sel, act) {
  const el = typeof sel === 'string' ? pubQ(sel) : sel; if (!el) return false;
  const f = pubFinger(), a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  const px = Math.min(r.width * .62, r.width - 28), py = r.height / 2;
  f.classList.add('on'); f.style.transform = `translate(${(r.left - a.left + px).toFixed(1)}px,${(r.top - a.top + py).toFixed(1)}px)`;
  await pubSleep(720);
  f.classList.remove('tap'); void f.offsetWidth; f.classList.add('tap'); el.classList.add('pub-press');
  await pubSleep(170);
  el.classList.remove('pub-press'); act ? act() : el.click();
  await pubSleep(380); f.classList.remove('on');
  return true;
}
function pubScroll(to, ms = 900) {
  const sc = pubQ('.scroll'); if (!sc) return pubSleep(0);
  const from = sc.scrollTop, end = typeof to === 'number' ? to : Math.max(0, to.getBoundingClientRect().top - sc.getBoundingClientRect().top + from - 16), t0 = performance.now();
  return new Promise(ok => { const s = now => { const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; sc.scrollTop = from + (end - from) * e; k < 1 ? requestAnimationFrame(s) : ok(); }; requestAnimationFrame(s); });
}
async function pubRun() {
  const H = document.documentElement; H.classList.add('pub-run');
  try {
    if (S.screen !== 'bienvenue') { S.stack = []; S.screen = 'bienvenue'; render(0); }
    await pubSleep(900);
    await pubTap('.aw-cta', () => startDemoReal());                       // « Scanner mon premier courrier »
    await pubUntil(() => S.screen === 'reel', 20000);                       // scanner (~9 s) : feuille cadrée, redressée, 5 pièges surlignés
    await pubSleep(4300);                                                   // révélation « jusqu'à 1 248 € » : le gain se compte
    await pubTap('.dock .ds-go');                                           // « Débloquer ma solution »
    await pubUntil(() => S.screen === 'dossier');
    for (let i = 0; i < 4; i++) {                                           // réponses : un toucher chacune
      await pubUntil(() => pubQ('.ds-c') || (S.real && S.real.dossier && S.real.dossier.sol), 15000);
      if (S.real.dossier.sol) break;
      await pubSleep(650); const c = pubQ('.ds-c'); if (!c) break; await pubTap(c);
      await pubUntil(() => !pubQ('.ds-q.leaving'), 4000).catch(() => {});
    }
    await pubUntil(() => S.real && S.real.dossier && S.real.dossier.sol && pubQ('.ds-letter'), 15000);
    await pubSleep(2600);                                                   // « Ne paie pas : envoie ta lettre » : la solution est prête
    const l = pubQ('.ds-letter'); if (l) { await pubScroll(l, 1300); await pubSleep(1500); }
    pubEnd();
  } catch (e) { pubEnd(); }
  H.classList.remove('pub-run');
}
function pubEnd() { // la signature : le courrier se déplie, se lit, se plie. C'est plié.
  const o = document.createElement('div'); o.className = 'pub-end wel on-dark';
  o.innerHTML = `<div class="aw-bg"></div><header class="wl-h">${logo(24)}<button class="wl-s pe-again">Rejouer</button></header>
  <div class="aw-stage s-fold s-in"><div class="aw-scene" aria-hidden="true"><div class="aw-glow"></div><div class="aw-move"><div class="aw-l">${heroFeuille(HERO[0])}</div><div class="aw-done" style="font-family:var(--ft)"><span>${I('check', 16, '#0B0820', 3.2)}</span>C'est plié</div></div></div></div>
  <div class="wl-t"><h1>Ton courrier ? <em>C'est plié.</em></h1><p>Analyse gratuite. Solution prête en 1 minute.</p><span class="pe-url">${reflet}${SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span><small>Exemple fictif · C-Plié n'est affilié à aucun organisme</small></div>`;
  o.querySelector('.pe-again').addEventListener('click', () => { o.remove(); S.real = null; S.stack = []; S.screen = 'bienvenue'; render(0); pubRun(); });
  app.parentElement.appendChild(o); finTxt(o); const st = o.querySelector('.aw-stage');
  [[400, 's-open'], [1150, 's-open s-scan'], [2700, 's-scan s-fold'], [3450, 's-scan s-fold s-done']].forEach(([t, c]) => setTimeout(() => { st.className = 'aw-stage ' + c; }, t));
}
function pubBoot() {
  if (!PUB) return;
  document.documentElement.classList.add('pub');
  const auto = /[?&]go=1\b/.test(location.search);
  if (auto) return void setTimeout(pubRun, 300);
  const o = document.createElement('div'); o.className = 'pub-go';
  o.innerHTML = `<div><h2>Prêt à filmer</h2><ol><li>Lance l'enregistrement d'écran.</li><li>Reviens ici et touche l'écran.</li><li>La démo se joue seule (≈ 30 s).</li></ol><span class="pg-tap">${I('play', 18, 'currentColor', 2.4)}Toucher pour démarrer</span></div>`;
  o.addEventListener('click', () => {
    try { const d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d); } catch (e) {}
    o.classList.add('bye'); setTimeout(() => { o.remove(); pubRun(); }, 700);
  }, { once: true });
  app.parentElement.appendChild(o);
}
