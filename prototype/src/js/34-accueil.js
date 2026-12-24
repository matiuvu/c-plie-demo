/* ---------- Accueil ----------
   Jamais venu : scanner, essayer un exemple. Avec des courriers : ce qui presse d'abord. */
const prenom = () => ((ME && ME.name) || '').trim().split(/\s+/)[0]; // celui du compte, sinon rien
/* La carte « à faire en premier » : une phrase, une action (la relance prête passe devant une date lointaine) */
function premier() {
  const todo = dosSort(dosOpen()), a = todo.find(x => x.due && dosLeft(x) >= -30) || todo[0], w = relDue()[0];
  return w && (!a || dosLeft(a) == null || dosLeft(a) > 7) ? w : a;
}
function carteUne(x) {
  const e = etatOf(x), W = affWait(x), i = W && relInfo(x), ok = x.st === 'ready', d = dosDate(x), g = +x.gain > 0 ? `${fmtE(+x.gain)} ${x.sens === 'recupere' ? 'à récupérer' : 'en moins'}` : '';
  const t = W ? (i.a === 'recours' ? `Toujours rien de ${esc(orgCourt(x.org))}` : `${esc(orgCourt(x.org))} n'a pas répondu`) : esc(nbsp(net(x.titre || x.type || 'Courrier', 70)));
  return `<div class="un"><button class="un-c" data-dos="${esc(x.id)}">
      <span class="un-t"><em class="${E_C[e[0]]}">${ok && d && e[0] === 'v' ? `Prêt, à envoyer avant le ${fmtS(d)}` : e[1]}</em><b dir="auto">${t}</b><small dir="auto">${W ? 'Ta relance est déjà écrite' : esc(orgCourt(x.org))}</small>${g ? `<span class="tg g">${g}</span>` : ''}</span>
      <span class="nx-o">${ob(catX(x), 104)}</span></button>
    ${btn(`data-dos="${esc(x.id)}" data-do="${W ? 'relance' : 'answer'}"`, '', W ? (i.a === 'recours' ? 'Préparer la suite' : 'Voir ma relance') : ok ? 'Relire et envoyer' : 'Voir mes solutions')}</div>`;
}
const scanBloc = () => `<button class="scn" data-go="scan"><b>Scanner un courrier</b><small>Une photo, et c'est plié.</small><span class="scn-o">${I('camera', 21, 'currentColor', 2.1)}Ouvrir l'appareil</span><span class="scn-l"><img src="assets/lettre.webp?v=__ARRV__" alt="" width="512" height="485" decoding="async"></span></button>`;
const THEMES = [['impots', 'Impôts'], ['logement', 'Loyer'], ['banque', 'Banque'], ['voiture', 'Amende'], ['aides', 'Aides'], ['sante', 'Santé'], ['energie', 'Énergie'], ['travail', 'Travail'], ['telecom', 'Téléphone'], ['ecole', 'École']];
V.accueil = () => {
  const mine = dosSort(dosHeads()), un = premier(), n = dosOpen().length + relDue().length, done = mine.filter(x => x.st === 'done' && !affWait(x)).length, soon = dosSoon().length + (S.reminders ? relDue().length : 0), rest = mine.filter(x => !un || x.id !== un.id);
  const sub = !mine.length ? 'Prends ton premier courrier en photo.' : !n ? mine.some(affWait) ? 'Rien à faire : on attend leur réponse.' : 'Tout est plié. Bravo !' : n === 1 ? 'Un courrier t\'attend.' : `${n} courriers t\'attendent.`;
  const st = (tab, v, k, c = '') => `<button class="${c}" data-tab="${tab}"><b>${v}</b><small>${k}</small></button>`;
  return `
<section class="screen acc-home">
  <div class="scroll tabpad">
    <header class="ho">${logo(22)}${instBtn()}<button class="ib dz-bell" data-dosact="bell" aria-label="Rappels${soon ? ` : ${soon}` : ''}">${I('bell', 25, 'currentColor', 1.8)}${soon ? `<span class="pt">${soon}</span>` : ''}</button></header>
    <div class="pad">
      <h1 class="hl">Bonjour${prenom() ? ' ' + esc(prenom()) : ''}</h1><p class="hl-s">${sub}</p>
      ${scanBloc()}
      ${mine.length ? `<div class="fa tap">${st('historique', `<span data-dosroll="${Math.round(dosTotal())}">${fmtE(Math.round(dosTotal()))}</span>`, 'trouvés pour toi', dosTotal() ? 'ok' : '')}${st('calendrier', n, 'à faire')}${st('historique', done, done > 1 ? 'pliés' : 'plié')}</div>
      ${un ? `<div class="se"><h2>À faire en premier</h2></div>${carteUne(un)}` : ''}
      ${rest.length ? `<div class="se"><h2>Mes courriers</h2><button class="lk" data-tab="historique">Tout voir</button></div>${lignes(rest.slice(0, 4))}` : ''}
      <div class="se"><h2>Pour essayer</h2></div>${exemples()}`
      : `<div class="se"><h2>Essaie avec un exemple</h2></div>${exemples('gd')}
      <div class="se"><h2>Tous tes courriers</h2></div><div class="car th">${THEMES.map(([k, t]) => `<button class="thm" data-go="scan"><span>${ob(k, 64)}</span><b>${t}</b></button>`).join('')}</div>`}
      <p class="leg">Exemples inventés. C-Plié est indépendant : il n'est affilié à aucun organisme.</p>
    </div>
  </div>
  ${tabbar('accueil')}
</section>`;
};
