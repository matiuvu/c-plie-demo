/* ---------- Capture (V.scan) : appareil photo en direct plein cadre, comme une appli de scan ----------
   États de la caméra (CAM_ST) : 'wait' (ouverture) · 'live' · 'ask' (autorisation pas encore donnée)
   · 'denied' (bloquée dans le navigateur) · 'busy' (prise par une autre appli) · 'none' (pas de caméra en direct ici :
   vieux navigateur → l'appareil photo du téléphone). */
V.scan = () => `
<section class="screen cam rs rs-full ${S.pages.length ? 'has' : ''} ${camCls()} ${S.pgSel != null && S.pages[S.pgSel] ? 'viewing' : ''}">
  <div class="rs-stage" data-act="stagetap">
    <video class="rs-video" playsinline muted autoplay></video>
    <div class="rs-shade"></div>
    <img class="rs-last" alt="Dernière page ajoutée" ${S.pages.length ? `src="${S.pages[S.pages.length - 1].url}"` : ''}>
    <button class="rs-nocam" data-act="snap">${ob('camera', 120)}<b>Prends ton courrier en photo</b><span>Une photo par page, à plat et bien éclairée.</span></button>
    <div class="rs-guide"><i></i><i></i><i></i><i></i><span class="rs-scan"><b></b></span></div>
    <div class="rs-wait" aria-live="polite"><span class="rs-spin"></span><span class="rs-w1">Ouverture de l'appareil photo…</span><span class="rs-w2">Touche <b>Autoriser</b> pour ouvrir l'appareil photo</span></div>
    <div class="rs-perm" data-perm>${permHTML()}</div>
    <div class="rs-view" data-view>${viewHTML()}</div>
  </div>
  <header class="rs-top">
    <button class="ib nr" data-act="back" aria-label="Fermer">${I('x', 21, '#fff', 2.2)}</button>
    <h2 class="rs-tt">Nouveau courrier<small data-pgc>${pgCount()}</small></h2>
    <button class="ib nr ${CAM && CAM.torch ? 'on' : ''}" data-act="torch" aria-label="Flash">${I(CAM && CAM.torch ? 'zap' : 'zap-off', 19, 'currentColor', 2.2)}</button>
  </header>
  <div class="rs-tip">${I('scan-line', 16, 'currentColor', 2.2)}Cadre toute la page</div>
  <div class="rs-tag" data-pgtag aria-live="polite">${pgTag()}</div>
  <div class="rs-dock">
    <div class="rs-strip" data-strip>${stripHTML()}</div>
    <div class="rs-bar">
      <button class="rs-side" data-act="importpick" aria-label="Importer des photos ou un PDF"><i>${I('images', 23, '#fff', 1.9)}</i><small>Importer</small></button>
      <button class="shutter" data-act="snap" aria-label="Prendre la page en photo"><span></span></button>
      ${doneHTML()}
    </div>
  </div>
  <input type="file" accept="image/*" capture="environment" data-file="cam" hidden>
  <div class="flash"></div>
</section>`;
const pgCount = () => S.pages.length ? `${S.pages.length} page${S.pages.length > 1 ? 's prêtes' : ' prête'}` : 'Une photo par page';
const pgTag = () => S.pages.length ? `${I('check', 14, 'currentColor', 3)}Page ${S.pages.length} ajoutée` : '';
const stripHTML = () => S.pages.length ? S.pages.map((p, i) => `<button class="rs-th ${S.pgSel === i ? 'sel' : ''}" data-act="pgview" data-i="${i}" aria-label="Voir la page ${i + 1}" ${S.pgSel === i ? 'aria-pressed="true"' : ''}><img src="${p.url}" alt=""><span>${i + 1}</span></button>`).join('') + (S.pages.length < PG_MAX() ? `<button class="rs-add" data-act="snap" aria-label="Ajouter une page">${I('plus', 18, 'currentColor', 2.4)}</button>` : '') : '<p class="rs-pl">Plusieurs pages ? Prends-les une par une.</p>';
const doneHTML = () => `<button class="rs-side rs-done ${S.pages.length ? 'on' : ''}" data-act="scandone" aria-label="Analyser"><i>${I('arrow-right', 24, 'currentColor', 2.2)}${S.pages.length ? `<b class="pt">${S.pages.length}</b>` : ''}</i><small>Analyser</small></button>`;
/* Une page en grand dans le cadre : la revoir, la déplacer, la retirer ; toucher le cadre revient à l'appareil photo */
const viewHTML = () => {
  const i = S.pgSel, p = i != null && S.pages[i]; if (!p) return '';
  const n = S.pages.length;
  return `<img class="rs-vimg" src="${p.url}" alt="Page ${i + 1}">
    <div class="rs-vbar">
      <span class="rs-vn">Page ${i + 1}<small> sur ${n}</small></span>
      ${n > 1 ? `<button class="rs-vb" data-act="pgmove" data-d="-1" aria-label="Mettre la page avant" ${i ? '' : 'disabled'}>${I('chevron-left', 18, 'currentColor', 2.4)}</button><button class="rs-vb" data-act="pgmove" data-d="1" aria-label="Mettre la page après" ${i < n - 1 ? '' : 'disabled'}>${I('chevron-right', 18, 'currentColor', 2.4)}</button>` : ''}
      <button class="rs-vb rs-vdel" data-act="pgdel" data-i="${i}">${I('trash-2', 16, 'currentColor', 2.2)}<span>Retirer</span></button>
    </div>
    <button class="rs-vback" data-act="pgview">${I('camera', 16, 'currentColor', 2.2)}<span>${n < PG_MAX() ? 'Page suivante' : 'Appareil photo'}</span></button>`;
};
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const permHTML = () => {
  const st = CAM_ST, native = `<button class="lk" data-act="camnative">Utiliser l'appareil photo du téléphone</button>`;
  const carte = (o, a, b, plus = '') => `<div class="rs-pcard">${ob(o, 96)}<b>${a}</b><p>${b}</p>${plus}</div>`, bt = (act, x) => `<button class="btn" data-act="${act}">${x}</button>`;
  if (st === 'denied') return carte('camera', 'L\'appareil photo est bloqué', 'Débloque-le pour ce site, en 3 touches :', `<ol class="nu">${(IOS ? ['Touche <b>aA</b> à gauche de l\'adresse', 'Touche <b>Réglages du site web</b>', '<b>Appareil photo</b> : choisis <b>Autoriser</b>']
      : ['Touche l\'icône à gauche de l\'adresse, puis <b>Autorisations</b>', 'Mets <b>Appareil photo</b> sur <b>Autoriser</b>', 'Toujours bloqué ? Paramètres du téléphone, <b>Applications</b>, <b>Chrome</b> (et <b>C-Plié</b> si tu l\'as installée), <b>Autorisations</b>, <b>Appareil photo</b>']).map(x => `<li><div>${x}</div></li>`).join('')}</ol>${CAM_ERR ? `<small class="rs-perr">Code : ${esc(CAM_ERR)}</small>` : ''}${bt('camretry', 'C\'est fait, réessayer')}${native}`);
  if (st === 'native') return carte('camera', 'Prends la page en photo', 'L\'appareil photo de ton téléphone s\'ouvre. Valide la photo : elle arrive ici.', `${bt('camnative', 'Ouvrir l\'appareil photo')}<button class="lk" data-act="camhelp">Voir la caméra dans l'appli</button>`);
  if (st === 'ask') return carte('camera', 'Autorise l\'appareil photo', 'Il sert à photographier tes courriers, ici même.', bt('camretry', 'Activer l\'appareil photo') + native);
  if (st === 'busy') return carte('camera', 'L\'appareil photo est occupé', 'Une autre appli l\'utilise peut-être. Ferme-la, puis réessaie.', bt('camretry', 'Réessayer') + native);
  return '';
};
function updStrip(flyFrom) {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null && !S.pages[S.pgSel]) S.pgSel = null;
  const st = sc.querySelector('[data-strip]'); st.innerHTML = stripHTML();
  const sel = st.querySelector('.rs-th.sel');
  if (sel) sel.scrollIntoView({ block: 'nearest', inline: 'center' }); else st.scrollLeft = st.scrollWidth;
  sc.querySelector('[data-pgc]').textContent = pgCount();
  sc.querySelector('.rs-done').outerHTML = doneHTML();
  sc.querySelector('[data-view]').innerHTML = viewHTML();
  sc.classList.toggle('viewing', S.pgSel != null);
  const n = S.pages.length; sc.classList.toggle('has', !!n);
  if (flyFrom === false) return; // simple changement de sélection
  const tg = sc.querySelector('[data-pgtag]'); tg.innerHTML = pgTag(); tg.classList.remove('pop'); void tg.offsetWidth; if (n) tg.classList.add('pop');
  if (n) { const im = sc.querySelector('.rs-last'); im.src = S.pages[n - 1].url; im.classList.remove('pop'); void im.offsetWidth; im.classList.add('pop'); }
}
const PG_MAX = () => 20;
function addPages(blobs) {
  const room = PG_MAX() - S.pages.length;
  if (blobs.length > room) toast(`${PG_MAX()} pages maximum par courrier`, false);
  S.pages.push(...blobs.slice(0, Math.max(0, room)).map(pageDe));
  S.pgSel = null; updStrip(); if (sansCompte() && !inApp) loadGsi().catch(() => {}); // la fenêtre du compte s'ouvrira sans attendre
}
function pgView(i) { // i : page à voir en grand ; null : retour à l'appareil photo
  S.pgSel = i == null || S.pgSel === i || !S.pages[i] ? null : i;
  updStrip(false);
}
/* Perf : quand une nouvelle analyse remplace l'ancienne, on libère la mémoire des anciennes photos (plusieurs Mo chacune) */
function realFree() { const R = S.real; if (!R || R.lot) return; R.pages.forEach(p => { if (!S.pages.includes(p)) URL.revokeObjectURL(p.url); }); }
function resetPages() { S.pages.forEach(p => { if (!S.real || !S.real.pages.includes(p)) URL.revokeObjectURL(p.url); }); S.pages = []; S.pgSel = null; }

/* Appareil photo en direct. Sur Android, la 1re demande peut échouer (fenêtre d'autorisation fermée, appli mise en pause
   par la question du système) : on ne renonce jamais, on retente au toucher et au retour sur l'appli. */
let CAM = null, CAM_ST = '', CAM_P = null, CAM_PQ = null;
const camOn = () => { const sc = scr(); return S.screen === 'scan' && sc && sc.classList.contains('rs') ? sc : null; };
const camCls = () => CAM_ST === 'live' ? 'live' : CAM_ST === 'none' ? 'nocam' : CAM_ST === 'wait' || !CAM_ST ? 'wait' : 'perm';
function camSet(st) {
  CAM_ST = st; const sc = camOn(); if (!sc) return;
  sc.classList.remove('live', 'nocam', 'wait', 'perm'); sc.classList.add(camCls());
  if (st !== 'wait') sc.classList.remove('rs-asking');
  sc.classList.toggle('rs-native', st === 'native');
  const pm = sc.querySelector('[data-perm]'); if (pm) pm.innerHTML = permHTML();
  const tb = sc.querySelector('[data-act="torch"]'); if (tb) tb.classList.toggle('rs-notorch', st !== 'live' || !CAM || !CAM.caps.torch);
}
async function camPerm() { // 'granted' | 'prompt' | 'denied' | '' (inconnu)
  try {
    const q = CAM_PQ || (CAM_PQ = await navigator.permissions.query({ name: 'camera' }));
    if (!q.onchange) q.onchange = () => { if (q.state === 'granted' && camOn() && !CAM) camStart(); else if (q.state === 'denied' && camOn()) { camStop(); camSet('denied'); } };
    return q.state;
  } catch (e) { return ''; }
}
let CAM_ERR = '';
async function camStart(tap) {
  if (!camOn()) return;
  if (CAM) return camAttach();
  const md = navigator.mediaDevices;
  if (!md || !md.getUserMedia || window.isSecureContext === false) return camSet('none');
  if (CAM_P) return CAM_P;
  CAM_P = (async () => {
    // Bloquée dans le navigateur : inutile de redemander (Chrome refuse sans rien afficher), sauf si on vient de toucher « réessayer »
    const ps = await camPerm();
    if (!tap && ps === 'denied') return camSet(S.camHelp ? 'denied' : 'native');
    camSet('wait'); const sc0 = camOn(); if (sc0) sc0.classList.toggle('rs-asking', ps === 'prompt');
    let stream = null, err = null;
    const tries = [{ facingMode: { ideal: 'environment' }, width: { ideal: 2560 }, height: { ideal: 1440 } }, { facingMode: { ideal: 'environment' } }, true];
    for (const video of tries) {
      try { stream = await md.getUserMedia({ audio: false, video }); break; }
      catch (e) { err = e; if (!['OverconstrainedError', 'NotReadableError', 'AbortError', 'TrackStartError', 'ConstraintNotSatisfiedError'].includes(e && e.name)) break; }
    }
    if (!stream) {
      const n = err && err.name;
      if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'TypeError') return camSet('none');
      CAM_ERR = String(n || (err && err.message) || 'inconnu').slice(0, 60);
      // Après un toucher, Chrome peut refuser sans rien afficher (fenêtre déjà fermée plusieurs fois, ou Chrome sans accès à la caméra dans Android) : on montre comment débloquer
      return camSet(S.camHelp ? 'denied' : 'native'); // l'appareil photo du téléphone prend le relais : il marche toujours
    }
    if (!camOn() || CAM) { stream.getTracks().forEach(t => t.stop()); return CAM && camOn() ? camAttach() : undefined; }
    const track = stream.getVideoTracks()[0], caps = track.getCapabilities ? track.getCapabilities() : {};
    CAM = { stream, track, caps, torch: false };
    // Mise au point et exposition continues quand le téléphone le permet (texte net sans toucher)
    const adv = {};
    if ((caps.focusMode || []).includes('continuous')) adv.focusMode = 'continuous';
    if ((caps.exposureMode || []).includes('continuous')) adv.exposureMode = 'continuous';
    if (Object.keys(adv).length) track.applyConstraints({ advanced: [adv] }).catch(() => {});
    track.addEventListener('ended', () => { if (CAM && CAM.track === track) { CAM = null; if (camOn()) camSet('busy'); } });
    return camAttach();
  })();
  try { await CAM_P; } finally { CAM_P = null; }
}
async function camAttach() {
  const sc = camOn(); if (!sc || !CAM) return;
  const v = sc.querySelector('.rs-video');
  if (v.srcObject !== CAM.stream) v.srcObject = CAM.stream;
  try { await v.play(); } catch (e) {}
  if (!v.videoWidth) await new Promise(r => { v.addEventListener('loadedmetadata', r, { once: true }); setTimeout(r, 1500); });
  if (camOn() === sc && CAM) camSet('live');
}
function camStop() { if (CAM) { CAM.stream.getTracks().forEach(t => t.stop()); CAM = null; } if (CAM_ST === 'live') CAM_ST = ''; }
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return camStop();
  if (S.screen === 'scan') camStart(CAM_ST === 'ask' || CAM_ST === 'busy'); // retour d'un réglage ou d'une autre appli : on retente
});
/* Zone du cadre de visée dans l'image de la caméra (la vidéo est affichée en « cover ») */
function camCrop(sc, v) {
  const vr = v.getBoundingClientRect(), g = sc.querySelector('.rs-guide').getBoundingClientRect();
  const k = Math.max(vr.width / v.videoWidth, vr.height / v.videoHeight), ox = (vr.width - v.videoWidth * k) / 2, oy = (vr.height - v.videoHeight * k) / 2;
  const m = .07 * Math.max(g.width, g.height); // marge : on ne coupe pas une page un peu débordante
  let x = (g.left - m - vr.left - ox) / k, y = (g.top - m - vr.top - oy) / k, w = (g.width + 2 * m) / k, h = (g.height + 2 * m) / k;
  const x2 = Math.min(v.videoWidth, x + w), y2 = Math.min(v.videoHeight, y + h); x = Math.max(0, x); y = Math.max(0, y);
  return [x, y, x2 - x, y2 - y];
}
function snap() {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null) return pgView(null); // on regardait une page : le déclencheur ramène à l'appareil photo
  if (S.pages.length >= PG_MAX()) return toast(`${PG_MAX()} pages maximum par courrier`, false);
  const v = sc.querySelector('.rs-video');
  if (!CAM || !v || !v.videoWidth) {
    if (CAM_ST === 'none' || CAM_ST === 'native' || CAM_ST === 'denied') return sc.querySelector('[data-file="cam"]').click(); // l'appareil photo du téléphone (marche toujours)
    if (CAM_ST === 'wait') return toast('L\'appareil photo s\'ouvre…', false);
    return camStart(true);
  }
  const [x, y, w, h] = camCrop(sc, v), k = Math.min(1, 2400 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext('2d').drawImage(v, x, y, w, h, 0, 0, c.width, c.height);
  sc.classList.remove('shot'); void sc.offsetWidth; sc.classList.add('shot');
  try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
  c.toBlob(b => { if (!b) return; b.src = 'photo'; addPages([b]); snapFly(sc); }, 'image/jpeg', .9);
}
/* La photo prise quitte le cadre et file se ranger dans sa vignette */
function snapFly(sc) {
  if (!sc.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const th = sc.querySelector('.rs-strip .rs-th:last-of-type'), g = sc.querySelector('.rs-guide'), p = S.pages[S.pages.length - 1];
  if (!th || !g || !p || !sc.animate) return;
  const R = sc.getBoundingClientRect(), a = g.getBoundingClientRect(), z = th.getBoundingClientRect();
  const im = document.createElement('img'); im.className = 'rs-fly'; im.src = p.url; im.alt = '';
  Object.assign(im.style, { left: a.left - R.left + 'px', top: a.top - R.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  sc.appendChild(im); th.classList.add('rs-landing');
  const dx = z.left + z.width / 2 - (a.left + a.width / 2), dy = z.top + z.height / 2 - (a.top + a.height / 2), s = z.height / a.height;
  const an = im.animate([
    { transform: 'none', opacity: 1, borderRadius: '10px' },
    { transform: 'scale(.92)', opacity: 1, borderRadius: '10px', offset: .22 },
    { transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: 1, borderRadius: `${6 / s}px` }
  ], { duration: 620, easing: 'cubic-bezier(.5,0,.15,1)' });
  an.onfinish = an.oncancel = () => { im.remove(); th.classList.remove('rs-landing'); th.classList.add('rs-landed'); };
}
/* Toucher le cadre : mise au point à cet endroit (si possible), retour à l'appareil photo, ou nouvel essai */
function stageTap(e) {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null) return pgView(null);
  if (CAM_ST === 'live' && CAM) {
    const r = sc.querySelector('.rs-stage').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const f = document.createElement('i'); f.className = 'rs-focus'; f.style.left = x + 'px'; f.style.top = y + 'px';
    sc.querySelector('.rs-stage').appendChild(f); setTimeout(() => f.remove(), 900);
    const c = CAM.caps;
    if (c.pointsOfInterest || (c.focusMode || []).includes('single-shot')) {
      const adv = {}; if (c.pointsOfInterest) adv.pointsOfInterest = [{ x: x / r.width, y: y / r.height }];
      if ((c.focusMode || []).includes('single-shot')) adv.focusMode = 'single-shot';
      CAM.track.applyConstraints({ advanced: [adv] }).then(() => setTimeout(() => CAM && (CAM.caps.focusMode || []).includes('continuous') && CAM.track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {}), 2500)).catch(() => {});
    }
    return;
  }
  if (CAM_ST === 'ask' || CAM_ST === 'busy') return camStart(true);
}
function busy(msg) { // petite bulle qui reste affichée pendant un travail long
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span class="spin"></span><span>${msg}</span>`; document.getElementById('toasts').appendChild(t);
  return { set: m => t.lastChild.textContent = m, done: () => { t.classList.add('bye'); setTimeout(() => t.remove(), 400); } };
}
const patience = msg => { let bz; const t = setTimeout(() => { bz = busy(msg); }, 400); return () => { clearTimeout(t); bz && bz.done(); }; }; // la même bulle, seulement si ça dure
/* PDF : chaque page devient une image (pdf.js, chargé seulement quand on en a besoin) */
let PDFJS = null;
const pdfLib = () => PDFJS || (PDFJS = new Promise((ok, ko) => {
  const sc = document.createElement('script'); sc.src = 'assets/pdf.min.js';
  sc.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js'; ok(window.pdfjsLib); };
  sc.onerror = () => { PDFJS = null; ko(new Error('pdfjs')); }; document.head.appendChild(sc);
}));
async function pdfPages(f, room = PG_MAX() - S.pages.length) {
  const bz = busy('J\'ouvre ton PDF…'), out = [];
  try {
    const lib = await pdfLib(), doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
    const n = Math.min(doc.numPages, Math.max(0, room));
    for (let i = 1; i <= n; i++) {
      bz.set(`Je prépare la page ${i} sur ${n}…`);
      if (out.length >= room) break;
      const pg = await doc.getPage(i), { width: w, height: h } = pg.getViewport({ scale: 1 }), haute = h / w > 2.5; // une page très haute : la capture « Page entière » d'un iPhone
      const vp = pg.getViewport({ scale: haute ? Math.min(900 / w, Math.sqrt(15e6 / w / h)) : Math.min(3, 1400 / w) });
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: x, viewport: vp }).promise;
      if (haute) { out.push(...await tranches(c, c.width, c.height, room - out.length)); continue; }
      const b = await new Promise(r => c.toBlob(r, 'image/jpeg', .88)); if (b) b.plein = 1; out.push(b);
    }
    if (doc.numPages > n) toast(`Ton PDF a ${doc.numPages} pages : je garde les ${n} premières`, false);
    doc.destroy();
  } catch (e) { toast(e && e.name === 'PasswordException' ? 'Ce PDF est protégé par un mot de passe' : 'Je n\'ai pas pu ouvrir ce PDF', false); }
  bz.done(); return out.filter(Boolean).map(b => { b.src = 'pdf'; return b; });
}
async function addFiles(files) {
  closeSheet(); const out = [], room = PG_MAX() - S.pages.length, pret = files.some(lotPdf) ? () => {} : patience('Je prépare les pages…'); let longue = 0;
  for (const f of enOrdre(files)) {
    if (out.length >= room) { toast(`${PG_MAX()} pages maximum par courrier`, false); break; }
    if (lotPdf(f)) out.push(...await pdfPages(f, room - out.length));
    else if (lotImg(f)) { const p = await feuilles(f, room - out.length); if (p.length > 1) longue = p.length; out.push(...p); }
    else toast(`${esc(f.name)} : je ne lis que les photos et les PDF`, false);
  }
  pret(); if (!out.length) return;
  if (S.screen !== 'scan') { S.stack = S.stack.filter(x => x !== 'scan'); go('scan', 1); }
  addPages(out);
  if (out.length > 1) toast(longue === out.length ? `Capture longue : je l'ai coupée en ${longue} pages` : `${out.length} pages ajoutées`);
}
const AN_STEPS = ['Lecture', 'Extraction', 'Vérification', 'Conseils'];
