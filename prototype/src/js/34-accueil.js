/* ---------- Accueil ----------
   Jamais venu : scanner, essayer un exemple. Avec des courriers : ce qui presse d'abord. */
const prenom = () => ((ME && ME.name) || '').trim().split(/\s+/)[0]; // celui du compte, sinon rien
/* La pile : chaque courrier à régler est une feuille posée sur la table, la plus pressée dessus. Qui écrit, de quoi il s'agit, avant quand, et un seul bouton.
   On la fait glisser : elle passe sous la pile (pilePose). */
const FT = ['ft-0', 'ft-1', 'ft-2', 'ft-3']; // devant, derrière, encore derrière, cachée
const jourPlein = D => `${D.getDate() === 1 ? '1er' : D.getDate()}\u00a0${MOIS_L[D.getMonth()].toLowerCase()}`;
function ditFeuille(x, d) { // deux lignes au plus : ce qu'on te demande et avant quand, puis ce que ça change
  if (affWait(x)) return `Tu as écrit le ${jourPlein(relInfo(x).from)}.<br>${relInfo(x).a === 'recours' ? 'La suite est à préparer.' : 'Ta relance est prête.'}`;
  if (x.arn && x.st !== 'ready') return `${su('Ne paie pas', 'r')} et ne réponds pas.`;
  const D = dosDate(x), n = dosLeft(x), m = eurDe(x.montant), dit = m && !x.titre.match(/\d[\d\s.]*(?:,\d{1,2})?\s*€/g)?.some(y => eurDe(y) === m) ? `<b>${fmtE(m)}</b> ` : '', g = +x.gain > 0 && fmtE(+x.gain < 100 ? Math.round(+x.gain * 100) / 100 : Math.round(+x.gain)), h = d && !(n < 0) && hausseOf(d);
  const a = !D ? dit && dit.trim() : n < 0 ? `${dit}La date du ${su(jourPlein(D), 'r')} est passée.` : n === 0 ? `${dit ? dit + 'à régler ' : 'À régler '}${su('aujourd\'hui', 'r')}` : `${dit || (x.sens === 'recevoir' ? '' : 'À régler ')}avant le ${su(jourPlein(D), 'r')}`;
  const b = x.st === 'ready' ? 'Ta réponse est prête.' : h ? `Après, ${fmtE(h)}.` : g ? `Tu peux ${{ recupere: 'récupérer', recevoir: 'récupérer', economise: 'économiser' }[x.sens] || 'éviter'} ${su(g, 'm', 1)}.` : '';
  return [a, b].filter(Boolean).join('<br>') || esc(etatOf(x)[1]) + '.';
}
function feuille(x, p, R) {
  const N = affNow(x), t = affWait(x) ? (relInfo(x).a === 'recours' ? 'Toujours pas de réponse' : 'Ils n\'ont pas répondu') : net(x.titre || x.type || 'Courrier', 56);
  return `<article class="ftl pap ${FT[Math.min(p, 3)]}" data-k="${esc(x.id)}" ${p ? 'inert' : ''}><button class="ft-c" data-dos="${esc(x.id)}"><span><span class="ft-o">${ob(catX(x), 84)}</span><small dir="auto">${esc(orgCourt(x.org, 24))}</small><b class="${t.length > 32 ? 'lg' : ''}" dir="auto">${esc(t)}</b><span class="ft-p">${ditFeuille(x, (R[x.id] || {}).data)}</span></span></button>${btn(`data-dos="${esc(x.id)}" data-do="${N.at}"`, N.ic || '', N.b)}</article>`;
}
/* La feuille du dessus suit le doigt, puis passe sous la pile. Toucher celles de dessous, ou les points, fait pareil */
function pilePose(sc) {
  const P = sc.querySelector('.pile'), F = P ? [...P.querySelectorAll('.ftl')] : []; if (F.length < 2) return;
  const pts = P.querySelector('.ft-n'); let i = Math.max(0, F.findIndex(f => f.classList.contains('ft-0'))), x0 = null, y0 = 0, id = 0, dx = 0, mv = 0, t0 = 0, oc = 0; const z = S.big ? 1.14 : 1;
  const pose = () => { F.forEach((f, k) => { const p = (k - i + F.length) % F.length; f.classList.remove(...FT); f.classList.add(FT[Math.min(p, 3)]); f.inert = p > 0; }); [...pts.children].forEach((d, k) => d.classList.toggle('on', k === i)); S.pileI = F[i].dataset.k; };
  const passe = s => { if (oc) return; oc = 1; hap(8); const f = F[i], fin = () => { i = (i + 1) % F.length; pose(); f.style.transition = f.style.transform = ''; setTimeout(() => { oc = 0; }, RM() ? 0 : 240); }; if (RM()) return fin();
    f.style.transition = 'transform .22s cubic-bezier(.3,.2,.6,1)'; f.style.transform = `translate3d(${s * 104}%,10px,0) rotate(${s * 8}deg)`; setTimeout(fin, 190); };
  P.addEventListener('pointerdown', e => { mv = dx = 0; if (oc || e.target.closest('.ftl') !== F[i]) return; x0 = e.clientX; y0 = e.clientY; id = e.pointerId; t0 = e.timeStamp; });
  P.addEventListener('pointermove', e => { if (x0 == null || e.pointerId !== id) return; dx = (e.clientX - x0) / z; if (!mv && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) { mv = 1; F[i].setPointerCapture(id); F[i].style.transition = 'none'; } if (mv) F[i].style.transform = `translate3d(${dx}px,${Math.abs(dx) * .03}px,0) rotate(${dx * .026}deg)`; });
  const lache = e => { if (x0 == null) return; x0 = null; if (!mv) return; const v = dx / Math.max(1, e.timeStamp - t0); if (Math.abs(dx) > 84 || (Math.abs(v) > .4 && Math.abs(dx) > 24)) passe(Math.sign(dx)); else F[i].style.transition = F[i].style.transform = ''; };
  P.addEventListener('pointerup', lache); P.addEventListener('pointercancel', lache);
  P.addEventListener('click', e => { if (!mv && e.target.closest('.ftl')) return; e.stopPropagation(); e.preventDefault(); if (mv) mv = 0; else passe(1); }, true);
}
const scanBloc = () => `<button class="scn metal" data-go="scan">${reflet}<b>Scanner un courrier</b><small>Une photo, et c'est plié.</small><span class="scn-o">${I('camera', 21, 'currentColor', 2.1)}Ouvrir l'appareil</span><span class="scn-l" aria-hidden="true"><span class="scn-p" data-penche><img src="assets/lettre.webp?v=__ARRV__" alt="" width="512" height="484" decoding="async"><i class="scn-h h1"></i><i class="scn-h h2"></i><i class="scn-h h3"></i><span class="scn-s"><i></i></span><i class="scn-k">${I('check', 18, 'currentColor', 3.4)}</i></span></span></button>`;
// les plus courants d'abord, deux couleurs proches jamais côte à côte, et « Recouvrement » en début de ligne dans la grille de 4 du mode d'emploi (le mot est long)
const THEMES = [['impots', 'Impôts'], ['huissier', 'Huissier'], ['voiture', 'Amende'], ['logement', 'Loyer'], ['urssaf', 'Urssaf'], ['dette', 'Dettes'], ['aides', 'Aides'], ['sante', 'Santé'], ['banque', 'Banque'], ['assurance', 'Assurance'], ['energie', 'Énergie'], ['credit', 'Crédit'], ['recouv', 'Recouvrement'], ['saisie', 'Saisie'], ['travail', 'Travail'], ['telecom', 'Téléphone'], ['facture', 'Factures'], ['ecole', 'École'], ['identite', 'Identité'], ['justice', 'Justice']];
V.accueil = () => {
  const mine = dosHeads(), file = dosSort(dosOpen().concat(relDue())), n = file.length, soon = dosSoon().length + (S.reminders ? relDue().length : 0), L = file.slice(0, 6), k0 = Math.max(0, L.findIndex(x => x.id === S.pileI)), R = n ? repAll() : {}, gain = Math.round(dosTotal());
  const dit = n ? `${su(n === 1 ? `Un ${fo(file[0], 5)}` : `${n} courriers`, 'l')} à régler.` : mine.some(affWait) ? 'On attend leur réponse.' : `Tout est ${su('réglé', 'm')}.`;
  return `
<section class="screen acc-home">
  <div class="scroll tabpad">
    <header class="ho">${logo(20)}${instBtn()}<button class="ib dz-bell" data-go="calendrier" aria-label="À faire${soon ? ` : ${soon}` : ''}">${I('bell', 24, 'currentColor', 1.9)}${soon ? '<i class="pt"></i>' : ''}</button><button class="avp" data-go="profil" aria-label="Profil">${ME ? esc((ME.name || ME.email).slice(0, 1).toUpperCase()) : I('user-round', 20, 'currentColor', 2)}</button></header>
    <div class="pad">
      ${mine.length ? `<h1 class="hl trace">Bonjour${prenom() ? ' ' + esc(prenom()) : ''}.<br>${dit}</h1>` : `<h1 class="hl">Bonjour${prenom() ? ' ' + esc(prenom()) : ''}</h1><p class="hl-s">Prends ton premier courrier en photo.</p>`}
      ${n ? `<div class="pile ${n > 1 ? '' : 'une'}">${L.map((x, k) => feuille(x, (k - k0 + L.length) % L.length, R)).join('')}${L.length > 1 ? `<button class="ft-n" aria-label="Courrier suivant">${L.map((x, k) => `<i class="${k === k0 ? 'on' : ''}"></i>`).join('')}</button>` : ''}</div>` : scanBloc()}
      <div class="duo"><button data-go="verif">${ob('sms', 44)}<b>Message louche ?</b></button><button data-go="garder">${ob('corbeille', 44)}<b>Garder ou jeter ?</b></button></div>
      ${gain > 0 ? `<button class="trv" data-tab="historique">${ob('aides', 44)}<span><b data-dosroll="${gain}">${fmtE(gain)}</b> trouvés pour toi</span>${I('chevron-right', 20, 'currentColor', 2)}</button>` : ''}
      <div class="se"><h2>${mine.length ? 'Essaie avec un exemple' : 'Pas de courrier ? Essaie un exemple'}</h2></div>${exemples(mine.length ? '' : 'gd')}
      ${mine.length ? '' : `<div class="se"><h2>Ça marche avec</h2></div><div class="car th">${THEMES.map(([k, t]) => `<div class="thm">${ob(k, 64)}<b>${t}</b></div>`).join('')}</div>`}
      <p class="leg">Exemples inventés. C-Plié est indépendant : il n'est affilié à aucun organisme.</p>
    </div>
  </div>
  ${tabbar('accueil')}
</section>`;
};
