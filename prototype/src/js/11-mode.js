/* ---------- Mode d'emploi ----------
   Une feuille qui monte par-dessus la page de bienvenue. Elle reprend la promesse du haut, un chapitre par mot :
   une photo suffit, je vérifie, je t'explique, je prépare ta réponse, et je te suis.
   Tout ce qui est dit ici doit être vrai dans l'appli : si une façon de scanner change, changer aussi mdPas et mdFilm. */
const MD = { s: 'courrier', v: null, l: 0, t: [], n: 0 }; // courrier | mail | pdf | sms ; v : 'pdf' = l'autre façon pour un mail ; l : langue montrée ; n : tours du film
const MD_S = [['courrier', 'Courrier'], ['mail', 'E-mail'], ['pdf', 'PDF'], ['sms', 'SMS']];
/* Un e-mail ou un SMS : une capture d'écran. C'est ce qui garde tout, images comprises (le texte sélectionné dans un mail est souvent coupé : essayé par le fondateur, 25 déc. 2026).
   Sur Android, la capture défilante prend tout le mail d'un coup, et l'appli la coupe en pages (feuilles, 50-moteur.js). Le bouton change selon la marque : Samsung a une double flèche, les autres écrivent « Capturer plus ».
   Donner la capture à C-Plié par « Partager » : seulement dans Chrome sur Android, une fois l'appli installée. Partout ailleurs : Importer. */
const ANDRO = /Android/.test(navigator.userAgent);
let SAMSUNG = /SamsungBrowser|\bSM-\w/.test(navigator.userAgent);
try { navigator.userAgentData.getHighEntropyValues(['model']).then(v => { if (/^SM-/.test(v.model)) SAMSUNG = true; }).catch(() => {}); } catch (e) {}
const CHROME_A = (u => /Android/.test(u) && /Chrome\/\d/.test(u) && !/; wv\)|SamsungBrowser|OPR\/|EdgA|FBAN|FB_IAB|Instagram|Snapchat|musical_ly|Bytedance/i.test(u))(navigator.userAgent);
const enAppli = () => MD.ok || matchMedia('(display-mode: standalone)').matches; // MD.ok : elle vient d'être installée
const parPartage = () => CHROME_A && enAppli();
const mdVia = () => MD.s === 'mail' && MD.v || (/mail|sms/.test(MD.s) ? 'capture' : ''); // capture | pdf

/* Les trois étapes écrites sous le petit téléphone */
const touche = i => `<u class="md-t1">${I(i, 17, 'currentColor', 2.4)}</u>`; // le dessin d'un bouton, dans une phrase
function mdPas() {
  const s = MD.s;
  if (s === 'courrier') return ['Touche <b>Scanner</b> et cadre la page.', 'Prends <b>une photo par page</b>.', 'Touche <b>Analyser</b>. C\'est lu.'];
  if (s === 'pdf') return ['Touche <b>Scanner</b>, puis <b>Importer</b>.', 'Choisis <b>Un PDF</b>, puis ton fichier.', 'Touche <b>Analyser</b>. C\'est lu.'];
  if (mdVia() === 'pdf') return [`Dans Gmail, touche ${touche('ellipsis-vertical')} près du nom, puis <b>Imprimer</b>.`, 'Choisis <b>Enregistrer au format PDF</b>, puis touche <b>PDF</b>.', 'Dans C-Plié : <b>Importer</b>, puis <b>Un PDF</b>.'];
  const prend = `Ouvre le ${s === 'sms' ? 'SMS' : 'mail'}, fais une <b>capture d'écran</b>.${IOS || ANDRO ? `<small>${IOS ? 'Bouton de côté et Volume haut' : 'Boutons Marche et Volume bas'}, ensemble</small>` : ''}`;
  // la barre vient du téléphone, juste après la capture : le fondateur cherchait la double flèche dans sa boîte mail (25 déc. 2026)
  const barre = SAMSUNG ? `Garde le doigt sur&nbsp;${touche('chevrons-down')}` : `Touche ${touche('chevrons-down')} ou <b>Capturer plus</b>`;
  const donne = !parPartage() ? 'Dans C-Plié : <b>Scanner</b>, puis <b>Importer</b>.' : s === 'sms' ? 'Dans la barre qui apparaît&nbsp;: <b>Partager</b>, puis <b>C-Plié</b>.' : 'Dans la même barre&nbsp;: <b>Partager</b>, puis <b>C-Plié</b>.';
  if (s === 'sms') return [prend, donne, 'Touche <b>Analyser</b>. C\'est lu.'];
  return [prend, !ANDRO ? 'Mail long ? Fais <b>plusieurs captures</b>.<small>En descendant, dans l\'ordre</small>'
    : `<b>Juste après la capture</b>, une barre apparaît en bas de l'écran. ${barre}<small>C'est ton téléphone qui l'affiche, pas&nbsp;ta&nbsp;boîte&nbsp;mail.</small>`, donne];
}
const mdListe = () => `<ol class="md-l">${mdPas().map((t, i) => `<li><button data-act="mdpas" data-i="${i}"><i>${i + 1}</i><span>${t}</span></button></li>`).join('')}</ol>`;
const mdNote = () => { const v = mdVia(), s = MD.s, n = t => `<p class="md-n">${t}</p>`;
  if (v === 'pdf') return n('Plus simple ? <button class="lk" data-act="mdvia" data-v="">Fais une capture</button>');
  const vite = v && CHROME_A && !enAppli() ? n(`Plus rapide ? <button class="lk md-in" data-act="${INSTALL ? 'install' : 'mdinst'}">Installe C-Plié</button>`) : '';
  if (s === 'mail') return n(ANDRO ? 'Pas de barre ? Fais plusieurs captures, ou <button class="lk" data-act="mdvia" data-v="pdf">passe par un PDF</button>' : 'Tu peux en importer plusieurs d\'un coup.') + vite;
  if (s === 'sms') return n('Laisse le numéro visible : il aide à repérer une arnaque.') + vite;
  return n(s === 'pdf' ? 'Une pièce jointe, une facture en ligne ? Télécharge-la, puis importe-la.' : `Jusqu'à ${PG_MAX()} pages, et ${LOT_MAX} courriers d'un coup.`); };

/* Le petit téléphone : chaque écran est une couche, le film (mdFilm) les montre l'une après l'autre */
function mdEcran() {
  const s = MD.s, v = mdVia(), sms = s === 'sms', mail = s === 'mail', ligne = n => '<i></i>'.repeat(n), pas = parPartage();
  const page = `<div class="md-g ${sms ? 'cp' : mail ? 'tas' : ''}">${s === 'courrier' ? `<b>Lumio Télécom</b><small>Mme Inès Moreau</small><em>Objet : votre facture</em>` : s === 'pdf' ? '<b>facture.pdf</b><small>Lumio Télécom</small><em>À payer</em>' : sms ? '<b>06 39 98 12 34</b><em>Votre colis est bloqué.</em>' : '<b>Lumio Télécom</b><em>Votre forfait augmente</em>'}<u></u>${ligne(mail ? 1 : 3)}<mark></mark>${mail ? '<s></s>' : ''}${ligne(s === 'courrier' ? 3 : 2)}</div>`;
  const choix = `<div class="md-i"><strong>Ajouter un courrier</strong>${[['images', 'Photos ou captures'], ['file-text', 'Un PDF'], ['layers', 'Plusieurs courriers']].map(([i, t]) => `<b>${I(i, 13, 'currentColor', 2)}${t}</b>`).join('')}</div>`;
  const msg = sms ? `<div class="md-a sms"><header>${I('chevron-left', 12, 'currentColor', 2.4)}<i>${I('user-round', 11, '#fff', 2.2)}</i>06 39 98 12 34</header><p class="md-x">Votre colis est bloqué. Réglez 1,95 € avant ce soir : colis-suivi.example</p></div>`
    : `<div class="md-a ml"><header>${I('chevron-left', 12, 'currentColor', 2.4)}Boîte de réception</header><h4>Votre forfait augmente</h4><p class="md-w"><i>L</i>Lumio Télécom<span>${I('ellipsis-vertical', 14, 'currentColor', 2.6)}</span></p>
      <p class="md-x">Bonjour,<br>votre forfait passe à 24,99 € par mois.</p><div class="md-j"><b>Fibre Zen</b><span>2 fois plus vite</span>${ob('telecom', 64)}</div><p class="md-x">${ligne(4)}</p><span class="md-bt">Voir mon contrat</span></div>`;
  const barre = `<div class="md-o ${SAMSUNG || !ANDRO ? '' : 'plus'}">${sms ? '' : `<span class="md-dn">${I('chevrons-down', 17, 'currentColor', 2.4)}${SAMSUNG || !ANDRO ? '' : 'Capturer plus'}</span>`}${SAMSUNG || sms || !ANDRO ? `<span>${I('pencil', 14, 'currentColor', 2.2)}</span>` : ''}<span class="md-sh">${I('share-2', 15, 'currentColor', 2.2)}</span></div>`;
  const partage = `<div class="md-p"><strong>Partager avec</strong><div><span class="md-k"><img src="assets/favicon.svg" width="36" height="36" alt=""><b>C-Plié</b></span>${['message-circle', 'mail', 'copy'].map(i => `<span>${I(i, 16, 'currentColor', 1.9)}</span>`).join('')}</div></div>`;
  const pdf = `<div class="md-mn">${['Transférer', 'Imprimer', 'Bloquer'].map(t => `<b>${t}</b>`).join('')}</div><div class="md-pr"><b>Enregistrer au format PDF${I('chevron-down', 11, 'currentColor', 2.6)}</b><div><em>Votre forfait augmente</em>${ligne(2)}<s></s>${ligne(3)}</div><strong>PDF</strong></div>`;
  return `${v ? msg : ''}${v === 'pdf' ? pdf : v && ANDRO ? barre + (mail ? '<span class="md-bu">Cette barre apparaît<br>juste après la capture</span>' : '') : ''}${v === 'capture' && pas ? partage : ''}
    <div class="md-c">${page}<span class="md-q"><i></i><i></i><i></i><i></i></span><footer><span class="md-r"><i>${I('images', 14, '#fff', 2)}</i>Importer</span><span class="md-s"></span><span class="md-z"><i>${I('arrow-right', 14, 'currentColor', 2.4)}<b>${mail ? 3 : 1}</b></i>Analyser</span></footer></div>
    ${s !== 'courrier' && !(v === 'capture' && pas) ? choix : ''}<span class="md-f"></span>${sms ? `<span class="md-v non"><i>${I('x', 13, '#fff', 3.4)}</i>Arnaque probable</span>` : `<span class="md-v"><i>${I('check', 13, '#0B0820', 3.4)}</i>C'est lu</span>`}<span class="md-h"><b>10:24</b><i></i></span><span class="md-d"><i></i></span>`;
}
/* Le film : [attente en ms, couches à montrer (« - » : à cacher), étape allumée, où va le doigt, il touche (2 : il appuie longtemps)] */
function mdFilm() {
  const s = MD.s, v = mdVia(), envoie = [[1000, '', 2, '.md-z i'], [620, '', 2, '', 1], [120, 'm-bea'], [1150, 'm-fin']];
  if (s === 'courrier') return [[0, 'm-cam', 0], [250, 'm-pg'], [750, 'm-net'], [800, '', 1, '.md-s'], [620, 'm-fla', 1, '', 1], [220, 'm-n1'], ...envoie];
  const importe = (k, n) => [[250, '', k, '.md-r i'], [620, 'm-imp', k, '', 1], [900, '', k, `.md-i b:nth-of-type(${n})`], [620, n === 1 ? 'm-c1' : 'm-c2', k, '', 1], [420, '-m-imp m-pg m-net m-n1']];
  if (s === 'pdf') return [[0, 'm-cam', 0], [500, '', 0, '.md-r i'], [620, 'm-imp', 0, '', 1], [1000, '', 1, '.md-i b:nth-of-type(2)'], [620, 'm-c2', 1, '', 1], [420, '-m-imp m-pg m-net m-n1'], ...envoie];
  if (v === 'pdf') return [[0, '', 0], [700, '', 0, '.md-w span'], [620, 'm-men', 0, '', 1], [900, '', 0, '.md-mn b:nth-of-type(2)'], [620, 'm-imr -m-men', 1, '', 1], [1500, '', 1, '.md-pr strong'], [620, 'm-ok', 1, '', 1], [500, 'm-cam', 2], ...importe(2, 2), ...envoie];
  // la capture : les deux boutons du côté s'allument, un éclair, puis (mail long) l'écran descend et tout le mail est là
  const k = s === 'sms' ? 1 : 2, long = s !== 'mail' ? [] : ANDRO ? [[2100, '', 1, '.md-dn'], [620, 'm-def', 1, '', SAMSUNG ? 2 : 1], [1500, 'm-tou']] : [[700, 'm-def', 1], [1300, 'm-fl2'], [450, 'm-tou']];
  const donne = parPartage() ? [[1100, '', k, '.md-sh'], [620, 'm-par', k, '', 1], [900, '', k, '.md-k img'], [620, 'm-tk', k, '', 1], [350, 'm-cam m-pg m-net m-n1']] : [[1200, 'm-cam', k], ...importe(k, 1)];
  return [[0, '', 0], [800, 'm-key'], [420, '-m-key m-fla m-cap'], [450, 'm-bar', s === 'mail' ? 1 : 0], ...long, ...donne, ...envoie];
}
function mdStop() { MD.t.forEach(clearTimeout); MD.t = []; }
function mdEtape(k) { document.querySelectorAll('.md-l li').forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ok', i < k); }); }
function mdDoigt(z, sel) { // le doigt glisse jusqu'au milieu de ce qu'il va toucher
  const e = z.querySelector(sel), E = z.querySelector('.md-e'); if (!e) return; let x = e.offsetWidth * (e.matches('.md-i b') ? .84 : .5), y = e.offsetHeight / 2; // sur une ligne de menu : à droite, pour laisser lire
  for (let n = e; n && n !== E; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  const d = z.querySelector('.md-d'); d.classList.add('la'); d.style.transform = `translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`;
}
function mdJoue(de = 0) { // de : l'étape où commencer
  const z = scr().querySelector('.md'); if (!z) return; mdStop();
  const F = mdFilm(), k0 = Math.max(0, F.findIndex(e => e[2] === de)), fixe = RM(); let t = 0;
  const fait = ([, c, k, sel, tap]) => {
    String(c || '').split(' ').filter(Boolean).forEach(x => x[0] === '-' ? z.classList.remove(x.slice(1)) : z.classList.add(x));
    if (k != null) mdEtape(k); if (sel) mdDoigt(z, sel); if (/m-fin/.test(c)) z.querySelector('.md-d').classList.remove('la');
    if (tap && !fixe) { const i = z.querySelector('.md-d'); i.classList.remove('tap', 'long'); void i.offsetWidth; i.classList.add(tap > 1 ? 'long' : 'tap'); }
  };
  z.className = 'md metal raz'; z.querySelector('.md-d').classList.remove('la', 'tap', 'long'); F.slice(0, k0 + 1).forEach(([a, c, k, sel]) => fait([a, c, k, sel])); void z.offsetWidth; z.classList.remove('raz');
  if (fixe) { let k = k0; while (F[k + 1] && (F[k + 1][2] == null || F[k + 1][2] === de)) fait(F[++k]); return; } // « moins d'animations » : l'image arrêtée de l'étape
  F.slice(k0 + 1).forEach(e => { t += e[0]; MD.t.push(setTimeout(() => z.isConnected && fait(e), t)); });
  if (++MD.n < 3) MD.t.push(setTimeout(() => z.isConnected && mdJoue(0), t + 2600)); // trois tours, puis le téléphone se repose
}
function mdSrc(s, v) { // une autre sorte de courrier, ou une autre façon de faire
  const sc = scr(), z = sc.querySelector('.md'); if (!z) return; MD.s = s; MD.v = v || null; MD.n = 0;
  sc.querySelector('.sg4').style.setProperty('--i', MD_S.findIndex(x => x[0] === s)); sc.querySelectorAll('.sg4 button').forEach(b => b.setAttribute('aria-selected', b.dataset.v === s));
  z.querySelector('.md-e').innerHTML = mdEcran(); const b = sc.querySelector('.md-b'); b.innerHTML = mdListe() + mdNote(); finTxt(b); mdJoue();
}
const mdMaj = () => { // Chrome propose l'installation, ou elle vient d'être faite
  const sc = scr(), b = sc && sc.querySelector('.md-in'); if (!b) return; if (!MD.ok) return void (b.dataset.act = INSTALL ? 'install' : 'mdinst');
  const joue = MD.t.length; mdSrc(MD.s, MD.v); if (!joue) mdStop();
};

/* Un faux message, démonté sous tes yeux : le mot surligné, puis le nom du piège (ce que l'appli cherche dans un courrier, un e-mail ou un SMS) */
const MD_PG = [['Réglez 1,95 €', 'L\'appât', 'une petite somme'], ['avant ce soir', 'La pression', 'sans réfléchir'], ['colis-suivi.example', 'Le piège', 'un faux site']];
const mdPiege = () => `<div class="aq" data-vu>
  <p class="aq-h"><i>${I('user-round', 16, '#fff', 2.2)}</i><b>06 39 98 12 34</b><small>Exemple fictif</small></p>
  <div class="aq-m"><p>Votre colis est bloqué.</p>${MD_PG.map(([t, n, p], i) => `<p style="--k:${i}"><mark>${t}</mark><u></u><span><b>${n}</b>${p}</span></p>`).join('')}<i></i></div>
  <div class="aq-f"><i aria-hidden="true">Je cherche les pièges…</i><div class="aq-v metal rge">${reflet}${ob('alerte', 106)}<p><b>Arnaque probable</b>3 pièges en un seul SMS.<strong>Ne&nbsp;paie pas, ne&nbsp;touche pas au&nbsp;lien.</strong></p></div></div></div>`;
/* Ce qui est contrôlé à chaque courrier : un papier, et ce que C-Plié y trouve (les contrôles 1 à 4 de prompts.js) */
const mdCase = (n, a, b, papier, trouve, objet = '') => `<li class="tq-c ${n}" data-vu><div class="tq-s" aria-hidden="true"><div class="tq-p">${papier}</div>${trouve}</div>${objet}<p>${a} <em>${b}</em></p></li>`;
const mdTrouve = t => `<span class="tq-o">${t}</span>`, mdLg = n => '<i></i>'.repeat(n);
const mdTraque = () => `<h3 class="me-s">Je traque aussi</h3><ul class="tq">
  ${mdCase('tq-1', 'Le total', 'faux', `<p>Loyer<b>540 €</b></p><p>Charges<b>60 €</b></p><p class="t">Total<b>650 €<s></s></b></p>`, '<strong>600 €</strong>', ob('calcul', 76))}
  ${mdCase('tq-2', 'Les frais', 'en trop', `<small>Frais ajoutés</small><b>+ 69 €<s></s></b>`, mdTrouve('Pas dus'))}
  ${mdCase('tq-3', 'Les menaces', 'en l\'air', `${mdLg(1)}<b>Saisie sous 8 jours</b>`, mdTrouve('Ont-ils le droit ?'))}
  ${mdCase('tq-4', 'Les délais', 'cachés', `${mdLg(1)}<p><mark>sous 30 jours</mark></p>${mdLg(3)}`, mdTrouve('Il reste 12 jours'))}
  ${mdCase('tq-5', 'Les dettes', 'trop vieilles', `<small>Facture</small><b>2021</b>${mdLg(2)}<svg viewBox="0 0 40 40" width="44" height="44" fill="none" stroke="currentColor" stroke-width=".8"><path d="M40 0 4 4M40 0 14 22M40 0 26 34M40 0 37 38M11 1Q12 4 11 3.6Q18 10 19 17.5Q27 22 29.500 27Q35 27 37.600 30M20 .5Q20 3 20 2.500Q24 8 25 12.500Q31 15 32.500 19Q36 19 38.500 21M29 .3Q29 2 29 1.500Q31 5 31.500 7.500Q35 8 36 11Q38 11 39.300 12"/></svg>`, mdTrouve('Trop tard ?'))}
</ul>`;

/* La même phrase, dans la langue de la personne */
const MD_L = [['fr', 'La Caf te réclame 487,32 €. Tu peux contester.'], ['ar', 'تطالبك Caf بمبلغ 487,32 €. يمكنك الاعتراض.'], ['en', 'The Caf is asking you for €487.32. You can contest it.'], ['pt', 'A Caf pede-te 487,32 €. Podes contestar.'], ['tr', 'Caf senden 487,32 € istiyor. İtiraz edebilirsin.']];
const mdPhrase = () => { const [l, t] = MD_L[MD.l]; return `<p class="cr-t" lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}">${mots(t)}</p>`; };
const mdNom = l => (LANGS.find(x => x[0] === l) || [])[1] || l;
const mdClair = () => `<div class="cr"><p class="cr-a">« Vous avez perçu à tort la somme de 487,32 € au titre de l'aide au logement. »</p>
  <div class="cr-b"><div data-cr>${mdPhrase()}</div><button class="ib plein" data-act="mddit" aria-label="Écouter">${I('volume-2', 21, 'currentColor', 2)}</button></div>
  <div class="cr-l" role="radiogroup" aria-label="Langue">${MD_L.map(([l], i) => `<button role="radio" aria-checked="${i === MD.l}" data-act="mdlang" data-i="${i}">${mdNom(l)}</button>`).join('')}<span>+ ${LANGS.length - MD_L.length} autres</span></div></div>`;

/* La réponse s'écrit sous tes yeux : ce que tu réponds tombe dans la lettre, puis chaque phrase qui compte est nommée (comme le faux SMS de l'étape 2).
   L'article cité est dans notes/FAITS-JURIDIQUES.md (Caf : la contestation passe d'abord par la commission de recours amiable). */
const MD_RP = [['Inès Moreau', 'À ton nom', 'ton adresse aussi'], ['J\'ai déménagé en juin', 'Ton histoire', 'bien racontée'], ['l\'article L. 142-4', 'La loi', 'quand elle t\'aide']];
const mdReponse = () => { const l = i => { const [t, n, p] = MD_RP[i]; return `<p style="--k:${i}"><mark>${t}</mark><u></u><span><b>${n}</b>${p}</span></p>`; }; return `<div class="aq rq" data-vu>
  <p class="rq-q">Quand as-tu déménagé ?</p>
  <div class="rq-c"><b>En mai</b><b class="on" data-t="En juin">En juin</b><b>En juillet</b></div>
  <div class="aq-m">${l(0)}<small>12 rue des Tanneurs<br>69001 Lyon<b>Caf du Rhône</b></small><strong>Objet : je conteste la dette</strong>${l(1)}${mdLg(2)}${l(2)}${mdLg(2)}<em>Inès Moreau</em></div>
  <div class="aq-f"><i aria-hidden="true">J'écris ta réponse…</i><div class="aq-v metal vrt">${reflet}${ob('envoi', 112)}<p><b>Réponse prête</b>Par la Poste ou par e-mail.<strong>Tu relis, tu envoies.</strong></p></div></div></div>`; };

/* Le chemin d'un courrier, un objet par arrêt, puis ce que C-Plié fait tout seul : la question dans le titre, sa réponse dans la bulle.
   Rien ici ne promet une notification : l'appli prévient à l'ouverture (À faire) et propose un rappel dans l'agenda. */
const MD_RT = [['loupe', 'Lu'], ['stylo', 'Réponse'], ['envoi', 'Envoi'], ['plie', 'Plié']];
const mdChemin = () => `<ol class="rt" data-vu aria-label="Le suivi d'un courrier">${MD_RT.map(([o, t], k) => `<li style="--k:${k}">${ob(o, k > 2 ? 78 : 64)}<i>${I('check', 13, '#07281D', 3.6)}</i>${t}</li>`).join('')}</ol>`;
const mdVeille = () => `<h3 class="me-s">Je ne lâche rien</h3><ul class="tq su">${[['calendrier', 'Une date', 'approche ?', 'Je te préviens dans l\'appli'], ['sablier', 'Pas de', 'réponse ?', 'J\'écris la relance'], ['dossier', 'Une suite', 'arrive ?', 'Je relie les deux']]
  .map(([o, a, b, r], i) => `<li class="su-c ${i ? '' : 'su-1'}" data-vu>${ob(o, i ? 96 : 116)}<p>${a} <em>${b}</em></p><span>${r}</span></li>`).join('')}</ul>`;

/* Les questions : la réponse courte se lit sans rien ouvrir, le détail est dedans. Tout est vrai et vérifiable (confidentialite.html, conditions.html). */
const mdQ = (o, q, r, h, on) => `<details class="fq" ${on ? 'open' : ''}><summary>${ob(o, 48)}<span><b>${q}</b>${r}</span><i></i></summary><div class="fq-d">${h}</div></details>`;
const mdPrix = (i, t, p, m = '') => `<li>${I(i, 20, 'currentColor', 2)}${t}<b>${p}${m ? `<small>${m}</small>` : ''}</b></li>`;
const mdRoute = E => `<ol class="fq-r">${E.map(([i, t]) => `<li><i>${I(i, 21, 'currentColor', 2)}</i>${t}</li>`).join('')}</ol>`; // trois étapes reliées
/* Le chemin d'un courrier, et jusqu'où chacun va (la même idée que le dos de la carte Premium, 22-plaque.js). Aucune marque n'est nommée. */
const MD_JQ = ['Lu', 'Réponse', 'Envoi', 'Relance', 'Plié'];
const mdJusque = () => `<div class="jq" data-vu aria-hidden="true">${[2, 5].map(k => `<p class="${k > 2 ? 'jq-m' : ''}" style="--n:${k}">${k > 2 ? '<b class="wm">C-Plié</b>' : '<b>Une IA gratuite</b><em>le reste, c\'est toi</em>'}<span>${MD_JQ.map((t, i) => `<i style="--i:${i}" class="${i < k ? 'ok' : ''}">${i < k ? I('check', 12, 'currentColor', 3.8) : ''}</i>`).join('')}</span></p>`).join('')}<div>${MD_JQ.map(t => `<small>${t}</small>`).join('')}</div></div>`;
const mdFaq = () => `<h2 class="me-t fq-t"><b>Tes questions, <em>mes réponses.</em></b></h2><div class="fqs">
  ${mdQ('lettres', 'Quels courriers ?', 'Tous ceux qui fâchent.', `<ul class="fq-g">${THEMES.slice(0, 16).map(([k, t]) => `<li>${ob(k, 52)}${k === 'telecom' ? 'Mobile' : t}</li>`).join('')}</ul>`, 1)}
  ${mdQ('aides', 'C\'est gratuit ?', 'L\'analyse, oui.', `<ul class="fq-p">${mdPrix('scan-text', 'L\'analyse', 'Gratuit')}${mdPrix('pen-line', 'La solution et ta lettre', ofEur(OF.u.prix))}${mdPrix('layers', 'Premium', ofEur(OF.m.prix), '&nbsp;/mois')}${ofAnOk('m') ? mdPrix('calendar-days', 'Premium, toute l\'année', ofEur(OF.m.an)) : ''}</ul>
    <p>Tu paies seulement si tu veux la solution. Le Premium est sans engagement&nbsp;: tu l'arrêtes dans Profil.</p>`)}
  ${mdQ('plie', 'Pourquoi pas une IA gratuite ?', 'Elle répond. Moi, je termine.', `${mdJusque()}
    <p>Une IA gratuite peut t'expliquer un courrier et t'écrire un texte. Après, tout est pour toi&nbsp;: trouver l'adresse, envoyer, noter la date, relancer.</p>
    <p>Moi, je te pose les bonnes questions, je mets la lettre à ton nom, je te guide pour l'envoyer, même sans imprimante. Et s'ils disent n'avoir rien reçu, tu as toutes tes preuves dans un seul PDF.</p>`)}
  ${mdQ('bouclier', 'Qui lit mon courrier ?', 'Une IA, pas nous.', `${mdRoute([['smartphone', 'Ton téléphone'], ['lock', 'Envoi chiffré'], ['sparkles', 'L\'IA le lit']])}
    <p>C-Plié ne garde ni la photo, ni l'analyse. L'IA peut garder ton courrier jusqu'à 30&nbsp;jours. Rien n'est vendu. Pas de pub.</p><p><a href="confidentialite">Tes données, en clair</a></p>`)}
  ${mdQ('loupe', 'Et si tu te trompes ?', 'Tu gardes le dernier mot.', `${mdRoute([['eye', 'Tu relis'], ['pen-line', 'Tu corriges'], ['send', 'Tu envoies']])}
    <p>Oui, une IA peut se tromper. Alors rien ne part sans toi.</p>
    <a class="fq-c" href="tel:3039"><i>${I('phone', 20, 'currentColor', 2.1)}</i><span><b>Situation grave ?</b>Appelle le 3039, c'est gratuit. On t'oriente vers un point-justice, près de chez toi.</span></a>`)}
  ${mdQ('banque', 'Tu viens de l\'État ?', 'Non. Je suis de ton côté.', `<p>C-Plié est indépendant&nbsp;: ni la Caf, ni les impôts, ni aucun autre organisme n'est derrière. Et quand un courrier exagère, je te le dis.</p>`)}
  ${mdQ('perso', 'Il faut un compte ?', 'Oui, et c\'est gratuit.', `${mdRoute([['camera', 'Ta photo'], ['user-round', 'Ton compte'], ['scan-text', 'Ton analyse']])}
    <p>Tu continues avec Google, sans mot de passe, et l'analyse démarre toute seule. C'est une seule fois.</p>
    <p>Je garde ton prénom et ton e-mail, jamais tes courriers. Les exemples s'ouvrent sans compte.</p>`)}
</div>`;

const mdTitre = (n, a, b) => `<h2 class="me-t"><span>${n}</span><b>${a} <em>${b}</em></b></h2>`;
/* Les chapitres, dans l'ordre */
const MD_CH = [
  () => `${mdTitre(1, 'Une photo', 'suffit.')}<p class="me-p">Courrier, e-mail, PDF ou SMS : je lis tout.</p>
    <div class="sg sg4" role="tablist" style="--i:${MD_S.findIndex(x => x[0] === MD.s)}"><i></i>${MD_S.map(([v, t]) => `<button role="tab" aria-selected="${MD.s === v}" data-act="mdsrc" data-v="${v}">${t}</button>`).join('')}</div>
    <div class="md metal ${mdFilm()[0][1]}" aria-hidden="true">${reflet}<div class="md-t ${IOS ? 'ios' : ''}"><u></u><u></u><div class="md-e">${mdEcran()}</div></div></div>
    <div class="md-b">${mdListe()}${mdNote()}</div>`,
  () => `${mdTitre(2, 'Je', 'vérifie.')}<p class="me-p">Une arnaque, une erreur ? Je cherche ce qui cloche.</p>
    ${mdPiege()}
    ${btn('data-go="verif"', 'shield-check', 'Vérifier un message reçu', 'ghost vf-md')}
    ${mdTraque()}`,
  () => `${mdTitre(3, 'Je', 't\'explique.')}<p class="me-p">En mots simples, dans ta langue.</p>
    ${mdClair()}`,
  () => `${mdTitre(4, 'Je prépare', 'ta réponse.')}<p class="me-p">Quelques questions, et elle est écrite.</p>
    ${mdReponse()}`,
  () => `${mdTitre(5, 'Et je', 'te suis.')}<p class="me-p">Jusqu'à ce que ce soit plié.</p>
    ${mdChemin()}
    ${mdVeille()}`,
  () => `${mdFaq()}
    <h2 class="me-t fi-n">Un courrier <em>traîne ?</em></h2>
    <button class="btn aw-cta" data-go="scan"><i>${I('camera', 20, '#fff', 2.1)}</i>Le scanner maintenant</button>
    <button class="wl-x" data-act="importdemo"><i>${I('play', 11, 'currentColor', 2.6)}</i>Voir un exemple</button>
    <p class="me-f">Exemples fictifs · C-Plié n'est affilié à aucun organisme</p>`
];
const mdCh = i => `<div class="me-c">${MD_CH[i]()}</div>`;
const mdPoses = sc => sc ? sc.querySelectorAll('.me-c').length : 0; // chapitres déjà là
const modeEmploi = () => `
<section class="me" aria-label="Mode d'emploi">
  <button class="me-h" data-act="mode" aria-label="Mode d'emploi : ouvrir ou refermer"><b>Mode d'emploi</b><i>${I('chevron-down', 20, 'currentColor', 2.4)}</i></button>
  ${MD_CH.slice(0, S.mode ? 1 : mdPoses(scr())).map((f, i) => mdCh(i)).join('')}</section>`;

/* À l'arrivée sur la page. L'ouverture doit rester rapide : les chapitres se posent un par un, quand le téléphone est libre, ou dès qu'on y va. */
const auRepos = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 80);
function modePose(sc, n) { // pose les chapitres qui manquent, jusqu'au n-ième
  const m = sc.querySelector('.me'); if (!m) return;
  for (let i = mdPoses(sc); i < Math.min(n, MD_CH.length); i++) { m.insertAdjacentHTML('beforeend', mdCh(i)); const c = m.lastElementChild; finTxt(c); quandVu(c, !sc.classList.contains('fx')); if (!i) filmOn(sc); }
}
function filmOn(sc) { // le film attend d'être regardé, et s'arrête dès qu'on passe à la suite
  const z = sc.querySelector('.md'); if (!z) return; if (!window.IntersectionObserver) return mdJoue();
  new IntersectionObserver(E => E.forEach(e => { if (!z.isConnected) return; if (e.isIntersecting) mdJoue(); else { mdStop(); MD.n = 0; } }), { threshold: .6 }).observe(z);
}
function modeOn(sc) {
  const h = sc.querySelector('.scroll'), m = sc.querySelector('.me'), d = S.mode; mdStop(); MD.n = 0;
  if (d) { S.mode = 0; m.style.animation = 'none'; h.scrollTop = m.offsetTop; } // ouvert depuis un autre écran : la feuille est déjà en place
  const suite = () => { if (!m.isConnected || mdPoses(sc) >= MD_CH.length) return; modePose(sc, mdPoses(sc) + 1); auRepos(suite); };
  filmOn(sc); timers.push(setTimeout(() => auRepos(suite), d ? 450 : 1000)); h.addEventListener('scroll', () => modePose(sc, 2), { once: true, passive: true });
}
function modeVa() { // la feuille s'ouvre, ou se referme
  modePose(scr(), 2);
  const h = scr().querySelector('.scroll'), y = scr().querySelector('.me').offsetTop, vers = top => h.scrollTo({ top, behavior: RM() ? 'auto' : 'smooth' });
  if (h.scrollTop < y - 40) { marche(); return vers(y); }
  return S.stack.length ? back() : vers(0);
}
const mdInstall = () => sheet(`<h3>Installer C-Plié</h3><p>Ensuite, tu fais ta capture, « Partager », C-Plié. C'est tout.</p><ol class="nu" style="margin-top:22px">${[['Touche ⋮', 'En haut à droite de Chrome'], ['Ajouter à l\'écran d\'accueil', 'Dans le menu qui s\'ouvre'], ['Installer', 'Puis confirme']].map(([t, p]) => `<li><div><b>${t}</b><small>${p}</small></div></li>`).join('')}</ol><button class="btn" data-act="close" style="margin-top:26px">J'ai compris</button>`);
