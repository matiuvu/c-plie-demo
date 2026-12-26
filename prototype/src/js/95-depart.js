/* ---------- Départ : l'appli s'affiche, puis se met à jour toute seule ----------
   Elle s'ouvre depuis le téléphone, sans attendre le réseau. Pendant ce temps, la page demande s'il existe une version plus récente (NEUF, dans shell.html).
   - Trouvée à l'ouverture ou au retour dans l'appli : le logo et « Je me mets à jour », deux ou trois secondes, puis la nouvelle s'ouvre au même endroit.
     Sinon, qui touche vite reste sur l'ancienne (vu sur le téléphone du fondateur les 25 et 26 déc. 2026).
   - Trouvée plus tard (réseau lent) : elle attend un moment où rien ne se perd (changement d'onglet, retour à l'accueil, appli quittée des yeux, accueil au repos).
   Jamais pendant un scan, un vrai résultat ou une lettre. Essai : node tests/maj.js */
const splash = document.getElementById('ouverture'); if (splash) splash.remove(); document.documentElement.classList.remove('direct');
let bouge = 0, vuA = performance.now(); // dernier geste ; dernière arrivée (ouverture, ou retour dans l'appli)
['pointerdown', 'keydown', 'touchmove', 'wheel'].forEach(k => addEventListener(k, () => { bouge = performance.now(); }, { passive: true, capture: true }));
const frais = () => performance.now() - vuA < 6000, deRepos = () => S.screen === 'accueil' && performance.now() - bouge > 2500 && (scr().querySelector('.scroll') || {}).scrollTop < 40;
function rienAPerdre() { // les écrans qui se rouvrent tels quels ; un exemple se rejoue gratuitement
  if (SH.classList.contains('open') || document.querySelector('.cv-cel') || S.lotOn || PUB || (S.real && S.real.dossier && S.real.dossier.busy) || (S.pages.length && S.stack.includes('scan'))) return false;
  return isTab(S.screen) || S.screen === 'fiche' || S.screen === 'bienvenue' || !!(S.real && S.real.demo && /^(lecture|reel|dossier)$/.test(S.screen));
}
/* S.maj : 1 = la nouvelle version se télécharge, 2 = elle est prête, 3 = elle s'ouvre */
function majPose() { // aussi appelée par render() à chaque arrivée sur un onglet
  if (S.maj !== 2 || !rienAPerdre()) return S.maj === 3; S.maj = 3;
  const ex = S.real && S.real.demo && !isTab(S.screen) && S.screen !== 'fiche' && S.screen !== 'bienvenue';
  try { sessionStorage.setItem('cplie-ici', JSON.stringify([Date.now(), ex ? 'fiche' : S.screen, ex ? 'ex-' + S.real.demo : S.dosId])); } catch (e) {}
  location.reload(); return true;
}
function majVoile(on) {
  const v = document.getElementById('maj'); if (!on) { if (v && S.maj !== 3) { v.classList.add('bye'); setTimeout(() => v.remove(), 260); } return; }
  if (v) return; document.body.insertAdjacentHTML('beforeend', '<div id="maj" role="status"><img src="assets/favicon.svg" alt="" width="76" height="76"><p><b>Je me mets à jour</b><i><u></u></i></p></div>');
  setTimeout(majVoile, 7000); // réseau trop lent : on rend la main, la mise à jour se posera plus tard
}
function majSuit(r) { // une version plus récente est-elle en route ?
  const w = r && (r.installing || r.waiting); if (!w || S.maj) return !!w;
  S.maj = 1; w.addEventListener('statechange', () => { if (w.state === 'redundant') { S.maj = 0; majVoile(); } });
  if (frais() && rienAPerdre()) majVoile(true); return true;
}
function majPrete() {
  if (S.maj > 1) return; S.maj = 2; if (document.getElementById('maj') || frais() || document.hidden) majPose();
  setInterval(() => { if (!document.hidden && deRepos()) majPose(); }, 1000);
}
const majCherche = () => navigator.serviceWorker.getRegistration().then(r => r && r.update().then(() => majSuit(r))).catch(() => null); // → true si du nouveau arrive, false sinon, null sans réseau
if ('serviceWorker' in navigator && (/(^|\.)github\.io$/.test(location.hostname) || location.hostname === 'app.c-plie.workers.dev' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
  if (NEUF) { NEUF.f = majPrete; if (NEUF.pret) majPrete(); NEUF.r.then(majSuit); }
  else { let n = 0; navigator.serviceWorker.addEventListener('controllerchange', () => { if (n++) majPrete(); }); } // première visite : la prise en main n'est pas une mise à jour
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(() => {
    setTimeout(() => navigator.serviceWorker.ready.then(x => x.active && x.active.postMessage('images')), 2500);
    document.addEventListener('visibilitychange', () => { if (document.hidden) return majPose(); vuA = performance.now(); if (!majPose()) majCherche(); });
  }).catch(() => {}));
}
try { sessionStorage.removeItem('cplie-repart'); } catch (e) {}
PRET = 1; if (TOT) { TOT.classList.remove('tot'); if (TOT.isConnected) TOT.click(); TOT = null; } // un bouton touché avant l'arrivée du code
