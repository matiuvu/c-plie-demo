/* ---------- Départ : l'appli s'affiche, puis se met à jour toute seule en arrière-plan ---------- */
const splash = document.getElementById('ouverture'); if (splash) splash.remove();
let MAJ = false, bouge = 0;
['pointerdown', 'keydown', 'touchmove', 'wheel'].forEach(k => addEventListener(k, () => { bouge = performance.now(); }, { passive: true, capture: true })); // dernier geste
const calme = () => (isTab(S.screen) || (S.screen === 'bienvenue' && !PUB)) && !SH.classList.contains('open') && !document.querySelector('.cv-cel') && !S.lotOn && !S.pages.length && !(S.real && S.real.dossier && S.real.dossier.busy); // rien en cours : on peut rafraîchir sans rien perdre
function majPrete() { // nouvelle version déjà téléchargée : tout de suite si la personne n'a rien touché, sinon quand elle quitte l'appli des yeux, ou au calme sur l'accueil
  if (MAJ) return; MAJ = true;
  if (!bouge && calme() && performance.now() < 12000) return location.reload();
  document.addEventListener('visibilitychange', () => { if (document.hidden && calme()) location.reload(); });
  // ou dès que l'accueil est affiché, en haut, sans geste depuis 2,5 s : sinon on reste sur l'ancienne version tant qu'on ne quitte pas l'appli (vu sur son téléphone, 25 déc. 2026)
  setInterval(() => { const h = !document.hidden && S.screen === 'accueil' && calme() && scr().querySelector('.scroll'); if (h && h.scrollTop < 40 && performance.now() - bouge > 2500) location.reload(); }, 1000);
}
if ('serviceWorker' in navigator && (/(^|\.)github\.io$/.test(location.hostname) || location.hostname === 'app.c-plie.workers.dev' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname))) {
  const deja = !!navigator.serviceWorker.controller; // première visite : la prise en main n'est pas une mise à jour
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (deja) majPrete(); });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(r => {
    setTimeout(() => navigator.serviceWorker.ready.then(x => x.active && x.active.postMessage('images')), 2500);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {}));
}
try { sessionStorage.removeItem('cplie-repart'); } catch (e) {}
