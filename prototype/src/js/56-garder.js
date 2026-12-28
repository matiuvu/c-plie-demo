/* ---------- Garder ou jeter ? ----------
   Combien de temps garder chaque papier : les durées minimales de service-public.gouv.fr (fiche F19134, relue par le site le 18 nov. 2026, par nous le 26 déc. 2026).
   Rien n'est deviné : un papier absent de cette fiche n'est pas ici. Tout est recopié dans notes/FAITS-JURIDIQUES.md, « Garder ou jeter ». Gratuit, sans IA, rien n'est envoyé. Essai : node tests/garder.js
   Un papier : [nom, durée, à partir de quand, bon à savoir, mots pour le trouver]
   durée : un nombre d'années ; 'v' toute la vie ; 'r' jusqu'à la retraite ; 'i2', 'i1' impôts : jusqu'au 31 décembre de la 2e, de la 1re année qui suit l'avis ; sinon [en court, la phrase] */
const GJ_U = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F19134';
const GJ = [
  ['logement', 'Logement', [
    ['Électricité, gaz', 5, '', 'Le fournisseur a 2 ans pour te réclamer un paiement.', 'facture edf engie totalenergies energie courant'],
    ['Eau', 5, '', 'Le fournisseur peut réclamer un paiement pendant 4 ans s\'il est public, 2 ans s\'il est privé.', 'facture veolia suez'],
    ['Bail, quittances de loyer', 3, 'bail', 'Avec l\'état des lieux et l\'inventaire des meubles. Garde tout pendant la location, puis encore 3 ans.', 'location locataire proprietaire bailleur etat des lieux contrat revision'],
    ['Justificatifs d\'APL', 5, 'aide', '', 'aide au logement caf'],
    ['Petits travaux', 5, '', 'Une fenêtre changée, par exemple. L\'équipement posé est garanti 2 ans.', 'facture fenetre artisan reparation'],
    ['Gros œuvre', 10, '', 'Ce qui fait tenir la maison : fondations, murs porteurs, charpente.', 'facture gros travaux maison maconnerie toiture artisan'],
    ['Construction, salle de bain', ['Tant que tu l\'as', 'Garde la facture avec le logement.'], '', 'Un agrandissement aussi. Si tu vends, ces factures comptent dans le calcul de la plus-value.', 'gros travaux agrandissement extension renovation maison artisan'],
    ['Chaudière, ramonage', 2, '', 'En cas de sinistre, l\'attestation sert de preuve : mieux vaut la garder 5 ans.', 'attestation entretien cheminee'],
    ['Charges de copropriété', 5, '', 'Avec les courriers du syndic et les comptes rendus d\'assemblée.', 'syndic immeuble ag assemblee generale'],
    ['Acte de vente', 'v', '', 'Perdu ? Demande une copie au notaire.', 'maison appartement titre de propriete achat immobilier'],
    ['Contrat de déménagement', 1, '', '', 'demenageur']
  ]],
  ['telecom', 'Téléphone, internet', [
    ['Factures', 5, '', '', 'orange sfr bouygues free box mobile forfait fibre'],
    ['Preuve de retour de la box', 5, '', 'Un reçu, un accusé de réception ou un e-mail de confirmation.', 'restitution materiel orange sfr bouygues free colis']
  ]],
  ['banque', 'Banque', [
    ['Relevés de compte', 5, '', 'Un paiement frauduleux se conteste dans les 13 mois.', 'livret a pel talon cheque'],
    ['Tickets de carte', ['Jusqu\'au relevé', 'Compare avec ton relevé, puis jette.'], '', 'Un paiement frauduleux se conteste dans les 13 mois.', 'cb bancaire recu paiement retrait'],
    ['Contrat de crédit', 5, 'pret', 'Avec tous les justificatifs du prêt.', 'pret immobilier consommation emprunt'],
    ['Ouverture de compte', 5, 'compte', '', 'convention livret a pel']
  ]],
  ['assurance', 'Assurance', [
    ['Contrat d\'assurance', 2, 'contrat', 'Blessé dans un accident ? Tu as 10 ans pour agir : garde tout.', 'habitation auto automobile voiture responsabilite civile'],
    ['Cotisations, résiliation', 2, '', 'Avis d\'échéance, quittances et preuves de paiement.', 'avis echeance quittance reglement'],
    ['Relevé d\'informations auto', 'v', '', 'Il montre ton bonus ou ton malus.', 'voiture automobile bonus malus'],
    ['Assurance vie', 'v', '', '', 'contrat epargne beneficiaire']
  ]],
  ['impots', 'Impôts', [
    ['Impôt sur le revenu', 'i2', '', 'Avec ta déclaration et tes justificatifs. Le fisc peut parfois remonter plus loin : au moindre doute, garde-les plus longtemps.', 'avis d\'imposition declaration de revenus frais reels fisc'],
    ['Taxe foncière, d\'habitation', 'i1', '', 'Tu as eu une exonération ou une réduction ? Garde l\'avis 2 ans de plus.', 'avis logement vacant residence secondaire locaux']
  ]],
  ['travail', 'Travail, retraite', [
    ['Fiches de paie, contrats', 'r', '', 'Avec les certificats de travail. Même à la retraite, tes fiches de paie peuvent encore servir.', 'bulletin de salaire paye cdi cdd employeur'],
    ['Solde de tout compte', 5, '', '', 'fin de contrat depart licenciement demission'],
    ['Attestation France Travail', 5, '', 'Elle peut aider à calculer ta retraite : garde-la jusque-là si tu peux.', 'pole emploi chomage'],
    ['Allocations chômage', 5, '', 'Elles peuvent aider à calculer ta retraite : garde les preuves jusque-là si tu peux.', 'france travail pole emploi versement are'],
    ['Indemnités d\'arrêt maladie', 'r', '', 'Pour la maternité aussi.', 'indemnites journalieres conge secu maternite'],
    ['Épargne salariale', 5, 'contrat', '', 'pee perco per'],
    ['Titre et paiements de retraite', 'v', '', 'Utiles pour la pension de réversion.', 'pension bulletin']
  ]],
  ['identite', 'Famille', [
    ['Livret de famille, actes', 'v', '', 'Naissance, mariage, Pacs. Livret perdu ? La mairie peut en refaire un.', 'etat civil contrat de mariage pacs naissance reconnaissance'],
    ['Jugement de divorce', 'v', '', 'D\'adoption aussi. Perdu ? Demande une copie au tribunal.', 'adoption justice separation'],
    ['Versements de la Caf', 5, '', 'La Caf a 2 ans pour réclamer un trop-perçu, 5 ans en cas de fraude.', 'allocations familiales avis aides']
  ]],
  ['ecole', 'École, études', [
    ['Cantine, garderie, transport', 5, '', '', 'facture ecole fournitures scolaires periscolaire'],
    ['Diplômes', 'v', '', 'Avec les relevés de notes du supérieur.', 'bac brevet examen releve de notes etudes'],
    ['Bourse, certificat de scolarité', 5, 'etudes', '', 'aide etudiant ecole universite']
  ]],
  ['sante', 'Santé', [
    ['Carnet de santé, vaccins', 'v', '', 'Avec la carte de groupe sanguin.', 'vaccination enfant'],
    ['Radios, certificats médicaux', 'v', '', 'Utiles si le problème revient ou s\'aggrave.', 'examen medical irm scanner analyses'],
    ['Remboursements de la Sécu', 2, '', 'C\'est le délai pour te réclamer un trop-perçu.', 'assurance maladie ameli cpam releve'],
    ['Feuilles de soins', 2, '', '', 'medecin docteur remboursement'],
    ['Ordonnances', 1, '', 'Lunettes : 5 ans de 16 à 42 ans, 3 ans à partir de 43 ans.', 'medicament pharmacie lunettes medecin'],
    ['Facture d\'hôpital', 4, '', 'Clinique privée : 2 ans.', 'hospitalisation etablissement prive public']
  ]],
  ['voiture', 'Voiture', [
    ['Amendes', 3, 'def', 'Excès de vitesse d\'au moins 50 km/h : 6 ans.', 'contravention radar stationnement pv delit'],
    ['Achat, réparations', ['Tant que tu l\'as', 'Garde les factures avec la voiture.'], '', 'Tu la revends ? Garde-les encore 2 ans, à cause de la garantie des vices cachés.', 'facture garage entretien automobile moto'],
    ['Certificat de cession', ['Tant que tu l\'as', 'Garde-le avec la voiture.'], '', 'Utile en cas de litige avec l\'ancien propriétaire.', 'vente occasion automobile moto']
  ]],
  ['colis', 'Achats', [
    ['Appareils, meubles', 5, '', 'En cas de vol ou de dégât, la facture sert de preuve à ton assurance : garde-la plus longtemps si tu peux.', 'facture electromenager television machine a laver telephone ordinateur'],
    ['Tickets de caisse', ['Fin de garantie', 'Garde-les jusqu\'à la fin de la garantie.'], '', 'La garantie légale de conformité dure 2 ans.', 'bon de livraison garantie facture achat']
  ]]
];
const GJ_D = { bail: ['après ton départ', 'Parti'], aide: ['après la fin de l\'aide', 'Aide finie'], pret: ['après la fin du prêt', 'Prêt fini'], compte: ['après la fermeture', 'Compte fermé'], contrat: ['après la fin du contrat', 'Contrat fini'], etudes: ['après la fin des études', 'Études finies'], def: ['une fois l\'amende définitive', 'Définitive'] }; // à partir de quand on compte : sous le nom, puis dans la question
const gjAns = (d, n) => new Date(d.getFullYear() + n, d.getMonth(), d.getDate()), gjJour = d => `${fmtS(d)}\u00a0${d.getFullYear()}`, gjEst = n => typeof n === 'number';
/* Ce qu'on dit d'un papier : c en court (à droite de la ligne) ; s sous le nom ; g en grand ; q la phrase ; j : on peut en jeter */
function gjDit([, n, dep], T = NOW0()) {
  const y = T.getFullYear(), D = GJ_D[dep];
  if (gjEst(n)) { const a = `${n}\u00a0an${n > 1 ? 's' : ''}`, l = gjJour(gjAns(T, -n)); return { c: a, s: D ? D[0] : '', g: a, q: `${D ? `${D[1]} avant` : 'Daté d\'avant'} le <b>${l}</b>&nbsp;?<br>Tu peux jeter.`, j: 1, l }; }
  if (n === 'v') return { c: 'À vie', s: '', g: 'Toute ta vie', q: 'Ne le jette jamais.' };
  if (n === 'r') return { c: 'Retraite', s: 'jusqu\'à ton départ', g: 'Jusqu\'à ta retraite', q: 'Ne jette rien avant.' };
  if (n === 'i2' || n === 'i1') { const k = +n[1]; return { c: `Fin ${y + k}`, s: `pour l'avis de ${y}`, g: `Fin ${y + k}`, q: `C'est pour l'avis de ${y}.<br>Reçu avant <b>${y - k}</b>&nbsp;? Tu peux jeter.`, j: 1, l: String(y - k) }; } // gardé jusqu'au 31 décembre de l'année de l'avis + k
  return { c: n[0], s: '', g: n[0], q: n[1] };
}
const GJ_G = '<defs><linearGradient id="gjA"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#F1EEF9"/><stop offset="1" stop-color="#C6BFDB"/></linearGradient><linearGradient id="gjB"><stop offset="0" stop-color="#CFC9E2"/><stop offset=".55" stop-color="#F4F2FA"/><stop offset="1" stop-color="#FDFCFF"/></linearGradient></defs>';
function gjBandes(y0) { // la feuille de la grande scène (114 × 150, la fente à 68) : coupée en 12 bandes à partir de y0
  const n = 12, w = 114 / n, A = [2, 12, -13, 7, 15, -9, 3, 13, -12, 6, -6, 9], t = [[84, 92], [98, 74], [112, 88]], f = v => v.toFixed(1);
  return `<svg width="170" height="176" viewBox="-28 0 170 176">${GJ_G}${y0 ? `<path fill="#E9E5F4" d="M0 0h114v${y0 + 1}H0z"/>` : ''}${A.map((a, i) => { const x = i * w + .35, k = i - 5.5, L = 150 - y0 + a, e = k * 2.1 + (i % 3 - 1) * 1.6, l = w - .9, X = y => e * ((y - y0) / L) ** 2; // écart de la bande à la hauteur y
    return `<path fill="url(#gj${i % 5 === 1 || i % 5 === 3 ? 'B' : 'A'})" d="M${f(x)} ${y0}h${f(l)}q0 ${f(L * .5)} ${f(e)} ${f(L)}h${f(-l)}q${f(-e)} ${f(-L * .5)} ${f(-e)} ${f(-L)}"/>${t.map(([y, m]) => { const g = Math.min(x + l, m + 12) - Math.max(x, 12); return g > .5 && y < y0 + L - 6 ? `<path fill="#A79FC4" d="M${f(Math.max(x, 12) + X(y))} ${y}h${f(g)}v4h${f(-g)}z"/>` : ''; }).join('')}`; }).join('')}</svg>`;
}
const gjTas = () => { const n = 8, w = 13; return `<svg class="gj-c" width="124" height="92" viewBox="-14 -6 124 92">${GJ_G}${Array.from({ length: n }, (_, i) => { const k = n - i, h = [2, -1.5, 1, -2, 1.5, -1, 2, 0][i]; return `<g style="--i:${i}" opacity="${(1 - k * .1).toFixed(2)}"><g transform="translate(${(i * w - k * .9).toFixed(1)} ${(k * 1.5 + h).toFixed(1)}) rotate(${(-k * .75 + h * .8).toFixed(1)} 6 33)"><path fill="url(#gj${i % 3 === 1 ? 'B' : 'A'})" d="M0 0h${w - 2}v66H0z"/><path fill="#B9B1D2" d="M0 17h${w - 2}v3H0zM0 33h${w - 2}v3H0zM0 49h${w - 2}v3H0z"/></g></g>`; }).join('')}</svg>`; }; // la feuille couchée de la fenêtre : ce qui est trop vieux part en bandes
V.garder = () => { const L = gjJour(gjAns(NOW0(), -5)); return `
<section class="screen gj">${hdr('', `<button class="ib" data-act="gjshare" aria-label="Envoyer à un proche">${I('share', 21, 'currentColor', 2)}</button>`)}
  <div class="scroll"><div class="pad">
    <h1 class="hl">Garder ou jeter ?</h1><p class="hl-s">Les durées officielles, papier par papier.</p>
    <div class="gj-s">
      <div class="gj-m" aria-hidden="true"><div class="gj-d"><span class="gj-b gj-un">${gjBandes(0)}</span><span class="gj-b gj-de">${gjBandes(60)}</span></div><u class="gj-a"></u><div class="gj-h"><span class="gj-p gj-un"><small>Facture</small><b>${NOW0().getFullYear() - 7}</b></span><span class="gj-p gj-de"><small>Facture</small><b>${NOW0().getFullYear() - 6}</b></span></div></div>
      <h2 class="ph trace">Avant le ${L}&nbsp;?<br>${su('Tu peux jeter', 'm', 5)}.</h2><p>Électricité, gaz, eau, téléphone, internet, relevés de banque.</p>
    </div>
    <label class="srch gj-q">${I('search', 21, 'currentColor', 2.2)}<input type="search" data-gjq placeholder="Loyer, paie, amende…" aria-label="Chercher un papier" autocomplete="off" enterkeyhint="search"></label>
    <div class="gj-l">${GJ.map(([o, t, A], g) => `<div class="bl nb gj-g"><div class="gj-o">${ob(o, 48)}<h2>${t}</h2></div>${A.map((p, i) => { const d = gjDit(p); return `<button class="gj-r" data-act="gjvoir" data-i="${g}.${i}" data-q="${esc(' ' + nrm([p[0], t, p[4]].join(' ')).replace(/[^a-z0-9]+/g, ' '))}"><span><b>${p[0]}</b>${d.s ? `<small>${d.s}</small>` : ''}</span><strong class="${p[1] === 'v' || p[1] === 'r' ? 'ok' : ''}">${d.c}</strong></button>`; }).join('')}</div>`).join('')}
      <p class="none" hidden>Pas dans la liste.<br>Dans le doute, garde-le.</p></div>
    ${vfPorte('scan', 'pile', 'Un courrier te stresse ?', 'Une photo, et je te l\'explique.')}
    <p class="leg">Durées minimales données par <a href="${GJ_U}" target="_blank" rel="noopener">service-public.gouv.fr</a>, relues le 26&nbsp;décembre&nbsp;2026. Un litige ou une affaire en cours&nbsp;? Garde tout. C-Plié est indépendant de l'administration.</p>
  </div></div>
</section>`; };
const gjPart = () => shareText('Tes papiers : lesquels garder, lesquels jeter ? Les durées officielles, papier par papier. C\'est gratuit.', SITE_URL + 'garder');
/* Un papier : jusqu'à quand, et une feuille coupée là où on peut jeter. x : un vrai courrier, avec sa propre date */
function gjFeuille(g, i, x) {
  const p = GJ[g][2][i], d = gjDit(p), moi = x && gjFin(x, p);
  sheet(`<div class="gj-w"><div class="sh-ob">${ob(GJ[g][0], 72)}</div><h3>${p[0]}</h3>
    <p class="gj-n ${d.g.length > 9 ? 'gj-nl' : ''}">${d.g}${d.s && gjEst(p[1]) ? `<small>${d.s}</small>` : ''}</p>
    <div class="gj-f ${d.j ? '' : 'gj-tout'}" aria-hidden="true">${d.j ? gjTas() : ''}<span class="gj-e"></span>${d.j ? '<u class="gj-t"></u>' : ob('cadenas', 60)}</div>
    ${d.j ? `<p class="gj-k" aria-hidden="true"><span>À jeter</span><span>À garder</span></p>` : ''}
    ${moi ? `<p class="gj-v">${I('file-check', 22, 'currentColor', 1.9)}<span>Ton courrier&nbsp;: garde-le<br>jusqu'<b>${moi.replace(/ /g, '&nbsp;')}</b>.</span></p>` : `<p class="gj-z">${d.q}</p>`}
    ${p[3] ? `<p class="small">${p[3]}</p>` : ''}
    <a class="linkbtn gj-u" href="${GJ_U}" target="_blank" rel="noopener">Voir la fiche officielle${I('external-link', 17, 'currentColor', 2)}</a></div>`);
}
/* Un courrier déjà lu : son papier dans la liste, seulement quand le lien est sûr. [thème, ce que disent son type et son titre, nom du papier] */
const GJ_X = [['energie', /facture|[ée]ch[ée]ancier|r[ée]gularisation/i, 'Électricité, gaz'], ['telecom', /facture/i, 'Factures'], ['impots', /fonci[èe]re|taxe d.habitation|logements? vacants?/i, 'Taxe foncière, d\'habitation'], ['impots', /revenus?\b|avis d.imp/i, 'Impôt sur le revenu'], ['voiture', /contravention|amende/i, 'Amendes'], ['logement', /syndic|copropri/i, 'Charges de copropriété'], ['logement', /quittance|\bbail\b|[ée]tat des lieux|r[ée]vision (?:du|de) loyer/i, 'Bail, quittances de loyer'], ['banque', /relev[ée]s? (?:de|d.)/i, 'Relevés de compte'], ['assurance', /[ée]ch[ée]ance|quittance|cotisation|r[ée]siliation/i, 'Cotisations, résiliation'], ['sante', /remboursement|d[ée]compte/i, 'Remboursements de la Sécu'], ['travail', /bulletin de|fiche de pa|contrat de travail/i, 'Fiches de paie, contrats'], ['travail', /solde de tout compte/i, 'Solde de tout compte'], ['ecole', /cantine|garderie/i, 'Cantine, garderie, transport'], ['ecole', /bourse|certificat de scolarit/i, 'Bourse, certificat de scolarité']];
function gjDe(x) { const c = catX(x), t = `${x.type || ''} ${x.titre || ''}`, m = GJ_X.find(m => m[0] === c && m[1].test(t)); if (!m) return null; for (let g = 0; g < GJ.length; g++) { const i = GJ[g][2].findIndex(p => p[0] === m[2]); if (i > -1) return [g, i]; } return null; }
function gjFin(x, [, n, dep]) { // jusqu'à quand garder ce courrier-là : « au 12 déc. 2031 », « à fin 2028 » ; rien si ça dépend d'autre chose que sa date
  const [y, m, j] = affDay(x).split('-').map(Number); if (!y || dep) return ''; return gjEst(n) ? `au ${gjJour(gjAns(new Date(y, m - 1, j), n))}` : n === 'i1' || n === 'i2' ? `à fin ${y + +n[1]}` : '';
}
const gjLigne = x => { // sur la fiche d'un courrier plié : la question d'après, « je peux le jeter ? »
  const k = gjDe(x), p = k && GJ[k[0]][2][k[1]], f = p && gjFin(x, p), d = p && gjDit(p); return [k ? `data-act="gjvoir" data-i="${k.join('.')}" data-x="${esc(x.id)}"` : 'data-go="garder"', 'archive', !p ? 'Garder ou jeter ?' : f ? `Garde-le jusqu'${f}` : p[1] === 'v' ? 'Garde-le toute ta vie' : p[1] === 'r' ? 'Garde-le jusqu\'à ta retraite' : `Garde-le ${d.g}`, !p ? 'Les durées officielles' : p[2] ? d.s : 'Durée minimale officielle'];
};
function gjCherche(sc) { // la recherche : la case monte en haut (le clavier prend la moitié de l'écran), les lignes se trient
  const q = sc.querySelector('[data-gjq]'), h = sc.querySelector('.scroll'); if (!q) return;
  q.addEventListener('focus', () => setTimeout(() => h.scrollTo({ top: q.parentNode.offsetTop - sc.querySelector('.tb').offsetHeight - 12, behavior: RM() ? 'auto' : 'smooth' }), 90));
  q.addEventListener('input', () => { const t = nrm(q.value).split(/[^a-z0-9]+/).filter(Boolean); let n = 0; sc.querySelectorAll('.gj-g').forEach(g => { let k = 0; g.querySelectorAll('.gj-r').forEach(r => { const on = t.every(w => r.dataset.q.includes(' ' + (w.length > 3 ? w.replace(/s$/, '') : w))); r.hidden = !on; k += on; }); g.hidden = !k; n += k; }); sc.querySelector('.gj-l .none').hidden = !!n; });
}
