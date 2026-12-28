/* ---------- Le noyau : apparence, écrans, fenêtres, gestes ---------- */
const app = document.getElementById('app'), SH = document.getElementById('sheet');
const scr = () => { const l = app.querySelectorAll(':scope > .screen'); return l[l.length - 1]; }; // l'écran affiché
/* Apparence : comme le téléphone, clair ou sombre ; le choix est gardé sur l'appareil */
S.theme = ls.get('cplie-theme') || 'auto';
const DARKQ = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() { const d = S.theme === 'dark' || (S.theme === 'auto' && DARKQ.matches); document.documentElement.classList.toggle('dark', d); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = d ? '#2D1D86' : '#DFD5FF'; }
applyTheme(); DARKQ.addEventListener && DARKQ.addEventListener('change', applyTheme);
/* Finition du texte : un montant, une référence, « C-Plié », « e-mail », un guillemet ou un « ? » ne se retrouve jamais seul en bout de ligne */
const FIN_T = /(\d)\s(?=[€%])|([A-Z]{2,}|\bC|\b[eE])-(?=\d|Pli|mail)|(«)\s|\s(?=[?!:;»])/g;
const finT = v => v.replace(FIN_T, (m, a, b, c) => b ? b + '\u2011' : (a || c || '') + '\u00a0');
function finTxt(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t;
  while ((t = w.nextNode())) { const v = t.nodeValue; if (v.length < 4 || !/\d\s[€%]|[A-Z]{2}-\d|C-Pli|[eE]-mail|«\s|\s[?!:;»]/.test(v) || t.parentElement.closest('[contenteditable],textarea,.lpar,script,style')) continue;
    const n = finT(v); if (n !== v) t.nodeValue = n; }
}

/* ---------- Changer d'écran ----------
   L'ancien et le nouveau écran bougent ensemble, seulement en transform et opacity : c'est la carte graphique qui travaille.
   dir : 1 ouvre (glisse de la droite), -1 revient, 0 onglet (ses blocs montent, css/12-effets.css), null sans mouvement, 'dessous' prépare l'écran sous l'ancien (ouverture de l'appareil photo) ; from : l'image touchée, qui grandit jusqu'à sa place. */
const EZ = 'cubic-bezier(.32,.72,0,1)';
function render(dir = 0, from) {
  if (calme(S.screen) && majPose()) return; // une nouvelle version attendait : elle s'ouvre directement sur cette page
  const L = [...app.querySelectorAll(':scope > .screen')], old = L.pop(); L.forEach(x => x.remove());
  const r0 = from && from.isConnected && from.getBoundingClientRect(), i0 = r0 && (from.tagName === 'IMG' ? from : from.querySelector('img'));
  app.insertAdjacentHTML('beforeend', V[S.screen]());
  const nu = app.lastElementChild; nu.classList.toggle('big', S.big); finTxt(nu);
  if (old) { if (dir === 'dessous') old.style.zIndex = 1; else if (!dir || RM() || !nu.animate) old.remove(); else glisse(old, nu, dir, r0 && i0 ? [i0, r0] : null); }
  after();
}
function reprend(nu) { // la page de bienvenue est déjà là (écrite d'avance dans index.html) : l'appli la reprend telle quelle, sans la redessiner
  nu.querySelector('.scroll').insertAdjacentHTML('beforeend', modeEmploi()); nu.classList.toggle('big', S.big); finTxt(nu); after();
}
function glisse(old, nu, dir, z) {
  const fin = a => { const f = () => old.remove(); a.finished.then(f, f); }, o = (d, e = EZ) => ({ duration: d, easing: e });
  const big = z && nu.querySelector('.fi-h img');
  if (big && vole(z[0], z[1], big, nu)) { // la vignette grandit et devient l'image de la fiche
    nu.querySelector('.scroll').animate([{ transform: 'translate3d(0,36px,0)' }, { transform: 'none' }], o(460));
    return fin(nu.animate([{ opacity: 0 }, { opacity: 1 }], o(200, 'ease-out')));
  }
  if (dir < 0) { // retour : l'écran ouvert repart, celui du dessous revient
    const th = S.dosId && old.querySelector('.fi-h img'), to = th && [...nu.querySelectorAll('[data-dos],[data-open]')].map(b => (b.dataset.dos === S.dosId || 'ex-' + b.dataset.open === S.dosId) && b.querySelector('img')).find(Boolean);
    if (to && visible(th) && visible(to) && vole(th, th.getBoundingClientRect(), to, old)) { old.style.zIndex = 2; return fin(old.animate([{ opacity: 1 }, { opacity: 0 }], { ...o(240, 'ease-out'), fill: 'forwards' })); }
    old.style.zIndex = 2;
    nu.animate([{ transform: 'translate3d(-24%,0,0)' }, { transform: 'none' }], o(360));
    return fin(old.animate([{ transform: 'none' }, { transform: 'translate3d(100%,0,0)' }], { ...o(360), fill: 'forwards' }));
  }
  old.animate([{ transform: 'none' }, { transform: 'translate3d(-24%,0,0)' }], o(400));
  fin(nu.animate([{ transform: 'translate3d(100%,0,0)' }, { transform: 'none' }], o(400)));
}
const visible = el => { const r = el.getBoundingClientRect(), R = app.getBoundingClientRect(); return r.width > 0 && r.bottom > R.top + 20 && r.top < R.bottom - 80; };
function vole(im, r0, to, sc) { // une copie de l'image vole d'une place à l'autre
  if (!im.complete || !im.naturalWidth || !to.complete || !to.naturalWidth) return false;
  const r1 = to.getBoundingClientRect(), D = app.parentElement, R = D.getBoundingClientRect(); if (!r1.width || !r0.width) return false;
  const k = im.naturalWidth >= to.naturalWidth ? im : to, c = document.createElement('img'), k0 = r0.width / r1.width, f = getComputedStyle(to), rad = parseFloat(getComputedStyle(im).borderRadius) || 0;
  c.src = k.currentSrc || k.src; c.alt = ''; c.className = 'vol'; c.style.cssText = `left:${r1.left - R.left}px;top:${r1.top - R.top}px;width:${r1.width}px;height:${r1.height}px;object-fit:${f.objectFit}`;
  D.appendChild(c); to.style.visibility = im.style.visibility = 'hidden';
  const a = c.animate([{ transform: `translate3d(${r0.left - r1.left}px,${r0.top - r1.top}px,0) scale(${k0},${r0.height / r1.height})`, borderRadius: rad / k0 + 'px' }, { transform: 'none', borderRadius: f.borderRadius }], { duration: 440, easing: EZ });
  const end = () => { to.style.visibility = ''; im.style.visibility = ''; requestAnimationFrame(() => c.remove()); }; a.finished.then(end, end); return true;
}
function go(screen, dir = 1, from) {
  if (screen === S.screen) return;
  S.stack.push(S.screen); S.screen = screen; marche(); render(dir, from);
}
function back() {
  const p = S.stack.pop(); if (!p) return;
  if (S.vfMd) { S.vfMd = 0; if (p === 'bienvenue') S.mode = 1; } // l'outil « Vérifier un message », ouvert depuis le mode d'emploi : on y retourne
  S.screen = p; render(-1);
}
function rerender() { // même écran, sans mouvement
  const old = scr(); if (!old) return render(null);
  const y = old.querySelector('.scroll') ? old.querySelector('.scroll').scrollTop : 0, x = [...old.querySelectorAll('.car,.pcs')].map(c => c.scrollLeft);
  old.insertAdjacentHTML('afterend', V[S.screen]()); const nu = old.nextElementSibling; old.remove(); nu.classList.toggle('big', S.big); finTxt(nu);
  const sc = nu.querySelector('.scroll'); if (sc) sc.scrollTop = y; nu.querySelectorAll('.car,.pcs').forEach((c, i) => { if (x[i]) c.scrollLeft = x[i]; });
  after(true);
}
/* Bouton « retour » du téléphone : chaque écran ou fenêtre ouvert par un toucher ajoute une marche, « retour » en redescend une */
let HN = (history.state && history.state.n) || 0;
function marche() { const a = navigator.userActivation; if (a && !a.isActive) return; try { history.pushState({ n: ++HN }, ''); } catch (e) {} }
addEventListener('popstate', e => {
  HN = (e.state && e.state.n) || 0;
  const cel = document.querySelector('.cv-cel .cl-go'); if (cel) return cel.click();
  if (SH.classList.contains('open')) { payDrop(); return closeSheet(); } // jamais d'offre ici : Google sanctionne les sites qui retiennent au bouton « retour »
  if (S.screen === 'lecture' && S.real && S.real.ctl) S.real.ctl.abort();
  if (S.stack.length) return back();
  if (S.screen === 'bienvenue' && scr().querySelector('.scroll').scrollTop > 40) return scr().querySelector('.scroll').scrollTo({ top: 0, behavior: RM() ? 'auto' : 'smooth' }); // « retour » referme le mode d'emploi
  if (isTab(S.screen) && S.screen !== 'accueil') { S.screen = 'accueil'; return render(0); }
  if (HN) history.go(-HN); // plus rien à fermer : le prochain « retour » quitte l'appli
});

/* ---------- Messages et fenêtres ---------- */
function toast(msg, ok = true) {
  const t = document.createElement('div'); t.className = 'toast' + (ok ? '' : ' nb'); t.setAttribute('role', 'status');
  t.innerHTML = `${I(ok ? 'circle-check' : 'info', 20, 'currentColor', 2.2)}<span>${msg}</span>`;
  const z = document.getElementById('toasts'); z.querySelectorAll('.bye').forEach(e => e.remove()); while (z.children.length > 1) z.firstChild.remove(); z.appendChild(t);
  const d = Math.max(2400, Math.min(5200, 900 + String(msg).length * 55)); setTimeout(() => t.classList.add('bye'), d); setTimeout(() => t.remove(), d + 260);
}
let sheetT;
const shTop = () => `<div class="sh-p"><button class="ib plein sh-x" data-act="close" aria-label="Fermer">${I('x', 20, 'currentColor', 2.2)}</button></div>`; // la poignée et la croix, toujours en haut
function sheet(html, cls = '') {
  clearTimeout(sheetT); const was = SH.classList.contains('open');
  SH.innerHTML = `<div class="scrim" data-act="close"></div><div class="sheet-card ${cls} ${was || RM() ? '' : 'fx'}" role="dialog" aria-modal="true">${shTop()}${html}</div>`; finTxt(SH);
  SH.classList.add('open'); if (!was) marche(); photoIn(SH); pencheOn(SH); tire(SH.lastElementChild);
}
function closeSheet() { if (!SH.classList.contains('open')) return; SH.classList.remove('open'); clearTimeout(OFB); OFE.forEach(clearTimeout); applyTheme(); clearTimeout(sheetT); sheetT = setTimeout(() => { SH.innerHTML = ''; }, 300); if (scr()) pencheOn(scr()); }
function tire(c) { // tirer la fenêtre vers le bas la ferme
  let y0 = null, dy = 0, t0 = 0, on = false; const S0 = SH.firstElementChild;
  c.addEventListener('pointerdown', e => { if (e.target.closest('input,textarea,select,iframe') || c.classList.contains('pay-sheet') || c.scrollTop > 0) return; y0 = e.clientY; t0 = e.timeStamp; dy = 0; on = !!e.target.closest('.sh-p') || c.scrollHeight <= c.clientHeight + 1; });
  c.addEventListener('pointermove', e => { if (y0 == null || !on) return; dy = Math.max(0, e.clientY - y0); if (dy < 8 && !c.classList.contains('dr')) return; if (!c.classList.contains('dr')) { c.classList.add('dr'); c.setPointerCapture(e.pointerId); } c.style.transform = `translate3d(0,${dy}px,0)`; S0.style.opacity = Math.max(0, 1 - dy / c.offsetHeight); });
  const end = e => { if (y0 == null) return; y0 = null; if (!c.classList.contains('dr')) return; c.classList.remove('dr'); const f = dy > c.offsetHeight * .3 || (dy > 40 && dy / Math.max(1, e.timeStamp - t0) > .6); c.style.transform = ''; S0.style.opacity = ''; if (f && !ofRetient()) { payDrop(); closeSheet(); } };
  c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
  c.addEventListener('click', e => { if (dy > 8) { e.stopPropagation(); e.preventDefault(); dy = 0; } }, true);
  c.classList.toggle('fit', c.scrollHeight <= c.clientHeight + 1);
}

/* ---------- Après chaque affichage ---------- */
let timers = [];
function after(quiet) {
  timers.forEach(clearTimeout); timers = [];
  sayStop(); if (rec) { try { rec.abort(); } catch (e) {} rec = null; }
  const sc = scr(), s = S.screen, h = sc.querySelector('.scroll');
  if (h) { let lim = 0; const L = () => { const e = sc.querySelector('.hero'); return e ? e.offsetHeight - 66 : s === 'fiche' ? 40 : s === 'bienvenue' ? h.clientHeight - 90 : 6; }; // la barre du haut se remplit ; sur la bienvenue : le mode d'emploi est ouvert. Mesuré au premier défilement : à l'arrivée, la page serait mise en place deux fois
    h.addEventListener('scroll', () => sc.classList.toggle('sc-d', h.scrollTop > (lim = lim || L())), { passive: true }); }
  document.documentElement.classList.toggle('nl', !!S.real && /^(ar|fa|prs|ps|ur|hi|pa|bn|ta|si|am|ti|ka|hy|zh)$/.test(S.real.lang)); // une écriture sans lettres latines à l'écran : ses réglages (52-scanner.css)
  if (!quiet && !RM()) sc.classList.add('fx'); // les entrées animées : à l'arrivée sur l'écran, jamais quand il se redessine
  if (calme(s)) tabAfter(sc, quiet);
  if (s === 'accueil') { ls.set('cplie-entree', '1'); lettreLue(sc); ofTient(); }
  if (s === 'profil') vendFrais();
  if (s === 'bienvenue') { heroJoue(sc); modeOn(sc); } else { onglet('1'); mdStop(); }
  if (s === 'lecture') lectureAnim();
  if (s === 'dossier') dossierAnim();
  if (s === 'verif') vfSaisie(sc); if (s === 'verdict') vfJoue(sc, quiet); if (s === 'garder') gjCherche(sc); if (s === 'preuves') pvPhotos(sc);
  if (s === 'reel' || s === 'fiche') heroPose(sc, quiet); if (s === 'dossier') repPose(sc, sc.classList.contains('still'));
  if (s === 'reel') { setTimeout(payWarm, 800); if (sc.querySelector('.rv') && !RM()) { for (let t = 420; t < 1800; t += 130) timers.push(setTimeout(() => hap(4), t)); timers.push(setTimeout(() => hap([18, 40, 26]), 1850)); } }
  pencheOn(sc); quandVu(sc, quiet); photoIn(sc); instChip();
  if (s === 'scan') camStart(); else camStop();
  if (s === 'scan' || (s === 'fiche' && (dosAll().find(x => x.id === S.dosId) || {}).st === 'todo')) walSoon(); // Google Pay prêt avant l'offre
  app.classList.toggle('real', ['scan', 'lecture', 'reel', 'dossier'].includes(s));
}
const swSet = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-checked', on); }; // un interrupteur bouge sans redessiner l'écran

/* L'écran qui s'en va ne répond plus. Pas avec « inert » : il ferait recalculer les styles de tout l'ancien écran en plein passage au nouveau (la moitié du temps perdu) */
for (const t of ['pointerdown', 'click']) app.addEventListener(t, e => { const q = e.target.closest('.screen'); if (q && q !== scr()) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
app.addEventListener('click', e => {
  const b = e.target.closest('[data-go],[data-act],[data-tab],[data-open],[data-cat]');
  if (!b) return;
  const ds = b.dataset;
  if (/^(scan|lot)$/.test(ds.go || '') && inApp && sansCompte()) return ailleurs();
  if (ds.go) { closeSheet(); if (ds.go === 'verif') { S.vf = null; S.vfMd = S.screen === 'bienvenue'; } if (ds.go === 'scan' && S.screen === 'bienvenue' && S.stack[S.stack.length - 1] === 'scan') return back(); // le mode d'emploi, ouvert depuis le scanner : on y retourne, photos gardées
    if (ds.go === 'scan' && S.screen !== 'scan') resetPages(); return go(ds.go, 1); }
  if (ds.tab) { S.stack = []; if (ds.tab === S.screen) { const h = scr().querySelector('.scroll'); return h && h.scrollTo({ top: 0, behavior: 'smooth' }); } if (S.screen === 'accueil') marche(); S.screen = ds.tab; S.cat = null; return render(0); }
  if (ds.cat !== undefined) { S.cat = ds.cat || null; rerender(); return scr().classList.add('tri'); }
  if (ds.open) { const x = dosGet('ex-' + ds.open); if (!x) return startDemoReal(ds.open); S.dosId = x.id; return go('fiche', 1, b.querySelector('img')); } // exemple déjà essayé : sa fiche
  switch (ds.act) {
    case 'skipwel': S.stack = []; S.screen = 'accueil'; return render(1);
    case 'back': return back();
    case 'snap': return snap();
    case 'camhelp': S.camHelp = true; return camStart(true);
    case 'pgdel': { const i = +ds.i, p = S.pages.splice(i, 1)[0]; if (p && !(S.real && S.real.pages.includes(p))) URL.revokeObjectURL(p.url); S.pgSel = null; updStrip(false); return toast(`Page ${i + 1} retirée`); }
    case 'pgview': return pgView(ds.i == null ? null : +ds.i);
    case 'pgmove': { const i = S.pgSel, j = i + +ds.d; if (i == null || j < 0 || j >= S.pages.length) return; [S.pages[i], S.pages[j]] = [S.pages[j], S.pages[i]]; S.pgSel = j; return updStrip(false); }
    case 'stagetap': return stageTap(e);
    case 'camretry': return camStart(true).then(() => { if (CAM_ST === 'denied') toast('L\'appareil photo est encore bloqué', false); });
    case 'camnative': { const sc = camOn(); return sc && sc.querySelector('[data-file="cam"]').click(); }
    case 'lotrun': return avecCompte(lotRun, S.lot.filter(x => x.st === 'wait' || x.st === 'err').map(x => x.thumb));
    case 'lotopen': { const it = S.lot.find(x => x.id === +ds.i); if (!it || !it.R) return; S.real = it.R; return go('reel', 1); }
    case 'lotdel': { const it = S.lot.find(x => x.id === +ds.i); if (!it || S.lotOn) return; lotFree(it); S.lot = S.lot.filter(x => x !== it); return rerender(); }
    case 'lotgroup': return lotGroup();
    case 'lotsplit': return lotSplit(+ds.i);
    case 'scandone': {
      if (!S.pages.length) return toast('Prends d\'abord ton courrier en photo', false);
      return avecCompte(startReal, S.pages.map(p => p.url));
    }
    case 'torch': {
      if (!CAM) return toast(CAM_ST === 'none' ? 'Le flash marche avec l\'appareil photo en direct' : 'Le flash s\'allume quand l\'appareil photo est ouvert', false);
      if (!CAM.caps.torch) return toast('Pas de flash sur cet appareil photo', false);
      CAM.torch = !CAM.torch;
      CAM.track.applyConstraints({ advanced: [{ torch: CAM.torch }] }).catch(() => { CAM && (CAM.torch = false); b.classList.remove('on'); toast('Le flash n\'a pas pu s\'allumer', false); });
      b.classList.toggle('on', CAM.torch); b.innerHTML = I(CAM.torch ? 'zap' : 'zap-off', 19, 'currentColor', 2.2); return;
    }
    case 'regler': { // la glissière mène à la page de l'offre ; droit aux questions si c'est déjà payé ou compris dans Premium. Un exemple y passe à chaque fois, sauf dans la vidéo de pub
      const R = S.real, dm = freeDemo(R), offre = R && (dm ? !PUB && !(R.dossier && R.dossier.sol) : !R.dossier && !R.paid && !abonne());
      if (SH.classList.contains('open') && (S.premium || (R && (R.paid || R.dossier)))) closeSheet();
      if (offre && R.data && R.data.courrier !== false) {
        if (!dm && !S.premium && (R.pid = useCredit())) { R.paid = true; closeSheet(); toast(`${fo(R, 1)} payé : solution débloquée`); return openDossier(); }
        S.after = 'dossier'; return (sheet(paywall(), 'pw'), pwQuick());
      }
      if (dm) R.paid = true; return openDossier();
    }
    case 'ofva': if (freeDemo(S.real)) S.real.paid = true; closeSheet(); return openDossier();
    case 'dans': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; return answer(ds.v === '?' ? dui(1) : D.cur.choix[+ds.i]); }
    case 'dfree': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; sheet(`<h3 dir="auto">${esc(D.cur.question)}</h3><p>${duk('freeP')}</p><div class="ch-w"><textarea class="ch" data-dfree rows="4" maxlength="400" dir="auto" placeholder="${esc(duk('freePh'))}"></textarea><button class="ib mic" data-act="dmicfree" aria-label="${gui('speak')}">${I('mic', 22, 'currentColor', 2)}</button></div>${btn('data-act="dfreego"', '', duk('freeSend'))}`); setTimeout(() => { const t = document.querySelector('[data-dfree]'); t && t.focus(); }, 350); return; }
    case 'dvoice': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; b.dataset.act = 'dfree'; b.click(); b.dataset.act = 'dvoice'; setTimeout(() => { const m = document.querySelector('[data-act="dmicfree"]'); m && m.click(); }, 380); return; }
    case 'dmicfree': { const t = document.querySelector('[data-dfree]'); if (!t) return; const base = t.value.trim(); return listen(S.real.lang, x => { t.value = (base ? base + ' ' : '') + x; }, b); }
    case 'dmic': { const m = S.real.dossier.sol.message, inp = app.querySelector(`[data-fill="${ds.i}"]`); if (!inp) return; return listen('fr', x => { inp.value = x; inp.dispatchEvent(new Event('input', { bubbles: true })); }, b); }
    case 'say': { const R = S.real || {}, d = R.data || {}, D = R.dossier || {}, A = v => Array.isArray(v) ? v.filter(Boolean) : []; let t = '';
      if (ds.k === 'reel') t = [d.titre, d.en_clair, d.risque, d.gain && d.gain.phrase].filter(Boolean).join('. ');
      else if (ds.k === 'q' && D.cur) t = [D.cur.question, D.cur.pourquoi, ...D.cur.choix.map((c, i) => `${i + 1} : ${c}`)].filter(Boolean).join('. ');
      else if (ds.k === 'sol' && D.sol) t = [D.sol.verdict, D.sol.pourquoi, ...A(D.sol.etapes).map((e, i) => `${i + 1} : ${e.titre}. ${e.detail || ''}`), D.sol.apres].filter(Boolean).join('. ');
      else if (ds.k === 'f' && D.sol && D.sol.message) { const f = fieldsOf(D.sol.message)[+ds.i]; t = f ? f.aide : ''; }
      return t && say(t, R.lang, b); }
    case 'dfreego': { const t = document.querySelector('[data-dfree]'), v = t ? t.value.trim() : ''; if (!v) { toast(duk('freeEmpty'), false); return; } closeSheet(); return answer(v); }
    case 'dundo': { const D = S.real && S.real.dossier; if (!D || !D.qa.length) return; D.ctl && D.ctl.abort(); const x = D.qa.pop(); D.cur = x.prev; D.sol = null; D.err = null; D.busy = false; return rerender(); }
    case 'dretry': return nextStep();
    case 'dmens': { const D = S.real && S.real.dossier, m = D && D.cur && D.cur.mens; if (!m) return; const [each, last] = mensTxt(m, m.v); return answer(`Je choisis de payer ${eur(m.montant)} en ${m.v} mensualités : ${last !== each ? `${m.v - 1} de ${eur(each)} puis une de ${eur(last)}` : `${eur(each)} par mois`}`); }
    case 'ddoc': { const D = S.real.dossier; D.done[ds.i] = !D.done[ds.i]; b.classList.toggle('on', !!D.done[ds.i]); b.setAttribute('aria-checked', !!D.done[ds.i]); return; }
    case 'dlire': S.real.dossier.tr = false; return maReponse();
    case 'dtr': S.real.dossier.tr = SH.classList.contains('open') ? !S.real.dossier.tr : true; return maReponse();
    case 'dcopy': { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (!m) return; dTried(); (navigator.clipboard ? navigator.clipboard.writeText(msgText(m)) : Promise.reject()).then(() => toast(duk('copied'))).catch(() => toast(duk('noCopy'), false)); return; }
    case 'dpdf': return checkHoles(() => { dTried(); dPdf(); });
    case 'dposte': return checkHoles(() => dPoste());
    case 'lppdf': return dPdf();
    case 'lpgo': return dTried(); // le lien s'ouvre tout seul ; au retour, on demande si c'est parti
    case 'lpcopy': { const m = S.real.dossier.sol.message, t = lpAddr(m, ds.k).split('\n').filter(x => !/^\s*\[[^\]]*\]\s*$/.test(x)).join('\n'); try { navigator.clipboard.writeText(t); } catch (e) {} b.classList.add('ok'); b.innerHTML = I('check', 15, 'currentColor', 2.6) + 'Copié'; return toast(ds.k === 'to' ? 'Adresse du destinataire copiée' : 'Ton adresse copiée'); }
    case 'dpdfshare': return checkHoles(() => { dTried(); dPdf('share'); });
    case 'dplie': return dPlie();
    case 'dstl': return stLetter(+ds.i);
    case 'dstlm': case 'dstlc': case 'dstlp': return stLetterGo(ds.act, +ds.i);
    case 'dnot': return closeSheet();
    case 'dprint': return checkHoles(dPrint);
    case 'dfill': { closeSheet(); const f = [...scr().querySelectorAll('.ds-f')].find(x => !x.classList.contains('ok')), i = f && f.querySelector('input'); if (i) { i.focus({ preventScroll: true }); f.scrollIntoView({ block: 'center', behavior: 'smooth' }); } return; }
    case 'dholesgo': { closeSheet(); const f = S.afterHoles; S.afterHoles = null; return f && f(); }
    case 'dmail': return checkHoles(() => { dTried(); dMail(); });
    case 'dcopyobj': { const m = S.real.dossier.sol.message; (navigator.clipboard ? navigator.clipboard.writeText(String(m.objet || '')) : Promise.reject()).then(() => toast(duk('objCopied'))).catch(() => toast(duk('noCopyObj'), false)); return; }
    case 'dmode': { const m = S.real.dossier.sol.message; if (m.mode === ds.v) return; m.mode = ds.v; return rerender(); }
    case 'dshare': return dShare();
    case 'realstop': { if (S.real && S.real.ctl) S.real.ctl.abort(); return back(); }
    case 'langpick': { // langue du téléphone d'abord, puis la langue choisie et le français ; recherche sans accents
      const cur = S.real && S.real.lang, ph = phoneLang(), top = [...new Set([ph, cur, 'fr'].filter(Boolean))], T = RUI.fr;
      const row = l => `<button class="so" role="radio" aria-checked="${l[0] === cur}" data-act="reallang" data-l="${l[0]}" data-n="${esc(nrm(l[1] + ' ' + l[2] + ' ' + l[0]))}"><span class="fl">${FLAG[l[0]]}</span><span><b><bdi>${l[1]}</bdi></b><small>${l[0] === ph && ph !== 'fr' ? T.phone : l[2]}</small></span><i class="rdo ${l[0] === cur ? 'on' : ''}"></i></button>`;
      sheet(`<h3>${T.langT}</h3><p>${T.langP}</p><label class="srch">${I('search', 21, 'currentColor', 2.2)}<input type="search" placeholder="${T.find}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="${T.find}"></label>
        <div class="sh-l lg" role="radiogroup">${top.map(c => row(langOf(c))).join('')}<hr>${LANGS.filter(l => !top.includes(l[0])).map(row).join('')}</div><p class="none" hidden>${T.none}</p>`, 'hi');
      const box = SH.querySelector('.sheet-card'), inp = box.querySelector('input');
      inp.addEventListener('input', () => { const q = nrm(inp.value.trim()); let n = 0; box.querySelectorAll('[data-n]').forEach(b => { const h = !!q && !b.dataset.n.includes(q); b.hidden = h; if (!h) n++; }); box.querySelector('.none').hidden = n > 0; box.querySelector('hr').hidden = !!q; });
      return;
    }
    case 'themes': return themeSheet();
    case 'majver': vuA = performance.now(); return void (majPose() || majCherche().then(n => n || toast(n === null ? 'Pas de réseau pour vérifier' : 'Tu as la dernière version', n !== null)));
    case 'theme': S.theme = ds.v; ls.set('cplie-theme', ds.v); applyTheme(); themeSheet(); return rerender();
    case 'calopen': S.selDay = S.calY = null; return calSheet();
    case 'reallang': { closeSheet(); if (!S.real || ds.l === S.real.lang) return; S.real.lang = ds.l; S.stack = S.stack.filter(x => x !== 'reel'); return void langLoad(ds.l).then(() => { S.screen = 'lecture'; render(0); runReal(); }); }
    case 'importpick': {
      const o = (tag, at, ic, a, s, inp = '') => `<${tag} class="so" ${at}><span class="so-i">${I(ic, 22, 'currentColor', 1.8)}</span><span><b>${a}</b><small>${s}</small></span>${inp}</${tag}>`;
      return sheet(`<h3>Ajouter un courrier</h3><div class="sh-l">
        ${o('label', '', 'images', 'Photos ou captures', 'Toutes d\'un coup, même très longues', '<input type="file" accept="image/*" multiple data-file hidden>')}
        ${o('label', '', 'file-text', 'Un PDF', 'Dans tes fichiers ou téléchargements', '<input type="file" accept="application/pdf,.pdf" multiple data-file hidden>')}
        ${o('button', 'data-go="lot"', 'layers', 'Plusieurs courriers', `Jusqu'à ${LOT_MAX} : un fichier = un courrier`)}
        ${o('button', 'data-act="mode" data-v="mail"', 'mail', 'Un e-mail ou un SMS', 'Voir comment faire')}
        ${o('button', 'data-go="verif"', 'shield-check', 'Un message louche', 'Je te montre les pièges')}</div>`);
    }
    case 'arnpaye': { const X = rui('arn'), R = S.real; if (R && R.dossier) return openDossier(); return sheet(`${shOb('banque')}<h3 dir="auto">${X[9]}</h3><p dir="auto">${X[10]}</p>${btn('data-act="regler"', '', X[11])}`); } // le geste qui presse est dit avant l'offre, gratuitement
    case 'vfcolle': return void vfColle();
    case 'vfva': return vfVa();
    case 'vfex': return vfVa(VF_X[ds.i][2], 1);
    case 'vfautre': return vfAutre();
    case 'vfshare': return vfPartage();
    case 'vfmal': return vfMal();
    case 'vflire': closeSheet(); return void textPages(S.vf.R.T, '').then(addFiles);
    case 'gjshare': return gjPart();
    case 'gjvoir': { const [g, i] = ds.i.split('.'); return gjFeuille(+g, +i, ds.x && dosGet(ds.x)); }
    case 'arnshare': return S.real && S.real.data && shareText(arnTexte(S.real.data), vfLien());
    case 'forme': return formeSheet();
    case 'formeok': return formeOk(ds.v);
    case 'share-gain': return shareGain(ds.v);
    case 'suite': return b.closest('.rl-body').classList.add('tout');
    case 'malettre': return maLettre();
    case 'rappel': { const x = S.real && dosGet(S.real.dosId); return x && relAgenda(x); }
    case 'partage': return partage();
    case 'partexte': return S.real && S.real.data && shareText(partTexte(S.real));
    case 'importdemo': closeSheet(); return startDemoReal();
    case 'paywall': S.after = 'stay'; return (sheet(paywall(), 'pw'), pwQuick());
    case 'plan': { const n = ofListe().indexOf(ds.p); return n === Math.round(OFX) && b.classList.contains('of-k') ? ofDosOn() : ofBouge(n, 1); } // la carte du milieu se retourne, les autres viennent
    case 'dos': return ofDosOn();
    case 'jeu': return ofJeuFin(b.closest('.po'), 1);
    case 'annee': return ofPrend(ds.p, ds.an !== '0');
    case 'bvu': S.plan = 'u'; return void (S.essai ? toast('C\'est un essai : rien n\'est payé.') : payStart('u'));
    case 'paycancel': payDrop(); return closeSheet();
    case 'payconfirm': return payConfirm(b);
    case 'subscribe': { if (S.essai) return toast('C\'est un essai : rien n\'est payé.'); if (!ofPret(S.plan)) return ofNote(S.plan); const how = pwHow(); if (!realPay()) return cvUnlocked(how);
      if (walOk(how)) { try { return WAL.pr[how].pr.show(); } catch (e) { pqLog('show:' + e.message); } } // 1 toucher : Google Pay / Apple Pay s'ouvre tout de suite
      if (window.isSecureContext && window.PaymentRequest && !(WAL.pr[how] && WAL.pr[how].ok === false)) { // réponse du téléphone pas encore arrivée : on l'attend (max ~4 s, le toucher reste valable 5 s) au lieu d'ouvrir le panneau carte
        const b = document.querySelector('#sheet .cv-pay'); if (b) b.classList.add('busy'); pqLog(how + ':attente');
        return void walWait(how, 3800).then(ok => { if (b) b.classList.remove('busy'); if (ok) { try { return WAL.pr[how].pr.show(); } catch (e) { pqLog('show2:' + e.message); } } payStart(how); }); }
      return payStart(how); }
    case 'paycard': return payStart(pwHow());
    case 'auth': AU = null; return void authOpen();
    case 'authre': return void authOpen();
    case 'lien': { const ok = () => toast(`Lien copié. Colle-le dans ${IOS ? 'Safari' : 'Chrome'}.`), t = suiteUrl(); return void (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(ok).catch(() => { const z = document.createElement('textarea'); z.value = t; z.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(z); z.select(); let c = false; try { c = document.execCommand('copy'); } catch (e) {} z.remove(); c ? ok() : toast(`Écris cette adresse dans ${IOS ? 'Safari' : 'Chrome'} : ${t.replace(/^https:\/\/|\/\?.*$/g, '')}`, false); }); }
    case 'me': return meSheet();
    case 'authout': authApi({ a: 'out' }).catch(() => {}); meSet(null); closeSheet(); toast('Tu es déconnecté'); return rerender();
    case 'authdel': if (S.premium && ls.get('cplie-cus') && !premFin()) return toast('Résilie d\'abord ton abonnement, juste en dessous de ton nom.', false);
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Touche encore pour tout supprimer'; return; }
      return void authApi({ a: 'del' }).then(() => { meSet(null); closeSheet(); toast('Compte supprimé'); rerender(); }).catch(() => toast('Ça n\'a pas marché. Réessaie.', false));
    case 'install': if (INSTALL) { const e = INSTALL; INSTALL = null; e.prompt(); e.userChoice.finally(() => { rerender(); instChip(); }); } return;
    case 'unsub': if (ls.get('cplie-cus')) { toast('Ouverture de ton abonnement…'); return void payApi('/pay/portal', { customer: ls.get('cplie-cus') }).then(r => { onglet('2'); location.href = r.url; }).catch(() => toast('Impossible pour le moment. Réessaie.', false)); } S.premium = false; ls.set('cplie-premium', null); toast('Premium arrêté sur ce téléphone (mode test)'); return rerender();
    case 'close': if (ofRetient()) return; payDrop(); return closeSheet();
    case 'remind': S.reminders = !S.reminders; ls.set('cplie-rappels', S.reminders ? null : '0'); swSet(b, S.reminders); return;
    case 'big': S.big = !S.big; ls.set('cplie-big', S.big ? '1' : null); swSet(b, S.big); scr().classList.toggle('big', S.big); return;
    case 'mode': if (S.screen === 'bienvenue') return modeVa(); closeSheet(); MD.s = ds.v || 'courrier'; MD.v = null; S.mode = 1; return go('bienvenue', 1);
    case 'mdsrc': return mdSrc(ds.v);
    case 'mdvia': return mdSrc(MD.s, ds.v);
    case 'mdpas': MD.n = 0; return mdJoue(+ds.i);
    case 'mdinst': return mdInstall();
    case 'mdlang': { MD.l = +ds.i; sayStop(); b.parentElement.querySelectorAll('button').forEach((x, i) => x.setAttribute('aria-checked', i === MD.l)); const t = scr().querySelector('[data-cr]'); t.innerHTML = mdPhrase(); return; }
    case 'mddit': return say(MD_L[MD.l][1], MD_L[MD.l][0], b);
  }
});
SH.addEventListener('click', e => {
  const b = e.target.closest('[data-day],[data-cal]'); if (!b) return; // calendrier des dates
  if (b.dataset.day) S.selDay = +b.dataset.day === S.selDay ? null : +b.dataset.day;
  else { S.calM += +b.dataset.cal; if (S.calM < 0) { S.calM = 11; S.calY--; } if (S.calM > 11) { S.calM = 0; S.calY++; } S.selDay = null; }
  calSheet();
});
let REV = 0; const repRevoit = () => { clearTimeout(REV); REV = setTimeout(() => { if (S.screen === 'dossier' && scr()) repPose(scr(), 1); }, 350); }; // une case remplie, un mot corrigé : la lettre du haut suit
app.addEventListener('input', e => {
  if (e.target.matches('[data-mens]')) { const m = S.real.dossier.cur.mens, k = +e.target.value, [each, last] = mensTxt(m, k), sc = e.target.closest('.ds-q'); m.v = k;
    sc.querySelector('[data-mk]').textContent = k; sc.querySelector('[data-me]').textContent = eur(each); sc.querySelector('[data-ml]').textContent = last !== each ? `dernière : ${eur(last)}` : `total : ${eur(m.montant)}`;
    e.target.style.setProperty('--p', ((k - m.min) / Math.max(1, m.max - m.min) * 100).toFixed(1) + '%'); return; }
  if (e.target.matches('[data-fill]')) { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (!m) return; const F = fieldsOf(m), f = F[+e.target.dataset.fill]; if (!f) return;
    (m.fill = m.fill || {})[f.k] = e.target.value; const sc = e.target.closest('.screen'); repRevoit();
    e.target.closest('.ds-f').classList.toggle('ok', !!e.target.value.trim()); const fn = sc.querySelector('[data-fn]'); if (fn) fn.textContent = `${F.filter(x => (m.fill[x.k] || '').trim()).length} / ${F.length}`; return; }
  if (e.target.matches('[data-dbody]')) { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (m) { if (isPaper(m)) { const ps = [...e.target.children].filter(c => c.classList.contains('lpar')); m.paper = ps.length ? ps.map(c => c.innerText.replace(/\n+$/, '')).join('\n\n') : e.target.innerText; } else m.corps = e.target.innerText; repRevoit(); } return; }
});
app.addEventListener('change', e => {
  if (e.target.matches('[data-lot]')) { const fs = [...(e.target.files || [])]; e.target.value = ''; return fs.length && lotAdd(fs); }
  if (!e.target.matches('[data-file]')) return;
  const fs = [...(e.target.files || [])]; e.target.value = '';
  if (fs.length) addFiles(fs);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
