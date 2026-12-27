/* Écran « fiche » : le résumé d'un vrai courrier, rouvert depuis l'accueil, l'historique ou les échéances */
const solOf = x => { const R = S.real, r = repGet(x.id); return (R && R.dosId === x.id && R.dossier && !R.dossier.rel && R.dossier.sol) || (r && r.dossier && r.dossier.sol) || null; };
const aLettre = x => { const s = solOf(x); return !!(s && s.message && s.message.corps); };
/* Où en est ce courrier : { n: étape du suivi, f: son avancée (0 à 1), o: objet, t: quoi faire, p: une phrase, b: le bouton, at: ce qu'il fait } */
function affNow(x) {
  const i = affWait(x) && relInfo(x), next = (x.plan || []).find(p => !p.ok), an = ansState(x), L = aLettre(x);
  const revoir = { b: an === 'sol' ? aLettre(x) ? 'Revoir ma réponse' : 'Revoir ma solution' : an ? 'Revoir l\'analyse' : '', at: 'answer', c: 'ghost' };
  if (i) {
    if (i.a === 'rien') return { n: 3, f: .5, o: 'bouclier', t: 'Rien à relancer', p: i.c || 'S\'ils t\'écrivent, scanne leur courrier.', ...revoir };
    if (i.left <= 0) return i.a === 'recours' ? { n: 3, f: 1, o: 'envoi', t: 'Toujours rien : on passe à la suite', p: !i.n && i.c ? i.c : 'Je prépare l\'étape d\'après, avec tout ce que tu as déjà envoyé.', b: 'Préparer la suite', at: 'relance' }
      : { n: 3, f: 1, o: 'envoi', t: 'Pas de réponse ?', p: 'Ta relance est écrite. Il reste à la relire et à l\'envoyer.', b: 'Voir ma relance', at: 'relance' };
    return { n: 3, f: Math.max(.08, Math.min(1, 1 - i.left / i.all)), o: 'sablier', t: 'On attend leur réponse', p: `${i.n ? 'Relance partie' : 'Partie'} le ${fmtS(i.from)}. Toujours rien le ${fmtS(i.date)} ? ${i.a === 'recours' ? 'Je préparerai la suite.' : 'Ta relance t\'attendra ici.'}`.replace('..', '.'), ...revoir };
  }
  if (x.arn && x.st !== 'ready') return x.st === 'done' ? { n: 4, o: 'bouclier', t: 'Arnaque évitée', p: 'Rien à faire. S\'ils insistent, ne réponds pas.', ...revoir } : { n: 1, f: 1, o: 'alerte', t: 'Arnaque probable', p: 'Ne paie pas et ne réponds pas.', b: 'Voir les bons réflexes', at: 'answer' };
  if (x.st === 'done') return { n: 4, o: 'plie', t: 'C\'est plié', p: `Rien à faire. S'ils t'écrivent encore, scanne leur ${estLettre(x) ? 'courrier' : 'message'} : l'affaire reprendra ici.`, ...revoir };
  if (x.st === 'ready') return L ? { n: 2, f: .5, o: 'envoi', t: 'Envoie ta réponse', p: 'Elle est écrite, à ton nom. Il reste à la relire et à l\'envoyer.', b: 'Relire et envoyer', at: 'answer' }
    : { n: 1, f: .5, o: 'dossier', t: next ? next.t : 'Ta solution est prête', p: next ? maj(next.q) : x.verdict || '', b: 'Voir ma solution', at: 'answer' };
  if (an && formeOf(x) === 'sms') return { n: 1, f: .5, o: 'sms', t: 'Vois quoi faire', p: 'Ton SMS est lu et expliqué. Il reste à voir ta solution.', b: 'Voir quoi faire', at: 'answer' }; // on répond rarement à un SMS
  return an ? { n: 1, f: .5, o: 'lettres', t: 'Prépare ta réponse', p: `${maj(fo(x, 3))} est lu et expliqué. Il reste à choisir ta solution.`, b: 'Préparer ma réponse', at: 'answer' }
    : !estLettre(x) ? { n: 1, f: 0, o: 'lettres', t: `Redonne-moi ${fo(x, 3)}`, p: 'Je n\'ai plus son image. Avec elle, je prépare ta réponse.', b: 'Refaire une capture', ic: 'camera', at: 'answer' }
    : { n: 1, f: 0, o: 'lettres', t: 'Reprends ton courrier en photo', p: 'Je n\'ai plus sa photo. Avec elle, je prépare ta réponse.', b: 'Reprendre en photo', ic: 'camera', at: 'answer' };
}
/* Le suivi, comme celui d'un colis */
function suivi(x, N) {
  const E = x.st === 'ready' && !aLettre(x) || (x.st === 'done' && !x.sentAt) ? ['Lu', x.arn ? 'Démasqué' : 'Solution', 'Plié'] : x.arn && !x.sentAt && !aLettre(x) ? ['Lu', 'Démasqué', 'Plié'] : ['Lu', 'Réponse', 'Envoi', 'Plié'], fin = N.n === 4, n = fin ? E.length - 1 : N.n;
  return `<ol class="sv ${fin ? 'fin' : ''}" aria-label="Où en est ${fo(x, 2)}">${E.map((t, k) => `<li class="${fin && k === n ? 'ok la' : fin || k < n ? 'ok' : k === n ? 'la' : ''}" ${k === n ? 'aria-current="step"' : ''} style="--k:${k}${k === n && !fin ? `;--p:${N.f.toFixed(2)}` : ''}"><i></i>${t}</li>`).join('')}</ol>`;
}
const estEnvoi = q => q.k === 'envoyer' || (!q.k && /^(?:envoie|poste|exp[ée]die)/i.test(q.t) && /lettre|r[ée]ponse|mail|courrier|message|recommand/i.test(q.t));
function affParti(x, sol, rel) { // la réponse (ou la relance) est partie : l'affaire attend la leur
  const now = new Date().toISOString(), w = sol && sol.silence; x.st = 'done'; delete x.fin; delete x.relAt;
  if (rel) x.rel = { n: ((x.rel && x.rel.n) || 0) + 1, at: now }; else x.sentAt = x.sentAt || now;
  if (w && typeof w === 'object') x.wait = { j: +w.jours || 30, a: ['relancer', 'recours', 'rien'].includes(w.action) ? w.action : 'relancer', c: String(w.conseil || '').slice(0, 260) };
  if (!rel) (x.plan || []).forEach(q => { if (estEnvoi(q)) q.ok = 1; });
  dosUpd(x);
  if (sol && sol.message && sol.message.corps) { const o = repAll(), r = o[x.id], m = normMsg({ ...sol.message }), p = isPaper(m); // copie exacte de ce qui est parti (la relance, puis « Mon dossier de preuves »)
    if (r) { const c = { d: now, t: msgText(m), p: p ? 1 : 0, a: applyFill(m, p ? blk([m.destinataire, m.postale].filter(Boolean).join('\n')).replace(/\n/g, ', ') : m.email || ''), o: String(m.objet || '').slice(0, 120) }; if (rel) r.rl = [...(r.rl || []), c].slice(-4); else { r.envoi = c; delete r.rl; } repPut(o); } }
}
V.fiche = () => {
  const x0 = dosGet(S.dosId);
  if (!x0) return `<section class="screen">${hdr('Mon courrier')}<div class="scroll pad">${vide('corbeille', 'Courrier effacé', 'Il n\'est plus sur ce téléphone.')}</div></section>`;
  const L = affOf(x0), x = dosHeads().find(h => affKey(h) === affKey(x0)) || x0, multi = L.length > 1; S.dosId = x.id;
  const N = affNow(x), W = affWait(x), n = dosLeft(x), d = x.st !== 'done' && dosDate(x), plan = x.st !== 'done' || W ? x.plan || [] : [], rap = rapJour(x);
  const colle = t => sous(t).replace(/\s/g, ''), dit = x.montant && (colle(x.titre || '').includes(colle(x.montant)) || (+x.gain > 0 && colle(fmtE(+x.gain)) === colle(x.montant))); // le montant déjà écrit dans le titre ne se répète pas
  const F = [x.montant && !dit && [x.arn ? 'À ne pas payer' : 'Montant', esc(sous(x.montant))], d ? [n === 0 ? 'Dernier jour' : n === 1 ? 'Demain' : n > 1 && n <= 30 ? `Dans ${n} jours` : n < 0 ? 'Date dépassée' : 'Date limite', fmtS(d), n <= 7 ? 'no' : ''] : null, +x.gain > 0 && [gainMini(x.sens), fmtE(+x.gain), 'ok']].filter(Boolean);
  const ev = L.flatMap(y => [[affDay(y), y.titre || y.type || 'Courrier', y.suite && y.suite.n, dosOrg(y)], y.sentAt ? [y.sentAt.slice(0, 10), 'Ta réponse est partie', y.verdict, 'Toi', 1] : null, y.rel ? [y.rel.at.slice(0, 10), y.rel.n > 1 ? 'Ta dernière lettre est partie' : 'Ta relance est partie', '', 'Toi', 1] : null]).filter(Boolean);
  const canKeep = !x.demo && !x.doc && S.real && S.real.dosId === x.id && (S.real.pages || []).length;
  const row = (at, icn, a, b, end = 'chevron-right') => `<button class="rg" ${at}>${I(icn, 24, 'currentColor', 1.8)}<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>${end ? I(end, 20, 'currentColor', 2) : ''}</button>`;
  const vu = [x.id, x.st, x.sentAt, W && relInfo(x).left].join(), still = S.fiVu === vu; S.fiVu = vu; // le suivi ne se remplit qu'une fois
  const lk = W && relInfo(x).a !== 'rien' ? (relInfo(x).left <= 0 ? '<button class="lk" data-dosact="relplus">Attendre encore 2 semaines</button>' : `<button class="lk" data-dosact="relance">${relInfo(x).a === 'recours' ? 'Ne pas attendre' : 'Relancer maintenant'}</button>`) : '';
  return `
<section class="screen fi ${still ? 'still' : ''}">
  ${hdrC(orgCourt(x.org, 24), `<button class="ib" data-dosact="more" aria-label="Plus d'options">${I('ellipsis', 24, 'currentColor', 2)}</button>`)}
  <div class="scroll pad">
      ${citation((repGet(x.id) || {}).data || {})}<div class="re-h"><div><h1 dir="auto">${esc(nbsp(x.titre || x.type || 'Courrier'))}</h1></div>${x.demo || x.doc ? `<button class="fi-h ph" data-dosact="doc" aria-label="Voir ${fo(x, 4)}">${x.demo ? `<img src="demo/${x.demo}.webp?v=__DEMOV__" alt="" width="88" height="112">` : `<img data-ph="${esc(x.id)}" alt="">`}</button>` : `<span class="fi-h">${ob(catX(x), 92)}</span>`}</div>
      <p class="re-s">${estLettre(x) ? '' : formeMot(x)}<span>${x.demo ? 'Exemple fictif' : multi ? `${L.length} courriers depuis le ${dayFR(affDay(L[0]))}` : `Ajouté le ${fmtS(new Date(x.at))}`}</span></p>
      <div class="su metal nuit">${reflet}${suivi(x, N)}<div class="nw"><i data-penche>${ob(N.o, 72)}</i><div><h2 dir="auto">${esc(N.t)}</h2>${N.p ? `<p dir="auto">${esc(nbsp(N.p))}</p>` : ''}</div></div>${lk ? `<div class="lks">${lk}</div>` : ''}</div>
      ${F.length === 1 ? kvs([[F[0][2] !== 'ok' ? maj(F[0][0]) : !x.fin ? 'En jeu' : x.sens === 'recupere' ? 'À récupérer' : x.sens === 'economise' ? 'Économisé' : 'Évité', F[0][1], '', F[0][2]]]) : F.length ? `<div class="fa">${F.map(([k, v, c]) => `<div class="${c || ''}"><b dir="auto" ${String(v).length > 11 ? 'class="lg"' : ''}>${v}</b><small>${k}</small></div>`).join('')}</div>` : ''}
      ${pvPorte(x)}
      ${plan.length ? `<div class="bl"><div class="bl-h"><h2>Ton plan</h2><small>${plan.filter(q => q.ok).length} sur ${plan.length}</small></div><div class="cks">${plan.map((q, i) => `<button role="checkbox" aria-checked="${!!q.ok}" class="ck ${q.ok ? 'on' : ''}" data-dosact="step" data-v="${i}"><i>${I('check', 15, 'currentColor', 3)}</i><span><b dir="auto">${esc(nbsp(q.t))}</b>${q.q ? `<small dir="auto">${esc(maj(q.q))}</small>` : ''}</span></button>`).join('')}</div></div>` : ''}
      ${ev.length > 1 ? `<div class="libre"><div class="bl-h"><h2>Le fil de l'affaire</h2></div><ol class="fil">${ev.map(([day, a, b, who, me]) => `<li class="${me ? 'moi' : ''}"><i></i><small>${dayFR(day)} · ${who}</small><b dir="auto">${esc(a)}</b>${b ? `<p dir="auto">${esc(b)}</p>` : ''}</li>`).join('')}</ol></div>` : ''}
      <div class="bl nb rgs">
        ${x.doc || x.demo ? row('data-dosact="doc"', fo(x, 0), `Voir ${fo(x, 4)}`, x.demo ? 'Document inventé' : `${x.doc} page${x.doc > 1 ? 's' : ''} sur ton téléphone`) : canKeep ? row('data-dosact="dockeep"', 'file-image', estLettre(x) ? 'Garder la photo' : 'Garder l\'image', `Pour revoir ${fo(x, 2)} sans le rescanner`, 'plus') : ''}
        ${x.demo ? row('data-dosact="replay"', 'rotate-ccw', 'Rejouer l\'analyse', 'Revoir le scanner lire ce courrier') : x.arn && !W ? '' : row('data-go="scan"', 'camera', W ? 'J\'ai reçu leur réponse' : 'Ajouter la suite', W ? 'Je la relie à cette affaire' : 'Un nouveau courrier pour cette affaire')}
        ${rap ? row('data-dosact="relcal"', 'bell', 'Me le rappeler', `Dans ton agenda, le ${fmtS(rap)}`) : ''}
        ${x.st === 'done' && !W && !x.arn && estLettre(x) ? row(...gjLigne(x)) : ''}
        ${x.st !== 'done' ? row('data-dosact="st" data-v="done"', 'circle-check', 'C\'est déjà réglé', 'Je le range avec tes courriers pliés', '') : W ? row('data-dosact="fin"', 'circle-check', 'C\'est réglé', 'Je le range avec tes courriers pliés', '') : ''}
      </div>
      <p class="leg">${x.demo ? 'Courrier inventé pour essayer. Il ne compte pas dans tes gains.' : x.doc ? 'Ta fiche, ta réponse et la photo sont gardées sur ce téléphone seulement.' : 'Ta fiche et ta réponse sont gardées sur ce téléphone seulement.'}</p>
  </div>
  ${N.b ? `<div class="dock">${btn(`data-dosact="${N.at}"`, N.ic || '', N.b, N.c || '')}</div>` : ''}
</section>`;
};
function suiteCard(R) { // sur le résultat : « ce courrier va avec… », et la porte de sortie si c'est faux
  const x = R && R.dosId && dosGet(R.dosId); if (!x || !x.aff || !x.suite) return ''; const L = affOf(x); if (L.length < 2) return '';
  return `<div class="cd suite"><small>${x.suite.e === 'termine' ? 'L\'affaire se termine' : 'Suite de ton affaire'}</small><h2>${dosOrg(L[0])}, ${L.length}<sup>e</sup> courrier</h2>${x.suite.n ? `<p dir="auto">${esc(x.suite.n)}</p>` : ''}<div class="lks"><button class="lk" data-dosact="affsee">Voir l'affaire</button><button class="lk" data-dosact="affno">Ce n'est pas la même</button></div></div>`;
}
/* « … » : tout ce qui sert rarement */
function ficheMenu(x) {
  const L = affOf(x), multi = L.length > 1, others = !x.demo && dosHeads().some(h => affKey(h) !== affKey(x));
  const o = (at, ic, t, s = '') => `<button class="so" ${at}><span class="so-i">${I(ic, 22, 'currentColor', 1.8)}</span><span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></button>`;
  sheet(`<h3>${multi ? 'Cette affaire' : x.demo ? 'Cet exemple' : maj(fo(x, 2))}</h3><div class="sh-l">
    ${x.st === 'done' ? o('data-dosact="st" data-v="todo"', 'undo-2', 'Remettre à faire') : o('data-dosact="st" data-v="done"', 'circle-check', 'C\'est réglé', 'Je le range dans « C\'est plié »')}
    ${others && !multi ? o('data-dosact="linkask"', 'link', 'Relier à une autre affaire', 'Même problème, autre courrier') : ''}
    ${multi && x.aff ? o('data-dosact="unlink"', 'unlink', 'Séparer le dernier courrier') : ''}
    ${o('data-dosact="del"', 'trash-2', multi ? 'Retirer cette affaire' : x.demo ? 'Retirer cet exemple' : `Retirer ${fo(x, 2)}`)}</div>`);
}
const affUnlink = x => { const y = { ...x }; delete y.aff; delete y.suite; dosPut(dosAll().map(z => z.id === x.id ? y : z)); };
document.addEventListener('click', e => { // actions de la zone accueil (attributs data-dos / data-dosact, à part du gestionnaire principal)
  const b = e.target.closest('[data-dos],[data-dosact]'); if (!b) return;
  const ds = b.dataset;
  if (ds.dos) { if (document.getElementById('sheet').classList.contains('open')) closeSheet(); const y = dosGet(ds.dos); if (!y) return toast('Ce courrier a été effacé', false); S.dosId = ds.dos;
    if (ds.do) return ds.do === 'relance' ? openRelance(y) : openAnswer(y); // « Relire et envoyer » : droit à la réponse
    return S.screen === 'fiche' ? rerender() : go('fiche', 1, b.querySelector('.li-i,.poc-o')); }
  const x = dosGet(S.dosId);
  switch (ds.dosact) {
    case 'more': return x && ficheMenu(x);
    case 'bell': return dosBellSheet();
    case 'answer': return x && openAnswer(x);
    case 'nodoc': return x && openNoDoc(x);
    case 'relance': return x && openRelance(x);
    case 'relcal': return x && relAgenda(x);
    case 'relplus': if (!x) return; x.relAt = new Date(+NOW0() + 14 * 864e5 + 36e5 * 3).toISOString(); dosUpd(x); toast('D\'accord. On en reparle dans 2 semaines'); return rerender();
    case 'fin': if (!x) return; x.fin = 1; dosUpd(x); rerender(); return plieFX(plieOf(x));
    case 'doc': return x && docSheet(x);
    case 'zoom': return void b.classList.toggle('z');
    case 'docdel': { if (!x) return; docDel([x.id]); PHOTO.delete(x.id); delete x.doc; dosUpd(x); closeSheet(); toast('Photo effacée de ce téléphone'); return rerender(); }
    case 'dockeep': return docKeep(S.real).then(ok => { if (ok) { toast(`${fo(S.real, 1)} gardé sur ton téléphone`); rerender(); } });
    case 'keepyes': ls.set('cplie-garde', '1'); return docKeep(S.real).then(ok => { if (S.real) S.real.docOk = 1; if (ok) toast('C\'est gardé, sur ton téléphone'); rerender(); });
    case 'keepno': ls.set('cplie-garde', '0'); toast('D\'accord. Tu peux changer dans Profil'); return rerender();
    case 'keepsw': { const on = docPref() === '1'; ls.set('cplie-garde', on ? '0' : '1'); toast(on ? 'Les prochaines photos ne seront pas gardées' : 'Tes prochains courriers seront gardés ici', !on); return rerender(); }
    case 'replay': return x && x.demo && startDemoReal(x.demo);
    case 'st': { if (x && ds.v === 'ready') return openAnswer(x); // « Réponse prête » ouvre la réponse
      closeSheet(); if (!x || x.st === ds.v) return; const was = x.st; x.st = ds.v; if (ds.v !== 'done') ['sentAt', 'fin', 'rel', 'relAt', 'wait'].forEach(k => delete x[k]); else x.fin = 1; dosUpd(x);
      rerender(); if (ds.v === 'done' && was !== 'done') plieFX(plieOf(x)); return; }
    case 'step': { const y = x && dosGet(x.id), q = y && y.plan && y.plan[ds.v]; if (!q) return; const env = estEnvoi(q) && aLettre(y); hap(8); q.ok = q.ok ? 0 : 1;
      if (env && q.ok && y.st !== 'done') { affParti(y, solOf(y)); rerender(); return plieFX({ ...plieOf(y), sent: 1 }); } // « Envoie la lettre » coché : la réponse est partie
      if (env && !q.ok && affWait(y)) { y.st = 'ready'; ['sentAt', 'fin', 'rel', 'relAt', 'wait'].forEach(k => delete y[k]); } // décoché : elle n'est pas partie
      if (y.st !== 'done' && !aLettre(y) && y.plan.every(p => p.ok)) { y.st = 'done'; y.fin = 1; dosUpd(y); rerender(); return plieFX(plieOf(y)); } // tout est coché, rien à envoyer : c'est plié
      dosUpd(y); return rerender(); }
    case 'affsee': if (!S.real || !dosGet(S.real.dosId)) return; S.dosId = S.real.dosId; return go('fiche', 1);
    case 'affno': { const y = S.real && dosGet(S.real.dosId); if (!y) return; affUnlink(y); toast('C\'est noté : une affaire à part'); return rerender(); }
    case 'unlink': closeSheet(); if (!x) return; affUnlink(x); toast('Courrier séparé'); return rerender();
    case 'linkask': return sheet(`<h3>Il va avec quelle affaire ?</h3><div class="sh-l">${dosHeads().filter(h => affKey(h) !== affKey(x)).slice(0, 8).map(h => `<button class="so" data-dosact="linkok" data-v="${esc(affKey(h))}"><span class="so-i">${ob(catX(h), 38)}</span><span><b dir="auto">${esc(orgCourt(h.org))}</b><small dir="auto">${esc(net(h.titre || h.type || 'Courrier', 60))}</small></span></button>`).join('')}</div>`);
    case 'linkok': { if (!x) return; dosPut(dosAll().map(z => z.id === x.id ? { ...z, aff: ds.v } : z)); closeSheet(); toast('Courrier relié'); return rerender(); }
    case 'live': { const D = S.real && S.real.dossier; return go(D && (D.sol || D.cur || D.busy) ? 'dossier' : 'reel', 1); }
    case 'del': return sheet(`${shOb('corbeille')}<h3>Retirer ${affOf(x).length > 1 ? 'cette affaire' : x.demo ? 'cet exemple' : fo(x, 2)} ?</h3><p>${affOf(x).length > 1 ? `Ses ${affOf(x).length} courriers et tes réponses seront effacés` : 'Sa fiche et ta réponse seront effacées'} de ce téléphone. C'est définitif.</p>${btn('data-dosact="delok"', '', 'Retirer', 'rouge')}${btn('data-act="close"', '', 'Garder', 'ghost')}`);
    case 'delok': { const o = repAll(), I2 = affOf(x || {}).map(y => y.id); I2.forEach(i => delete o[i]); repPut(o); docDel([...I2, ...I2.map(i => i + ':p')]); if (x && x.demo) exPut(exAll().filter(y => y.id !== x.id)); } dosPut(dosAll().filter(y => affKey(y) !== affKey(x || {}))); if (S.real && S.real.dosId === S.dosId) S.real.dosId = null; closeSheet(); toast('Courrier retiré'); return back();
    case 'clearask': return sheet(`${shOb('corbeille')}<h3>Tout effacer ?</h3><p>${dosAll().length > 1 ? `Tes ${dosAll().length} courriers, tes réponses et tes photos seront effacés` : 'Ton courrier, ta réponse et sa photo seront effacés'} de ce téléphone. C'est définitif.</p>${btn('data-dosact="clear"', '', 'Tout effacer', 'rouge')}${btn('data-act="close"', '', dosAll().length > 1 ? 'Garder mes courriers' : 'Garder mon courrier', 'ghost')}`);
    case 'clear': try { localStorage.removeItem(DOS_K); localStorage.removeItem(REP_K); localStorage.removeItem(EX_K); docDB('readwrite', st => st.clear()); localStorage.removeItem('cplie-gvu'); PHOTO.clear(); } catch (e) {} if (S.real) S.real.dosId = null; closeSheet(); toast('Tout est effacé de ce téléphone'); return rerender();
  }
});
