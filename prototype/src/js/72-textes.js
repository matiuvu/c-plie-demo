/* ---------- Textes fixes en français du parcours réel (scanner, résultat, dossier) ----------
   Les 40 autres langues sont dans src/i18n.js : un fichier à part, chargé seulement si la personne ne lit pas le français.
   Fusion clé par clé : un texte déjà présent n'est jamais écrasé ; ce qui n'est pas traduit retombe sur le français. */
const L10N = (() => {
  const add = (D, l, v) => { if (!v) return; const t = D[l] || (D[l] = {}); for (const k in v) if (v[k] != null && t[k] === undefined) t[k] = v[k]; };
  const arr = (D, l, v) => { const b = D[l] || []; D[l] = D.fr.map((x, i) => b[i] ?? (v && v[i]) ?? x); };
  const derive = o => { // textes identiques à d'autres déjà traduits : on les reprend
    const g = o.g || {}, k = o.k || (o.k = {}), u = o.ui || [];
    g.toGet ??= u[6]; g.amount ??= u[7]; g.deadline ??= u[8]; g.check ??= u[3];
    if (g.err) { g.err.busy ??= g.err.rate_limited; k.errRate ??= g.err.rate_limited; k.errNet ??= g.err.network; }
    k.noCopyObj ??= k.noCopy; k.copiedAny ??= k.copied;
  };
  return (l, o) => { if (!['fr', 'en', 'ar', 'es'].includes(l)) derive(o); arr(UI, l, o.ui); add(GUI, l, o.g); add(RUI, l, o.r); arr(DUI, l, o.d); add(DUK, l, o.k); };
})();
const pl2 = (n, one, many) => n > 1 ? many : one;

/* Nouvelles clés (scanner, erreurs, copies, PDF) pour les 4 langues de base */
L10N('fr', {
  g: { cancel: 'Annuler', steps: ['Lecture', 'Extraction', 'Vérification', 'Conseils'], frame: 'Je cadre ton courrier…', reading: 'Je lis ton courrier…', lines: n => `Je lis ton courrier… ${n} lignes`, lect: ['Je repère les montants et les dates…', 'Je cherche ce qui cloche…', 'Je compare avec les règles…', 'Je prépare tes options…', 'Encore un instant, je relis tout…'], readOk: 'C\'est lu !', readEnd: 'C\'est lu.', sender: 'Expéditeur', toPay: 'À payer', toGet: 'Tu vas recevoir', amount: 'Montant', deadline: 'Date limite', check: 'À vérifier', ref: 'Référence', susp: (n, x) => `${n} points suspects, ${x}`, qOrg: 'Qui t\'écrit', qGet: 'Ce que tu vas recevoir', qPay: 'Combien on te demande', qDate: 'Avant quand', qBad: 'Ce qui cloche', qRef: 'Ta référence', verify: 'Je vérifie avec les règles', chk: ['Montants et calculs vérifiés', 'Délais comparés aux règles'], suspN: n => `${n} point${pl2(n, '', 's')} suspect${pl2(n, '', 's')} repéré${pl2(n, '', 's')}`, noTrap: 'Aucun piège repéré', prep: 'Je prépare tes solutions…', found: n => `${n} élément${pl2(n, '', 's')} trouvé${pl2(n, '', 's')}`, plie: 'C\'est plié.', privDemo: 'Exemple fictif : courrier inventé, analyse préparée à l\'avance. Avec tes propres courriers, c\'est l\'IA qui lit.', priv: (many, cl) => `${many ? 'Tes pages sont envoyées' : 'Ta photo est envoyée'} ${cl ? 'à Claude avec ton compte' : 'à l\'IA de C-Plié'}, seulement pour cette analyse. Rien n'est gardé.`, page: i => `Page ${i} de ton courrier`,
    err: { not_granted: 'Tu as refusé l\'accès à Claude : l\'analyse réelle est désactivée.', busy: 'Trop de monde aujourd\'hui : l\'analyse gratuite reprend demain.', rate_limited: 'Limite d\'utilisation atteinte : réessaie un peu plus tard.', image_rejected: 'Une des pages n\'est pas lisible. Retire-la ou reprends-la en photo.', refused: 'L\'IA n\'a pas pu analyser cette image.', invalid_json: 'La réponse était incomplète. Réessaie.', network: 'Pas de connexion internet. Réessaie.', too_big: 'Les pages sont trop lourdes. Retires-en quelques-unes.', def: 'L\'analyse n\'a pas pu se faire. Réessaie.' } },
  k: { errRate: 'Limite d\'utilisation atteinte : réessaie un peu plus tard.', errNet: 'Pas de connexion internet.', errDenied: 'Tu as refusé l\'accès à Claude.', errGen: 'Je n\'ai pas pu terminer. Réessaie.', copied: 'Lettre copiée : colle-la dans ton e-mail ou ton espace en ligne', copiedAny: 'Lettre copiée : colle-la où tu veux', noCopy: 'Copie impossible ici : sélectionne le texte', objCopied: 'Objet copié', noCopyObj: 'Copie impossible ici', pdfSaved: 'PDF enregistré', pdfBrowser: 'Ouvre le lien dans ton navigateur pour enregistrer le PDF', pdfNo: 'Enregistrement impossible ici : utilise Partager', pdfReady: 'PDF prêt : regarde dans tes téléchargements', myLetter: 'Ma lettre' }
});
/* Scanner : la phrase d'état tient sur une ligne. Si une traduction est trop longue, la police se réduit juste assez (min 15 px).
   Le français garde exactement son rendu. */
function fitSay(st) {
  if (!st) return; st.style.removeProperty('font-size');
  const l = S.real && S.real.lang; if (!l || l === 'fr') return;
  const w = st.scrollWidth, c = st.clientWidth;
  if (w > c + 1) st.style.setProperty('font-size', Math.max(15, parseFloat(getComputedStyle(st).fontSize) * c / w - .3).toFixed(1) + 'px', 'important');
}
