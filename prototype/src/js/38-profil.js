/* ---------- Profil ---------- */
const meCard = () => ME ? `<button class="cpt" data-act="me"><span class="av">${esc((ME.name || ME.email).slice(0, 1).toUpperCase())}</span><span><b>${esc(ME.name || 'Mon compte')}</b><small>${esc(ME.email)}</small></span>${I('chevron-right', 22, 'currentColor', 1.8)}</button>`
  : GID ? `<button class="cpt" data-act="auth"><span class="av n">${I('user-round', 28, 'currentColor', 1.8)}</span><span><b>Créer mon compte</b><small>Connexion avec Google</small></span>${I('chevron-right', 22, 'currentColor', 1.8)}</button>` : '';
const premFin = () => +ls.get('cplie-fin') || 0; // l'année payée : son dernier jour, donné par le moteur (0 : abonnement au mois)
const premCard = () => S.premium ? `<div class="pr on metal">${reflet}<div><b>Premium actif</b>${premFin() ? `<small>Payé jusqu'au ${new Date(premFin()).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}. Il s'arrête tout seul, tu n'as rien à faire.</small>` : `<small>Tes solutions, tes lettres et tes relances. ${ofEur(OF.m.prix)}/mois, sans engagement.</small><button class="lk" data-act="unsub">Gérer ou arrêter</button>`}</div><i data-penche>${ob('premium', 96)}</i></div>`
  : `<button class="pr metal" data-act="paywall" data-from="profil">${reflet}<span><b>C-Plié Premium</b><small>Tes solutions, prêtes à envoyer. ${ofAnOk('m') ? `Dès ${ofEur(Math.round(OF.m.an / 12))} par mois, à l'année.` : `${ofEur(OF.m.prix)}/mois.`}</small><span class="lk">Découvrir</span></span><i data-penche>${ob('premium', 104)}</i></button>`;
const verDate = () => { const d = new Date(document.lastModified); return `Version du ${fmtS(d)} à ${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, '0')}`; }; // la date de mise en ligne, donnée par le serveur avec la page
V.profil = () => {
  const n = dosAll().length, keep = docPref() === '1';
  const row = (ic, t, s, end, at) => `<${at ? 'button' : 'div'} class="rg" ${at || ''}>${I(ic, 25, 'currentColor', 1.7)}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span>${end}</${at ? 'button' : 'div'}>`, go = I('chevron-right', 20, 'currentColor', 2);
  return `
<section class="screen acc-prof">
  <div class="scroll tabpad">
    <header class="ho"><h1>Profil</h1><button class="ib" data-dosact="bell" aria-label="Rappels">${I('bell', 25, 'currentColor', 1.8)}</button></header>
    <div class="pad">
      ${meCard()}
      ${premCard()}
      ${ME && ME.admin ? `<div class="rgs"><a class="rg" href="/tableau">${I('chart-no-axes-column', 25, 'currentColor', 1.7)}<span><b>Mon tableau</b><small>Visites et ventes</small></span>${go}</a></div>` : ''}
      <div class="se"><h2>Aide et réglages</h2></div>
      <div class="rgs">
        ${row('book-open', 'Mode d\'emploi', 'Courrier, e-mail, PDF, SMS', go, 'data-act="mode"')}
        ${row('bell-ring', 'Me prévenir', 'Dans l\'appli, 7 jours avant', sw(S.reminders, 'data-act="remind"', 'Me prévenir'))}
        ${row('file-image', 'Garder mes courriers', 'Sur ce téléphone seulement', sw(keep, 'data-dosact="keepsw"', 'Garder mes courriers'))}
        ${row('a-large-small', 'Grand texte', 'Plus facile à lire', sw(S.big, 'data-act="big"', 'Grand texte'))}
        ${row('sun-moon', 'Apparence', { auto: 'Comme le téléphone', light: 'Clair', dark: 'Sombre' }[S.theme], go, 'data-act="themes"')}
        ${INSTALL ? row('smartphone', 'Installer C-Plié', 'Une icône sur ton écran d\'accueil', go, 'data-act="install"') : ''}
      </div>
      <div class="se"><h2>Mes données</h2></div>
      <div class="rgs">
        ${n ? row('trash-2', 'Effacer mes courriers', `${n} courrier${n > 1 ? 's' : ''}, sur ce téléphone`, go, 'data-dosact="clearask"') : row('shield-check', 'Rien de gardé pour l\'instant', 'Tes courriers resteront sur ce téléphone', '')}
        <a class="rg" href="confidentialite">${I('lock', 25, 'currentColor', 1.7)}<span><b>Confidentialité</b></span>${go}</a>
        <a class="rg" href="conditions">${I('file-text', 25, 'currentColor', 1.7)}<span><b>Conditions</b></span>${go}</a>
      </div>
      <p class="leg">C-Plié est une appli indépendante, non affiliée à la CAF, l'ANTAI, l'Assurance Maladie, la DGFiP ou France Travail.</p>
      <button class="leg ver" data-act="majver">${verDate()} · <u>Vérifier</u></button>
    </div>
  </div>
  ${tabbar('profil')}
</section>`;
};
const themeSheet = () => sheet(`<h3>Apparence</h3><div class="tp3" role="radiogroup" aria-label="Apparence">${[['auto', 'Auto', 'tpa'], ['light', 'Clair', 'tpl'], ['dark', 'Sombre', 'tpd']].map(([k, t, c]) => `<button class="tp ${S.theme === k ? 'on' : ''}" role="radio" aria-checked="${S.theme === k}" data-act="theme" data-v="${k}"><i class="tp-s ${c}"><u></u><u></u><u></u><u></u></i><b>${t}</b><i class="tp-k">${I('check', 14, '#fff', 3.4)}</i></button>`).join('')}</div><p class="small">Auto suit le réglage de ton téléphone.</p>`);
