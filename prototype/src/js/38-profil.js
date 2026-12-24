/* ---------- Profil ---------- */
const meCard = () => ME ? `<button class="cpt" data-act="me"><span class="av">${esc((ME.name || ME.email).slice(0, 1).toUpperCase())}</span><span><b>${esc(ME.name || 'Mon compte')}</b><small>${esc(ME.email)}</small></span>${I('chevron-right', 22, 'currentColor', 1.8)}</button>`
  : GID ? `<button class="cpt" data-act="auth"><span class="av n">${I('user-round', 28, 'currentColor', 1.8)}</span><span><b>Créer mon compte</b><small>Connexion avec Google</small></span>${I('chevron-right', 22, 'currentColor', 1.8)}</button>` : '';
const premCard = () => S.premium ? `<div class="pr on"><div><b>Premium actif</b><small>Solutions, lettres et rappels pour tous tes courriers. 4,99&nbsp;€/mois, sans engagement.</small><button class="lk" data-act="unsub">Gérer ou arrêter Premium</button></div>${ob('couronne', 96)}</div>`
  : `<button class="pr" data-act="paywall" data-from="profil"><span><b>C-Plié Premium</b><small>Toutes tes solutions, prêtes à envoyer. 4,99&nbsp;€/mois.</small><span class="lk">Découvrir</span></span>${ob('diamant', 104)}</button>`;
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
      <div class="se"><h2>Réglages</h2></div>
      <div class="rgs">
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
        ${row('play', 'Revoir la présentation', '', go, 'data-act="restart"')}
      </div>
      <p class="leg">C-Plié est une appli indépendante, non affiliée à la CAF, l'ANTAI, l'Assurance Maladie, la DGFiP ou France Travail.</p>
    </div>
  </div>
  ${tabbar('profil')}
</section>`;
};
const themeSheet = () => sheet(`<h3>Apparence</h3><div class="sh-l" role="radiogroup" aria-label="Apparence">${[['auto', 'smartphone', 'Comme le téléphone'], ['light', 'sun', 'Clair'], ['dark', 'moon', 'Sombre']].map(([k, ic, t]) => `<button class="so" role="radio" aria-checked="${S.theme === k}" data-act="theme" data-v="${k}"><span class="so-i">${I(ic, 22, 'currentColor', 1.8)}</span><span><b>${t}</b></span><i class="rdo ${S.theme === k ? 'on' : ''}"></i></button>`).join('')}</div>`);
