/* ---------- Mode d'emploi ----------
   Une feuille qui monte par-dessus la page de bienvenue. Elle reprend la promesse du haut, un chapitre par mot :
   une photo suffit, je vérifie, je t'explique, je prépare ta réponse, et je te suis.
   Tout ce qui est dit ici doit être vrai dans l'appli : si une façon de scanner change, changer aussi mdPas et mdFilm. */
const MD = { s: 'courrier', v: null, l: 0, t: [], n: 0 }; // courrier | mail | pdf | sms ; v : façon choisie à la main ; l : langue montrée ; n : tours du film
const MD_S = [['courrier', 'Courrier'], ['mail', 'E-mail'], ['pdf', 'PDF'], ['sms', 'SMS']];
/* Envoyer un e-mail ou un SMS à C-Plié par « Partager » : seulement dans Chrome sur Android, une fois l'appli installée. Partout ailleurs : une capture d'écran. */
const CHROME_A = (u => /Android/.test(u) && /Chrome\/\d/.test(u) && !/; wv\)|SamsungBrowser|OPR\/|EdgA|FBAN|FB_IAB|Instagram|Snapchat|musical_ly|Bytedance/i.test(u))(navigator.userAgent);
const enAppli = () => MD.ok || matchMedia('(display-mode: standalone)').matches; // MD.ok : elle vient d'être installée
const mdVia = () => /mail|sms/.test(MD.s) ? MD.v || (CHROME_A ? 'partage' : 'capture') : '';

/* Les trois étapes écrites sous le petit téléphone */
function mdPas() {
  const s = MD.s, sms = s === 'sms';
  if (s === 'courrier') return ['Touche <b>Scanner</b> et cadre la page.', 'Prends <b>une photo par page</b>.', 'Touche <b>Analyser</b>. C\'est lu.'];
  if (s === 'pdf') return ['Touche <b>Scanner</b>, puis <b>Importer</b>.', 'Choisis <b>Un PDF</b>, puis ton fichier.', 'Touche <b>Analyser</b>. C\'est lu.'];
  if (mdVia() === 'capture') return [`Fais une <b>capture d'écran</b> ${sms ? 'du SMS' : 'de l\'e-mail'}.`, 'Touche <b>Scanner</b>, puis <b>Importer</b>.', 'Choisis ta capture, puis <b>Analyser</b>.'];
  const prend = sms ? 'Appuie longtemps sur <b>le SMS</b>.' : 'Appuie longtemps sur le texte, puis <b>Tout sélectionner</b>.';
  return enAppli() ? [prend, 'Touche <b>Partager</b>.', 'Choisis <b>C-Plié</b>, puis <b>Analyser</b>.'] : ['<b>Installe C-Plié</b>,<br>une seule fois.', prend, 'Touche <b>Partager</b>, puis <b>C-Plié</b>.'];
}
const mdListe = () => `<ol class="md-l">${mdPas().map((t, i) => `<li><button data-act="mdpas" data-i="${i}"><i>${i + 1}</i><span>${t}</span></button>${!i && mdVia() === 'partage' && !enAppli() ? `<button class="md-in" data-act="${INSTALL ? 'install' : 'mdinst'}">Installer</button>` : ''}</li>`).join('')}</ol>`;
const mdNote = () => { const v = mdVia(), s = MD.s, autre = (t, l, x) => `<p class="md-n">${t} <button class="lk" data-act="mdvia" data-v="${x}">${l}</button></p>`;
  return v === 'partage' && !enAppli() ? autre('Sans l\'installer ?', 'Fais une capture', 'capture') : v === 'capture' && CHROME_A ? autre('Plus rapide ?', 'Passe par « Partager »', 'partage')
    : v ? '<p class="md-n">Trop long ? Fais plusieurs captures, dans l\'ordre.</p>' : `<p class="md-n">${s === 'pdf' ? 'Tes factures en ligne aussi : télécharge-les, puis importe-les.' : `Jusqu'à ${PG_MAX()} pages, et ${LOT_MAX} courriers d'un coup.`}</p>`; };

/* Le petit téléphone : chaque écran est une couche, le film (mdFilm) les montre l'une après l'autre */
function mdEcran() {
  const s = MD.s, v = mdVia(), sms = s === 'sms', ligne = n => '<i></i>'.repeat(n);
  const page = `<div class="md-g ${v === 'capture' ? 'cp' : ''}">${s === 'courrier' ? `<b>Lumio Télécom</b><small>Mme Inès Moreau</small><em>Objet : votre facture</em>` : s === 'pdf' ? '<b>facture.pdf</b><small>Lumio Télécom</small><em>À payer</em>' : sms ? '<b>06 39 98 12 34</b><em>Votre colis est bloqué.</em>' : '<b>Lumio Télécom</b><em>Votre forfait augmente</em>'}<u></u>${ligne(3)}<mark></mark>${ligne(s === 'courrier' ? 3 : 2)}</div>`;
  const choix = `<div class="md-i"><strong>Ajouter un courrier</strong>${[['images', 'Des photos'], ['file-text', 'Un PDF'], ['layers', 'Plusieurs courriers']].map(([i, t]) => `<b>${I(i, 13, 'currentColor', 2)}${t}</b>`).join('')}</div>`;
  const msg = sms ? `<div class="md-a sms"><header>${I('chevron-left', 12, 'currentColor', 2.4)}<i>${I('user-round', 11, '#fff', 2.2)}</i>06 39 98 12 34</header><p class="md-x">Votre colis est bloqué. Réglez 1,95 € avant ce soir : colis-suivi.example</p></div>`
    : `<div class="md-a"><header>${I('chevron-left', 12, 'currentColor', 2.4)}Boîte de réception</header><h4>Votre forfait augmente</h4><p class="md-w"><i>L</i>Lumio Télécom</p><p class="md-x">Bonjour,<br>votre forfait passe à 24,99 € par mois.${ligne(4)}</p></div>`;
  const outils = `<div class="md-o ${sms ? 'v' : ''}">${(sms ? ['Copier', 'Partager', 'Supprimer'] : ['Partager', 'Tout sélectionner']).map(t => `<b>${t}</b>`).join('')}</div>`;
  const partage = `<div class="md-p"><strong>Partager avec</strong><div><span class="md-k"><img src="assets/favicon.svg" width="36" height="36" alt=""><b>C-Plié</b></span>${['message-circle', 'mail', 'copy'].map(i => `<span>${I(i, 16, 'currentColor', 1.9)}</span>`).join('')}</div></div>`;
  const bureau = `<div class="md-m">${'<i></i>'.repeat(5)}<span><img src="assets/favicon.svg" width="38" height="38" alt=""><b>C-Plié</b></span>${'<i></i>'.repeat(6)}</div>`;
  return `${v ? msg : ''}${v === 'partage' ? outils + partage : ''}${v === 'partage' && !enAppli() ? bureau : ''}
    <div class="md-c">${page}<span class="md-q"><i></i><i></i><i></i><i></i></span><footer><span class="md-r"><i>${I('images', 14, '#fff', 2)}</i>Importer</span><span class="md-s"></span><span class="md-z"><i>${I('arrow-right', 14, 'currentColor', 2.4)}<b>1</b></i>Analyser</span></footer></div>
    ${v !== 'partage' && s !== 'courrier' ? choix : ''}<span class="md-f"></span>${sms ? `<span class="md-v non"><i>${I('x', 13, '#fff', 3.4)}</i>Arnaque probable</span>` : `<span class="md-v"><i>${I('check', 13, '#0B0820', 3.4)}</i>C'est lu</span>`}<span class="md-h"><b>10:24</b><i></i></span><span class="md-d"><i></i></span>`;
}
/* Le film : [attente en ms, couches à montrer (« - » : à cacher), étape allumée, où va le doigt, il touche] */
function mdFilm() {
  const s = MD.s, v = mdVia(), envoie = [[1000, '', 2, '.md-z i'], [620, '', 2, '', 1], [120, 'm-bea'], [1150, 'm-fin']];
  if (s === 'courrier') return [[0, 'm-cam', 0], [250, 'm-pg'], [750, 'm-net'], [800, '', 1, '.md-s'], [620, 'm-fla', 1, '', 1], [220, 'm-n1'], ...envoie];
  if (s === 'pdf') return [[0, 'm-cam', 0], [500, '', 0, '.md-r i'], [620, 'm-imp', 0, '', 1], [1000, '', 1, '.md-i b:nth-of-type(2)'], [620, 'm-c2', 1, '', 1], [420, '-m-imp m-pg m-net m-n1'], ...envoie];
  if (v === 'capture') return [[0, '', 0], [1000, 'm-fla m-cap'], [1350, 'm-cam', 1], [250, '', 1, '.md-r i'], [620, 'm-imp', 1, '', 1], [1000, '', 2, '.md-i b:nth-of-type(1)'], [620, 'm-c1', 2, '', 1], [420, '-m-imp m-pg m-net m-n1'], ...envoie];
  const d = enAppli() ? 0 : 1, sms = s === 'sms';
  return [...(d ? [[0, 'm-hom', 0], [600, 'm-ico'], [1700, '-m-hom', 1]] : [[0, '', 0]]), [300, '', d, '.md-x'], [650, 'm-se1', d, '', 2],
    ...(sms ? [] : [[950, '', d, '.md-o b:nth-of-type(2)'], [620, 'm-se2', d, '', 1]]), [1000, '', d + 1, `.md-o b:nth-of-type(${sms ? 2 : 1})`], [620, 'm-par', d + 1, '', 1], [1000, '', 2, '.md-k img'], [620, 'm-tk', 2, '', 1], [350, 'm-cam m-pg m-net m-n1'], ...envoie];
}
function mdStop() { MD.t.forEach(clearTimeout); MD.t = []; }
function mdEtape(k) { document.querySelectorAll('.md-l li').forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('ok', i < k); }); }
function mdDoigt(z, sel) { // le doigt glisse jusqu'au milieu de ce qu'il va toucher
  const e = z.querySelector(sel), E = z.querySelector('.md-e'); if (!e) return; let x = e.offsetWidth / 2, y = e.offsetHeight / 2;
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
  z.className = 'md raz'; z.querySelector('.md-d').classList.remove('la', 'tap', 'long'); F.slice(0, k0 + 1).forEach(([a, c, k, sel]) => fait([a, c, k, sel])); void z.offsetWidth; z.classList.remove('raz');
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

/* Les pièges d'un faux message : ce que l'appli cherche dans un courrier, un e-mail ou un SMS */
const mdPiege = () => `<div class="aq" data-vu><small>Exemple fictif</small>
  <p class="aq-m">Votre colis est bloqué. <mark>Réglez 1,95 €</mark> <mark>avant ce soir</mark>&nbsp;: <mark>colis-suivi.example</mark><i></i></p>
  <ul>${['On te demande de payer', 'On te presse', 'Le lien est bizarre'].map(t => `<li><i>${I('x', 12, 'currentColor', 3.4)}</i>${t}</li>`).join('')}</ul>
  <div class="aq-v">${ob('bouclier', 72)}<p><b>Arnaque probable</b>Ne paie pas, ne&nbsp;touche&nbsp;pas au lien.</p></div></div>`;
const MD_C = ['Les calculs', 'Les délais', 'Les frais en trop', 'Les menaces', 'Les dates', 'Les vieilles dettes'];

/* La même phrase, dans la langue de la personne */
const MD_L = [['fr', 'La Caf te réclame 487,32 €. Tu peux contester.'], ['ar', 'تطالبك Caf بمبلغ 487,32 €. يمكنك الاعتراض.'], ['en', 'The Caf is asking you for €487.32. You can contest it.'], ['pt', 'A Caf pede-te 487,32 €. Podes contestar.'], ['tr', 'Caf senden 487,32 € istiyor. İtiraz edebilirsin.']];
const mdPhrase = () => { const [l, t] = MD_L[MD.l]; return `<p class="cr-t" lang="${l}" dir="${l === 'ar' ? 'rtl' : 'ltr'}">${mots(t)}</p>`; };
const mdNom = l => (LANGS.find(x => x[0] === l) || [])[1] || l;
const mdClair = () => `<div class="cr"><p class="cr-a">« Vous avez perçu à tort la somme de 487,32 € au titre de l'aide au logement. »</p>
  <div class="cr-b"><div data-cr>${mdPhrase()}</div><button class="ib plein" data-act="mddit" aria-label="Écouter">${I('volume-2', 21, 'currentColor', 2)}</button></div>
  <div class="cr-l" role="radiogroup" aria-label="Langue">${MD_L.map(([l], i) => `<button role="radio" aria-checked="${i === MD.l}" data-act="mdlang" data-i="${i}">${mdNom(l)}</button>`).join('')}<span>+ ${LANGS.length - MD_L.length} autres</span></div></div>`;

/* La réponse qui s'écrit */
const mdLettre = () => `<div class="rp" data-vu><span class="rp-l" aria-hidden="true"><small>Inès Moreau<br>12 rue des Tanneurs<br>69001 Lyon</small><small class="d">Caf</small><b>Objet : contestation de la dette</b><span>Madame, Monsieur,</span>${'<i></i>'.repeat(6)}<em>Inès Moreau</em></span>
  <ul>${['Écrite à ton nom', 'Lettre, e-mail ou PDF', 'Tu relis, tu envoies'].map(t => `<li>${I('check', 18, 'currentColor', 2.8)}${t}</li>`).join('')}</ul></div>`;

const mdTitre = (n, a, b) => `<h2 class="me-t"><span>${n}</span><b>${a} <em>${b}</em></b></h2>`;
const mdLigne = (o, t, p) => `<li>${ob(o, 56)}<p><b>${t}</b>${p}</p></li>`;
/* Les chapitres, dans l'ordre */
const MD_CH = [
  () => `${mdTitre(1, 'Une photo', 'suffit.')}<p class="me-p">Courrier, e-mail, PDF ou SMS : je lis tout.</p>
    <div class="sg sg4" role="tablist" style="--i:${MD_S.findIndex(x => x[0] === MD.s)}"><i></i>${MD_S.map(([v, t]) => `<button role="tab" aria-selected="${MD.s === v}" data-act="mdsrc" data-v="${v}">${t}</button>`).join('')}</div>
    <div class="md ${mdFilm()[0][1]}" aria-hidden="true">${reflet}<div class="md-t"><div class="md-e">${mdEcran()}</div></div></div>
    <div class="md-b">${mdListe()}${mdNote()}</div>`,
  () => `${mdTitre(2, 'Je', 'vérifie.')}<p class="me-p">Une arnaque, une erreur ? Je cherche ce qui cloche.</p>
    ${mdPiege()}
    <p class="me-s">Je regarde aussi</p><ul class="me-k" data-vu>${MD_C.map((t, i) => `<li style="--k:${i}">${I('check', 15, 'currentColor', 3)}${t}</li>`).join('')}</ul>`,
  () => `${mdTitre(3, 'Je', 't\'explique.')}<p class="me-p">En mots simples, dans ta langue.</p>
    ${mdClair()}`,
  () => `${mdTitre(4, 'Je prépare', 'ta réponse.')}<p class="me-p">Quelques questions, et elle est écrite.</p>
    ${mdLettre()}`,
  () => `${mdTitre(5, 'Et je', 'te suis.')}<p class="me-p">Jusqu'à ce que ce soit plié.</p>
    <div class="me-v" data-vu><ol class="sv fin" aria-label="Le suivi d'un courrier">${['Lu', 'Réponse', 'Envoi', 'Plié'].map((t, k) => `<li class="ok ${k === 3 ? 'la' : ''}" style="--k:${k}"><i></i>${t}</li>`).join('')}</ol>
    <ul class="me-u">${mdLigne('calendrier', 'Une date approche ?', 'Je te préviens dans l\'appli.')}${mdLigne('sablier', 'Pas de réponse ?', 'J\'écris la relance.')}${mdLigne('dossier', 'Une suite arrive ?', 'Je la range dans la bonne affaire.')}</ul></div>`,
  () => `<p class="me-s">Bon à savoir</p>
    <div class="bl dts me-q">
      ${pli('C\'est gratuit ?', '', '<p class="tx">L\'analyse, oui. La solution et la lettre coûtent 1,99 € par courrier, ou 4,99 € par mois pour tous tes courriers.</p>')}
      ${pli('Qui lit mon courrier ?', '', '<p class="tx">Une intelligence artificielle, qui peut le garder 30 jours au plus. C-Plié ne l\'enregistre pas sur ses serveurs. <a href="confidentialite">Tes données, en clair</a></p>')}
      ${pli('Et si C-Plié se trompe ?', '', '<p class="tx">Ça peut arriver : relis toujours avant d\'envoyer. Pour une situation grave, appelle aussi le 3039. C\'est gratuit : on t\'oriente vers un point-justice, près de chez toi.</p>')}
      ${pli('C\'est une appli de l\'État ?', '', '<p class="tx">Non. C-Plié est indépendant et n\'est affilié à aucun organisme.</p>')}
    </div>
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
const mdInstall = () => sheet(`<h3>Installer C-Plié</h3><p>Tu le retrouves ensuite dans le menu « Partager » de tes autres applis.</p><ol class="nu" style="margin-top:22px">${[['Touche ⋮', 'En haut à droite de Chrome'], ['Ajouter à l\'écran d\'accueil', 'Dans le menu qui s\'ouvre'], ['Installer', 'Puis confirme']].map(([t, p]) => `<li><div><b>${t}</b><small>${p}</small></div></li>`).join('')}</ol><button class="btn" data-act="close" style="margin-top:26px">J'ai compris</button>`);
