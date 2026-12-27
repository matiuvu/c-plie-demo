/* ---------- Accueil ----------
   Jamais venu : scanner, essayer un exemple. Avec des courriers : ce qui presse d'abord. */
const prenom = () => ((ME && ME.name) || '').trim().split(/\s+/)[0]; // celui du compte, sinon rien
/* La pochette d'un courrier : l'onglet dit où ça en est, la feuille qui dépasse dit qui écrit (leur voix, à la machine), le rabat en métal dit ce que ça veut dire et quoi faire.
   En pile à faire glisser sur l'accueil, en grand dans « À faire ». Une phrase, une action. */
const premier = () => dosSort(dosOpen().concat(relDue()))[0];
function poche(x) {
  const e = etatOf(x), W = affWait(x), i = W && relInfo(x), d = dosDate(x), N = affNow(x), org = orgCourt(x.org, 22);
  const t = W ? (i.a === 'recours' ? 'Toujours pas de réponse' : 'Ils n\'ont pas répondu') : esc(net(x.titre || x.type || 'Courrier', 60));
  const s = W ? `Écrit le ${fmtS(i.from)}` : x.type && !nrm(x.titre).includes(nrm(x.type)) ? net(x.type, 26) : (x.refs || [])[0] ? `Réf. ${x.refs[0]}` : `Reçu le ${dayFR(affDay(x))}`; // jamais deux fois le même mot
  return `<article class="poc"><button class="poc-c" data-dos="${esc(x.id)}">
      <span class="poc-e ${E_C[e[0]]}">${x.st === 'ready' && d && e[0] === 'v' ? `Prêt, avant le ${fmtS(d)}` : e[1]}</span>
      <span class="poc-p" dir="auto"><b>${esc(org)}</b>${s ? `<small>${esc(s)}</small>` : ''}</span>
      <span class="poc-f metal nuit">${reflet}<b dir="auto">${t}</b>${+x.gain > 0 ? `<span class="poc-g"><b dir="ltr">${fmtE(+x.gain < 100 ? Math.round(+x.gain * 100) / 100 : Math.round(+x.gain))}</b> ${gainMini(x.sens)}</span>` : ''}</span>
      <span class="poc-o"><span data-penche>${ob(catX(x), 104)}</span></span></button>
    ${btn(`data-dos="${esc(x.id)}" data-do="${N.at}"`, N.ic || '', N.b)}</article>`;
}
const scanBloc = () => `<button class="scn metal" data-go="scan">${reflet}<b>Scanner un courrier</b><small>Une photo, et c'est plié.</small><span class="scn-o">${I('camera', 21, 'currentColor', 2.1)}Ouvrir l'appareil</span><span class="scn-l" aria-hidden="true"><span class="scn-p" data-penche><img src="assets/lettre.webp?v=__ARRV__" alt="" width="512" height="484" decoding="async"><i class="scn-h h1"></i><i class="scn-h h2"></i><i class="scn-h h3"></i><span class="scn-s"><i></i></span><i class="scn-k">${I('check', 18, 'currentColor', 3.4)}</i></span></span></button>`;
// les plus courants d'abord, deux couleurs proches jamais côte à côte, et « Recouvrement » en début de ligne dans la grille de 4 du mode d'emploi (le mot est long)
const THEMES = [['impots', 'Impôts'], ['huissier', 'Huissier'], ['voiture', 'Amende'], ['logement', 'Loyer'], ['urssaf', 'Urssaf'], ['dette', 'Dettes'], ['aides', 'Aides'], ['sante', 'Santé'], ['banque', 'Banque'], ['assurance', 'Assurance'], ['energie', 'Énergie'], ['credit', 'Crédit'], ['recouv', 'Recouvrement'], ['saisie', 'Saisie'], ['travail', 'Travail'], ['telecom', 'Téléphone'], ['facture', 'Factures'], ['ecole', 'École'], ['identite', 'Identité'], ['justice', 'Justice']];
V.accueil = () => {
  const mine = dosSort(dosHeads()), file = dosSort(dosOpen().concat(relDue())), n = file.length, soon = dosSoon().length + (S.reminders ? relDue().length : 0);
  const sub = !mine.length ? 'Prends ton premier courrier en photo.' : !n ? mine.some(affWait) ? 'Rien à faire : on attend leur réponse.' : 'Tout est plié. Bravo !' : n === 1 ? `Un ${fo(dosOpen()[0], 5)} t'attend.` : `${n} courriers t\'attendent.`;
  return `
<section class="screen acc-home">
  <div class="scroll tabpad">
    <header class="ho">${logo(22)}${instBtn()}<button class="ib dz-bell" data-dosact="bell" aria-label="Rappels${soon ? ` : ${soon}` : ''}">${I('bell', 25, 'currentColor', 1.8)}${soon ? `<span class="pt">${soon}</span>` : ''}</button></header>
    <div class="pad">
      <h1 class="hl">Bonjour${prenom() ? ' ' + esc(prenom()) : ''}</h1><p class="hl-s">${sub}</p>
      ${scanBloc()}
      ${mine.length ? `${file.length ? `<div class="car poz">${file.slice(0, 6).map(poche).join('')}</div>` : ''}
      <button class="trv" data-tab="historique">${ob('aides', 44)}<span><b data-dosroll="${Math.round(dosTotal())}">${fmtE(Math.round(dosTotal()))}</b> trouvés pour toi</span>${I('chevron-right', 20, 'currentColor', 2)}</button>
      ${vfPorte('verif', 'sms', 'Un message louche ?', 'Je te montre les pièges.')}
      <div class="se"><h2>Essaie avec un exemple</h2></div>${exemples()}`
      : `${vfPorte('verif', 'sms', 'Un message louche ?', 'Je te montre les pièges.')}<div class="se"><h2>Essaie avec un exemple</h2></div>${exemples('gd')}
      <div class="se"><h2>Ça marche avec</h2></div><div class="car th">${THEMES.map(([k, t]) => `<div class="thm">${ob(k, 64)}<b>${t}</b></div>`).join('')}</div>`}
      <p class="leg">Exemples inventés. C-Plié est indépendant : il n'est affilié à aucun organisme.</p>
    </div>
  </div>
  ${tabbar('accueil')}
</section>`;
};
