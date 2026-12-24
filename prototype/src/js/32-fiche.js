/* Écran « fiche » : le résumé d'un vrai courrier, rouvert depuis l'accueil, l'historique ou les échéances */
function affNow(x) { // « Maintenant » : une phrase, une action
  const d = dosDate(x), av = d && dosLeft(x) >= 0 ? ` avant le ${fmtS(d)}` : '', next = (x.plan || []).find(p => !p.ok);
  if (x.st === 'done') return ['circle-check', 'C\'est réglé', 'Rien à faire. Si un nouveau courrier arrive, scanne-le : l\'affaire reprendra ici.'];
  if (x.st === 'ready') return next ? ['route', next.t, next.q || 'Prochaine étape de ton plan'] : ['send', `Envoie ta réponse${av}`, x.verdict || ''];
  return ['sparkles', `Choisis ta réponse${av}`, ansState(x) ? 'Je t\'ai expliqué le courrier. Il reste à choisir ta solution.' : 'Je n\'ai plus la photo de ce courrier. Reprends-la, et je prépare ta réponse.'];
}
V.fiche = () => {
  const x0 = dosGet(S.dosId);
  if (!x0) return `<section class="screen">${hdr('Mon courrier')}<div class="scroll pad">${vide('corbeille', 'Courrier effacé', 'Il n\'est plus sur ce téléphone.')}</div></section>`;
  const L = affOf(x0), x = dosHeads().find(h => affKey(h) === affKey(x0)) || x0, multi = L.length > 1; S.dosId = x.id;
  const n = dosLeft(x), d = dosDate(x), an = ansState(x), et = etatOf(x), W = affWait(x), due = W && relInfo(x).left <= 0 && relInfo(x).a !== 'rien', plan = x.st !== 'done' ? x.plan || [] : [];
  const gw = x.sens === 'recupere' ? 'à récupérer' : x.sens === 'economise' ? 'à économiser' : 'à ne pas payer';
  const F = [x.montant && ['Montant', esc(nbsp(x.montant))], d ? [x.st !== 'done' && n >= 0 && n <= 30 ? (n === 0 ? 'Dernier jour' : n === 1 ? 'Demain' : `Dans ${n} jours`) : 'Date limite', fmtS(d), et[0] === 'r' ? 'r' : ''] : null, +x.gain > 0 && [gw, fmtE(+x.gain), 'm']].filter(Boolean);
  const [ic, t, p] = affNow(x), ansT = an === 'sol' ? (x.st === 'done' ? 'Revoir ma réponse' : 'Ouvrir ma réponse') : an ? (x.st === 'done' ? 'Revoir l\'analyse' : 'Préparer ma réponse') : 'Reprendre en photo';
  const ev = L.flatMap(y => [[affDay(y), y.titre || y.type || 'Courrier', y.suite && y.suite.n, dosOrg(y)], y.sentAt ? [y.sentAt.slice(0, 10), 'Ta réponse est partie', y.verdict, 'Toi', 1] : null, y.rel ? [y.rel.at.slice(0, 10), y.rel.n > 1 ? 'Ta dernière lettre est partie' : 'Ta relance est partie', '', 'Toi', 1] : null]).filter(Boolean);
  const canKeep = !x.demo && !x.doc && S.real && S.real.dosId === x.id && (S.real.pages || []).length;
  const row = (at, icn, a, b, end = 'chevron-right') => `<button class="rg" ${at}>${I(icn, 24, 'currentColor', 1.8)}<span><b>${a}</b>${b ? `<small>${b}</small>` : ''}</span>${I(end, 20, 'currentColor', 2)}</button>`;
  return `
<section class="screen fi">
  ${hdr(esc(orgCourt(x.org, 24)), `<button class="ib" data-dosact="more" aria-label="Plus d'options">${I('ellipsis', 24, 'currentColor', 2)}</button>`)}
  <div class="scroll pad">
      <div class="re-h"><div><small dir="auto">${esc(orgCourt(x.org))}</small><h1 dir="auto">${esc(nbsp(x.titre || x.type || 'Courrier'))}</h1></div>${x.demo || x.doc ? `<button class="fi-h ph" data-dosact="doc" aria-label="Voir le courrier">${x.demo ? `<img src="demo/${x.demo}.webp?v=__DEMOV__" alt="" width="88" height="112">` : `<img data-ph="${esc(x.id)}" alt="">`}</button>` : `<span class="fi-h">${ob(catX(x), 92)}</span>`}</div>
      <p class="re-s"><em class="${E_C[et[0]]}">${et[1]}</em><span>${x.demo ? 'Exemple fictif' : multi ? `${L.length} courriers depuis le ${dayFR(affDay(L[0]))}` : `Ajouté le ${fmtS(new Date(x.at))}`}</span></p>
      ${F.length ? `<div class="fa">${F.map(([k, v, c]) => `<div class="${c === 'm' ? 'ok' : c === 'r' ? 'no' : ''}"><b dir="auto" ${String(v).length > 11 ? 'class="lg"' : ''}>${v}</b><small>${k}</small></div>`).join('')}</div>` : ''}
      <div class="bl">${W ? relCard(x) : `<div class="nw">${ob(x.st === 'done' ? 'plie' : x.st === 'ready' ? 'avion' : 'dossier', 72)}<div>${x.st === 'done' ? '' : '<small>Maintenant</small>'}<h2 dir="auto">${esc(t)}</h2>${p ? `<p dir="auto">${esc(p)}</p>` : ''}</div></div>${x.st === 'done' ? '' : '<div class="lks"><button class="lk" data-dosact="st" data-v="done">C\'est déjà réglé</button></div>'}`}</div>
      ${plan.length ? `<div class="bl"><div class="bl-h"><h2>Ton plan</h2><small>${plan.filter(q => q.ok).length} sur ${plan.length}</small></div><div class="cks">${plan.map((q, i) => `<button role="checkbox" aria-checked="${!!q.ok}" class="ck ${q.ok ? 'on' : ''}" data-dosact="step" data-v="${i}"><i>${I('check', 15, 'currentColor', 3)}</i><span><b dir="auto">${esc(q.t)}</b>${q.q ? `<small dir="auto">${esc(q.q)}</small>` : ''}</span></button>`).join('')}</div></div>` : ''}
      ${ev.length > 1 ? `<div class="bl"><div class="bl-h"><h2>Le fil de l'affaire</h2></div><ol class="fil">${ev.map(([day, a, b, who, me]) => `<li class="${me ? 'moi' : ''}"><i></i><small>${dayFR(day)} · ${who}</small><b dir="auto">${esc(a)}</b>${b ? `<p dir="auto">${esc(b)}</p>` : ''}</li>`).join('')}</ol></div>` : ''}
      <div class="bl nb rgs">
        ${x.doc || x.demo ? row('data-dosact="doc"', 'file-text', 'Voir le courrier', x.demo ? 'Document inventé' : `${x.doc} page${x.doc > 1 ? 's' : ''} sur ton téléphone`) : canKeep ? row('data-dosact="dockeep"', 'file-image', 'Garder la photo', 'Pour revoir ce courrier sans le rescanner', 'plus') : ''}
        ${x.demo ? row('data-dosact="replay"', 'rotate-ccw', 'Rejouer l\'analyse', 'Revoir le scanner lire ce courrier') : row('data-go="scan"', 'camera', W ? 'J\'ai reçu leur réponse' : 'Ajouter la suite', W ? 'Je la relie à cette affaire' : 'Un nouveau courrier pour cette affaire')}
      </div>
      <p class="leg">${x.demo ? 'Courrier inventé pour essayer. Il ne compte pas dans tes gains.' : x.doc ? 'Ta fiche, ta réponse et la photo sont gardées sur ce téléphone seulement.' : 'Ta fiche et ta réponse sont gardées sur ce téléphone seulement.'}</p>
  </div>
  <div class="dock">${due ? btn('data-dosact="relance"', '', relInfo(x).a === 'recours' ? 'Préparer la suite' : 'Voir ma relance') : btn('data-dosact="answer"', an ? '' : 'camera', ansT, x.st === 'done' ? 'ghost' : '')}</div>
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
  sheet(`<h3>${multi ? 'Cette affaire' : x.demo ? 'Cet exemple' : 'Ce courrier'}</h3><div class="sh-l">
    ${x.st === 'done' ? o('data-dosact="st" data-v="todo"', 'undo-2', 'Remettre à faire') : o('data-dosact="st" data-v="done"', 'circle-check', 'C\'est réglé', 'Je le range dans « C\'est plié »')}
    ${others && !multi ? o('data-dosact="linkask"', 'link', 'Relier à une autre affaire', 'Même problème, autre courrier') : ''}
    ${multi && x.aff ? o('data-dosact="unlink"', 'unlink', 'Séparer le dernier courrier') : ''}
    ${o('data-dosact="del"', 'trash-2', multi ? 'Retirer cette affaire' : x.demo ? 'Retirer cet exemple' : 'Retirer ce courrier')}</div>`);
}
const affUnlink = x => { const y = { ...x }; delete y.aff; delete y.suite; dosPut(dosAll().map(z => z.id === x.id ? y : z)); };
document.addEventListener('click', e => { // actions de la zone accueil (attributs data-dos / data-dosact, à part du gestionnaire principal)
  const b = e.target.closest('[data-dos],[data-dosact]'); if (!b) return;
  const ds = b.dataset;
  if (ds.dos) { if (document.getElementById('sheet').classList.contains('open')) closeSheet(); const y = dosGet(ds.dos); if (!y) return toast('Ce courrier a été effacé', false); S.dosId = ds.dos;
    if (ds.do) return ds.do === 'relance' ? openRelance(y) : openAnswer(y); // « Relire et envoyer » : droit à la réponse
    return S.screen === 'fiche' ? rerender() : go('fiche', 1, b.querySelector('.li-i,.nx-o')); }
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
    case 'dockeep': return docKeep(S.real).then(ok => { if (ok) { toast('Courrier gardé sur ton téléphone'); rerender(); } });
    case 'keepyes': ls.set('cplie-garde', '1'); return docKeep(S.real).then(ok => { if (S.real) S.real.docOk = 1; if (ok) toast('C\'est gardé, sur ton téléphone'); rerender(); });
    case 'keepno': ls.set('cplie-garde', '0'); toast('D\'accord. Tu peux changer dans Profil'); return rerender();
    case 'keepsw': { const on = docPref() === '1'; ls.set('cplie-garde', on ? '0' : '1'); toast(on ? 'Les prochaines photos ne seront pas gardées' : 'Tes prochains courriers seront gardés ici', !on); return rerender(); }
    case 'replay': return x && x.demo && startDemoReal(x.demo);
    case 'st': { if (x && ds.v === 'ready') return openAnswer(x); // « Réponse prête » ouvre la réponse
      closeSheet(); if (!x || x.st === ds.v) return; const was = x.st; x.st = ds.v; if (ds.v !== 'done') ['sentAt', 'fin', 'rel', 'relAt', 'wait'].forEach(k => delete x[k]); else x.fin = 1; dosUpd(x);
      rerender(); if (ds.v === 'done' && was !== 'done') plieFX(plieOf(x)); return; }
    case 'step': { const y = x && dosGet(x.id); if (!y || !y.plan || !y.plan[ds.v]) return; y.plan[ds.v].ok = y.plan[ds.v].ok ? 0 : 1; dosUpd(y); navigator.vibrate && navigator.vibrate(8); return rerender(); }
    case 'affsee': if (!S.real || !dosGet(S.real.dosId)) return; S.dosId = S.real.dosId; return go('fiche', 1);
    case 'affno': { const y = S.real && dosGet(S.real.dosId); if (!y) return; affUnlink(y); toast('C\'est noté : une affaire à part'); return rerender(); }
    case 'unlink': closeSheet(); if (!x) return; affUnlink(x); toast('Courrier séparé'); return rerender();
    case 'linkask': return sheet(`<h3>Il va avec quelle affaire ?</h3><div class="sh-l">${dosHeads().filter(h => affKey(h) !== affKey(x)).slice(0, 8).map(h => `<button class="so" data-dosact="linkok" data-v="${esc(affKey(h))}"><span class="so-i">${ob(catX(h), 38)}</span><span><b dir="auto">${esc(orgCourt(h.org))}</b><small dir="auto">${esc(net(h.titre || h.type || 'Courrier', 60))}</small></span></button>`).join('')}</div>`);
    case 'linkok': { if (!x) return; dosPut(dosAll().map(z => z.id === x.id ? { ...z, aff: ds.v } : z)); closeSheet(); toast('Courrier relié'); return rerender(); }
    case 'live': { const D = S.real && S.real.dossier; return go(D && (D.sol || D.cur || D.busy) ? 'dossier' : 'reel', 1); }
    case 'del': return sheet(`${shOb('corbeille')}<h3>${affOf(x).length > 1 ? 'Retirer cette affaire' : 'Retirer ce courrier'} ?</h3><p>${affOf(x).length > 1 ? `Les résumés de ses ${affOf(x).length} courriers seront effacés` : 'Son résumé sera effacé'} de ce téléphone. Le vrai courrier n'est pas touché.</p>${btn('data-dosact="delok"', '', 'Retirer', 'noir')}${btn('data-act="close"', '', 'Garder', 'ghost')}`);
    case 'delok': { const o = repAll(), I2 = affOf(x || {}).map(y => y.id); I2.forEach(i => delete o[i]); repPut(o); docDel(I2); if (x && x.demo) exPut(exAll().filter(y => y.id !== x.id)); } dosPut(dosAll().filter(y => affKey(y) !== affKey(x || {}))); if (S.real && S.real.dosId === S.dosId) S.real.dosId = null; closeSheet(); toast('Courrier retiré'); return back();
    case 'clearask': return sheet(`${shOb('corbeille')}<h3>Tout effacer ?</h3><p>${dosAll().length > 1 ? `Les résumés de tes ${dosAll().length} courriers seront effacés` : 'Le résumé de ton courrier sera effacé'} de ce téléphone. Impossible d'annuler.</p>${btn('data-dosact="clear"', '', 'Tout effacer', 'noir')}${btn('data-act="close"', '', 'Annuler', 'ghost')}`);
    case 'clear': try { localStorage.removeItem(DOS_K); localStorage.removeItem(REP_K); localStorage.removeItem(EX_K); docDB('readwrite', st => st.clear()); localStorage.removeItem('cplie-gvu'); PHOTO.clear(); } catch (e) {} if (S.real) S.real.dosId = null; closeSheet(); toast('Tout est effacé de ce téléphone'); return rerender();
  }
});
