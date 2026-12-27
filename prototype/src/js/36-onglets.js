/* ---------- Onglets « À faire » et « Mes papiers » ---------- */
/* Objets 3D C-Plié (brand/objets/canva.py : dessinés avec Canva, une couleur vraie par objet) : assets/o/<nom>.webp, et en grand dans assets/o/g/ */
const ob = (n, s = 64, cls = '') => `<img class="o3 ${cls}" src="assets/o/${s > 104 ? 'g/' : ''}${n}.webp?v=__OBJV__" width="${s}" height="${s}" alt="" decoding="sync">`;
const shOb = n => `<div class="sh-ob">${ob(n, 88)}</div>`;
// Thème d'un courrier (l'ordre compte). D'abord qui écrit quand ça saute aux yeux, puis tout ce qui tourne autour d'une dette, puis le reste :
// une relance de recouvrement pour un opérateur reste du recouvrement, une saisie faite par un huissier reste une saisie.
const CATS = [
  ['urssaf', 'Urssaf', /(urssaf|cotisations? sociales?|\bcipav\b|auto-?entrepreneur|micro-?entrepr)/i],
  ['aides', 'Aides', /\b(caf|apl|allocations?|aide au logement|prestations?|rsa|msa|france travail|p[ôo]le emploi|assurance ch[ôo]mage)\b/i],
  ['impots', 'Impôts', /^(?!.*(forfaitaire|contravention|radar|stationnement)).*(imp[ôo]t|dgfip|fiscal|finances publiques|\btaxe)/i],
  ['voiture', 'Voiture', /(amende|antai|radar|contravention|stationnement|carte grise|fourri[èe]re|permis (de conduire|[àa] points)|^(?!.*(assur|sinistre)).*v[ée]hicule)/i],
  ['saisie', 'Saisie', /(\bsaisie|compte bloqu|bloqu[ée]e?s? sur (ton|votre) compte|tiers d[ée]tenteur)/i],
  ['huissier', 'Huissier', /(huissier|commissaires? de justice|commandement de|titre ex[ée]cutoire|expulsion)/i],
  ['recouv', 'Recouvrement', /(recouvrement|cr[ée]anc)/i],
  ['dette', 'Dettes', /(mise en demeure|impay[ée]|\bdettes?\b|surendettement|relance|dernier (avis|rappel))/i],
  ['justice', 'Justice', /(tribunal|justice|\bjuge|jugement|\bpeine|p[ée]nitentiaire|greffe|avocat|audience|procureur|police|gendarmerie|plainte)/i],
  ['assurance', 'Assurance', /(assurance(?! (maladie|retraite|vieillesse))|assureur|sinistre)/i],
  ['identite', 'Identité', /(d.identit[ée]|passeport|titre de s[ée]jour|naturalisation|pr[ée]fecture|[ée]tat civil|acte de naissance|livret de famille|\bvisa\b)/i],
  ['energie', 'Énergie', /([ée]nergie|[ée]lectricit|\bgaz\b|\bedf\b|engie|r[ée]gularisation(?! des charges))/i],
  ['credit', 'Crédit', /(cr[ée]dit(?! (agricole|mutuel|lyonnais|coop|industriel|municipal|du nord))|(offre|contrat|demande|mensualit[ée]s?) de pr[êe]t|pr[êe]ts? (immobilier|personnel|[ée]tudiant|conso|travaux|auto|bancaire|[àa] taux)|emprunt)/i],
  ['logement', 'Logement', /(loyer|\bbail|logement|charges locatives|syndic|habitation|bailleur|immobili|locataire|copropri)/i],
  ['banque', 'Banque', /(banque|bancaire|cr[ée]dit|compte courant|frais de tenue|d[ée]couvert)/i],
  ['sante', 'Santé', /(sant[ée]|ameli|cpam|maladie|mutuelle|h[ôo]pital|m[ée]dical|soins)/i],
  ['travail', 'Travail', /(employeur|contrat de travail|licenciement|salaire|prud'?hom|formation)/i],
  ['ecole', 'École', /([ée]cole|coll[èe]ge|lyc[ée]e|universit|cr[èe]che|cantine|bourse|rectorat|scolaire)/i],
  ['telecom', 'Téléphone', /(t[ée]l[ée]com|internet|mobile|\bbox\b|\bfibre\b|op[ée]rateur|forfait)/i],
  ['colis', 'Colis', /(\bcolis|livraison)/i],
  ['facture', 'Factures', /(facture|[ée]ch[ée]ancier|abonnement)/i],
  ['autre', 'Autres', /$^/]
];
const catOf = t => CATS.find(c => c[2].test(t)) || CATS[CATS.length - 1];
/* Lu dans une autre langue, tout est traduit, sauf les phrases recopiées du courrier : c'est là qu'on reconnaît son thème */
const catDe = (d, l) => catOf([d.organisme, l && l !== 'fr' && Array.isArray(d.extraits) ? d.extraits.slice(0, 5).join(' ') : '', d.type, d.titre].join(' '));

/* Calendrier du mois, dans une fenêtre : les dates limites et les relances */
function calHTML() {
  const T0 = NOW0(); if (S.calY == null) { S.calY = T0.getFullYear(); S.calM = T0.getMonth(); }
  const y = S.calY, m = S.calM, start = (new Date(y, m, 1).getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
  const all = dosOpen().filter(x => x.due).map(x => ({ x, date: dosDate(x), c: etatOf(x)[0] })).concat(relWait().map(([x, i]) => ({ x, date: i.date, c: 'v' })));
  const cell = d => { const D = new Date(y, m, d), ev = all.filter(e => +e.date === +D), c = ev.some(e => e.c === 'r') ? 'r' : ev.length ? 'v' : '';
    return `<button class="cj ${+D === +T0 ? 'auj' : ''} ${D < T0 ? 'pas' : ''} ${c ? 'ev ' + c : ''} ${S.selDay === d ? 'sel' : ''}" data-day="${d}" aria-label="${d} ${MOIS_L[m]}${ev.length ? `, ${ev.length} échéance${ev.length > 1 ? 's' : ''}` : ''}"><b>${d}</b></button>`; };
  const inM = all.filter(e => e.date.getFullYear() === y && e.date.getMonth() === m && (!S.selDay || e.date.getDate() === S.selDay)).sort((a, b) => a.date - b.date);
  return `<div class="cal"><div class="cal-h"><button class="ib" data-cal="-1" aria-label="Mois précédent">${I('chevron-left', 24, 'currentColor', 2)}</button><h3>${MOIS_L[m]} <span>${y}</span></h3><button class="ib" data-cal="1" aria-label="Mois suivant">${I('chevron-right', 24, 'currentColor', 2)}</button></div>
    <div class="cal-g">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<i>${x}</i>`).join('')}${'<span></span>'.repeat(start)}${Array.from({ length: nd }, (_, k) => cell(k + 1)).join('')}</div>
    <div class="cal-l">${inM.length ? inM.map(e => ligne(e.x, { date: e.date })).join('') : `<p>${S.selDay ? `Rien le ${S.selDay} ${MOIS_L[m].toLowerCase()}.` : `Aucune date en ${MOIS_L[m].toLowerCase()}.`}</p>`}</div>
    <div class="rg cal-r">${I('bell', 24, 'currentColor', 1.8)}<span><b>Me prévenir</b><small>Dans l'appli, 7 jours avant</small></span>${sw(S.reminders, 'data-act="remind"', 'Me prévenir')}</div></div>`;
}
const calSheet = () => { const c = document.querySelector('#sheet.open .cal'); if (c) c.outerHTML = calHTML(); else sheet(calHTML()); };

V.calendrier = () => {
  const un = premier(), due = relDue(), items = dosSort(dosOpen()).concat(due).filter(x => !un || x.id !== un.id), wait = dosHeads().filter(x => affWait(x) && !due.some(y => y.id === x.id)), done = dosHeads().filter(x => x.st === 'done' && !affWait(x)).sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 4);
  const near = items.filter(x => !affWait(x) && dosLeft(x) != null && dosLeft(x) <= 31), rel = items.filter(affWait), later = items.filter(x => !near.includes(x) && !rel.includes(x));
  const gr = (t, L, o) => L.length ? `<div class="se"><h2>${t}</h2></div>${lignes(L, o)}` : '';
  return `
<section class="screen acc-cal">
  <div class="scroll tabpad">
    <header class="ho"><h1>À faire</h1><button class="ib" data-act="calopen" aria-label="Calendrier">${I('calendar-days', 25, 'currentColor', 1.8)}</button></header>
    <div class="pad">
      ${jauge()}${un ? poche(un) : dosAll().length ? vide('pile', wait.length ? 'Rien à faire' : 'Tout est plié', wait.length ? 'On attend leur réponse. Je te préviens si rien n\'arrive.' : 'Un nouveau courrier ? Prends-le en photo.', btn('data-go="scan"', 'camera', 'Scanner un courrier')) : vide('calendrier', 'Rien à faire pour l\'instant', 'Scanne un courrier : sa date limite et la prochaine étape viendront ici.', btn('data-go="scan"', 'camera', 'Scanner un courrier'))}
      ${gr('À relancer', rel)}${gr('Bientôt', near, { date: 1, gli: 1 })}${gr(near.length || un ? 'Plus tard' : 'Sans urgence', later, { date: 1, gli: 1 })}
      ${items.length ? `<p class="note">${I('hand', 20, 'currentColor', 1.8)}<span>Déjà réglé ? Glisse-le vers la droite.</span></p>` : ''}
      ${gr('On attend leur réponse', wait)}${gr('C\'est plié', done, { nu: 1 })}
      ${dosAll().length ? '' : `<div class="se"><h2>Essaie avec un exemple</h2></div>${exemples()}`}
    </div>
  </div>
  ${tabbar('calendrier')}
</section>`;
};
V.historique = () => {
  const L = dosSort(dosHeads()), ex = exAll(), k = x => catX(x), cats = CATS.filter(c => L.some(x => k(x) === c[0])), f = cats.some(c => c[0] === S.cat) ? S.cat : null, M = f ? L.filter(x => k(x) === f) : L;
  const todo = M.filter(x => x.st !== 'done'), wait = M.filter(affWait), ok = M.filter(x => x.st === 'done' && !affWait(x)), gr = (t, A, nu) => A.length ? `<div class="pg-g"><div class="se"><h2>${t}</h2><small>${A.length}</small></div>${lignes(A, { q: 1, nu })}</div>` : '';
  const cat = (c, t, o, n) => `<button class="pc ${f === c ? 'on' : ''}" data-cat="${c || ''}" aria-pressed="${f === c}"><i class="pc-b"></i><i class="pc-p"></i><i class="pc-o">${ob(o, 68)}</i><span class="pc-f metal ${f === c ? '' : 'nuit'}">${reflet}<b>${t}</b><small>${n} courrier${n > 1 ? 's' : ''}</small></span></button>`; // une pochette par thème : elle s'ouvre et trie la liste
  return `
<section class="screen acc-hist">
  <div class="scroll tabpad">
    <header class="ho"><h1>Mes papiers</h1><button class="ib" data-go="scan" aria-label="Ajouter un papier">${I('plus', 26, 'currentColor', 1.8)}</button></header>
    ${L.length ? `<div class="pad"><label class="srch">${I('search', 21, 'currentColor', 2.2)}<input type="search" data-q0 placeholder="Chercher un courrier" aria-label="Chercher un courrier" autocomplete="off" enterkeyhint="search"></label></div>
    ${cats.length > 1 ? `<div class="pcs">${cat(null, 'Tout', 'pile', L.length)}${cats.map(c => cat(c[0], c[1], c[0], L.filter(x => k(x) === c[0]).length)).join('')}</div>` : ''}` : ''}
    <div class="pad">
      ${L.length ? `${gr('À traiter', todo)}${gr('On attend leur réponse', wait)}${gr('C\'est plié', ok, 1)}<p class="none" hidden>Aucun courrier ne correspond.</p>`
      : vide('dossier', 'Tous tes papiers, rangés', 'Chaque courrier scanné se range ici tout seul : impôts, loyer, banque, santé…', btn('data-go="scan"', 'camera', 'Scanner un courrier'))}
      ${ex.length && !f ? `<div class="pg-g"><div class="se"><h2>Exemples essayés</h2></div>${lignes(ex, { q: 1 })}</div>` : ''}
      ${vfPorte('garder', 'corbeille', 'Garder ou jeter ?', 'Je te dis combien de temps.')}
      ${L.length ? `<p class="leg">Gardés sur ton téléphone seulement. <button class="lk pt0" data-dosact="clearask">Tout effacer</button></p>` : ex.length ? '' : `<div class="se"><h2>Essaie avec un exemple</h2></div>${exemples()}`}
    </div>
  </div>
  ${tabbar('historique')}
</section>`;
};
/* Gestes des onglets (appelé par after) */
function tabAfter(sc, quiet) {
  dosRoll(sc); if (!quiet) monte(sc);
  sc.querySelectorAll('.fr.gli').forEach(r => { const fg = r.querySelector('.fg'); let x0 = null, id, moved = 0; // glisser vers la droite = c'est plié
    fg.addEventListener('pointerdown', e => { x0 = e.clientX; id = e.pointerId; moved = 0; fg.style.transition = 'none'; });
    fg.addEventListener('pointermove', e => { if (x0 == null || e.pointerId !== id) return; const dx = Math.max(0, e.clientX - x0); if (dx > 8 && !moved) { moved = 1; r.classList.add('mv'); fg.setPointerCapture(id); } if (!moved) return; fg.style.transform = `translate3d(${dx}px,0,0)`; const arm = dx > r.offsetWidth * .33; if (arm !== r.classList.contains('arm')) { r.classList.toggle('arm', arm); if (arm) hap(10); } });
    const end = () => { if (x0 == null) return; x0 = null; fg.style.transition = 'transform .36s cubic-bezier(.32,.72,0,1)';
      if (r.classList.contains('arm')) { fg.style.transform = 'translate3d(105%,0,0)'; const x = dosGet(r.dataset.k); setTimeout(() => { if (x) { x.st = 'done'; x.fin = 1; dosUpd(x); } rerender(); if (x) plieFX(plieOf(x)); }, 280); }
      else { fg.style.transform = ''; setTimeout(() => r.classList.remove('mv'), 360); } };
    fg.addEventListener('pointerup', end); fg.addEventListener('pointercancel', end);
    fg.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true); });
  const q = sc.querySelector('[data-q0]'); // recherche dans Mes papiers
  if (q) q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); let any = 0;
    sc.querySelectorAll('.pg-g').forEach(g => { let n = 0; g.querySelectorAll('.fr').forEach(r => { const on = !t || (r.dataset.q || '').includes(t); r.hidden = !on; n += on; }); g.hidden = !n; any += n; });
    sc.querySelector('.none').hidden = !!any; });
}
