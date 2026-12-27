/* ---------- Page d'arrivée ----------
   Le moment signature : un courrier se déplie, le rayon le lit, la carte « En clair » l'explique, puis il se plie. C'est plié.
   Quatre courriers fictifs à la suite : l'appli sert pour toute la paperasse. */
const HERO = [
  { n: 'Aides', c: '#1F6FD1,#0B4FA3', i: 'CAF', from: 'Caf', ref: 'Dossier 1234567 X', obj: 'Objet : notification de dette', p: 'Vous avez perçu à tort la somme de <mark>487,32 €</mark> au titre de l\'aide au logement (juillet à septembre 2026).', p2: 'Recours possible avant le <mark>2 février 2027</mark>.', t: [['Période', '07 – 09/2026'], ['Montant', '487,32 €']],
    clair: 'La Caf te réclame <b>487,32 €</b>', a: ['calendar-days', 'Avant le 2 févr.'], ok: '5 solutions' },
  { n: 'Loyer', c: '#0E9F6E,#046C4E', i: 'BAIL', from: 'Ton bailleur', ref: 'Bail n° 2024-118', obj: 'Objet : révision annuelle du loyer', p: 'Votre loyer hors charges passe de 640,00 € à <mark>658,00 €</mark> à compter du 1<sup>er</sup> janvier 2027.', p2: 'Indice de référence : <mark>3<sup>e</sup> trimestre 2026</mark>.', t: [['Ancien loyer', '640,00 €'], ['Nouveau loyer', '658,00 €']],
    clair: 'Ton loyer augmente de <b>18 €/mois</b>', a: ['search', 'Calcul à vérifier'], ok: 'Lettre prête' },
  { n: 'Énergie', c: '#F59E0B,#B45309', i: 'KWH', from: 'Ton fournisseur d\'énergie', ref: 'Contrat 88 412 093', obj: 'Objet : facture de régularisation', p: 'Suite au relevé de votre compteur, vous restez redevable de <mark>126,40 €</mark>.', p2: 'Échéance de paiement : <mark>15 janvier 2027</mark>.', t: [['Consommation', '1 842 kWh'], ['Reste à payer', '126,40 €']],
    clair: 'Régularisation : <b>126,40 €</b>', a: ['calendar-days', 'Avant le 15 janv.'], ok: '3 solutions' },
  { n: 'Impôts', c: '#3F5BD8,#23379E', i: 'IMP.', from: 'Impôts', ref: 'Avis 2026', obj: 'Objet : avis d\'impôt sur les revenus 2025', p: 'Montant de votre restitution : <mark>214 €</mark>.', p2: 'Le remboursement est fait sur votre <mark>compte bancaire</mark>.', t: [['Impôt dû', '0 €'], ['Restitution', '214 €']],
    clair: 'L\'État te rembourse <b>214 €</b>', a: ['check', 'Rien à faire'], ok: 'Vérifié' }
];
const heroLettre = d => `<div class="l-head"><i style="background:linear-gradient(145deg,${d.c})">${d.i}</i><div><b style="color:${d.c.split(',')[1]}">${d.from}</b><span>${d.ref}</span></div></div>
  <div class="l-addr">Mme Inès MOREAU<br>12 rue des Tanneurs<br>69001 LYON</div><div class="l-obj">${d.obj}</div><p>${d.p}</p><p>${d.p2}</p>
  <div class="l-table">${d.t.map(r => `<span>${r[0]}</span><b>${r[1]}</b>`).join('')}</div><div class="l-lines"><i></i><i></i><i></i></div>`;
/* La feuille est faite de 3 volets : chacun montre son tiers du même courrier. */
const heroFeuille = d => ['p0', 'p1', 'p2'].map(k => `<div class="aw-p ${k}"><div class="aw-f"><div class="aw-c">${heroLettre(d)}</div></div><div class="aw-b"></div></div>`).join('') + '<div class="aw-beam"></div>';
const heroClair = d => `<div class="t-top"><span>${I('sparkles', 13, '#fff', 2.2)}</span>En clair</div><div class="t-main">${d.clair}</div>
  <div class="t-row"><span>${I(d.a[0], 14, 'currentColor', 2)}${d.a[1]}</span><span class="t-ok">${I('check', 13, 'currentColor', 3)}${d.ok}</span></div>`;
const HERO_T = 6800; // durée d'un courrier (ms)
// Le lien ouvre toujours cette page. Qui a déjà des courriers ici y trouve son entrée : « Mes courriers ».
V.bienvenue = () => `
<section class="screen wel on-dark">
  <div class="aw-bg" aria-hidden="true"></div>
  <div class="scroll wl-d">
  <div class="wl-p">
  <header class="wl-h">${logo(22)}<button class="wl-s" data-act="skipwel">${dosAll().length ? 'Mes courriers' : 'Passer'}${I('chevron-right', 16, 'currentColor', 2.4)}</button></header>
  <div class="wl-t"><h1>Tes courriers administratifs, <em>enfin compris.</em></h1><p>Une photo suffit. Je&nbsp;vérifie, je&nbsp;t'explique et je&nbsp;prépare ta&nbsp;réponse.</p></div>
  <div class="aw-stage s-fold" style="--cyc:${HERO_T}ms" role="img" aria-label="Exemple : un courrier est lu, expliqué en clair, puis plié. Marche pour les aides, le loyer, l'énergie, les impôts et tout le reste.">
    <div class="aw-tags" aria-hidden="true">${HERO.map(d => `<span><i></i>${d.n}</span>`).join('')}<em>+ tout le reste</em></div>
    <div class="aw-scene" aria-hidden="true"><div class="aw-glow"></div>
      <div class="aw-move"><div class="aw-l">${heroFeuille(HERO[0])}</div><div class="aw-done"><span>${I('check', 16, '#0B0820', 3.2)}</span>C'est plié</div></div>
      <div class="aw-clear">${heroClair(HERO[0])}</div></div>
  </div>
  <ol class="aw-steps" aria-label="Comment ça marche"><li class="c1"><i>${I('camera', 14, 'currentColor', 2.3)}</i>Une photo</li><li class="c2"><i>${I('sparkles', 14, 'currentColor', 2.3)}</i>Expliqué</li><li class="c3"><i>${I('check', 14, 'currentColor', 3)}</i>Réponse prête</li></ol>
  <div class="wl-b">
    <button class="btn aw-cta" data-go="scan"><i>${I('camera', 20, '#fff', 2.1)}</i>${dosAll().length ? 'Scanner un courrier' : 'Scanner mon premier courrier'}</button>
    <button class="wl-x" data-act="importdemo"><i>${I('play', 11, 'currentColor', 2.6)}</i>Voir un exemple</button>
    <p class="wl-g">${I('gift', 15, 'currentColor', 2.1)}Analyse gratuite · Solution prête en 1 minute</p>
  </div>
  </div>
  ${modeEmploi()}
  </div>
</section>`;
/* Une seule horloge : chaque courrier dure HERO_T, et la dernière image reste affichée quand la page n'est plus à l'écran ou que le mode d'emploi la recouvre. */
function heroJoue(sc) {
  const st = sc.querySelector('.aw-stage'); if (!st) return; st.querySelector('.aw-done').style.fontFamily = 'var(--ft)'; // sa police attend l'appli : demandée avant, elle retardait le code (4G lente)
  const L = st.querySelector('.aw-l'), T = st.querySelector('.aw-clear'), tags = st.querySelectorAll('.aw-tags span'), pas = (ms, c) => ms > t0 && timers.push(setTimeout(() => { if (st.isConnected) st.className = 'aw-stage ' + c; }, ms - t0));
  let t0 = ARR ? Math.min(performance.now() - ARR, 4100) : 0; ARR = 0; // la page était déjà affichée avant l'arrivée du code : la lettre continue, elle ne repart pas de zéro
  if (RM()) { st.className = 'aw-stage s-open s-scan s-clear'; tags[0].classList.add('on'); return; }
  if (document.prerendering) return document.addEventListener('prerenderingchange', () => sc.isConnected && heroJoue(sc), { once: true }); // page préparée d'avance par Chrome : la lettre attend d'être regardée
  let i = 0;
  const joue = un => {
    tags.forEach((t, j) => { t.classList.toggle('on', j === i); t.classList.toggle('past', j < i); });
    if (!t0) st.className = 'aw-stage s-fold ' + (un ? 's-first' : 's-in');
    pas(un ? 450 : 380, 's-open'); pas(1150, 's-open s-scan'); pas(1900, 's-open s-scan s-clear'); pas(4700, 's-scan s-fold'); pas(5450, 's-scan s-fold s-done'); pas(6350, 's-fold s-done s-out');
    timers.push(setTimeout(function suite() { if (!st.isConnected) return; const h = st.closest('.scroll'); if (h && h.scrollTop > h.clientHeight * .7) return timers.push(setTimeout(suite, 700)); i = (i + 1) % HERO.length; L.innerHTML = heroFeuille(HERO[i]); T.innerHTML = heroClair(HERO[i]); joue(false); }, HERO_T - t0)); t0 = 0;
  };
  joue(true);
}
