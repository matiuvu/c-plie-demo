/* ---------- Page d'arrivée ---------- */
const WEL_IMG = `<img src="assets/arrivee.webp?v=__ARRV__" alt="" decoding="async">`;
const film = () => RM() ? WEL_IMG : `<video class="wl-v" muted playsinline autoplay preload="auto" disablepictureinpicture disableremoteplayback aria-hidden="true"><source src="assets/arrivee.webm?v=__ARRV__" type="video/webm; codecs=vp9"><source src="assets/arrivee.mp4?v=__ARRV__" type="video/mp4"></video>`;
V.bienvenue = () => `
<section class="screen wel">
  <div class="wl-i on-dark">${film()}
    <header class="wl-h">${logo(22)}<button class="wl-s" data-act="skipwel">Passer</button></header>
  </div>
  <div class="wl-t">
    <h1>Ta paperasse,<br>enfin pliée.</h1>
    <p>Prends un courrier en photo. Je te l'explique, je repère les pièges et je prépare ta réponse.</p>
    <button class="btn mt aw-cta" data-go="scan"><span><b>Scanner mon premier courrier</b><small>L'analyse est gratuite</small></span></button>
    <button class="lk" data-act="importdemo">Voir un exemple</button>
  </div>
</section>`;
/* Le film passe trois fois puis reste sur la lettre pliée. Si le téléphone refuse la lecture (économie d'énergie), l'image fixe prend sa place. */
function welFilm(sc) {
  const v = sc.querySelector('.wl-v'); if (!v) return; let n = 0;
  v.muted = true; v.addEventListener('ended', () => { v.currentTime = ++n < 3 ? 0 : 3.95; if (n < 3) v.play().catch(() => {}); });
  const p = v.play(); if (p) p.catch(e => { if (v.isConnected && e.name !== 'AbortError') v.outerHTML = WEL_IMG; });
}
