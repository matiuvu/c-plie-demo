/* C-Plié IA — prototype interactif. Données fictives de démonstration. */
const ICONS = __ICONS__;
const I = (n, s = 20, c = 'currentColor', w = 2) =>
  `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${(ICONS[n] || '').replace(/\s*\/>/g, '/>')}</svg>`;

/* ---------- Données de démonstration (fictives) ---------- */
const TODAY = new Date(2026, 11, 5); // 5 déc. 2026
const DOCS = {
  caf: {
    id: 'caf', org: 'CAF', kind: 'caf', title: 'Trop-perçu d\'aide au logement', short: 'Trop-perçu d\'APL', received: '2 déc. 2026',
    sens: 'payer', amount: 487.32, deadline: new Date(2027, 1, 2), status: 'action',
    headline: 'La CAF te réclame', summary: 'Elle pense t\'avoir versé trop d\'aide au logement (APL) entre juillet et septembre. <b>Ce n\'est pas une amende.</b> Si tu ne fais rien, elle se remboursera sur tes prochaines aides.',
    quote: '« Il sera procédé au recouvrement de l\'indu par retenues sur vos prestations à venir. »'
  },
  amende: {
    id: 'amende', org: 'ANTAI', kind: 'amende', title: 'Excès de vitesse de moins de 20 km/h', short: 'Excès de vitesse (radar)',
    radar: { route: 'D 1083', commune: 'Villars-les-Dombes (Ain)', sens: 'Lyon → Bourg-en-Bresse', quand: '28 nov. 2026 à 17 h 42', mesuree: 92, retenue: 87, limite: 80, exact: false, query: 'D1083 Villars-les-Dombes' }, received: '3 déc. 2026',
    sens: 'payer', amount: 45, deadline: new Date(2027, 0, 2), status: 'action',
    headline: 'Ton amende coûte', summary: 'Contravention de 3e classe, hors agglomération. <b>Plus tu paies tôt, moins tu paies.</b> Le prix monte à deux dates précises.',
    tiers: [
      { label: 'Minorée', amount: 45, until: new Date(2027, 0, 2), note: 'si tu paies en ligne avant le 2 janv. 2027' },
      { label: 'Forfaitaire', amount: 68, until: new Date(2027, 1, 1), note: 'du 3 janv. au 1er févr. 2027' },
      { label: 'Majorée', amount: 180, until: null, note: 'après le 1er févr. 2027' }
    ]
  },
  recouv: {
    id: 'recouv', org: 'Arvel', kind: 'recouv', title: 'Mise en demeure · facture internet', short: 'Mise en demeure (dette)', received: '4 déc. 2026',
    sens: 'payer', amount: 261.40, due: 192.40, sure: 179.80, fees: 69, penal: 12.60, deadline: new Date(2027, 1, 2), status: 'action', creditor: 'Lumio Télécom', dossier: 'ARV-2026-118734'
  },
  impots: {
    id: 'impots', org: 'Impôts', kind: 'impots', title: 'Avis d\'impôt 2026', short: 'Avis d\'impôt 2026', received: '18 nov. 2026',
    sens: 'recevoir', amount: 214, deadline: null, status: 'info'
  }
};
const EVENTS = [
  { date: new Date(2027, 0, 2), doc: 'amende', label: 'Payer l\'amende au tarif minoré', amount: '45 €' },
  { date: new Date(2027, 1, 1), doc: 'amende', label: 'Dernier jour avant majoration', amount: '68 €' },
  { date: new Date(2027, 1, 2), doc: 'caf', label: 'Répondre à la CAF', amount: '487,32 €' }
];

/* ---------- Utilitaires ---------- */
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_L = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const fmtD = d => `${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
const fmtE = n => n.toLocaleString('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
const daysLeft = d => Math.round((d - TODAY) / 86400000);
const urg = n => n <= 14 ? { t: 'Urgent', bg: '#FFE4EA', fg: '#C21740' } : n <= 45 ? { t: 'Bientôt', bg: '#FFF1D6', fg: '#9A5B00' } : { t: 'Pas urgent', bg: '#EFEAFF', fg: '#5122EE' };

const S = {
  screen: 'bienvenue', stack: [], doc: 'caf', scanDoc: 'caf', sol: 1, months: 6, reminders: true,
  calY: 2026, calM: 11, selDay: null, big: false, sent: {}, highlight: false, fileName: null,
  refs: { ref: '' }, prof: { nom: 'Inès Moreau', adr: '12 rue des Tanneurs, 69001 Lyon' }, ov: {}, att: {}, pages: []
};
/* Profil + infos lues sur le courrier (démo). src : 'courrier' | 'profil' | null (illisible) */
const REFS = [
  { k: 'nom', l: 'Nom', v: 'Inès Moreau', src: 'profil' },
  { k: 'adr', l: 'Ton adresse', v: '12 rue des Tanneurs, 69001 Lyon', src: 'profil' },
  { k: 'alloc', l: 'N° allocataire', v: '1234567 X', src: 'courrier' },
  { k: 'ref', l: 'Référence du courrier', v: null, src: null, hint: 'Illisible sur ta photo. Elle est en haut à droite du courrier.' },
  { k: 'dest', l: 'Destinataire', v: 'Caf', src: 'courrier' }
];
const refVal = k => k === 'ref' ? S.refs.ref.trim() : REFS.find(r => r.k === k).v;
const REFS_R = [
  { k: 'nom', l: 'Nom', v: 'Inès Moreau', src: 'profil' },
  { k: 'adr', l: 'Ton adresse', v: '12 rue des Tanneurs, 69001 Lyon', src: 'profil' },
  { k: 'dos', l: 'Réf. dossier', v: 'ARV-2026-118734', src: 'courrier' },
  { k: 'cre', l: 'Créancier', v: 'Lumio Télécom', src: 'courrier' },
  { k: 'dest', l: 'Destinataire', v: 'Arvel Recouvrement', src: 'courrier' }
];
const NEEDS = {
  'caf2': [{ k: 'rev', t: 'Justificatifs de revenus', w: 'Juillet à septembre 2026', h: 'Tes bulletins de salaire de ces 3 mois, ou ton attestation France Travail. Tu les trouves dans ton espace salarié ou tes e-mails.' }],
  'caf3': [{ k: 'res', t: 'Justificatifs de ressources', w: 'Les 3 derniers mois', h: 'Bulletins de salaire récents, ou attestation France Travail.' }, { k: 'chg', t: 'Justificatifs de charges', w: 'Loyer, énergie, crédits', h: 'Quittance de loyer, dernière facture d\'électricité, échéancier de crédit.' }],
  'recouv1': [{ k: 'resil', t: 'Preuve de résiliation', w: 'Lumio Télécom', h: 'Dans ton espace client Lumio, rubrique documents, ou dans tes e-mails : cherche « résiliation ».' }]
};
const needs = () => NEEDS[S.doc + S.sol] || [];
const attOf = k => S.att[S.doc + S.sol + k] || [];
const attMissing = () => needs().filter(n => !attOf(n.k).length);
function attCard() {
  const N = needs(); if (!N.length) return '';
  const ok = N.length - attMissing().length;
  return `<div class="att card">
    <div class="refs-h"><b>${I('paperclip', 17, '#1B1340', 2.2)}Pièces jointes</b><span class="pill ${ok === N.length ? 'green' : 'amber'}">${ok}/${N.length} ajoutée${N.length > 1 ? 's' : ''}</span></div>
    <p class="att-p">Ta lettre les mentionne : ajoute-les ici, je te dirai comment les joindre à l'envoi.</p>
    ${N.map(n => { const f = attOf(n.k); return `<div class="att-row ${f.length ? 'done' : ''}">
      <span class="att-i">${I(f.length ? 'check' : 'file-text', 18, f.length ? '#fff' : '#6A3DFF', 2.2)}</span>
      <div class="att-t"><b>${n.t}</b><small>${n.w}</small>
        ${f.map((x, i) => `<span class="att-f">${I('paperclip', 12, 'currentColor', 2.2)}${esc(x.name)}<button data-act="attdel" data-k="${n.k}" data-i="${i}" aria-label="Retirer ${esc(x.name)}">${I('x', 12, 'currentColor', 2.6)}</button></span>`).join('')}
        ${f.length ? '' : `<details class="att-h"><summary>Où le trouver ?</summary><p>${n.h}</p></details>`}</div>
      <button class="att-add" data-act="attpick" data-k="${n.k}">${I('plus', 15, 'currentColor', 2.6)}${f.length ? 'Autre' : 'Ajouter'}</button>
    </div>`; }).join('')}
  </div>`;
}
const refsOk = () => S.doc !== 'caf' || !!S.refs.ref.trim();
const fv = (k, d) => k === 'nom' ? S.prof.nom : k === 'adr' ? S.prof.adr : (S.ov[S.doc + k] !== undefined ? S.ov[S.doc + k] : d);
const adrLines = () => { const p = S.prof.adr.split(','); return [p[0].trim(), p.slice(1).join(',').trim()]; };

/* Badges d'organisme : nom en toutes lettres + couleur de l'organisme. Pas de logo officiel (C-Plié n'est pas affilié). */
const ORGS = { caf: ['#1F6FD1', '#0B4FA3', 'CAF'], amende: ['#2B3A67', '#141D3B', 'ANTAI'], impots: ['#3F5BD8', '#23379E', 'impots<br>.gouv'], ameli: ['#2C8BD6', '#0F5FA8', 'ameli'], recouv: ['#C2273E', '#7A1027', 'ARVEL'], loyer: ['#0E9F6E', '#046C4E', 'Loyer'], energie: ['#F59E0B', '#B45309', 'Énergie'] };
function sender(kind, size = 46) {
  const g = ORGS[kind], long = kind === 'impots';
  const fs = Math.round(size * (long ? .19 : ['amende', 'recouv', 'loyer', 'energie'].includes(kind) ? .21 : .27));
  return `<span class="sender org" role="img" aria-label="${g[2].replace('<br>', '')}" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * .3)}px;background:linear-gradient(145deg,${g[0]},${g[1]});font-size:${fs}px;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 16px -8px ${g[1]}">${g[2]}</span>`;
}
const hdr = (title, back = true, right = '') => `
  <header class="topbar">
    ${back ? `<button class="iconbtn" data-act="back" aria-label="Retour">${I('chevron-left', 22, 'currentColor', 2.2)}</button>` : '<span></span>'}
    <h2>${title}</h2>${right || '<span></span>'}
  </header>`;

/* ---------- Icônes maison C-Plié (brand/scripts/icones_cplie.py → src/ci.json) ----------
   contour : trait fin ; actif : forme pleine en dégradé violet + point menthe du logo ; blanc : sur fond violet. */
const CIX = __CI__;
let ciN = 0;
function CI(n, size = 24, mode = 'contour', w = 1.8) {
  const parts = CIX[n]; if (!parts) return I('circle', size);
  const a = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="${w}" aria-hidden="true"`;
  if (mode !== 'actif') { const c = mode === 'blanc' ? '#fff' : 'currentColor'; return `<svg class="ci" ${a}>${parts.map(p => `<path d="${p[1]}" stroke="${c}"/>`).join('')}</svg>`; }
  const g = 'cig' + (++ciN), ring = n === 'rechercher';
  const out = d => (n === 'courriers' && d.startsWith('M9 3.5')) || (n === 'trouve' && d.startsWith('M19.5')) || (n === 'scanner' && d.startsWith('M3.5')) || ring;
  return `<svg class="ci on" ${a}><defs><linearGradient id="${g}" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9C7BFF"/><stop offset="1" stop-color="#4A1BE0"/></linearGradient></defs>`
    + parts.filter(p => p[0] === 'b').map(p => `<path d="${p[1]}" fill="url(#${g})" fill-opacity="${ring ? .22 : 1}" stroke="url(#${g})"/>`).join('')
    + parts.filter(p => p[0] === 'd').map(p => `<path d="${p[1]}" stroke="${out(p[1]) ? `url(#${g})` : '#fff'}"/>`).join('')
    + (n !== 'trouve' ? '<circle cx="19.6" cy="4.6" r="2.7" fill="#3EF0B0" stroke="var(--ring,#fff)" stroke-width="1.6"/>' : '') + '</svg>';
}
const ILL = __IL__; // illustrations animées : aucun-courrier, rien-a-surveiller, tout-est-plie, trouve-pour-toi
const TABS = ['accueil', 'calendrier', null, 'historique', 'profil'];
const tabbar = active => {
  const to = TABS.indexOf(active), from = S.tabFrom != null && S.tabFrom >= 0 ? S.tabFrom : to;
  return `
  <nav class="tabbar" aria-label="Navigation principale"><span class="tb-ind" aria-hidden="true" style="--from:${from};--to:${to}"></span>
    ${[['accueil', 'accueil', 'Accueil'], ['calendrier', 'echeances', 'À faire'], null, ['historique', 'courriers', 'Papiers'], ['profil', 'profil', 'Profil']].map(t => t ? `
      <button class="tab ${active === t[0] ? 'on' : ''}" data-tab="${t[0]}" ${active === t[0] ? 'aria-current="page"' : ''}><span class="tb-i">${active === t[0] ? CI(t[1], 23, 'actif') : CI(t[1], 23)}</span><span>${t[2]}</span></button>` :
      `<button class="fab" data-go="scan" aria-label="Scanner un courrier"><span class="fab-i">${CI('scanner', 23, 'blanc', 2)}</span><span>Scanner</span></button>`).join('')}
  </nav>`;
};


/* ---------- Accueil v3 : carte qui s'incline (doigt + gyroscope), en-tête en verre au défilement, ouverture animée de l'appareil ---------- */
const V3 = { tx: 0, ty: 0, cx: 0, cy: 0, raf: 0, card: null };
const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function v3Home() {
  const sc = app.querySelector('.screen:last-child'), card = sc && sc.querySelector('[data-tilt]'), scroll = sc && sc.querySelector('.scroll'), hb = sc && sc.querySelector('.homebar'), sky = sc && sc.querySelector('.v3-sky');
  if (scroll) scroll.addEventListener('scroll', () => { const y = scroll.scrollTop; hb && hb.classList.toggle('v3-st', y > 24); if (sky) sky.style.transform = `translateY(${-y * .4}px)`; }, { passive: true });
  if (!card || RM()) return;
  V3.card = card; V3.tx = V3.ty = 0;
  card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect(); V3.tx = ((e.clientX - r.left) / r.width - .5) * 12; V3.ty = ((e.clientY - r.top) / r.height - .5) * 10; });
  ['pointerleave', 'pointerup', 'pointercancel'].forEach(k => card.addEventListener(k, () => { V3.tx = V3.ty = 0; }));
  if (!V3.raf) { const tick = () => {
      const c = V3.card; if (!c || !c.isConnected) { V3.raf = 0; return; }
      V3.cx += (V3.tx - V3.cx) * .12; V3.cy += (V3.ty - V3.cy) * .12;
      c.style.setProperty('--rx', (-V3.cy).toFixed(2) + 'deg'); c.style.setProperty('--ry', V3.cx.toFixed(2) + 'deg');
      c.style.setProperty('--mx', (50 + V3.cx * 6) + '%'); c.style.setProperty('--my', (30 + V3.cy * 6) + '%');
      V3.raf = requestAnimationFrame(tick); };
    V3.raf = requestAnimationFrame(tick); }
}
addEventListener('deviceorientation', e => { if (e.gamma == null || S.screen !== 'accueil') return; V3.tx = Math.max(-2, Math.min(2, e.gamma / 14)); V3.ty = Math.max(-1.5, Math.min(1.5, (e.beta - 45) / 20)); });
const buzz = () => { try { navigator.vibrate && navigator.vibrate(7); } catch (e) {} };
document.addEventListener('pointerdown', e => { if (e.target.closest('.tab,.fab,.ah-cta,.ah-imp,.acc .row,.dz-bell,.btn,.v8-pb,.rl-cta,.rl-lock,.cv-pay,.cv-pf-go,.send-opt,.seg3 button,.switch')) buzz(); }, { passive: true });
const hap = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
/* « C'est plié » : même écran que la fin du paiement (papier qui se plie en enveloppe, logo, C-Plié), avec le reçu de l'envoi.
   o = { gain, org, lbl, sent } ; then = suite (navigation) quand on touche « Terminé ». */
const plieOf = x => ({ gain: +x.gain || 0, org: dosOrg(x).replace(/&amp;/g, '&'), lbl: x.sens === 'recupere' ? 'À récupérer' : x.sens === 'economise' ? 'Économisé' : 'Évité' });
function shareText(t) {
  const url = location.origin + location.pathname;
  (navigator.share ? navigator.share({ title: 'C-Plié', text: t, url }) : Promise.reject({ name: 'x' })).catch(er => {
    if (er && er.name === 'AbortError') return;
    (navigator.clipboard ? navigator.clipboard.writeText(t + ' ' + url) : Promise.reject()).then(() => toast('Texte copié : colle-le où tu veux.')).catch(() => toast('Partage impossible ici.', false));
  });
}
function plieFX(o = {}, then) {
  if (document.querySelector('.cv-cel')) return then && then();
  const g = +o.gain > 0 ? Math.round(+o.gain * 100) / 100 : 0, org = esc(String(o.org || 'l\'organisme'));
  const hh = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const row = (k, v) => `<div class="cl-row"><span>${k}</span><b>${v}</b></div>`;
  const rowsHTML = (g ? `<div class="cl-row"><span>${esc(o.lbl || 'Gardés')}</span><b class="cl-g" dir="ltr">${pwEur(g)}</b></div>` : '')
    + row(o.sent ? 'Envoyée' : 'Réglé', `Aujourd'hui, ${hh}`) + row('Statut', `${I('check', 14, 'currentColor', 2.8)}Plié`);
  cvCelebrate({ sub: o.sent ? `Ta lettre est partie chez ${org}.` : `Courrier de ${org} réglé.`, rowsHTML, cta: 'Terminé', hap: 1,
    share: g ? `J'ai gardé ${fmtE(g)} dans ma poche grâce à C-Plié, l'appli qui règle tes courriers.` : '' }, then);
}
// La carte Scanner (ou le bouton Scanner du bas, ou « Scanner mon premier courrier ») s'agrandit jusqu'à devenir l'écran photo.
document.addEventListener('click', e => {
  const src = e.target.closest('.acc-home .ah-go, .acc .fab, .aw-cta'); if (!src || RM() || S.screen === 'scan') return; // même entrée partout, y compris depuis la page d'arrivée
  e.stopPropagation(); e.preventDefault();
  const from = src.closest('.ah-scan') || src.querySelector('.fab-i') || src, r = from.getBoundingClientRect(), R = app.getBoundingClientRect();
  const m = document.createElement('div'); m.className = 'v3-morph';
  const rad = getComputedStyle(from).borderRadius || '24px', box = (x, y, w, h, br) => ({ left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: br });
  Object.assign(m.style, box(r.left - R.left, r.top - R.top, r.width, r.height, rad)); app.appendChild(m);
  m.animate([box(r.left - R.left, r.top - R.top, r.width, r.height, rad), box(0, 0, R.width, R.height, '0px')], { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
  requestAnimationFrame(() => m.classList.add('on'));
  setTimeout(() => {
    S.fileName = null; resetPages(); S.stack.push(S.screen); S.screen = 'scan'; render(null);
    m.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-out', fill: 'forwards' }).onfinish = () => m.remove();
  }, 470);
}, true);

/* ---------- Illustration de la page d'accueil ---------- */
/* 4 courriers fictifs qui défilent : l'appli sert pour toute la paperasse. */
const HERO = [
  { k: 'caf', from: 'Caf', ref: 'Dossier 1234567 X', obj: 'Objet : notification de dette', p: 'Vous avez perçu à tort la somme de <mark>487,32 €</mark> au titre de l\'aide au logement (juillet à septembre 2026).', p2: 'Recours possible avant le <mark>2 février 2027</mark>.', t: [['Période', '07 – 09/2026'], ['Montant', '487,32 €']],
    clear: 'La Caf te réclame <b>487,32 €</b>', a: ['calendar-days', 'Avant le 2 févr.'], ok: '5 solutions' },
  { k: 'loyer', from: 'Ton bailleur', ref: 'Bail n° 2024-118', obj: 'Objet : révision annuelle du loyer', p: 'Votre loyer hors charges passe de 640,00 € à <mark>658,00 €</mark> à compter du 1<sup>er</sup> janvier 2027.', p2: 'Indice de référence : 3<sup>e</sup> trimestre 2026.', t: [['Ancien loyer', '640,00 €'], ['Nouveau loyer', '658,00 €']],
    clear: 'Ton loyer augmente de <b>18 €/mois</b>', a: ['file-search', 'Calcul à vérifier'], ok: 'Lettre prête' },
  { k: 'energie', from: 'Ton fournisseur d\'énergie', ref: 'Contrat 88 412 093', obj: 'Objet : facture de régularisation', p: 'Suite au relevé de votre compteur, vous restez redevable de <mark>126,40 €</mark>.', p2: 'Échéance de paiement : <mark>15 janvier 2027</mark>.', t: [['Consommation', '1 842 kWh'], ['Reste à payer', '126,40 €']],
    clear: 'Régularisation : <b>126,40 €</b>', a: ['calendar-days', 'Avant le 15 janv.'], ok: '3 solutions' },
  { k: 'impots', from: 'Impôts', ref: 'Avis 2026', obj: 'Objet : avis d\'impôt sur les revenus 2025', p: 'Montant de votre restitution : <mark>214 €</mark>.', p2: 'Le remboursement est fait sur votre compte bancaire.', t: [['Impôt dû', '0 €'], ['Restitution', '214 €']],
    clear: 'L\'État te rembourse <b>214 €</b>', a: ['check', 'Rien à faire'], ok: 'Vérifié' }
];
const heroLetter = d => `
    <div class="l-head">${sender(d.k, 22)}<div><b>${d.from}</b><span>${d.ref}</span></div></div>
    <div class="l-addr">Mme Inès MOREAU<br>12 rue des Tanneurs<br>69001 LYON</div>
    <div class="l-obj">${d.obj}</div>
    <p>${d.p}</p><p>${d.p2}</p>
    <div class="l-table">${d.t.map(r => `<span>${r[0]}</span><b>${r[1]}</b>`).join('')}</div>
    <div class="l-lines"><i></i><i></i><i style="width:62%"></i></div>`;
/* La lettre est découpée en 3 volets (pliage) : chaque volet montre son tiers du même courrier. */
const heroPaper = d => [0, 1, 2].map(i => `<div class="aw-p p${i}"><div class="aw-f"><div class="aw-c">${heroLetter(d)}</div></div><div class="aw-b"></div></div>`).join('');
const heroClear = d => `
    <div class="t-top"><span class="spark">${I('sparkles', 13, '#fff', 2.2)}</span>En clair</div>
    <div class="t-main">${d.clear}</div>
    <div class="t-row"><span>${I(d.a[0], 14, 'currentColor', 2)}${d.a[1]}</span><span class="ok">${I('check', 13, 'currentColor', 3)}${d.ok}</span></div>`;
const KINDS = ['Aides', 'Loyer', 'Énergie', 'Impôts']; // même ordre que HERO
const HERO_T = 6800; // durée d'un cycle (ms)
const heroIllu = () => `
<div class="hero-illu aw-stage s-fold" style="--cyc:${HERO_T}ms" role="img" aria-label="Exemple : un courrier est lu, expliqué en clair, puis plié. Marche pour les aides, le loyer, l'énergie, les impôts et tout le reste.">
  <div class="aw-tags" aria-hidden="true">${KINDS.map(k => `<span><i></i>${k}</span>`).join('')}<em>+ tout le reste</em></div>
  <div class="aw-scene" aria-hidden="true">
    <div class="aw-glow"></div>
    <div class="aw-move">
      <div class="aw-l">${heroPaper(HERO[0])}<div class="aw-beam"></div></div>
      <div class="aw-done"><span>${I('check', 16, '#0B0820', 3.2)}</span>C'est plié</div>
    </div>
    <div class="aw-clear">${heroClear(HERO[0])}</div>
  </div>
</div>`;
/* Moment signature : le courrier se déplie, il est lu (rayon), traduit « en clair », puis se replie : c'est plié. */
function heroCycle() {
  const sc = app.querySelector('.screen:last-child'), st = sc && sc.querySelector('.aw-stage'); if (!st) return;
  const L = st.querySelector('.aw-l'), T = st.querySelector('.aw-clear'), tags = st.querySelectorAll('.aw-tags span');
  const at = (ms, f) => timers.push(setTimeout(() => { if (st.isConnected) f(); }, ms));
  const set = (...c) => { st.className = 'hero-illu aw-stage ' + c.join(' '); };
  let i = 0;
  const play = first => {
    tags.forEach((t, j) => { t.classList.toggle('on', j === i); t.classList.toggle('past', j < i); });
    set(first ? 's-fold s-first' : 's-fold s-in');
    at(first ? 450 : 380, () => set('s-open'));
    at(1150, () => set('s-open', 's-scan'));
    at(1900, () => set('s-open', 's-scan', 's-clear'));
    at(4700, () => set('s-scan', 's-fold'));
    at(5450, () => set('s-scan', 's-fold', 's-done'));
    at(6350, () => set('s-fold', 's-done', 's-out'));
    at(HERO_T, () => {
      i = (i + 1) % HERO.length;
      L.innerHTML = heroPaper(HERO[i]) + '<div class="aw-beam"></div>'; T.innerHTML = heroClear(HERO[i]);
      play(false);
    });
  };
  play(true);
}

/* ---------- Écrans ---------- */
const V = {};
V.bienvenue = () => `
<section class="screen dark home-screen acc-wel cv-wel">
  <div class="aw-bg" aria-hidden="true"></div>
  <div class="welcome">
    <div class="logo">${logo(24)}</div><button class="wl-skip" data-act="skipwel">Passer${I('chevron-right', 15, 'currentColor', 2.4)}</button>
    <h1>Ta paperasse, <em>enfin pliée.</em></h1>
    <p class="lead">Photographie n'importe quel courrier. Je t'explique, je repère les pièges et je prépare ta réponse.</p>
  </div>
  ${heroIllu()}
  <ol class="cv-steps" aria-label="Comment ça marche">
    <li class="c1"><i>${I('camera', 13, 'currentColor', 2.4)}</i><span>Une photo</span></li>
    <li class="c2"><i>${I('sparkles', 13, 'currentColor', 2.4)}</i><span>Expliqué</span></li>
    <li class="c3"><i>${I('check', 13, 'currentColor', 3)}</i><span>Réponse prête</span></li>
  </ol>
  <div class="bottom-cta">
    <button class="btn aw-cta" data-go="scan"><span class="aw-cta-i">${I('camera', 19, '#fff', 2.2)}</span>Scanner mon premier courrier</button>
    <button class="linkbtn ondark wl-imp cv-ex" data-act="importdemo"><span class="cv-play">${I('play', 11, 'currentColor', 2.6)}</span>Voir un exemple</button>
    <div class="trust">${I('gift', 14, 'currentColor', 2.2)}Analyse gratuite · Solution prête en 1 minute</div>
  </div>
</section>`;

/* ---------- Capture (V.scan) : appareil photo en direct plein cadre, comme une appli de scan ----------
   États de la caméra (CAM_ST) : 'wait' (ouverture) · 'live' · 'ask' (autorisation pas encore donnée)
   · 'denied' (bloquée dans le navigateur) · 'busy' (prise par une autre appli) · 'none' (pas de caméra en direct ici :
   appli Claude, vieux navigateur → sélecteur du téléphone, comme avant). */
V.scan = () => `
<section class="screen cam rs rs-full ${S.pages.length ? 'has' : ''} ${camCls()} ${S.pgSel != null && S.pages[S.pgSel] ? 'viewing' : ''}">
  <div class="rs-stage" data-act="stagetap">
    <video class="rs-video" playsinline muted autoplay></video>
    <div class="rs-shade"></div>
    <img class="rs-last" alt="Dernière page ajoutée" ${S.pages.length ? `src="${S.pages[S.pages.length - 1].url}"` : ''}>
    <button class="rs-nocam" data-act="snap"><span class="rs-ic">${I('camera', 26, '#fff', 1.9)}</span><b>Prends ton courrier en photo</b><span>Une photo par page, à plat et bien éclairée.</span><em>${I('plus', 15, 'currentColor', 2.6)}Ajouter une page</em></button>
    <div class="rs-guide"><i></i><i></i><i></i><i></i><span class="scanline"></span></div>
    <div class="rs-wait" aria-live="polite"><span class="rs-wspin"><i></i></span><span class="rs-w1">Ouverture de l'appareil photo…</span><span class="rs-w2">Touche <b>Autoriser</b> pour ouvrir l'appareil photo</span></div>
    <div class="rs-perm" data-perm>${permHTML()}</div>
    <div class="rs-view" data-view>${viewHTML()}</div>
  </div>
  <header class="topbar on-dark">
    <button class="iconbtn glass" data-act="back" aria-label="Fermer">${I('x', 20, '#fff', 2.2)}</button>
    <h2>Nouveau courrier<small data-pgc>${pgCount()}</small></h2>
    <button class="iconbtn glass ${CAM && CAM.torch ? 'on' : ''}" data-act="torch" aria-label="Flash">${I(CAM && CAM.torch ? 'zap' : 'zap-off', 19, 'currentColor', 2.2)}</button>
  </header>
  <div class="rs-tip">${I('scan-line', 14, 'currentColor', 2.2)}<span>Cadre toute la page</span></div>
  <span class="rs-pgtag" data-pgtag>${pgTag()}</span>
  <div class="rs-dock">
    <div class="rs-strip" data-strip>${stripHTML()}</div>
    <div class="cam-bar rs-bar">
      <button class="rs-side" data-act="importpick" aria-label="Importer des photos ou un PDF"><span class="camside glass">${I('images', 21, '#fff', 1.9)}</span><small>Importer</small></button>
      <button class="shutter" data-act="snap" aria-label="Prendre la page en photo"><span></span></button>
      ${doneHTML()}
    </div>
  </div>
  <input type="file" accept="image/*" ${window.claude ? 'multiple' : 'capture="environment"'} data-file="cam" hidden>
  <div class="flash"></div>
</section>`;
const pgCount = () => S.pages.length ? `${S.pages.length} page${S.pages.length > 1 ? 's' : ''} prête${S.pages.length > 1 ? 's' : ''}` : 'Une photo par page';
const pgTag = () => S.pages.length ? `${I('check', 12, 'currentColor', 3)}Page ${S.pages.length} ajoutée` : '';
const stripHTML = () => S.pages.length ? S.pages.map((p, i) => `<button class="rs-th ${S.pgSel === i ? 'sel' : ''}" data-act="pgview" data-i="${i}" aria-label="Voir la page ${i + 1}" ${S.pgSel === i ? 'aria-pressed="true"' : ''}><img src="${p.url}" alt=""><span>${i + 1}</span></button>`).join('') + (S.pages.length < PG_MAX() ? `<button class="rs-add" data-act="snap" aria-label="Ajouter une page">${I('plus', 18, 'currentColor', 2.4)}</button>` : '') : '<p class="rs-empty">Plusieurs pages ? Prends-les une par une.</p>';
const doneHTML = () => `<button class="rs-side rs-done ${S.pages.length ? 'on' : ''}" data-act="scandone" aria-label="Analyser"><span class="rs-go">${I('arrow-right', 22, 'currentColor', 2.4)}${S.pages.length ? `<b>${S.pages.length}</b>` : ''}</span><small>Analyser</small></button>`;
/* Une page en grand dans le cadre : la revoir, la déplacer, la retirer ; toucher le cadre revient à l'appareil photo */
const viewHTML = () => {
  const i = S.pgSel, p = i != null && S.pages[i]; if (!p) return '';
  const n = S.pages.length;
  return `<img class="rs-vimg" src="${p.url}" alt="Page ${i + 1}">
    <div class="rs-vbar">
      <span class="rs-vn">Page ${i + 1}<small> sur ${n}</small></span>
      ${n > 1 ? `<button class="rs-vb" data-act="pgmove" data-d="-1" aria-label="Mettre la page avant" ${i ? '' : 'disabled'}>${I('chevron-left', 18, 'currentColor', 2.4)}</button><button class="rs-vb" data-act="pgmove" data-d="1" aria-label="Mettre la page après" ${i < n - 1 ? '' : 'disabled'}>${I('chevron-right', 18, 'currentColor', 2.4)}</button>` : ''}
      <button class="rs-vb rs-vdel" data-act="pgdel" data-i="${i}">${I('trash-2', 16, 'currentColor', 2.2)}<span>Retirer</span></button>
    </div>
    <button class="rs-vback" data-act="pgview">${I('camera', 16, 'currentColor', 2.2)}<span>${n < PG_MAX() ? 'Page suivante' : 'Appareil photo'}</span></button>`;
};
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const permHTML = () => {
  const st = CAM_ST, native = `<button class="rs-pnat" data-act="camnative">Utiliser l'appareil photo du téléphone</button>`;
  if (st === 'denied') return `<div class="rs-pcard">
    <span class="rs-pic">${I('camera-off', 22, 'currentColor', 2)}</span>
    <b>L'appareil photo est bloqué</b>
    <p>Débloque-le pour ce site, en 3 touches :</p>
    <ol class="rs-steps">${(IOS ? [`Touche ${I('type', 14, 'currentColor', 2.4)} <em>aA</em> à gauche de l'adresse`, 'Touche <em>Réglages du site web</em>', '<em>Appareil photo</em> : choisis <em>Autoriser</em>']
      : [`Touche ${I('sliders-horizontal', 14, 'currentColor', 2.4)} à gauche de l'adresse, puis <em>Autorisations</em> (ou <em>Réinitialiser les autorisations</em>)`, 'Mets <em>Appareil photo</em> sur <em>Autoriser</em>', 'Toujours bloqué ? Paramètres du téléphone → <em>Applications</em> → <em>Chrome</em> (et <em>C-Plié</em> si tu l\'as installée) → <em>Autorisations</em> → <em>Appareil photo</em> → <em>Autoriser</em>']).map((t, i) => `<li><i>${i + 1}</i><span>${t}</span></li>`).join('')}</ol>${CAM_ERR ? `<small class="rs-perr">Code : ${esc(CAM_ERR)}</small>` : ''}
    <button class="rs-pbtn" data-act="camretry">${I('rotate-cw', 17, 'currentColor', 2.4)}C'est fait, réessayer</button>${native}</div>`;
  if (st === 'native') return `<div class="rs-pcard rs-pnative">
    <span class="rs-pic">${I('camera', 22, 'currentColor', 2)}</span>
    <b>Touche le bouton rond</b>
    <p>L'appareil photo de ton téléphone s'ouvre. Prends la page, valide : elle arrive ici.</p>
    <button class="rs-pbtn" data-act="camnative">${I('camera', 17, 'currentColor', 2.4)}Prendre la photo</button>
    <button class="rs-pnat" data-act="camhelp">Voir la caméra directement dans l'appli</button></div>`;
  if (st === 'ask') return `<div class="rs-pcard">
    <span class="rs-pic">${I('camera', 22, 'currentColor', 2)}</span>
    <b>Autorise l'appareil photo</b>
    <p>Il sert à photographier tes courriers, ici même. Touche le bouton, puis <em>Autoriser</em>.</p>
    <button class="rs-pbtn" data-act="camretry">${I('camera', 17, 'currentColor', 2.4)}Activer l'appareil photo</button>${native}</div>`;
  if (st === 'busy') return `<div class="rs-pcard">
    <span class="rs-pic">${I('camera-off', 22, 'currentColor', 2)}</span>
    <b>L'appareil photo est occupé</b>
    <p>Une autre appli l'utilise peut-être. Ferme-la, puis réessaie.</p>
    <button class="rs-pbtn" data-act="camretry">${I('rotate-cw', 17, 'currentColor', 2.4)}Réessayer</button>${native}</div>`;
  return '';
};
function updStrip(flyFrom) {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null && !S.pages[S.pgSel]) S.pgSel = null;
  const st = sc.querySelector('[data-strip]'); st.innerHTML = stripHTML();
  const sel = st.querySelector('.rs-th.sel');
  if (sel) sel.scrollIntoView({ block: 'nearest', inline: 'center' }); else st.scrollLeft = st.scrollWidth;
  sc.querySelector('[data-pgc]').textContent = pgCount();
  sc.querySelector('.rs-done').outerHTML = doneHTML();
  sc.querySelector('[data-view]').innerHTML = viewHTML();
  sc.classList.toggle('viewing', S.pgSel != null);
  const n = S.pages.length; sc.classList.toggle('has', !!n);
  if (flyFrom === false) return; // simple changement de sélection
  const tg = sc.querySelector('[data-pgtag]'); tg.innerHTML = pgTag(); tg.classList.remove('pop'); void tg.offsetWidth; tg.classList.add('pop');
  if (n) { const im = sc.querySelector('.rs-last'); im.src = S.pages[n - 1].url; im.classList.remove('pop'); void im.offsetWidth; im.classList.add('pop'); }
}
const PG_MAX = () => Math.min(20, SAMPLE_MAX || 20);
function addPages(blobs) {
  const room = PG_MAX() - S.pages.length;
  if (blobs.length > room) toast(`${PG_MAX()} pages maximum par courrier`, false);
  blobs.slice(0, Math.max(0, room)).forEach(blob => S.pages.push({ blob, url: URL.createObjectURL(blob) }));
  S.pgSel = null; updStrip();
}
function pgView(i) { // i : page à voir en grand ; null : retour à l'appareil photo
  S.pgSel = i == null || S.pgSel === i || !S.pages[i] ? null : i;
  updStrip(false);
}
/* Perf : quand une nouvelle analyse remplace l'ancienne, on libère la mémoire des anciennes photos (plusieurs Mo chacune) */
function realFree() { const R = S.real; if (!R || R.bench || R.lot) return; R.pages.forEach(p => { if (!S.pages.includes(p) && !(S.banc || []).some(it => (it.pages || []).includes(p))) URL.revokeObjectURL(p.url); }); }
function resetPages() { S.pages.forEach(p => { if (!S.real || !S.real.pages.includes(p)) URL.revokeObjectURL(p.url); }); S.pages = []; S.pgSel = null; }

/* Appareil photo en direct. Sur Android, la 1re demande peut échouer (fenêtre d'autorisation fermée, appli mise en pause
   par la question du système) : on ne renonce jamais, on retente au toucher et au retour sur l'appli. */
let CAM = null, CAM_ST = '', CAM_P = null, CAM_PQ = null;
const camOn = () => { const l = app.querySelectorAll('.screen'), sc = l[l.length - 1]; return S.screen === 'scan' && sc && sc.classList.contains('rs') ? sc : null; }; // le dernier écran, même si l'animation d'entrée est posée par-dessus
const camCls = () => CAM_ST === 'live' ? 'live' : CAM_ST === 'none' || (!CAM_ST && window.claude) ? 'nocam' : CAM_ST === 'wait' || !CAM_ST ? 'wait' : 'perm';
function camSet(st) {
  CAM_ST = st; const sc = camOn(); if (!sc) return;
  sc.classList.remove('live', 'nocam', 'wait', 'perm'); sc.classList.add(camCls());
  if (st !== 'wait') sc.classList.remove('rs-asking');
  sc.classList.toggle('rs-native', st === 'native');
  const pm = sc.querySelector('[data-perm]'); if (pm) pm.innerHTML = permHTML();
  const tb = sc.querySelector('[data-act="torch"]'); if (tb) tb.classList.toggle('rs-notorch', st !== 'live' || !CAM || !CAM.caps.torch);
}
async function camPerm() { // 'granted' | 'prompt' | 'denied' | '' (inconnu)
  try {
    const q = CAM_PQ || (CAM_PQ = await navigator.permissions.query({ name: 'camera' }));
    if (!q.onchange) q.onchange = () => { if (q.state === 'granted' && camOn() && !CAM) camStart(); else if (q.state === 'denied' && camOn()) { camStop(); camSet('denied'); } };
    return q.state;
  } catch (e) { return ''; }
}
let CAM_ERR = '';
async function camStart(tap) {
  if (!camOn()) return;
  if (CAM) return camAttach();
  const md = navigator.mediaDevices;
  if (window.claude || !md || !md.getUserMedia || window.isSecureContext === false) return camSet('none');
  if (CAM_P) return CAM_P;
  CAM_P = (async () => {
    // Bloquée dans le navigateur : inutile de redemander (Chrome refuse sans rien afficher), sauf si on vient de toucher « réessayer »
    const ps = await camPerm();
    if (!tap && ps === 'denied') return camSet(S.camHelp ? 'denied' : 'native');
    camSet('wait'); const sc0 = camOn(); if (sc0) sc0.classList.toggle('rs-asking', ps === 'prompt');
    let stream = null, err = null;
    const tries = [{ facingMode: { ideal: 'environment' }, width: { ideal: 2560 }, height: { ideal: 1440 } }, { facingMode: { ideal: 'environment' } }, true];
    for (const video of tries) {
      try { stream = await md.getUserMedia({ audio: false, video }); break; }
      catch (e) { err = e; if (!['OverconstrainedError', 'NotReadableError', 'AbortError', 'TrackStartError', 'ConstraintNotSatisfiedError'].includes(e && e.name)) break; }
    }
    if (!stream) {
      const n = err && err.name;
      if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'TypeError') return camSet('none');
      CAM_ERR = String(n || (err && err.message) || 'inconnu').slice(0, 60);
      // Après un toucher, Chrome peut refuser sans rien afficher (fenêtre déjà fermée plusieurs fois, ou Chrome sans accès à la caméra dans Android) : on montre comment débloquer
      return camSet(S.camHelp ? 'denied' : 'native'); // l'appareil photo du téléphone prend le relais : il marche toujours
    }
    if (!camOn() || CAM) { stream.getTracks().forEach(t => t.stop()); return CAM && camOn() ? camAttach() : undefined; }
    const track = stream.getVideoTracks()[0], caps = track.getCapabilities ? track.getCapabilities() : {};
    CAM = { stream, track, caps, torch: false };
    // Mise au point et exposition continues quand le téléphone le permet (texte net sans toucher)
    const adv = {};
    if ((caps.focusMode || []).includes('continuous')) adv.focusMode = 'continuous';
    if ((caps.exposureMode || []).includes('continuous')) adv.exposureMode = 'continuous';
    if (Object.keys(adv).length) track.applyConstraints({ advanced: [adv] }).catch(() => {});
    track.addEventListener('ended', () => { if (CAM && CAM.track === track) { CAM = null; if (camOn()) camSet('busy'); } });
    return camAttach();
  })();
  try { await CAM_P; } finally { CAM_P = null; }
}
async function camAttach() {
  const sc = camOn(); if (!sc || !CAM) return;
  const v = sc.querySelector('.rs-video');
  if (v.srcObject !== CAM.stream) v.srcObject = CAM.stream;
  try { await v.play(); } catch (e) {}
  if (!v.videoWidth) await new Promise(r => { v.addEventListener('loadedmetadata', r, { once: true }); setTimeout(r, 1500); });
  if (camOn() === sc && CAM) camSet('live');
}
function camStop() { if (CAM) { CAM.stream.getTracks().forEach(t => t.stop()); CAM = null; } if (CAM_ST === 'live') CAM_ST = ''; }
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return camStop();
  if (S.screen === 'scan') camStart(CAM_ST === 'ask' || CAM_ST === 'busy'); // retour d'un réglage ou d'une autre appli : on retente
});
/* Zone du cadre de visée dans l'image de la caméra (la vidéo est affichée en « cover ») */
function camCrop(sc, v) {
  const vr = v.getBoundingClientRect(), g = sc.querySelector('.rs-guide').getBoundingClientRect();
  const k = Math.max(vr.width / v.videoWidth, vr.height / v.videoHeight), ox = (vr.width - v.videoWidth * k) / 2, oy = (vr.height - v.videoHeight * k) / 2;
  const m = .07 * Math.max(g.width, g.height); // marge : on ne coupe pas une page un peu débordante
  let x = (g.left - m - vr.left - ox) / k, y = (g.top - m - vr.top - oy) / k, w = (g.width + 2 * m) / k, h = (g.height + 2 * m) / k;
  const x2 = Math.min(v.videoWidth, x + w), y2 = Math.min(v.videoHeight, y + h); x = Math.max(0, x); y = Math.max(0, y);
  return [x, y, x2 - x, y2 - y];
}
function snap() {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null) return pgView(null); // on regardait une page : le déclencheur ramène à l'appareil photo
  if (S.pages.length >= PG_MAX()) return toast(`${PG_MAX()} pages maximum par courrier`, false);
  const v = sc.querySelector('.rs-video');
  if (!CAM || !v || !v.videoWidth) {
    if (CAM_ST === 'none' || CAM_ST === 'native' || CAM_ST === 'denied') return sc.querySelector('[data-file="cam"]').click(); // l'appareil photo du téléphone (marche toujours)
    if (CAM_ST === 'wait') return toast('L\'appareil photo s\'ouvre…', false);
    return camStart(true);
  }
  const [x, y, w, h] = camCrop(sc, v), k = Math.min(1, 2400 / Math.max(w, h)), c = document.createElement('canvas');
  c.width = Math.round(w * k); c.height = Math.round(h * k);
  c.getContext('2d').drawImage(v, x, y, w, h, 0, 0, c.width, c.height);
  sc.classList.remove('shot'); void sc.offsetWidth; sc.classList.add('shot');
  try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
  c.toBlob(b => { if (!b) return; addPages([b]); snapFly(sc); }, 'image/jpeg', .9);
}
/* La photo prise quitte le cadre et file se ranger dans sa vignette */
function snapFly(sc) {
  if (!sc.isConnected || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const th = sc.querySelector('.rs-strip .rs-th:last-of-type'), g = sc.querySelector('.rs-guide'), p = S.pages[S.pages.length - 1];
  if (!th || !g || !p || !sc.animate) return;
  const R = sc.getBoundingClientRect(), a = g.getBoundingClientRect(), z = th.getBoundingClientRect();
  const im = document.createElement('img'); im.className = 'rs-fly'; im.src = p.url; im.alt = '';
  Object.assign(im.style, { left: a.left - R.left + 'px', top: a.top - R.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  sc.appendChild(im); th.classList.add('rs-landing');
  const dx = z.left + z.width / 2 - (a.left + a.width / 2), dy = z.top + z.height / 2 - (a.top + a.height / 2), s = z.height / a.height;
  const an = im.animate([
    { transform: 'none', opacity: 1, borderRadius: '10px' },
    { transform: 'scale(.92)', opacity: 1, borderRadius: '10px', offset: .22 },
    { transform: `translate(${dx}px,${dy}px) scale(${s})`, opacity: 1, borderRadius: `${6 / s}px` }
  ], { duration: 620, easing: 'cubic-bezier(.5,0,.15,1)' });
  an.onfinish = an.oncancel = () => { im.remove(); th.classList.remove('rs-landing'); th.classList.add('rs-landed'); };
}
/* Toucher le cadre : mise au point à cet endroit (si possible), retour à l'appareil photo, ou nouvel essai */
function stageTap(e) {
  const sc = camOn(); if (!sc) return;
  if (S.pgSel != null) return pgView(null);
  if (CAM_ST === 'live' && CAM) {
    const r = sc.querySelector('.rs-stage').getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const f = document.createElement('i'); f.className = 'rs-focus'; f.style.left = x + 'px'; f.style.top = y + 'px';
    sc.querySelector('.rs-stage').appendChild(f); setTimeout(() => f.remove(), 900);
    const c = CAM.caps;
    if (c.pointsOfInterest || (c.focusMode || []).includes('single-shot')) {
      const adv = {}; if (c.pointsOfInterest) adv.pointsOfInterest = [{ x: x / r.width, y: y / r.height }];
      if ((c.focusMode || []).includes('single-shot')) adv.focusMode = 'single-shot';
      CAM.track.applyConstraints({ advanced: [adv] }).then(() => setTimeout(() => CAM && (CAM.caps.focusMode || []).includes('continuous') && CAM.track.applyConstraints({ advanced: [{ focusMode: 'continuous' }] }).catch(() => {}), 2500)).catch(() => {});
    }
    return;
  }
  if (CAM_ST === 'ask' || CAM_ST === 'busy') return camStart(true);
}
function busy(msg) { // petite bulle qui reste affichée pendant un travail long
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `<span class="spin"></span><span>${msg}</span>`; document.getElementById('toasts').appendChild(t);
  return { set: m => t.lastChild.textContent = m, done: () => { t.classList.add('bye'); setTimeout(() => t.remove(), 400); } };
}
/* PDF : chaque page devient une image (pdf.js, chargé seulement quand on en a besoin) */
let PDFJS = null;
const pdfLib = () => PDFJS || (PDFJS = new Promise((ok, ko) => {
  const sc = document.createElement('script'); sc.src = 'assets/pdf.min.js';
  sc.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js'; ok(window.pdfjsLib); };
  sc.onerror = () => { PDFJS = null; ko(new Error('pdfjs')); }; document.head.appendChild(sc);
}));
async function pdfPages(f, room = PG_MAX() - S.pages.length) {
  const bz = busy('J\'ouvre ton PDF…'), out = [];
  try {
    const lib = await pdfLib(), doc = await lib.getDocument({ data: new Uint8Array(await f.arrayBuffer()) }).promise;
    const n = Math.min(doc.numPages, Math.max(0, room));
    for (let i = 1; i <= n; i++) {
      bz.set(`Je prépare la page ${i} sur ${n}…`);
      const pg = await doc.getPage(i), w = pg.getViewport({ scale: 1 }).width, vp = pg.getViewport({ scale: Math.min(3, 1400 / w) });
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      await pg.render({ canvasContext: x, viewport: vp }).promise;
      out.push(await new Promise(r => c.toBlob(r, 'image/jpeg', .88)));
    }
    if (doc.numPages > n) toast(`Ton PDF a ${doc.numPages} pages : je garde les ${n} premières`, false);
    doc.destroy();
  } catch (e) { toast(e && e.name === 'PasswordException' ? 'Ce PDF est protégé par un mot de passe' : 'Je n\'ai pas pu ouvrir ce PDF', false); }
  bz.done(); return out.filter(Boolean);
}
async function addFiles(files) {
  closeSheet(); const out = [];
  for (const f of files) {
    if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) out.push(...await pdfPages(f));
    else if (/^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name)) out.push(await shrink(f));
    else toast(`${esc(f.name)} : je ne lis que les photos et les PDF`, false);
  }
  if (!out.length) return;
  if (S.screen !== 'scan') { S.stack = S.stack.filter(x => x !== 'scan'); go('scan', 1); }
  addPages(out);
  if (out.length > 1) toast(`${out.length} pages ajoutées`);
}
const noEngine = () => `${shOb('diamant')}<h3>L'IA n'est pas encore branchée ici</h3><p>Sur ce site, le moteur d'analyse n'est pas encore installé. La vraie analyse de tes pages marche dans le lien Claude de C-Plié.</p><p class="small">Tu peux voir à quoi ressemble une analyse avec un courrier d'exemple (fictif).</p><button class="btn" data-act="importdemo">Voir un exemple d'analyse</button><button class="btn ghost" data-act="close">OK</button>`;

function flashcode(n = 21) {
  const r = rnd(42); let o = '';
  const fin = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9); if (!inF && r() > .52) o += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  return `<svg viewBox="-1 -1 ${n + 2} ${n + 2}" class="qr" aria-hidden="true"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><g fill="#111">${o}</g>${fin(0, 0)}${fin(n - 7, 0)}${fin(0, n - 7)}</svg>`;
}
const bars = (n, seed) => { const r = rnd(seed); return `<svg class="bc" viewBox="0 0 ${n * 3} 10" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<rect x="${i * 3}" width="${1 + Math.round(r() * 1.4)}" height="10"/>`).join('')}</svg>`; };
const PAPER = {
  amende: () => `<div class="pa av">
    <div class="av-side l">V11.01.35.03.01 · 2026108328 · AB-123-CD · FRFR</div><div class="av-side r">FSM-T38-554</div>
    <i class="av-tick t1"></i><i class="av-tick t2"></i><i class="av-tick t3"></i>
    <div class="av-qrs">${flashcode(17)}${flashcode(17)}</div>
    <div class="av-band ob tg" data-t="0">
      <div class="av-n">${bars(24, 9)}<i>Numéro de l'avis<br>de contravention</i><b>2026 1083 2811</b></div>
      <b class="av-ti">AVIS DE CONTRAVENTION</b>
      <div class="av-d"><i>Date de l'avis<br>de contravention</i><b>03/12/2026</b></div>
    </div>
    <div class="av-mid">
      <p class="ob">Madame, Monsieur,<br>Le véhicule dont le certificat d'immatriculation est établi à votre nom a fait l'objet d'un contrôle ayant permis de constater l'infraction figurant ci-dessous.</p>
      <div class="av-addr ob"><div class="av-dm">${flashcode(15)}<span>83896 · 2 · 1<br>1/3 · 554</span></div><span class="mono">MOREAU INES<br>12 RUE DES TANNEURS<br>69001 LYON</span></div>
    </div>
    <div class="av-g">
      <div class="av-box ob"><h6>DESCRIPTION DE L'INFRACTION</h6>
        <b>EXCÈS DE VITESSE INFÉRIEUR À 20 KM/H PAR CONDUCTEUR DE VÉHICULE À MOTEUR · VITESSE MAXIMALE AUTORISÉE SUPÉRIEURE À 50 KM/H</b>
        <span>– Prévue et réprimée par Art. R. 413-14 §I du C. de la route.</span>
        <span>Votre véhicule a été contrôlé à : 92 km/h</span><span>– Pour une vitesse limite autorisée de : 80 km/h</span><span class="tg" data-t="1">– La vitesse retenue est de : 87 km/h</span>
        <span><b>Date / heure :</b> le 28/11/2026 à 17h42</span><span>D1083 · Direction : Lyon vers Bourg-en-Bresse</span><span>VILLARS-LES-DOMBES · 01330</span></div>
      <div class="av-box ob"><h6>Identification du véhicule</h6><span>• Immatriculation : AB-123-CD</span><span>• Pays : FRANCE</span><span>• Marque : PEUGEOT</span>
        <h6>Appareil de contrôle</h6><span>• Appareil de contrôle homologué : cinémomètre fixe</span><span>• Date de dernière vérification : 14/03/2026</span>
        <h6>Agent verbalisateur</h6><span>• Code Service : CACIR</span></div>
      <div class="av-box ob"><h6>Effet(s) sur le permis de conduire</h6><span class="tg" data-t="3">– Cette infraction entraîne un retrait de 1 point(s) du permis de conduire.</span></div>
      <p class="av-info ob">Pour toute information complémentaire, consultez le site Internet www.antai.gouv.fr</p>
      <div class="av-box ok ob"><h6>VOUS RECONNAISSEZ L'INFRACTION</h6>
        <span>Le paiement de l'amende entraîne la reconnaissance de l'infraction et le retrait de point(s).</span>
        <span class="av-mt">Montant de l'amende :</span>
        <div class="av-t"><span>AMENDE<br>MINORÉE</span><em>Si vous payez dans les 15 jours à compter du 03/12/2026 (30 jours en cas de paiement en ligne)</em><b class="tg" data-t="2">45 €</b></div>
        <div class="av-t"><span>AMENDE<br>FORFAITAIRE</span><em>Si vous payez du 16e au 45e jour (60e jour en ligne)</em><b>68 €</b></div>
        <div class="av-t"><span>AMENDE<br>MAJORÉE</span><em>Si vous ne payez pas ou ne contestez pas dans les 45 jours</em><b>180 €</b></div></div>
      <div class="av-box red ob"><h6>VOUS CONTESTEZ AVOIR COMMIS L'INFRACTION</h6>
        <span>1. Si votre véhicule a été vendu, cédé, volé ou détruit, ou vos plaques usurpées,</span><span>2. ou si un autre conducteur utilisait votre véhicule :</span>
        <span class="it">Dans ces deux cas, vous n'effectuez ni paiement ni consignation.</span>
        <span>3. Pour tout autre motif, vous devez verser une consignation d'un montant égal à celui de l'amende forfaitaire.</span>
</div>
    </div>
    <div class="av-foot">${flashcode(15)}</div>
    <div class="pa-wm grey">SPECIMEN</div>
  </div>`,
  caf: () => `<div class="pa cr">
    <div class="cr-l">
      <div class="cr-logo tg" data-t="0"><span>Caf</span></div>
      <div class="cr-b ob"><i>N° DOSSIER :</i><b>1234567 X</b><i class="k">Référence</i><b class="blur">2026-IND-4821</b></div>
      <div class="cr-b ob"><i>NOUS CONTACTER :</i><span class="k">Nous téléphoner :</span><span class="cr-tel"><b>3230</b><em>Service gratuit<br>+ prix appel</em></span><span class="k">Nous écrire :</span><span>Caf<br>TSA 00000<br>69000 LYON</span><span class="k">Tous nos contacts sur caf.fr</span></div>
      <div class="cr-b ob"><i>Dossier suivi par :</i><span>Service prestations</span><i>Service :</i><span>PÔLE LOGEMENT</span></div>
    </div>
    <div class="cr-r">
      <div class="cr-t ob"><span>Les Prestations Caf</span><b>Notification de dette</b></div>
      <div class="cr-a ob"><small>541</small>MME MOREAU INES<br>12 RUE DES TANNEURS<br>69001 LYON</div>
      <div class="cr-d ob">Le 02/12/2026</div>
      <p class="ob">Madame,</p>
      <p class="ob">Suite au réexamen de vos droits à l'aide personnalisée au logement, vous avez perçu à tort la somme de <span class="tg" data-t="1">487,32 €</span> pour la période de 07/2026 à 09/2026.</p>
      <div class="ob"><table class="cr-tab"><tr><th>Mois</th><th>Versé</th><th>Dû</th><th>Indu</th></tr><tr><td>07/2026</td><td>312,40</td><td>150,96</td><td>161,44</td></tr><tr><td>08/2026</td><td>312,40</td><td>149,80</td><td>162,60</td></tr><tr><td>09/2026</td><td>312,40</td><td>149,12</td><td>163,28</td></tr><tr class="tot"><td>Total</td><td></td><td></td><td>487,32</td></tr></table></div>
      <p class="ob tg" data-t="3">Cette somme sera récupérée par retenues sur vos prochaines prestations.</p>
      <p class="ob">Vous pouvez contester cette décision auprès de la commission de recours amiable <span class="tg" data-t="2">avant le 02/02/2027</span>.</p>
      <p class="ob cr-sig">La caisse d'Allocations familiales.</p>
    </div>
    <div class="cr-f"><div><b>Emplacement réservé à la Caf</b><span>NCD MOREA R 011220261253 455004 AL</span></div>${bars(26, 4)}</div>
    <div class="pa-wm">SPÉCIMEN</div>
  </div>`,
  recouv: () => `<div class="pa rc">
    <div class="rc-top"><div class="rc-logo tg" data-t="0"><span>A</span><div><b>ARVEL</b><small>Recouvrement de créances</small></div></div>
      <div class="rc-ref ob">Réf. dossier : <b>ARV-2026-118734</b><br>Créancier : <b>LUMIO TÉLÉCOM</b><br>Lyon, le 01/12/2026</div></div>
    <div class="rc-a ob">MME INES MOREAU<br>12 RUE DES TANNEURS<br>69001 LYON</div>
    <div class="rc-stamp">MISE EN DEMEURE</div>
    <div class="rc-obj ob">Objet : <b>DERNIER AVIS AVANT POURSUITES</b></div>
    <p class="ob">Madame,</p>
    <p class="ob">Malgré nos précédentes relances, vous restez redevable envers notre client LUMIO TÉLÉCOM des sommes détaillées ci-dessous.</p>
    <div class="ob"><table class="rc-tab">
      <tr><td>Principal · factures 03/2026 et 04/2026</td><td>179,80 €</td></tr>
      <tr class="tg" data-t="2"><td>Frais de recouvrement</td><td>45,00 €</td></tr>
      <tr class="tg" data-t="2"><td>Frais de dossier</td><td>24,00 €</td></tr>
      <tr><td>Pénalités de retard</td><td>12,60 €</td></tr>
      <tr class="tot"><td>TOTAL À RÉGLER</td><td class="tg" data-t="1">261,40 €</td></tr></table></div>
    <p class="ob rc-threat tg" data-t="3">Sans règlement sous 8 jours, votre dossier sera transmis à notre service contentieux en vue d'engager des poursuites judiciaires à votre encontre.</p>
    <p class="ob">Veuillez agréer, Madame, nos salutations distinguées.</p>
    <div class="rc-cut"><span>✂</span></div>
    <div class="rc-slip ob"><div><i>TALON À JOINDRE À VOTRE RÈGLEMENT</i><span>Dossier ARV-2026-118734</span><span>Montant : <b>261,40 €</b></span></div>${bars(20, 7)}</div>
    <div class="pa-wm">SPÉCIMEN</div>
  </div>`
};
const SCANS = {
  caf: { words: 236, chips: [['Expéditeur', 'Caf', 'v'], ['Montant', '487,32 €', 'y'], ['Date limite', '2 févr. 2027', 'y'], ['Conséquence', 'Retenues sur aides', 'r']],
    checks: ['Délai de recours : 2 mois', 'Total des 3 mois = 487,32 €', 'Retenues plafonnées par la loi'], found: '5 solutions trouvées', id: ['caf', 'Notification de dette', 'Caf'] },
  amende: { words: 312, chips: [['Expéditeur', 'ANTAI', 'v'], ['Vitesse retenue', '87 km/h', 'y'], ['À payer', '45 € (minorée)', 'y'], ['Permis', '−1 point', 'r']],
    checks: ['Radar vérifié il y a moins d\'un an', 'Barème 3e classe : 45 / 68 / 180 €', 'Délai de contestation : 45 jours'], found: '4 options trouvées', id: ['amende', 'Avis de contravention', 'ANTAI'] },
  recouv: { words: 198, chips: [['Expéditeur', 'Recouvrement', 'v'], ['Réclamé', '261,40 €', 'y'], ['Frais non dus', '− 69 €', 'g'], ['Menace', 'Pas un huissier', 'g']],
    checks: ['Frais sans décision de justice : non dus', 'Mention légale obligatoire : absente', 'Dette de mars 2026 : pas prescrite'], found: '4 solutions trouvées', id: ['recouv', 'Mise en demeure', 'Société de recouvrement'] }
};
const AN_STEPS = ['Lecture', 'Extraction', 'Vérification', 'Conseils'];
V.analyse = () => {
  const d = SCANS[S.doc] || SCANS.caf;
  return `
<section class="screen dark an-screen">
  <div class="an-head"><h1>Analyse en cours</h1>
    <div class="an-steps">${AN_STEPS.map((t, i) => `<span class="as" data-s="${i}"><i>${I('check', 10, '#fff', 3.4)}</i>${t}</span>`).join('')}</div>
    <div class="an-prog"><i></i><b class="an-pct">0 %</b></div>
    <p class="an-status" aria-live="polite">${S.fileName ? `J'ouvre ${esc(S.fileName)}…` : 'Je cadre ton courrier…'}</p></div>
  <div class="hx" data-n="${d.chips.length}">
    <div class="hx-floor"></div><div class="hx-halo"></div>
    ${Array.from({ length: 14 }, (_, i) => `<i class="hx-dot" style="--x:${(i * 37) % 100}%;--d:${(i % 7) * .35}s;--s:${2 + (i % 4)}px"></i>`).join('')}
    <div class="hx-orbit"><i></i><i></i></div>
    <div class="hx-sc"><div class="hx-doc">
      <div class="hx-paper">${(PAPER[S.doc] || PAPER.caf)()}</div>
      <div class="hx-holo"></div>
      <div class="hx-laser"></div>
      <span class="hx-c c1"></span><span class="hx-c c2"></span><span class="hx-c c3"></span><span class="hx-c c4"></span>
      <div class="hx-ok">${I('check', 26, '#fff', 3)}</div>
    </div></div>
    <div class="hx-id">${sender(d.id[0], 30)}<span><small>Document reconnu</small><b>${d.id[1]}</b><em>${d.id[2]}</em></span>${I('circle-check', 18, '#34D399', 2.4)}</div>
    <div class="hx-verify">${d.checks.map((c, i) => `<div class="hv" data-v="${i}"><span class="hv-i"><em></em>${I('check', 12, '#fff', 3.2)}</span>${c}</div>`).join('')}</div>
  </div>
  <svg class="hx-beams" aria-hidden="true"></svg>
  <div class="hx-chips">${d.chips.map((c, i) => `<div class="hx-chip ${c[2]}" data-c="${i}"><small>${c[0]}</small><b data-final="${esc(c[1])}">${c[1]}</b></div>`).join('')}</div>
</section>`;
};

const FIND = {
  recouv: { kick: 'Attention', t: 'Tu allais payer 69 € de trop', pre: '−', big: 69, bigT: 'perdus si tu paies cette lettre telle quelle',
    items: [['Frais de recouvrement', '45 €'], ['Frais de dossier', '24 €']], note: 'Ces frais sont interdits sans décision de justice.',
    st: 'Ta lettre de contestation est prête', doc: 'Contestation des frais · dossier ARV-2026-118734', gain: 'Tu paies <b>192,40 €</b> au lieu de 261,40 €',
    cta: 'Débloquer ma lettre', sub: '4,99 €/mois · rentabilisé 13 fois sur ce courrier' },
  amende: { kick: 'Le prix monte', t: 'Ton amende va augmenter toute seule', pre: '+', big: 135, bigT: 'en plus si tu oublies de payer',
    items: [['À partir du 3 janv.', '68 €'], ['À partir du 2 févr.', '180 €']], note: 'Personne ne te préviendra avant ces hausses.',
    st: 'Je te préviens avant chaque hausse', doc: 'Rappel du 26 déc. · « Paie 45 € avant le 2 janvier »', gain: 'Tu paies <b>45 €</b>, jamais 180 €',
    cta: 'Activer mes rappels', sub: 'Inclus dans Premium · 4,99 €/mois' },
  caf: { kick: 'Sans réponse', t: 'La Caf va se rembourser sur tes aides', pre: '−', big: 487.32, bigT: 'retenus sur tes prochaines aides',
    items: [['Tu peux répondre jusqu\'au', '2 févr.'], ['Ensuite', 'retenues auto.']], note: 'Tu peux étaler, contester ou demander une remise.',
    st: 'Ta demande d\'échéancier est prête', doc: 'Demande d\'échéancier · 6 × 81,22 €', gain: '<b>81,22 €</b> par mois au lieu de tout d\'un coup',
    cta: 'Débloquer ma lettre', sub: '4,99 €/mois · tes 5 solutions prêtes' }
};
function findCard(k) {
  const f = FIND[k], open = unlocked() || (k === 'amende' && S.premium);
  return `<div class="fx">
    <div class="fx-risk">
      <span class="fx-pulse"></span>
      <div class="fx-kick">${I('triangle-alert', 14, '#FF9DB0', 2.6)}${f.kick}</div>
      <div class="fx-t">${f.t}</div>
      <div class="fx-big"><b>${f.pre}<span data-count="${f.big}">${fmtE(f.big)}</span></b><small>${f.bigT}</small></div>
      <div class="fx-items ${k === 'recouv' ? 'strike' : ''}">${f.items.map(x => `<div><span>${x[0]}</span><b>${x[1]}</b></div>`).join('')}</div>
      <p class="fx-note">${f.note}${k === 'recouv' ? law('l1118') : ''}</p>
    </div>
    <div class="fx-arrow"><em><span>${I('arrow-down', 15, '#fff', 2.8)}</span>C-Plié a la solution</em></div>
    <div class="fx-sol">
      <div class="fx-st">${I('circle-check', 18, '#34D399', 2.4)}${f.st}</div>
      <div class="fx-doc"><div class="fd-paper"><b>${f.doc}</b><i></i><i></i><i style="width:78%"></i><i style="width:56%"></i></div>${open ? '' : `<span class="fd-lock">${I('lock', 16, '#fff', 2.4)}</span>`}</div>
      <p class="fx-gain">${f.gain}</p>
      ${open ? `<button class="fx-cta on" ${k === 'amende' ? 'data-act="toast" data-msg="Rappels activés : 26 déc. et 1er janv."' : 'data-go="solutions"'}><span><b>${k === 'amende' ? 'Rappels activés' : 'Voir ma lettre'}</b><small>${k === 'amende' ? 'Je te préviens avant le 2 janvier' : 'Débloquée'}</small></span>${I('chevron-right', 18, '#fff', 2.4)}</button>`
      : `<button class="fx-cta" data-act="paywall"><span class="fc-i">${I('crown', 18, '#1B1340', 2.2)}</span><span><b>${f.cta}</b><small>${f.sub}</small></span>${I('chevron-right', 18, '#1B1340', 2.6)}</button>`}
    </div>
  </div>`;
}
const unlocked = () => S.premium || S.freeUsed === S.doc;
/* ---------- Conversion : paywall honnête + célébration ----------
   Contexte : S.after === 'dossier' → vrai courrier (V.reel) ; 'stay' → depuis le profil ; sinon courriers de démo. */
const PW = {
  fr: { feat: [['Tous tes courriers, sans limite', ''], ['E-mails décodés', ''], ['Je repère les pièges', ''], ['Je repère les frais en trop', ''], ['Rappels des dates', ''], ['Ta lettre toute prête', '']], day: 'Soit 0,16 € par jour', roiL: 'rentabilisé', demo: 'Démo : aucun paiement réel', ready: 'Ta solution est prête', ev: 'évités sur ce courrier', rec: 'à récupérer', eco: 'économisés', time: 'de paperasse en moins', forP: p => `pour ${p}`, free0: 'offert', giftT: 'Ton 1er courrier est offert', giftS: 'Lettre, e-mail et étapes : tout est débloqué, sans payer.', useFree: 'Débloquer gratuitement', after: 'Ensuite : 1,99 € par courrier ou 4,99 €/mois.', goPrem: 'Passer à Premium · 4,99 €/mois', exNote: 'Exemple fictif : ton courrier offert reste disponible.', m: 'Premium', mS: 'Tous tes courriers', u: 'Ce courrier', uS: 'Paiement unique', reco: 'Recommandé', month: '/mois', incM: ['Solutions et lettres pour tous tes courriers', 'Rappels avant chaque date limite', 'Je vérifie chaque nouveau courrier'], incU: ['La solution de ce courrier', 'Lettre et e-mail prêts à envoyer', 'Les étapes, dans l\'ordre'], payM: 'Passer à Premium · 4,99 €/mois', payU: 'Débloquer ce courrier · 1,99 €', foot: 'Sans engagement. Tu arrêtes quand tu veux, depuis ton profil.', footU: 'Paiement unique, aucun abonnement.', premT: 'C-Plié Premium', premS: 'Tous tes courriers réglés, sans stress.', plie: 'C\'est plié !', unl: 'Ta solution est débloquée', welP: 'Bienvenue dans Premium', won: 'de gagnés', remind: 'Rappels activés', skip: 'Touche pour continuer' },
  en: { feat: [['Unlimited letters', 'All your paperwork, no limit'], ['E-mails decoded', 'A screenshot is enough'], ['Scam shield', 'Fake letters and traps spotted'], ['Hidden fees', 'I spot charges you don\'t owe'], ['Reminders', 'Before every deadline'], ['Ready replies', 'Letter, e-mail, registered mail']], day: 'Just €0.16 a day', roiL: 'paid back', demo: 'Demo: no real payment', ready: 'Your solution is ready', ev: 'saved on this letter', rec: 'to get back', eco: 'saved', time: 'of paperwork saved', forP: p => `for ${p}`, free0: 'free', giftT: 'Your 1st letter is free', giftS: 'Letter, e-mail and steps: all unlocked, no payment.', useFree: 'Unlock for free', after: 'After that: €1.99 per letter or €4.99/month.', goPrem: 'Go Premium · €4.99/month', exNote: 'Fictional example: your free letter stays available.', m: 'Premium', mS: 'All your letters', u: 'This letter', uS: 'One-off payment', reco: 'Recommended', month: '/month', incM: ['Solutions and letters for all your mail', 'Reminders before every deadline', 'I check every new letter'], incU: ['The solution for this letter', 'Letter and e-mail ready to send', 'The steps, in order'], payM: 'Go Premium · €4.99/month', payU: 'Unlock this letter · €1.99', foot: 'No commitment. Stop anytime from your profile.', footU: 'One-off payment, no subscription.', premT: 'C-Plié Premium', premS: 'All your mail sorted, stress-free.', plie: 'Sorted!', unl: 'Your solution is unlocked', welP: 'Welcome to Premium', won: 'saved', remind: 'Reminders on', skip: 'Tap to continue' },
  ar: { feat: [['رسائل بلا حدود', 'كل أوراقك، بلا حد'], ['بريدك الإلكتروني أيضًا', 'لقطة شاشة تكفي'], ['ضد الاحتيال', 'كشف الرسائل المزيفة والفخاخ'], ['رسوم خفية', 'أكتشف الرسوم غير المستحقة'], ['تذكيرات', 'قبل كل موعد نهائي'], ['ردود جاهزة', 'رسالة، بريد، رسالة مسجلة']], day: 'أي 0,16 € في اليوم', roiL: 'مُسترجَع', demo: 'نسخة تجريبية: لا دفع حقيقي', ready: 'حلّك جاهز', ev: 'تتجنّبها في هذه الرسالة', rec: 'تسترجعها', eco: 'توفّرها', time: 'من الأوراق أقل', forP: p => `مقابل ${p}`, free0: 'مجانًا', giftT: 'رسالتك الأولى مجانية', giftS: 'الرسالة والبريد والخطوات: كل شيء مفتوح بلا دفع.', useFree: 'افتح مجانًا', after: 'بعدها: 1,99 € للرسالة أو 4,99 € شهريًا.', goPrem: 'اشترك في Premium · ‎4,99 € شهريًا', exNote: 'مثال وهمي: رسالتك المجانية تبقى متاحة.', m: 'Premium', mS: 'كل رسائلك', u: 'هذه الرسالة', uS: 'دفعة واحدة', reco: 'مُوصى به', month: ' شهريًا', incM: ['حلول ورسائل لكل بريدك', 'تذكير قبل كل موعد نهائي', 'أتحقق من كل رسالة جديدة'], incU: ['حل هذه الرسالة', 'رسالة وبريد جاهزان للإرسال', 'الخطوات بالترتيب'], payM: 'اشترك في Premium · ‎4,99 € شهريًا', payU: 'افتح هذه الرسالة · ‎1,99 €', foot: 'بلا التزام. توقّف متى شئت من ملفك.', footU: 'دفعة واحدة، بلا اشتراك.', premT: 'C-Plié Premium', premS: 'كل بريدك مُنجَز، بلا توتر.', plie: 'تمّ!', unl: 'تم فتح حلّك', welP: 'مرحبًا بك في Premium', won: 'ربحتها', remind: 'التذكيرات مفعّلة', skip: 'المس للمتابعة' },
  es: { feat: [['Cartas ilimitadas', 'Todos tus papeles, sin límite'], ['E-mails descifrados', 'Basta una captura'], ['Antiestafas', 'Cartas falsas y trampas detectadas'], ['Gastos ocultos', 'Detecto los cargos de más'], ['Recordatorios', 'Antes de cada plazo'], ['Respuestas listas', 'Carta, e-mail, certificado']], day: 'Solo 0,16 € al día', roiL: 'amortizado', demo: 'Demo: ningún pago real', ready: 'Tu solución está lista', ev: 'evitados en esta carta', rec: 'por recuperar', eco: 'ahorrados', time: 'de papeleo menos', forP: p => `por ${p}`, free0: 'gratis', giftT: 'Tu 1.ª carta es gratis', giftS: 'Carta, e-mail y pasos: todo desbloqueado, sin pagar.', useFree: 'Desbloquear gratis', after: 'Después: 1,99 € por carta o 4,99 €/mes.', goPrem: 'Pasar a Premium · 4,99 €/mes', exNote: 'Ejemplo ficticio: tu carta gratis sigue disponible.', m: 'Premium', mS: 'Todas tus cartas', u: 'Esta carta', uS: 'Pago único', reco: 'Recomendado', month: '/mes', incM: ['Soluciones y cartas para todo tu correo', 'Recordatorios antes de cada plazo', 'Reviso cada carta nueva'], incU: ['La solución de esta carta', 'Carta y e-mail listos para enviar', 'Los pasos, en orden'], payM: 'Pasar a Premium · 4,99 €/mes', payU: 'Desbloquear esta carta · 1,99 €', foot: 'Sin compromiso. Paras cuando quieras, desde tu perfil.', footU: 'Pago único, sin suscripción.', premT: 'C-Plié Premium', premS: 'Todo tu correo resuelto, sin estrés.', plie: '¡Listo!', unl: 'Tu solución está desbloqueada', welP: 'Bienvenido a Premium', won: 'ganados', remind: 'Recordatorios activados', skip: 'Toca para seguir' }
};
const pwCtx = () => S.after === 'dossier' && S.real && S.real.data ? 'real' : S.after === 'stay' ? 'profil' : 'doc';
const pwLang = () => { const c = pwCtx() === 'real' ? S.real.lang : 'fr'; return PW[c] ? c : 'fr'; };
const pwT = k => PW[pwLang()][k] ?? PW.fr[k];
/* ---------- Paiement Stripe (liens de paiement, MODE TEST : aucune vraie carte débitée) ----------
   Le paiement s'ouvre dans un nouvel onglet : l'onglet C-Plié garde le courrier analysé.
   Le serveur revérifie chaque paiement chez Stripe avant de préparer une solution (voir entitled dans moteur/worker.src.js) : modifier le téléphone ne sert à rien. */
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
const pids = () => { try { const a = JSON.parse(ls.get('cplie-pids') || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const addCredit = id => { if (id && !pids().includes(id)) ls.set('cplie-pids', JSON.stringify([...pids(), id])); }; // courrier payé, pas encore utilisé : le serveur vérifie ce numéro chez Stripe
const useCredit = () => { const a = pids(); if (!a.length) return null; const id = a.shift(); ls.set('cplie-pids', a.length ? JSON.stringify(a) : null); return id; };
/* ?testpaie=1 : la démo passe par le vrai paiement Stripe (mode test), pour essayer le parcours sans IA branchée */
const TESTPAY = (() => { try { const q = new URLSearchParams(location.search).get('testpaie'); if (q === '1') localStorage.setItem('cplie-testpaie', '1'); if (q === '0') localStorage.removeItem('cplie-testpaie'); return localStorage.getItem('cplie-testpaie') === '1'; } catch (e) { return false; } })(); // reste actif jusqu'à ?testpaie=0
const freeDemo = R => !!(R && R.demo && !TESTPAY);
if (TESTPAY) { try { ['cplie-premium', 'cplie-pids', 'cplie-cus'].forEach(k => localStorage.removeItem(k)); } catch (e) {} } // chaque test repart de zéro
const realPay = () => { const c = pwCtx(); return c === 'profil' || (c === 'real' && !freeDemo(S.real)); };
/* Le courrier en cours est rangé sur le téléphone (IndexedDB) le temps du paiement, puis restauré au retour */
const payDB = (mode, fn) => new Promise(res => { try { const o = indexedDB.open('cplie-pay', 1); o.onupgradeneeded = () => o.result.createObjectStore('s'); o.onsuccess = () => { try { const t = o.result.transaction('s', mode); const r = fn(t.objectStore('s')); t.oncomplete = () => res(r && r.result); t.onerror = () => res(null); } catch (e) { res(null); } }; o.onerror = () => res(null); } catch (e) { res(null); } });
const PAY_API = 'https://c-plie.c-plie.workers.dev';
let PAYCO = null; // formulaire Stripe affiché
/* Statistiques anonymes (tableau de bord du fondateur) : on compte des étapes, jamais une personne ni un courrier.
   La provenance (lien d'influenceur, pub, TikTok…) est gardée 30 jours sur le téléphone, sans identifiant. Seulement sur le vrai site,
   et jamais sur le téléphone du fondateur (« cplie-moi », posé par /tableau). */
const CNT = (() => {
  if (location.hostname !== 'app.c-plie.workers.dev' || navigator.webdriver || ls.get('cplie-moi') === '1' || ls.get('cplie-nostat') === '1') return null;
  const q = new URLSearchParams(location.search), ua = navigator.userAgent, ref = document.referrer, ok = s => /^[a-z0-9][a-z0-9-]{0,29}$/.test(s || '');
  const from = t => (/musical_ly|bytedance|trill|tiktok/i.test(t) ? 'tiktok' : /instagram/i.test(t) ? 'instagram' : /FBAN|FBAV|facebook|fb\.me/i.test(t) ? 'facebook' : /snapchat/i.test(t) ? 'snapchat' : /youtu/i.test(t) ? 'youtube' : /whatsapp/i.test(t) ? 'whatsapp' : /google\./i.test(t) ? 'google' : '');
  let s = (q.get('s') || '').toLowerCase(); const old = (ls.get('cplie-src') || '').split('|');
  if (q.has('s')) try { q.delete('s'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash); } catch (e) {}
  if (!ok(s)) s = +old[1] > Date.now() - 30 * 864e5 && ok(old[0]) ? old[0] : '';
  if (!s) { s = from(q.get('utm_source') || '') || from(ua) || from(ref) || (ref && !ref.startsWith(location.origin) && !/stripe\.com/.test(ref) ? 'autre' : 'direct'); }
  if (s !== 'direct' && s !== old[0]) ls.set('cplie-src', s + '|' + Date.now());
  return { s, get() { try { const v = JSON.parse(sessionStorage.getItem('cplie-v')); if (v && Date.now() - v.t < 30 * 60e3) return v; } catch (e) {} return null; }, put(v) { v.t = Date.now(); try { sessionStorage.setItem('cplie-v', JSON.stringify(v)); } catch (e) {} } };
})();
const cntSend = e => { if (e.length) fetch(PAY_API + '/hit', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ e, s: CNT.s }) }).catch(() => {}); };
function cnt(ev, each) { // une étape comptée une seule fois par visite ; « each » : compté à chaque fois en plus
  try {
    if (!CNT) return; let v = CNT.get(); const e = [];
    if (!v) { v = { d: ['visit'] }; e.push('visit'); if (!ls.get('cplie-vu')) { ls.set('cplie-vu', '1'); if (ls.get('cplie-entree') !== '1') e.push('new'); } }
    if (ev && !v.d.includes(ev)) { v.d.push(ev); e.push(ev); }
    if (each) e.push(each);
    CNT.put(v); cntSend(e);
  } catch (x) {}
}
cnt(); document.addEventListener('visibilitychange', () => { if (!document.hidden) cnt(); });
const payApi = (path, body) => fetch(PAY_API + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...(body || {}), ...(CNT ? { src: CNT.s } : {}) }) }).then(r => r.json().then(j => r.ok ? j : Promise.reject(j)));
let stripeJs = null;
const loadStripe = () => stripeJs || (stripeJs = new Promise((ok, ko) => { if (window.Stripe) return ok(); const t = document.createElement('script'); t.src = 'https://js.stripe.com/endive/stripe.js'; t.onload = ok; t.onerror = () => { stripeJs = null; ko(new Error('stripe.js')); }; document.head.appendChild(t); }));
/* Sessions de paiement préparées à l'avance (dès que le bouton « débloquer » apparaît) : le bouton Google Pay s'affiche bien plus vite */
const PSESS = {};
const paySess = how => { const c = PSESS[how]; if (c && Date.now() - c.t < 20 * 60e3) return c.p;
  const p = payApi('/pay', { how, v: 'e', ref: 'cp' + Date.now().toString(36) }); PSESS[how] = { t: Date.now(), p }; p.catch(() => { delete PSESS[how]; }); return p; };
function payWarm() { // écran du vrai courrier, solution pas encore payée : on prépare Stripe en douce
  const R = S.real; if (!window.isSecureContext || S.premium || !R || !R.data || freeDemo(R) || R.bench || R.dossier || R.paid || R.data.courrier === false) return;
  walPrep(); paySess('m'); paySess('u'); }
function payDrop() { if (PAYCO) { try { PAYCO.destroy(); } catch (e) {} PAYCO = null; } quickDrop(); }
/* Google Pay / Apple Pay en 1 toucher : le bouton « Passer à Premium / Débloquer » ouvre DIRECTEMENT le portefeuille du téléphone.
   Tout est préparé à l'avance (écran du courrier) ; le navigateur exige seulement que le client touche un bouton.
   Sans portefeuille (ou en cas de souci) : le panneau carte habituel. */
const DIAG = (() => { try { localStorage.removeItem('cplie-diag'); return new URLSearchParams(location.search).get('diag') === '1'; } catch (e) { return false; } })(); // seulement avec le lien ?diag=1, jamais mémorisé
const PQ = [];
function pqLog(t) { // diagnostic visible (lien ?diag=1) : les étapes du paiement 1 toucher (gardées même avant l'ouverture du panneau)
  if (!DIAG) return; if (t) PQ.push(t); const pw = document.querySelector('#sheet .cv-pw'); if (!pw) return;
  let d = pw.querySelector('.cv-diag'); if (!d) { d = document.createElement('p'); d.className = 'cv-diag'; pw.appendChild(d); }
  d.textContent = PQ.slice(-12).join(' · ');
}
const WAL = { pk: null, pr: {}, kind: 'googlePay' };
const pwHow = () => (S.plan || 'm') === 'm' || pwCtx() === 'profil' ? 'm' : 'u';
const walOk = how => !!(WAL.pr[how] && WAL.pr[how].ok);
// Le téléphone avait déjà dit « Google Pay OK » : on affiche le bouton tout de suite, sans attendre sa réponse (repli si finalement non)
const walLikely = how => walOk(how) || (!!window.PaymentRequest && window.isSecureContext && !!ls.get('cplie-wal') && !(WAL.pr[how] && WAL.pr[how].ok === false));
if (ls.get('cplie-wal') === 'applePay') WAL.kind = 'applePay';
async function walPrep() {
  if (!window.isSecureContext || !window.PaymentRequest) return pqLog('wallet:non');
  try {
    const [k] = await Promise.all([WAL.pk ? null : payApi('/pay/pk'), loadStripe()]); // clé publique et stripe.js en même temps
    if (!WAL.pk) WAL.pk = k.pk;
    ['m', 'u'].forEach(h => { if (!WAL.pr[h]) walMake(h); });
  } catch (e) { pqLog('wallet:' + (e && (e.message || e.code))); }
}
function walMake(how) {
  const pr = Stripe(WAL.pk).paymentRequest({ country: 'FR', currency: 'eur', total: { label: how === 'm' ? 'C-Plié Premium · par mois' : 'C-Plié · solution de ce courrier', amount: how === 'm' ? 499 : 199 }, requestPayerEmail: true, disableWallets: ['link', 'browserCard'] });
  const w = WAL.pr[how] = { pr, ok: null };
  pr.on('paymentmethod', ev => walPaid(how, ev));
  pr.on('cancel', () => { if (WAL.pr[how] === w) { delete WAL.pr[how]; walMake(how); } });
  w.p = pr.canMakePayment(); w.p.then(r => { w.ok = !!(r && (r.googlePay || r.applePay)); if (r && r.applePay) WAL.kind = 'applePay'; ls.set('cplie-wal', w.ok ? WAL.kind : null); pqLog(how + ':' + (w.ok ? (r.applePay ? 'apple' : 'google') : 'non')); pwWal(); }).catch(e => { w.ok = false; pqLog(how + ':erreur'); });
}
const walName = () => WAL.kind === 'applePay' ? 'Apple Pay' : 'Google Pay';
const walSub = () => `<small class="cv-wsub">Payer avec <b>${walName()}</b></small>`;
const walHint = () => `<p class="cv-wal">${I('lock', 13, 'currentColor', 2.4)}<span>${pwHow() === 'm' ? 'Sans engagement' : 'Paiement unique'}</span><i>·</i><button class="linkbtn" data-act="paycard">Autre moyen de paiement</button></p>`;
function pwWal() { // met à jour le panneau ouvert quand le portefeuille répond
  const pay = document.querySelector('#sheet .cv-pw .cv-pay[data-act="subscribe"]'); if (!pay) return;
  const h = pay.parentElement.querySelector('.cv-wal'), on = walLikely(pwHow()), sub = pay.querySelector('.cv-wsub'), ft = pay.parentElement.querySelector('.cv-after');
  if (on && !h) pay.insertAdjacentHTML('afterend', walHint()); else if (!on && h) h.remove();
  if (on && !sub) pay.insertAdjacentHTML('beforeend', walSub()); else if (!on && sub) sub.remove();
  pay.classList.toggle('cv-2l', on); if (ft) ft.hidden = on;
}
async function walWait(how, ms) { // le téléphone n'a pas encore répondu : on attend un peu (le toucher reste valable ~5 s)
  const t0 = Date.now(); if (!WAL.pr[how]) walPrep();
  while (Date.now() - t0 < ms) { const w = WAL.pr[how]; if (w && w.ok !== null) return w.ok; await new Promise(z => setTimeout(z, 80)); }
  return walOk(how);
}
function pwQuick() { if (realPay()) cnt('pay'); // panneau ouvert : si le téléphone avait répondu « non » (souvent : trop tôt après le chargement), on redemande
  ['m', 'u'].forEach(h => { const w = WAL.pr[h]; if (w && w.ok === false) { delete WAL.pr[h]; pqLog(h + ':redemande'); } });
  walPrep(); pwWal(); pqLog(''); }
async function walPaid(how, ev) {
  const fail = m => { try { ev.complete('fail'); } catch (x) {} toast(m || 'Paiement refusé. Rien n\'a été débité.', false); };
  try {
    await paySave(how);
    const r = await payApi('/pay/wallet', { how, pm: ev.paymentMethod.id, email: ev.payerEmail || '', ref: 'cp' + Date.now().toString(36) });
    if (r.paid) { ev.complete('success'); closeSheet(); return payFinish(r); }
    if (!r.action) return fail();
    ev.complete('success'); // la banque demande une vérification (3D Secure) : fenêtre Stripe
    const x = await Stripe(WAL.pk).confirmCardPayment(r.action, { payment_method: r.pm || ev.paymentMethod.id });
    if (x.error) return toast(x.error.message || 'Vérification non aboutie. Rien n\'a été débité.', false);
    let c; for (let i = 0; i < 5; i++) { try { c = await payApi('/pay/check', { sid: r.id }); } catch (e) {} if (c && c.paid) break; await new Promise(z => setTimeout(z, 1200)); }
    closeSheet(); payFinish(c);
  } catch (e) { console.warn('google pay', e && (e.msg || e.message || e.code)); fail(e && e.msg); }
  finally { delete WAL.pr[how]; if (WAL.pk) walMake(how); }
}
function quickDrop() {}
/* Paiement DANS l'appli, Stripe classique (« Checkout elements ») :
   en haut le bouton 1 toucher (Google Pay / Apple Pay / Link, selon le téléphone), en dessous l'e-mail + la carte. */
const PAY_LOOK = { theme: 'stripe', variables: { colorPrimary: '#5B2EF5', colorText: '#15112B', colorTextSecondary: '#6A6485', colorDanger: '#D6342B', borderRadius: '12px', fontFamily: 'Onest, system-ui, sans-serif', spacingUnit: '4px' }, rules: { '.Input': { boxShadow: 'none', borderColor: 'rgba(21,17,43,.14)' }, '.Input:focus': { borderColor: '#5B2EF5', boxShadow: '0 0 0 3px rgba(91,46,245,.15)' } } };
async function payStart(how) {
  const btn = document.querySelector('#sheet .cv-pay'); if (btn) { btn.disabled = true; btn.classList.add('busy'); }
  await paySave(how);
  try {
    const [j] = await Promise.all([paySess(how), loadStripe()]);
    if (!j.clientSecret) throw new Error(j.code || 'secret');
    payDrop();
    const card = document.querySelector('#sheet .sheet-card');
    if (!card) return;
    const price = how === 'm' ? '4,99 €' : '1,99 €';
    card.classList.add('pay-sheet');
    card.innerHTML = `<div class="pay-hd"><span class="pay-lg">${brandIcon(36)}</span><span class="pay-tt"><b>${how === 'm' ? 'C-Plié Premium' : 'Solution de ce courrier'}</b><small>${how === 'm' ? '4,99 € par mois · sans engagement' : '1,99 € · paiement unique'}</small></span><button class="pay-x" data-act="paycancel" aria-label="Fermer">${I('x', 18, 'currentColor', 2.4)}</button></div>
      <div class="pay-co"><span class="pay-spin" aria-hidden="true"></span><div class="pay-in">
        <div id="pay-ex" class="pay-ex"></div><p class="pay-or" hidden><span>ou par carte</span></p>
        <div id="pay-ce"></div><div id="pay-pe"></div>
        <p class="pay-err" role="alert" hidden></p>
        <button class="pay-go" data-act="payconfirm" disabled>${I('lock', 16, 'currentColor', 2.4)}Payer ${price}${how === 'm' ? ' / mois' : ''}</button>
      </div></div><p class="pay-ft">${I('lock', 12, 'currentColor', 2.4)}Paiement sécurisé par Stripe · mode test</p>`;
    const co = Stripe(j.pk).initCheckoutElementsSdk({ clientSecret: j.clientSecret, elementsOptions: { appearance: PAY_LOOK } });
    const ex = co.createExpressCheckoutElement({ buttonHeight: 50, buttonType: { googlePay: how === 'm' ? 'subscribe' : 'buy', applePay: how === 'm' ? 'subscribe' : 'buy' }, buttonTheme: { googlePay: 'black', applePay: 'black' }, layout: { maxColumns: 1, overflow: 'never' } });
    const ce = co.createContactDetailsElement(), pe = co.createPaymentElement({ layout: 'tabs' });
    ex.mount('#pay-ex'); ce.mount('#pay-ce'); pe.mount('#pay-pe');
    const wrap = card.querySelector('.pay-co');
    pe.on('ready', () => wrap.classList.add('ready'));
    ex.on('availablepaymentmethodschange', ({ paymentMethods }) => { const on = paymentMethods && Object.values(paymentMethods).some(Boolean); card.querySelector('.pay-or').hidden = !on; card.querySelector('#pay-ex').classList.toggle('on', !!on); });
    co.on('change', se => { const g = card.querySelector('.pay-go'); if (g && !g.classList.contains('busy')) g.disabled = !se.canConfirm; });
    const la = await co.loadActions();
    if (la.type !== 'success') throw new Error('actions');
    const done = async r => { if (r && r.type === 'success') return payDone(j.id); console.warn('paiement refusé', JSON.stringify(r && r.error || r)); payErr(r && r.error && r.error.message); };
    ex.on('confirm', async ev => done(await la.actions.confirm({ expressCheckoutConfirmEvent: ev, redirect: 'if_required' })));
    PAYCO = { destroy() { [ex, ce, pe].forEach(e => { try { e.destroy(); } catch (x) {} }); }, confirm: async () => done(await la.actions.confirm({ redirect: 'if_required' })) };
  } catch (e) { // serveur ou Stripe injoignable : page de paiement Stripe classique
    console.error('paiement intégré', e && (e.message || JSON.stringify(e)));
    payDrop(); payApi('/pay', { how, page: 1, ref: 'cp' + Date.now().toString(36) }).then(h => { location.href = h.url; }).catch(() => { closeSheet(); toast('Paiement indisponible pour le moment. Rien n\'a été débité.', false); });
  }
}
function payErr(msg) {
  const e = document.querySelector('#sheet .pay-err'), g = document.querySelector('#sheet .pay-go');
  if (g) { g.classList.remove('busy'); g.disabled = false; }
  if (e) { e.textContent = msg || 'Le paiement n\'a pas abouti. Rien n\'a été débité.'; e.hidden = false; }
}
async function payConfirm(g) {
  if (!PAYCO || !PAYCO.confirm) return;
  g.disabled = true; g.classList.add('busy'); const e = document.querySelector('#sheet .pay-err'); if (e) e.hidden = true;
  try { await PAYCO.confirm(); } catch (x) { console.warn('paiement erreur', x && (x.message || x)); payErr(); }
}
async function payDone(sid) { // Stripe dit « fini » : on vérifie auprès du serveur avant de débloquer
  let r; try { r = await payApi('/pay/check', { sid }); } catch (e) {}
  payFinish(r);
}
function payFinish(r) {
  payDrop(); if (r && r.paid) Object.keys(PSESS).forEach(k => delete PSESS[k]); // session utilisée : la prochaine sera neuve
  if (!r || !r.paid) { closeSheet(); return toast('Paiement non confirmé. Rien n\'a été débité.', false); }
  if (r.how === 'm') { S.premium = true; ls.set('cplie-premium', '1'); if (r.customer) { ls.set('cplie-cus', r.customer); meLink(r.customer); } }
  else if (pwCtx() === 'real') { S.real.paid = true; S.real.pid = r.id; repSave(S.real); } else addCredit(r.id);
  payDB('readwrite', st => st.delete('k'));
  S.justPaid = r.how; hap([16, 40, 24]); cvUnlocked(r.how);
}
async function paySave(how) {
  const R = S.real, c = pwCtx();
  return payDB('readwrite', st => st.put({ t: Date.now(), how, ctx: c, doc: S.doc,
    real: c === 'real' && R ? { data: R.data, lang: R.lang, demo: R.demo || null, dosId: R.dosId || null, dosH: R.dosH, pages: (R.pages || []).map(p => ({ blob: p.blob, quad: p.quad })) } : null }, 'k'));
}
const SID = (() => { try { const v = new URLSearchParams(location.search).get('sid'); if (v && /^cs_\w+$/.test(v)) { history.replaceState(null, '', location.pathname); return v; } } catch (e) {} return null; })();
async function payBackSid() { // retour après un moyen de paiement qui redirige (rare)
  let r; try { r = await payApi('/pay/check', { sid: SID }); } catch (e) {}
  if (!r || !r.paid) return toast('Paiement non confirmé. Rien n\'a été débité.', false);
  if (r.how === 'm') { ls.set('cplie-premium', '1'); if (r.customer) { ls.set('cplie-cus', r.customer); meLink(r.customer); } } else addCredit(r.id);
  PAIDX = r.how; return payBack();
}
let PAIDX = null;
async function payBack() {
  const PAID = PAIDX;
  const sv = await payDB('readwrite', st => st.get('k')); payDB('readwrite', st => st.delete('k'));
  const fresh = sv && Date.now() - sv.t < 3 * 3600e3 && sv.how === PAID;
  if (PAID === 'm') S.premium = true;
  if (fresh && sv.ctx === 'real' && sv.real && sv.real.data) {
    const r = sv.real;
    S.real = { data: r.data, lang: r.lang, demo: r.demo || undefined, dosId: r.dosId, dosH: r.dosH, pages: r.pages.map(p => ({ blob: p.blob, quad: p.quad, url: URL.createObjectURL(p.blob) })) };
    if (PAID === 'u') { S.real.pid = useCredit(); S.real.paid = true; repSave(S.real); }
    S.stack = ['accueil']; S.screen = 'reel'; render(null); S.after = 'dossier'; S.justPaid = PAID;
    return cvUnlocked(PAID);
  }
  S.after = 'stay'; S.stack = []; S.screen = 'accueil'; render(null);
  cvCelebrate({ prem: PAID === 'm', test: true, cta: CEL.fr.next, sub: PAID === 'm' ? 'Bienvenue dans Premium. Tous tes courriers sont couverts.' : 'Ton prochain courrier est déjà payé.', pay: PAID === 'm' ? '' : '1,99 € · confirmé' });
}
const freeLeft = () => false; // décision fondateur : rien d'offert (1,99 € le courrier ou abonnement)
/* Le gain de CE courrier : uniquement ce que l'analyse a trouvé (jamais inventé) */
function pwGain() {
  const c = pwCtx();
  if (c === 'real') { const { G, g, t } = gainOf(S.real.data); return { g, t, sens: G.sens }; }
  if (c === 'doc' && (S.doc === 'recouv' || S.doc === 'amende')) return { g: FIND[S.doc].big, t: 0, sens: 'evite' };
  return { g: 0, t: 0 };
}
const pwEur = g => g.toLocaleString('fr-FR', { minimumFractionDigits: g % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
function paywall() {
  const c = pwCtx(), lg = pwLang(), L = langOf(lg), T = pwT, free = freeLeft() && c !== 'profil', demoEx = c === 'real' && S.real.demo;
  if (c === 'profil' || free) S.plan = 'm';
  const plan = S.plan || 'm', { g, t, sens } = pwGain();
  const what = sens === 'recupere' ? T('rec') : sens === 'economise' ? T('eco') : T('ev');
  const roi = g >= 4 ? Math.floor(g / (plan === 'm' && c !== 'profil' ? 4.99 : 1.99)) : 0;
  const hero = c === 'profil' ? `<div class="cv-hd">${ob('diamant', 84)}<div><h3>${T('premT')}</h3><p>${T('premS')}</p></div></div>`
    : g ? `<div class="cv-win v8w"><span class="gl" aria-hidden="true"><i></i><i></i></span>${v8Letter('−' + pwEur(g).replace(' €', '&nbsp;€'), T('plie') || 'Prête')}<small class="cv-k">${T('ready')}</small><div class="cv-big" dir="ltr"><b data-cvc="${g}">${pwEur(g)}</b></div><p class="cv-what">${what} <span class="cv-for">${T('forP')(free ? `<em dir="ltr">0 €</em>` : plan === 'm' ? '4,99 €' : '1,99 €')}</span></p>${!free && roi >= 2 ? `<span class="cv-roi">${T('roiL')} <b dir="ltr">×${roi}</b></span>` : ''}</div>`
    : `<div class="cv-win v8w"><span class="gl" aria-hidden="true"><i></i><i></i></span>${v8Letter('', '')}<small class="cv-k">${T('ready')}</small>${t ? `<div class="cv-big t" dir="ltr"><b>≈ ${dur(t)}</b></div><p class="cv-what">${T('time')}</p>` : `<div class="cv-big t" dir="auto"><b>${T('plie')}</b></div><p class="cv-what">${T('incU')[1]}</p>`}</div>`;
  const inc = (plan === 'm' || free ? T('incM') : T('incU'));
  const feats = () => `<ul class="cv-feat">${[[0, 'pile'], [3, 'aides'], [2, 'bouclier'], [5, 'avion']].map(([k, o], i) => `<li style="--i:${i}">${ob(o, 46)}<span>${T('feat')[k][0]}</span></li>`).join('')}</ul>`;
  const list = l => `<ul class="cv-inc">${l.map((x, i) => `<li style="--i:${i}"><i>${I('check', 12, 'currentColor', 3.2)}</i>${x}</li>`).join('')}</ul>`;
  const plans = `<div class="pw-plans cv-plans" role="radiogroup" aria-label="Formule">
      <button role="radio" aria-checked="${plan === 'm'}" class="pw-plan ${plan === 'm' ? 'on' : ''}" data-act="plan" data-p="m"><span class="pp-badge">${T('reco')}</span><b>${T('m')}</b><span class="pp-price" dir="ltr">4,99 €<small>${T('month')}</small></span><small>${T('day')}</small><i class="cv-rd"></i></button>
      <button role="radio" aria-checked="${plan === 'u'}" class="pw-plan ${plan === 'u' ? 'on' : ''}" data-act="plan" data-p="u"><b>${T('u')}</b><span class="pp-price" dir="ltr">1,99 €</span><small>${T('uS')}</small><i class="cv-rd"></i></button>
    </div>`;
  const body = free ? `
    <div class="cv-gift"><span class="cv-gi">${I('gift', 20, 'currentColor', 2.2)}</span><div><b>${T('giftT')}</b><small>${T('giftS')}</small></div></div>
    ${list(T('incU'))}
    <button class="btn cv-pay" data-act="usefree">${I('gift', 19, 'currentColor', 2.4)}${T('useFree')}</button>
    <p class="cv-after">${demoEx ? T('exNote') + ' ' : ''}${T('after')}</p>
    <button class="linkbtn cv-alt" data-act="subscribe">${T('goPrem')}${I('arrow-right', 15, 'currentColor', 2.4)}</button>`
    : `${c === 'profil' ? '' : plans}
    ${plan === 'm' || c === 'profil' ? feats() : list(inc)}
    ${(w => `<button class="btn cv-pay${w ? ' cv-2l' : ''}" data-act="subscribe"><span>${plan === 'm' || c === 'profil' ? T('payM') : T('payU')}</span>${w ? walSub() : ''}</button>${w ? walHint() : ''}
    <p class="cv-after"${w ? ' hidden' : ''}>${plan === 'm' || c === 'profil' ? T('foot') : T('footU')}</p>`)(realPay() && walLikely(pwHow()))}`;
  return `<div class="pw cv-pw v8 v8pw ${free ? 'is-free' : ''}" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${lg}">
    ${realPay() ? `<div class="cv-demo cv-safe"><i></i>Paiement sécurisé par Stripe · mode test</div>` : `<div class="cv-demo"><i></i>${T('demo')}</div>`}
    ${hero}
    ${body}
  </div>`;
}
/* Gains repérés sur les courriers débloqués (estimations de l'analyse, rien d'inventé) */
function cvLog() {
  const c = pwCtx(), { g, t } = pwGain(), key = c === 'real' ? S.real : S.doc;
  S.gains = S.gains || []; if (!g && !t) return g;
  if (!S.gains.some(x => x.key === key)) S.gains.push({ key, g, t });
  return g;
}
/* Moment de célébration : le courrier se plie en trois et reçoit le sceau C-Plié (« c'est plié »).
   o = { prem, g, gl, pay, sub, cta } ; then() = suite (après le bouton). */
const CEL = {
  fr: { t: 'C-Plié', s: 'Ta solution est prête.', sP: 'Bienvenue dans Premium.', on: 'Sur ce courrier', offer: 'Ton offre', premOn: 'Premium · actif', pay: 'Paiement', go: 'Voir ma solution', next: 'Continuer', test: 'Mode test : aucune vraie carte débitée.' },
  en: { t: 'C-Plié', s: 'Your solution is ready.', sP: 'Welcome to Premium.', on: 'On this letter', offer: 'Your plan', premOn: 'Premium · active', pay: 'Payment', go: 'See my solution', next: 'Continue', test: 'Test mode: no real card charged.' },
  ar: { t: 'C-Plié', s: 'حلّك جاهز.', sP: 'مرحبًا بك في Premium.', on: 'في هذه الرسالة', offer: 'اشتراكك', premOn: 'Premium · مفعّل', pay: 'الدفع', go: 'اعرض الحل', next: 'متابعة', test: 'وضع تجريبي: لم تُخصم أي بطاقة.' },
  es: { t: 'C-Plié', s: 'Tu solución está lista.', sP: 'Bienvenido a Premium.', on: 'En esta carta', offer: 'Tu plan', premOn: 'Premium · activo', pay: 'Pago', go: 'Ver mi solución', next: 'Continuar', test: 'Modo prueba: no se cobró ninguna tarjeta.' }
};
function cvCelebrate(o, then) {
  const lg = pwLang(), C = CEL[lg] || CEL.fr, host = document.getElementById('app'); let done = false;
  const el = document.createElement('div');
  el.className = 'cv-cel'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', C.t); el.dir = langOf(lg)[3] ? 'rtl' : 'ltr';
  const face = `<i class="cl-l w1"></i><i class="cl-l"></i><i class="cl-l w2"></i>`;
  const rows = o.rowsHTML || [
    o.g ? `<div class="cl-row"><span>${C.on}</span><b class="cl-g" dir="ltr">${pwEur(o.g)}<small>${o.gl || ''}</small></b></div>` : '',
    o.prem ? `<div class="cl-row"><span>${C.offer}</span><b class="cl-p">${I('crown', 14, 'currentColor', 2.2)}${C.premOn}</b></div>` : '',
    o.pay ? `<div class="cl-row"><span>${C.pay}</span><b>${I('check', 14, 'currentColor', 2.8)}${o.pay}</b></div>` : ''
  ].join('');
  el.innerHTML = `<div class="cl-glow" aria-hidden="true"></div>
    <div class="cl-in">
      <div class="cl-stage" aria-hidden="true">
        <div class="cl-paper">
          <div class="cl-pn top"><div class="cl-f">${`<i class="cl-hd"></i>` + face}</div><div class="cl-b"><span class="cl-flapw"><span class="cl-flap"></span></span></div></div>
          <div class="cl-pn mid"><div class="cl-f"><i class="cl-l w1"></i><i class="cl-hl"></i><i class="cl-l w2"></i></div></div>
          <div class="cl-pn bot"><div class="cl-f">${face}</div><div class="cl-b"></div></div>
          <span class="cl-sheen"></span>
        </div>
        <span class="cl-seal">${brandIcon(40)}</span>
      </div>
      <h2 class="cl-t"><span>${C.t}</span></h2>
      <p class="cl-s">${o.sub || (o.prem ? C.sP : C.s)}</p>
      ${rows ? `<div class="cl-card">${rows}</div>` : ''}
    </div>
    <div class="cl-foot">
      <button class="btn cl-go">${o.cta || C.go}${I('arrow-right', 18, '#fff', 2.4)}</button>
      ${o.share ? `<button class="btn ghost cl-sh">${I('share', 18, 'currentColor', 2.2)}Partager mon gain</button>` : ''}
      ${o.test ? `<small>${C.test}</small>` : ''}
    </div>`;
  const end = () => { if (done) return; done = true; el.classList.add('bye'); then && then(); setTimeout(() => el.remove(), 420); };
  el.querySelector('.cl-go').addEventListener('click', end);
  const sh = el.querySelector('.cl-sh'); if (sh) sh.addEventListener('click', () => shareText(o.share));
  host.appendChild(el);
  if (o.hap) setTimeout(() => hap([16, 40, 24]), 1100);
}
/* Après paiement / courrier offert : où aller */
function cvUnlocked(how) {
  const c = pwCtx(), g = cvLog(), prem = how === 'm', sens = pwGain().sens, lg = pwLang();
  const gl = { fr: { recupere: 'à récupérer', economise: 'économisés', evite: 'évités' }, en: { recupere: 'to get back', economise: 'saved', evite: 'avoided' }, es: { recupere: 'por recuperar', economise: 'ahorrados', evite: 'evitados' }, ar: { recupere: 'تسترجعها', economise: 'توفّرها', evite: 'تتجنّبها' } }[lg] || {};
  const paid = realPay() || !!S.justPaid, test = paid; S.justPaid = null;
  const pay = paid && !prem ? (lg === 'fr' ? '1,99 € · confirmé' : '€1.99 ✓') : '';
  if (c === 'real') { S.real.paid = true; if (how === 'free' && !S.real.demo) S.freeUsed = 'reel'; }
  else if (how !== 'm' && c === 'doc') S.freeUsed = S.doc;
  if (prem) S.premium = true;
  closeSheet();
  const amende = c === 'doc' && S.doc === 'amende';
  if (amende) S.reminders = true;
  const C = CEL[lg] || CEL.fr;
  cvCelebrate({ prem, g: c === 'profil' ? 0 : g, gl: gl[sens || 'evite'], pay, test, sub: amende ? pwT('remind') : null, cta: c === 'real' || c === 'doc' && !amende ? C.go : C.next }, () => {
    if (c === 'real') return openDossier();
    if (c === 'profil' || amende) return rerender();
    go(S.after || 'solutions');
  });
}
function resultCAF() {
  const d = DOCS.caf, n = daysLeft(d.deadline), u = urg(n);
  return `
<section class="screen light dm">
  ${hdr('Courrier analysé', true, `<button class="iconbtn" data-act="toast" data-msg="Lien de partage copié" aria-label="Partager">${I('share', 19)}</button>`)}
  <div class="scroll pad">
    <div class="from">${sender('caf')}<div><b>CAF</b><span>Reçu le ${d.received}</span></div><span class="pill red">${I('circle-alert', 15, 'currentColor', 2.4)}Action requise</span></div>
    ${findCard('caf')}
    <div class="amount-card">
      <span class="sens pay">${I('arrow-up-right', 14, 'currentColor', 2.4)}Tu dois payer</span>
      <div class="amt"><span data-count="${d.amount}">${fmtE(d.amount)}</span></div>
      <p>${d.headline.replace('te réclame', 'te réclame cette somme')}.</p>
    </div>
    <div class="facts">
      <div class="fact"><span class="fi violet">${I('calendar-days', 19, '#6A3DFF')}</span><small>Réponds avant le</small><b>${fmtD(d.deadline)}</b></div>
      <div class="fact"><span class="fi" style="background:${u.bg}">${I('clock-3', 19, u.fg)}</span><small>Il te reste</small><b>${n} jours <em style="color:${u.fg}">· ${u.t}</em></b></div>
    </div>
    <div class="summary"><div class="kicker">${I('sparkles', 16, '#6A3DFF')}EN RÉSUMÉ</div><p>${d.summary}</p></div>
    <button class="quote ${S.highlight ? 'open' : ''}" data-act="quote" aria-expanded="${S.highlight}">
      <span class="q-top">${I('file-text', 16, '#6A3DFF')}Voir la phrase sur ton courrier ${I('chevron-down', 16, '#6A3DFF')}</span>
      <span class="q-body"><span class="qi">${d.quote}</span></span>
    </button>
    <div class="rights card">
      <div class="tc-h"><b>Tes droits face à cette dette</b></div>
      <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Tu peux contester jusqu'au 2 février 2027</b><small>Par un recours amiable, gratuit, auprès de la Caf.</small>${law('r1421')}</span></div>
      <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Tu peux demander une remise de dette</b><small>Si ta situation est difficile et que tu n'as fait aucune fausse déclaration.</small>${law('l5532')}</span></div>
    </div>
    ${toolsHead('Outils pour ce courrier', 'Caf · dette')}
    <button class="tool-card sim" data-go="solutions">
      <span class="tc-txt"><b>Simuler un paiement en plusieurs fois</b><small>Vois combien tu paierais chaque mois</small></span>
      <span class="bars" aria-hidden="true">${[2, 3, 4, 6, 8, 10].map((m, i) => `<i style="--h:${Math.round(100 / m * 2.2)}%;--d:${i * .06}s"><em>${m}</em></i>`).join('')}</span>
    </button>
    <button class="tool-card" data-go="reponse">${I('file-text', 22, '#6A3DFF')}<span class="tc-txt"><b>Préparer ma lettre</b><small>Avec ton n° d'allocataire, prête à envoyer ou imprimer</small></span>${I('chevron-right', 18, '#A79FC4')}</button>
    <p class="affil">Organisme reconnu : CAF. C-Plié n'est pas affilié à la CAF.</p>
  </div>
  <div class="dock"><button class="btn" data-go="solutions">Voir mes ${SOLS.caf.length} solutions${I('arrow-right', 19, '#fff', 2.2)}</button></div>
</section>`;
}

function resultAmende() {
  const d = DOCS.amende;
  const cur = d.tiers.findIndex(t => !t.until || TODAY <= t.until);
  const n = daysLeft(d.tiers[0].until), u = urg(n);
  return `
<section class="screen light dm">
  ${hdr('Courrier analysé', true, `<button class="iconbtn" data-act="toast" data-msg="Lien de partage copié" aria-label="Partager">${I('share', 19)}</button>`)}
  <div class="scroll pad">
    <div class="from">${sender('amende')}<div><b>ANTAI · radar</b><span>Avis envoyé le ${d.received}</span></div><span class="pill red">${I('circle-alert', 15, 'currentColor', 2.4)}À payer</span></div>
    ${findCard('amende')}
    ${toolsHead('Ton passage au radar', 'Reconstitué à partir de ton avis')}
    ${mapCard(d.radar)}
    ${speedo(d.radar)}
    ${pointsCard()}
    <div class="amount-card">
      <span class="sens pay">${I('arrow-up-right', 14, 'currentColor', 2.4)}Tu dois payer à l'État</span>
      <div class="amt"><span data-count="45">45&nbsp;€</span><small>aujourd'hui</small></div>
      <p>${d.title} · contravention de 3e classe.</p>
    </div>
    <div class="tiers" role="list" aria-label="Évolution du montant">
      ${d.tiers.map((t, i) => `<div role="listitem" class="tier ${i === cur ? 'now' : i < cur ? 'past' : ''}">
        <span class="dot"></span><div><b>${t.amount} €</b>${i === cur ? `<span class="pill violet sm">Maintenant</span>` : `<small>${t.label}</small>`}</div><span class="tn">${i === cur ? `<b class="tl">${t.label}</b>` : ''}${t.note}</span></div>`).join('')}
    </div>
    <div class="facts one"><div class="fact row"><span class="fi" style="background:${u.bg}">${I('clock-3', 19, u.fg)}</span><div><small>Pour payer 45 € au lieu de 68 €, il te reste</small><b>${n} jours <em style="color:${u.fg}">· ${u.t}</em></b></div></div></div>
    <div class="summary"><div class="kicker">${I('sparkles', 16, '#6A3DFF')}EN RÉSUMÉ</div><p>${d.summary}</p></div>
    ${toolsHead('Que faire maintenant ?', 'Selon qui conduisait')}
    ${whoCard()}
    ${avisCheck()}
    ${telepayBox(false)}
    <p class="affil">Organisme reconnu : ANTAI. C-Plié n'est pas affilié à l'ANTAI. Données d'exemple fictives.</p>
  </div>
  <div class="dock two">
    <button class="btn off" data-act="paysheet">${I('euro', 18, '#fff', 2.2)}<span class="ob-t">Payer 45 €<small>${I('shield-check', 12, '#BFF5DB', 2.4)}Sur amendes.gouv.fr, site officiel</small></span></button>
    <button class="btn ghost" data-act="contest">Je ne suis pas d'accord</button>
  </div>
</section>`;
}
function resultRecouv() {
  const d = DOCS.recouv, w = v => (v / d.amount * 100).toFixed(1) + '%';
  return `
<section class="screen light dm">
  ${hdr('Courrier analysé', true, `<button class="iconbtn" data-act="toast" data-msg="Lien de partage copié" aria-label="Partager">${I('share', 19)}</button>`)}
  <div class="scroll pad">
    <div class="from">${sender('recouv')}<div><b>Arvel · recouvrement</b><span>Pour ${d.creditor} · reçu le ${d.received}</span></div><span class="pill amber">${I('shield-alert', 15, 'currentColor', 2.4)}À vérifier</span></div>
    ${findCard('recouv')}
    <div class="calm card">${I('shield-check', 22, '#047857', 2.2)}<div><b>Respire : ce n'est ni un huissier, ni un tribunal.</b><small>C'est une société payée par ${d.creditor} pour te relancer. Elle ne peut rien saisir et ne peut pas te forcer à payer sans décision d'un juge.</small></div></div>
    ${toolsHead('Outils pour ce courrier', 'Recouvrement de dette')}
    <div class="tool-card checks">
      <div class="tc-h"><b>Contrôle de la lettre</b><span class="pill amber sm">1 anomalie</span></div>
      <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Créancier nommé</b><small>${d.creditor}, ton ancien opérateur internet.</small></span></div>
      <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Sommes détaillées</b><small>Principal, frais et pénalités apparaissent séparément.</small></span></div>
      <div class="ck no">${I('circle-x', 18, '#C21740', 2.2)}<span><b>Mention légale obligatoire absente</b><small>Une mise en demeure de recouvrement doit reproduire l'article L111-8 sur les frais. Elle n'y est pas.</small>${law('r1244')}</span></div>
      <div class="ck warn">${I('triangle-alert', 18, '#9A5B00', 2.2)}<span><b>« Sous 8 jours » : délai choisi par la société</b><small>Rien ne se déclenche automatiquement le 9 décembre.</small></span></div>
    </div>
    <div class="tool-card presc">
      <div class="tc-h"><b>Est-ce que la dette est trop vieille ?</b><span class="pill violet sm">Prescription</span></div>
      <div class="pr-line"><span class="pr-fill" style="--p:${Math.round((TODAY - new Date(2026, 2, 15)) / (new Date(2028, 2, 15) - new Date(2026, 2, 15)) * 100)}%"></span><i class="pr-now" style="left:${Math.round((TODAY - new Date(2026, 2, 15)) / (new Date(2028, 2, 15) - new Date(2026, 2, 15)) * 100)}%"><em>Aujourd'hui</em></i></div>
      <div class="pr-ends"><span>Facture<br><b>mars 2026</b></span><span>Prescrite en<br><b>mars 2028</b></span></div>
      <small>Une entreprise a 2 ans pour réclamer une facture en justice à un particulier. Ici, la dette n'est <b>pas prescrite</b> : elle reste due si elle est réelle. Les lettres de relance ne relancent pas ce délai.</small>${law('l2182')}
    </div>
    <div class="tool-card ladder">
      <div class="tc-h"><b>Ce qui peut vraiment arriver</b></div>
      <div class="ld now"><span class="ld-n">1</span><div><b>Lettres et appels</b><small>Tu es ici. Rien d'obligatoire, aucune saisie possible.</small></div><span class="pill violet sm">Maintenant</span></div>
      <div class="ld"><span class="ld-n">2</span><div><b>Le créancier saisit un juge</b><small>Injonction de payer. Un commissaire de justice te remet la décision : tu as 1 mois pour t'y opposer.</small>${law('c1416')}</div></div>
      <div class="ld"><span class="ld-n">3</span><div><b>Saisie possible</b><small>Seulement après une décision de justice devenue définitive.</small></div></div>
    </div>
    <p class="affil">Exemple fictif : Arvel et Lumio Télécom sont des noms inventés. C-Plié ne remplace pas un avocat : pour un litige important, appelle le 3039 (gratuit) pour être orienté vers un point-justice.</p>
  </div>
  <div class="dock"><button class="btn" data-go="solutions">Voir mes ${SOLS.recouv.length} solutions${I('arrow-right', 19, '#fff', 2.2)}</button></div>
</section>`;
}
V.resultat = () => (S.doc === 'amende' ? resultAmende() : S.doc === 'recouv' ? resultRecouv() : resultCAF()).replace(/<button class="iconbtn" data-act="toast" data-msg="Lien de partage copié"[^]*?<\/button>/, sayBtnHTML('demo'));

const SOLS = {
  caf: [
    { i: 'send', bg: '#E8F0FF', fg: '#2F6BFF', t: 'Rembourser en une fois', s: 'Un seul paiement de 487,32 € et c\'est terminé.' },
    { i: 'calendar-days', bg: '#EFEAFF', fg: '#6A3DFF', t: 'Payer en plusieurs fois', s: 'Tu choisis le nombre de mois. Je rédige la demande.' },
    { i: 'scale', bg: '#FFF1D6', fg: '#9A5B00', t: 'Contester leur calcul', s: 'Recours amiable si tes revenus ont été mal pris en compte.', law: 'r1421' },
    { i: 'heart-handshake', bg: '#E6F6F0', fg: '#047857', t: 'Demander une remise de dette', s: 'Si ta situation est difficile, la Caf peut annuler tout ou partie de la dette.', law: 'l5532' },
    { i: 'file-search', bg: '#F1EEF8', fg: '#5B5578', t: 'Demander le détail du calcul', s: 'Tu ne comprends pas d\'où vient la somme ? Demande-le avant de décider.' }
  ],
  recouv: [
    { i: 'hand-coins', bg: '#E6F6F0', fg: '#047857', t: 'Payer seulement ce que je dois', s: '179,80 €, sans les 69 € de frais. Je cite la loi pour toi.', law: 'l1118' },
    { i: 'circle-x', bg: '#FFE4EA', fg: '#C21740', t: 'Je ne dois rien', s: 'Tu avais résilié ou déjà payé : tu contestes la dette.' },
    { i: 'file-search', bg: '#FFF1D6', fg: '#9A5B00', t: 'Demander les preuves d\'abord', s: 'Contrat, factures et mandat de la société, avant de payer.', law: 'r1244' },
    { i: 'calendar-days', bg: '#EFEAFF', fg: '#6A3DFF', t: 'Payer en plusieurs fois', s: 'Un échéancier sur les 179,80 € seulement.' }
  ]
};
const CONTACT = {
  caf: { tel: '3230', t: 'Appeler la Caf · 3230', s: 'Service gratuit + prix de l\'appel. Pour une question sur ton dossier.' },
  recouv: { tel: '3039', t: 'Parler à un juriste · 3039', s: 'Gratuit et anonyme : le numéro du ministère de la Justice pour être orienté vers un point-justice.' }
};
const TIPS = {
  caf: '<b>Tu penses qu\'ils se trompent ?</b> Conteste ou demande le détail d\'abord : tu as jusqu\'au 2 février 2027.',
  recouv: '<b>Ne paie jamais les frais de recouvrement.</b> Sans décision de justice, la loi les met à la charge de l\'entreprise.'
};
V.solutions = () => {
  const L = SOLS[S.doc] || SOLS.caf;
  if (S.sol >= L.length) S.sol = 0;
  return `
<section class="screen light dm">
  ${hdr('Solutions')}
  <div class="scroll pad">
    <h1 class="h1">${L.length} solutions possibles</h1>
    <p class="sub">Choisis celle qui te correspond. Je prépare le reste.</p>
    <div class="tip">${I('lightbulb', 18, '#9A5B00')}<span>${TIPS[S.doc] || TIPS.caf}</span></div>
    <div role="radiogroup" aria-label="Solutions" class="sols">
      ${L.map((o, i) => `<button role="radio" aria-checked="${S.sol === i}" class="sol ${S.sol === i ? 'on' : ''}" data-sol="${i}">
        <span class="si" style="background:${o.bg}">${I(o.i, 24, o.fg)}</span><span class="st2"><b>${o.t}</b><small>${o.s}</small></span><span class="radio">${I('check', 14, '#fff', 3)}</span></button>`).join('')}
    </div>
    ${L[S.sol] && L[S.sol].law ? `<div class="sol-law">${I('book-open', 16, '#6A3DFF', 2.2)}<span>Ta lettre s'appuie sur la loi.${law(L[S.sol].law)}</span></div>` : ''}
    ${CONTACT[S.doc] ? `<a class="human" href="tel:${CONTACT[S.doc].tel}"><span class="hu-i">${I('phone', 18, '#0E9C8E', 2.2)}</span><span><b>${CONTACT[S.doc].t}</b><small>${CONTACT[S.doc].s}</small></span>${I('chevron-right', 18, '#A79FC4')}</a>` : ''}
    <div style="height:40px"></div>
  </div>
  <div class="dock"><button class="btn" data-go="reponse">Préparer ma lettre${I('arrow-right', 19, '#fff', 2.2)}</button></div>
</section>`;
};
function letterText() {
  const m = S.months, ref = S.refs.ref.trim(), PROFIL = [S.prof.nom, ...adrLines()];
  const base = { from: PROFIL, lieu: 'Lyon, le 5 décembre 2026', hello: 'Madame, Monsieur,', bye: 'Je vous prie d\'agréer, Madame, Monsieur, l\'expression de mes salutations distinguées.', sign: S.prof.nom };
  if (S.doc === 'recouv') {
    const d = DOCS.recouv, per = fmtE(Math.round(d.sure / m * 100) / 100), law = 'article L111-8 du code des procédures civiles d\'exécution';
    const L = [
      { objet: `Règlement du principal et contestation des frais · dossier ${d.dossier}`,
        body: `Je reconnais devoir le montant des factures de mars et avril 2026, soit 179,80 €, que je vous règle ce jour. En revanche, je conteste les frais de recouvrement (45,00 €) et de dossier (24,00 €) : sans titre exécutoire, ces frais restent à la charge du créancier (${law}).`,
        more: 'Je vous remercie de m\'indiquer sur quelle clause de mon contrat reposent les pénalités de retard de 12,60 €. À défaut, je ne les réglerai pas. Je considérerai ce dossier comme soldé à réception de mon règlement.' },
      { objet: `Contestation de créance · dossier ${d.dossier}`,
        body: 'Je conteste devoir cette somme : j\'ai résilié mon abonnement Lumio Télécom avant la période facturée et je ne suis redevable d\'aucune facture.',
        more: `Vous trouverez ci-joint la preuve de ma résiliation. Je vous demande de cesser toute relance et de me confirmer par écrit la clôture de ce dossier. Je rappelle que, sans titre exécutoire, aucuns frais de recouvrement ne peuvent m'être réclamés (${law}).`, pj: 'Pièce jointe : preuve de résiliation' },
      { objet: `Demande de justificatifs · dossier ${d.dossier}`,
        body: 'Avant tout règlement, je vous demande de me transmettre le contrat signé avec Lumio Télécom, le détail des factures réclamées et le mandat qui vous autorise à agir pour son compte.',
        more: `Je constate que votre courrier ne reproduit pas l'${law}, mention pourtant obligatoire, et que les frais de recouvrement réclamés ne sont pas dus sans titre exécutoire. Dans l'attente de ces documents, je ne procéderai à aucun paiement.` },
      { objet: `Proposition d'échéancier · dossier ${d.dossier}`,
        body: `Je reconnais devoir le montant des factures de mars et avril 2026, soit 179,80 €. Ma situation ne me permet pas de régler cette somme en une fois : je vous propose ${m} mensualités de ${per}, à partir de janvier 2027.`,
        more: `Les frais de recouvrement et de dossier (69,00 €) ne sont pas dus sans titre exécutoire (${law}). Je vous remercie de me confirmer votre accord par écrit.` }
    ][Math.min(S.sol, 3)];
    const dos = fv('dos', d.dossier), cre = fv('cre', d.creditor);
    return { ...base, ...L, ref: dos, idLabel: 'Réf. dossier', idVal: dos, refLine: `Réf. dossier : ${dos} · Créancier : ${cre}`,
      dest: [fv('dest', 'Arvel Recouvrement'), 'Service clients', '69003 Lyon'], mail: 'contact@arvel.example',
      intro: 'J\'ai bien reçu votre courrier du 1er décembre 2026 me réclamant la somme de 261,40 € pour le compte de Lumio Télécom.' };
  }
  const per = fmtE(Math.round(DOCS.caf.amount / m * 100) / 100), indu = 'indu d\'aide personnalisée au logement de 487,32 €';
  const L = [
    { objet: `Remboursement d'un ${indu}`, to: 'Service des prestations',
      body: 'Je vous informe que je souhaite rembourser cette somme en une seule fois, sans retenue sur mes prestations à venir.',
      more: 'Je vous remercie de bien vouloir m\'indiquer les modalités de paiement ainsi que la référence à rappeler lors de mon règlement.' },
    { objet: `Demande d'échéancier pour un ${indu}`, to: 'Service des prestations',
      body: `Ma situation financière ne me permet pas de rembourser cette somme en une seule fois. Je sollicite donc un échéancier de ${m} mensualités de ${per}, à compter de janvier 2027.`,
      more: 'Je reste à votre disposition pour vous transmettre tout justificatif de ma situation.' },
    { objet: `Recours amiable contre une décision d'${indu}`, to: 'À l\'attention de la Commission de recours amiable',
      body: 'Je forme un recours amiable contre cette décision, conformément aux articles L142-4 et R142-1 du code de la sécurité sociale : mes revenus de cette période ne me semblent pas avoir été correctement pris en compte. Je vous demande de bien vouloir réexaminer mon dossier.',
      more: 'Dans l\'attente de votre réponse, je vous remercie de bien vouloir suspendre le recouvrement de cette somme. Vous trouverez ci-joint mes justificatifs de revenus pour la période concernée.',
      pj: 'Pièces jointes : justificatifs de revenus de juillet à septembre 2026' },
    { objet: `Demande de remise de dette · ${indu}`, to: 'Service des prestations',
      body: 'Ma situation financière est aujourd\'hui précaire et ne me permet pas de rembourser cette somme. En application de l\'article L553-2 du code de la sécurité sociale, je vous demande de bien vouloir m\'accorder une remise totale ou partielle de cette dette.',
      more: 'Je n\'ai fait aucune fausse déclaration. Vous trouverez ci-joint les justificatifs de mes ressources et de mes charges actuelles.',
      pj: 'Pièces jointes : justificatifs de ressources et de charges' },
    { objet: `Demande de détail du calcul · ${indu}`, to: 'Service des prestations',
      body: 'Afin de comprendre l\'origine de cette somme, je vous remercie de me communiquer le détail du calcul : les ressources retenues pour chaque mois et le motif précis du réexamen de mes droits.',
      more: 'Dans l\'attente de ces éléments, je me réserve la possibilité de contester cette décision dans le délai de recours.' }
  ][Math.min(S.sol, 4)];
  const al = fv('alloc', '1234567 X');
  return { ...base, ...L, ref, idLabel: 'N° allocataire', idVal: al, refLine: `N° allocataire : ${al}${ref ? ` · Réf. du courrier : ${ref}` : ''}`,
    dest: [fv('dest', 'Caf'), L.to, 'TSA 00000, 69000 Lyon'],
    intro: 'J\'ai bien reçu votre courrier du 2 décembre 2026 m\'informant d\'un trop-perçu d\'aide personnalisée au logement de 487,32 € pour la période de juillet à septembre 2026.' };
}
function letterPlain() {
  const t = letterText();
  return [t.from.join('\n'), t.dest.join('\n'), t.lieu, `Objet : ${t.objet}\n${t.refLine}`,
    t.hello, t.intro, t.body, t.more, t.bye, t.sign, t.pj || ''].filter(Boolean).join('\n\n');
}
const mailSubject = () => letterText().objet;
function mailBody() {
  const t = letterText();
  return [t.hello, t.intro, t.body, t.more, t.bye, `${t.sign}\n${t.from[1]}, ${t.from[2]}\n${t.refLine}`, t.pj ? t.pj.replace('Pièce jointe', 'En pièce jointe').replace('Pièces jointes', 'En pièces jointes') : ''].filter(Boolean).join('\n\n');
}
function letterHTML(kind) {
  const t = letterText(), refH = S.doc === 'caf' ? (t.ref ? esc(t.ref) : '<mark>à compléter</mark>') : '';
  return `<article class="lt ${kind}">
    <div class="lt-from"><b>${t.from[0]}</b><span>${t.from[1]}</span><span>${t.from[2]}</span></div>
    <div class="lt-to"><b>${t.dest[0]}</b><span>${t.dest[1]}</span><span>${t.dest[2]}</span></div>
    <div class="lt-date">${t.lieu}</div>
    <div class="lt-obj"><b>Objet :</b> ${t.objet}</div>
    <div class="lt-ref">${S.doc === 'caf' ? `N° allocataire : ${t.idVal} · Réf. du courrier : <span data-refout>${refH}</span>` : t.refLine}</div>
    <p>${t.hello}</p><p>${t.intro}</p><p class="ls-key">${t.body}</p><p>${t.more}</p><p>${t.bye}</p>
    <div class="lt-sign">${kind === 'pdf' ? '<span>Signature</span>' : ''}<b>${t.sign}</b></div>
    ${t.pj ? `<div class="lt-pj">${t.pj}${needs().some(n => attOf(n.k).length) ? ` (${needs().flatMap(n => attOf(n.k)).map(f => esc(f.name)).join(', ')})` : ''}</div>` : ''}
  </article>`;
}
V.reponse = () => {
  return `
<section class="screen light dm">
  ${hdr('Ta réponse')}
  <div class="scroll pad">
    ${(S.doc === 'caf' && S.sol === 1) || (S.doc === 'recouv' && S.sol === 3) ? `<div class="stepper card">
      <div><b>Combien de mois ?</b><small>${fmtE(Math.round((S.doc === 'caf' ? DOCS.caf.amount : DOCS.recouv.sure) / S.months * 100) / 100)} par mois</small></div>
      <div class="sp"><button class="iconbtn sm" data-months="-1" aria-label="Moins de mois">${I('minus', 18)}</button><output aria-live="polite">${S.months}</output><button class="iconbtn sm" data-months="1" aria-label="Plus de mois">${I('plus', 18)}</button></div>
    </div>` : ''}
    <div class="refs card">
      <div class="refs-h"><b>Infos du dossier</b><span class="pill ${refsOk() ? 'green' : 'amber'}" data-refpill>${refsOk() ? '5/5 vérifiées' : '4/5 vérifiées'}</span></div>
      ${(S.doc === 'recouv' ? REFS_R : REFS).map(r => r.v ? `<label class="ref-row ed"><span class="ref-ok">${I('check', 13, '#fff', 3)}</span><span class="rt"><small>${r.l} <em class="src">· ${r.src === 'profil' ? 'ton profil' : 'lu sur le courrier'}</em></small><input data-edit="${r.k}" value="${esc(fv(r.k, r.v))}" autocomplete="off" aria-label="${r.l}"></span><span class="pen">${I('pencil', 15, '#6A3DFF', 2.2)}</span></label>` :
      `<label class="ref-row miss" for="ref-in"><span class="ref-warn">!</span><span class="rt"><small>${r.l} · à compléter</small><input id="ref-in" data-ref="${r.k}" value="${esc(S.refs.ref)}" placeholder="Ex. : 2026-IND-48213" autocomplete="off"><em>${r.hint}</em></span></label>`).join('')}
    </div>
    ${attCard()}
    ${letterHTML('screen')}
    <p class="note">${I('info', 15, '#6B6585')}Relis bien ta lettre. C-Plié ne l'envoie jamais à ta place.</p>
    <div style="height:96px" aria-hidden="true"></div>
  </div>
  <div class="dock two">
    <p class="needref-hint" data-needhint ${refsOk() ? 'hidden' : ''}>${I('lock', 14, '#9A5B00', 2.2)}Ajoute la référence de ton courrier en haut pour débloquer l'envoi.</p>
    <button class="btn" data-act="send" ${refsOk() ? '' : 'disabled'} data-needref>${I('send', 19, '#fff')}Envoyer ma lettre</button>
    <button class="btn ghost" data-go="pdf" ${refsOk() ? '' : 'disabled'} data-needref>${I('file-text', 18, 'currentColor')}Lettre PDF à imprimer</button>
  </div>
</section>`;
};

function okBurst() {
  const cols = ['#9273FF', '#FF6FB1', '#FFC83D', '#34D399', '#5AA9FF', '#C4B2FF'];
  const conf = Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2 + (i % 3) * .2, d = 95 + (i * 37) % 70; return `<i style="--x:${(Math.cos(a) * d).toFixed(0)}px;--y:${(Math.sin(a) * d - 20).toFixed(0)}px;--r:${(i * 67) % 360}deg;--c:${cols[i % 6]};--w:${[7, 5, 9, 4][i % 4]}px;--h:${[12, 5, 4, 10][i % 4]}px;--dl:${(i % 5) * .03}s"></i>`; }).join('');
  const rays = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg"></i>`).join('');
  return `<div class="ok-rays">${rays}</div><div class="ok-conf">${conf}</div>
  <div class="ok-badge"><span class="ok-glow"></span><svg viewBox="0 0 120 120"><defs><linearGradient id="okg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5EEAB0"/><stop offset="1" stop-color="#10B981"/></linearGradient></defs>
    <circle cx="60" cy="60" r="50" fill="url(#okg)" class="ok-disc"/><circle cx="60" cy="60" r="56" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round" pathLength="100" class="ok-ring"/>
    <path d="M38 61 L53 76 L83 45" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" pathLength="100" class="ok-check"/></svg></div>`;
}
function envAnim() {
  const t = letterText();
  return `<div class="ok-stage env" aria-hidden="true">
    <div class="ok-env">
      <div class="env-back"></div>
      <div class="env-letter"><b>${esc(t.objet.split(' · ')[0])}</b><i></i><i></i><i></i><i style="width:60%"></i><em>${esc(t.sign)}</em></div>
      <div class="env-front"></div>
      <div class="env-flap"></div>
      <div class="env-seal"><svg viewBox="0 0 40 40" width="16" height="16" aria-hidden="true"><path d="M4 18.5 35 5.5 27.5 35 19 24z" fill="#fff"/><path d="M19 24 35 5.5 15.5 21.5z" fill="#E9E2FF"/></svg></div>
    </div>
    <div class="ok-trail">${Array.from({ length: 7 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
    ${okBurst()}
  </div>`;
}
function receiptAnim() {
  return `<div class="ok-stage rec" aria-hidden="true">
    <div class="rec-wrap">
      <div class="rec-slot"></div>
      <div class="rec-clip"><div class="rec-paper">
        <b>ANTAI · Amende</b><span>Avis n° 2026 1083 2811</span><hr>
        <div><span>Montant</span><b>45,00 €</b></div><div><span>Tarif</span><b>minoré</b></div><div><span>Date</span><b>05/12/2026</b></div><div><span>Économie</span><b class="g">−23,00 €</b></div>
        <i class="zig"></i>
      </div></div>
      <div class="rec-stamp">PAYÉ</div>
    </div>
    ${okBurst()}
  </div>`;
}
V.regle = () => {
  const paid = S.doc === 'amende', rc = S.doc === 'recouv', sl = (SOLS[S.doc] || SOLS.caf)[S.sol];
  const contest = S.doc === 'caf' && S.sol === 2;
  const steps = paid ? [
    ['check', 'Amende payée', 'Aujourd\'hui · 45 € au lieu de 68 €', 'done'],
    ['file-check', 'Preuve rangée dans ton coffre', 'Ton reçu de paiement, toujours avec toi', 'done'],
    ['calendar-days', 'Ton point revient', 'Le 5 juin 2027, si aucune nouvelle infraction', 'next']
  ] : [
    ['check', rc ? 'Lettre envoyée à Arvel' : 'Lettre envoyée à la Caf', 'Aujourd\'hui, 5 déc. 2026', 'done'],
    ['clock-3', 'Réponse attendue', contest ? 'La commission a 2 mois pour répondre' : 'Je surveille tes nouveaux courriers', 'now'],
    ['bell-ring', 'Je te relance', 'Le 5 janv. 2027 si rien n\'arrive', 'next']
  ];
  return `
<section class="screen light okscreen dm">
  <div class="scroll" style="padding-bottom:130px">
  <div class="ok-wrap">
    ${paid ? receiptAnim() : envAnim()}
    <div class="ok-txt">
      <h1>${paid ? 'Amende réglée' : 'Lettre envoyée'}</h1>
      <p>${paid ? 'Payée au tarif minoré. Tu ne pourras plus la contester, mais c\'est terminé.' : `Je te préviens dès que ${rc ? 'Arvel' : 'la Caf'} répond.`}</p>
      ${paid || rc ? `<div class="ok-gain"><b data-count="${paid ? 23 : 69}">${paid ? 23 : 69} €</b><span>${paid ? 'économisés' : 'de frais refusés'}</span></div>` : ''}
    </div>
  </div>
  <div class="card ok-next">
    <b class="ok-h">Et maintenant ?</b>
    ${steps.map((x, i) => `<div class="ok-step ${x[3]}" style="--i:${i}"><span class="ok-dot">${I(x[0], 15, x[3] === 'done' ? '#fff' : x[3] === 'now' ? '#6A3DFF' : '#8E87A8', 2.6)}</span><div><b>${x[1]}</b><small>${x[2]}</small></div></div>`).join('')}
  </div>
  <div class="card recap ok-recap">
    <div class="from">${sender(paid ? 'amende' : S.doc, 44)}<div><b>${paid ? 'ANTAI · amende' : rc ? 'Arvel · dette' : 'Caf · trop-perçu'}</b><span>${paid ? 'Payée' : 'Envoyée'} le 5 déc. 2026</span></div><span class="pill green">${I('check', 13, 'currentColor', 3)}${paid ? 'Payée' : 'Envoyée'}</span></div>
    ${paid ? '' : `<hr><div class="kv"><span>Ta demande</span><b>${sl ? sl.t : ''}</b></div>`}
  </div>
  </div>
  <div class="dock"><button class="btn" data-go="accueil" data-reset="1">Voir mes courriers${I('arrow-right', 19, '#fff', 2.2)}</button></div>
</section>`;
};

const fmtS = d => `${d.getDate() === 1 ? '1er' : d.getDate()}\u00a0${MOIS[d.getMonth()]}`; // « 2 janv. »
const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
function docRow(id, v8) { // exemples fictifs : ce qu'on y gagne, jamais un compte à rebours (leurs dates sont inventées)
  const d = DOCS[id], ex = dosGet('ex-' + id), go = I('chevron-right', 18, 'currentColor', 2.2).replace('<svg', '<svg class="chev"');
  const right = ex && ex.st !== 'todo' ? dosPill(ex) : S.sent[id] ? `<span class="pill green">${S.sent[id]}</span>` : id === 'recouv' ? '<b class="amt-g">−69&nbsp;€</b>' : d.sens === 'recevoir' ? `<b class="amt-g">+${nbsp(fmtE(d.amount))}</b>` : go;
  const sub = id === 'recouv' ? '289\u00a0€ réclamés' : d.sens === 'recevoir' ? 'Remboursement' : d.sens === 'payer' ? nbsp(fmtE(d.amount)) + ' à payer' : '';
  return `<button class="row" data-open="${id}">${v8 ? v8Tile(catK(DEMO_CAT[id] || 'autre')[2]) : sender(d.kind, 42)}<span class="rt"><b>${d.short}</b><small><em>${d.org}</em>${sub ? ' · ' + sub : ''}</small></span>${right}</button>`;
}
const urgC = n => n <= 14 ? 'u-red' : n <= 45 ? 'u-amber' : 'u-calm';
/* ---------- Mes vrais courriers : mémoire locale (zone accueil) ----------
   Un RÉSUMÉ par vraie analyse, gardé seulement sur ce téléphone (localStorage 'cplie-dossiers').
   L'image n'y est pas (voir docDB, seulement si la personne le veut). Les démos vont à part (EX_K) ; jamais le banc d'essai.
   Statut : todo (à traiter) → ready (réponse prête) → done (réglé, mis par la personne). */
const DOS_K = 'cplie-dossiers';
const NOW0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }; // le vrai jour (les exemples restent au 5 déc. fictif)
function dosAll() { try { const a = JSON.parse(localStorage.getItem(DOS_K) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id) : []; } catch (e) { return []; } }
function dosPut(a) { try { localStorage.setItem(DOS_K, JSON.stringify(a.slice(0, 200))); } catch (e) {} }
/* La réponse complète (analyse, questions, solution, lettre modifiée) : rangée à part, sur ce téléphone */
const REP_K = 'cplie-rep';
function repAll() { try { const o = JSON.parse(localStorage.getItem(REP_K) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
const repGet = id => repAll()[id] || null;
function repPut(o) { // 60 courriers au plus ; si le téléphone manque de place, les plus vieux partent d'abord
  let k = Object.keys(o).sort((a, b) => (o[b].t || 0) - (o[a].t || 0)); k.slice(60).forEach(i => delete o[i]); k = k.slice(0, 60);
  for (;;) { try { localStorage.setItem(REP_K, JSON.stringify(o)); return; } catch (e) { if (k.length < 2) return; delete o[k.pop()]; } }
}
function repSave(R) {
  if (!R || R.bench || !R.dosId || !R.data || !dosGet(R.dosId)) return;
  const o = repAll(), old = o[R.dosId] || {}, D = R.dossier, keep = D && (D.sol || D.cur || D.qa.length);
  o[R.dosId] = { t: Date.now(), lang: R.lang, demo: R.demo || undefined, data: R.data, paid: R.paid || old.paid ? 1 : 0, pid: R.pid || old.pid || undefined, dossier: keep && !D.rel ? { qa: D.qa, cur: D.cur, sol: D.sol, done: D.done || {}, tr: false } : old.dossier || null, envoi: old.envoi, rel: D && D.rel ? { qa: D.qa, cur: D.cur, sol: D.sol, done: D.done || {}, tr: false, rel: 1, k: D.k, a: D.a } : old.rel };
  repPut(o);
}
function ansState(x) { // que peut-on rouvrir pour ce courrier ? 'sol' (réponse prête), 'data' (analyse seule), '' (rien de gardé)
  const R = S.real, r = repGet(x.id), D = R && R.dosId === x.id && R.data ? R.dossier : null;
  return D && D.sol || r && r.dossier && r.dossier.sol ? 'sol' : r || R && R.dosId === x.id && R.data ? 'data' : '';
}
function openAnswer(x) { // depuis la fiche : la réponse toute prête, en un toucher
  const r = repGet(x.id), live = S.real && S.real.dosId === x.id && S.real.data && !(S.real.dossier && S.real.dossier.rel);
  if (!live && r) { realFree(); S.real = { data: r.data, lang: r.lang || 'fr', demo: r.demo || undefined, dosId: x.id, dosH: x.h || '', pages: [], seen: true, paid: !!r.paid, pid: r.pid, solSaved: r.dossier && r.dossier.sol, dossier: r.dossier && (r.dossier.sol || r.dossier.cur) ? { ...r.dossier, err: null, busy: false } : null }; }
  else if (live && r && r.dossier && r.dossier.sol && !S.real.dossier) S.real.dossier = { ...r.dossier, err: null, busy: false };
  else if (!live) return sheet(`${shOb('autre')}<h3>Tu as encore ce courrier ?</h3><p>Il date d'avant la mise à jour : seule sa fiche était gardée.</p><button class="btn" data-act="close" data-go="scan">${I('camera', 19, '#fff', 2.2)}Oui, je le rescanne</button><button class="btn ghost" data-dosact="nodoc">Non, je continue sans</button><p class="small">Sans le courrier, l'IA part de ta fiche et te pose plus de questions.</p>`);
  const R0 = S.real; if (!R0.pages.length && (x.doc || x.demo)) docPages(x).then(P => { if (S.real !== R0 || !P.length) return; R0.pages = P.map(p => ({ blob: p.blob, quad: p.quad || undefined, url: URL.createObjectURL(p.blob) })); if (S.screen === 'reel') rerender(); });
  const R = S.real; if (R.dossier && (R.dossier.sol || R.dossier.cur || R.dossier.busy)) return go('dossier', 1);
  return S.premium || R.paid ? openDossier() : go('reel', 1);
}
/* ---------- Relance : la réponse est partie, rien ne revient ----------
   x.wait = conseil de l'IA { j: jours d'attente, a: relancer | recours | rien, c: phrase } ; x.rel = { n: relances envoyées, at } ; x.relAt = date repoussée à la main.
   1re relance : lettre faite sur le téléphone à partir de la lettre envoyée (instantanée, aucune règle de droit ajoutée). Ensuite, ou si l'IA l'a dit : l'IA prépare l'étape d'après. */
const midi = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const dLong = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
function relInfo(x) {
  if (!affWait(x)) return null;
  const w = x.wait || {}, n = (x.rel && x.rel.n) || 0, from = midi((x.rel && x.rel.at) || x.sentAt), j = n ? 15 : Math.max(7, Math.min(60, +w.j || 30));
  const date = x.relAt ? midi(x.relAt) : new Date(from.getFullYear(), from.getMonth(), from.getDate() + j);
  return { n, from, date, left: Math.round((date - NOW0()) / 864e5), all: Math.max(1, Math.round((date - from) / 864e5)), c: w.c || '', a: w.a === 'rien' ? 'rien' : (n || w.a === 'recours') && !x.demo ? 'recours' : 'relancer' };
}
const relWait = () => dosHeads().map(x => [x, relInfo(x)]).filter(([, i]) => i && i.a !== 'rien').sort((p, q) => p[1].date - q[1].date);
const relDue = () => relWait().filter(([, i]) => i.left <= 0).map(([x]) => x);
const orgTxt = x => String(x.org || 'l\'organisme').replace(/\s*\([^)]*\)?\s*/g, ' ').trim();
const ADMIN = /\b(caf|cpam|ameli|urssaf|impots?|imp[ôo]ts|tresor|tr[ée]sor public|pr[ée]fecture|mairie|minist[èe]re|france travail|antai|carsat|msa|mdph|d[ée]partement|administration|finances publiques)\b/i;
function relSol(x, r) {
  const m0 = normMsg({ ...r.dossier.sol.message }), F = t => applyFill(m0, fillDate(t)), L = F(m0.corps).split('\n').map(l => l.trim()), day = dLong(x.sentAt);
  const i = L.map(l => /salutations|agréer|sentiments/i.test(l)).lastIndexOf(true), appel = (L.find(Boolean) || '').length < 80 && /,$/.test(L.find(Boolean) || '') ? L.find(Boolean) : 'Madame, Monsieur,';
  const sig = (i >= 0 && L.slice(i + 1).find(Boolean)) || F(blk(m0.expediteur)).split('\n')[0] || '[Ton prénom et nom]', refs = (x.refs || []).filter(Boolean).slice(0, 3).join(', ');
  const copie = (r.envoi && r.envoi.t) || [m0.objet ? 'Objet : ' + m0.objet : '', F(m0.corps)].filter(Boolean).join('\n\n'), obj = String(m0.objet || x.titre || 'mon dossier').trim(), fort = !!m0.postale && m0.mode !== 'paper';
  const corps = [appel, `Je vous ai écrit le ${day} au sujet suivant : « ${obj} ».${refs && !obj.includes(refs.split(', ')[0]) ? ` Références : ${refs}.` : ''}`, 'Sauf erreur de ma part, je n\'ai reçu aucune réponse à ce jour.',
    'Je vous remercie de bien vouloir traiter ma demande et de me répondre par écrit dans un délai de 15 jours à compter de la réception de ce courrier. Si votre réponse est déjà partie, merci de m\'en envoyer une copie.', 'Vous trouverez ci-après la copie de mon premier courrier.',
    `Je vous prie d'agréer, ${appel.replace(/,\s*$/, '')}, l'expression de mes salutations distinguées.`, sig, '_______________________________', `COPIE DE MON COURRIER DU ${day.toUpperCase()}`, copie].join('\n\n');
  return { etape: 'solution', verdict: 'Ta relance est prête', pourquoi: `Ta lettre du ${day} est restée sans réponse. Celle-ci la rappelle, leur donne 15 jours, et contient déjà la copie de la première.`,
    documents: (r.dossier.sol.documents || []).filter(Boolean).length ? [{ nom: 'Les mêmes pièces que la première fois', detail: 'Joins-les à nouveau : ils n\'auront plus d\'excuse', obligatoire: false }] : [],
    message: { destinataire: m0.destinataire, email: m0.email, adresse_postale: m0.postale, expediteur: m0.expediteur, ville: m0.ville, champs: m0.champs, fill: { ...(m0.fill || {}) }, objet: /^relance/i.test(obj) ? obj : 'Relance : ' + obj, corps, canal_conseille: fort ? 'recommande' : m0.conseil, canal_pourquoi: fort ? 'Ton message est resté sans réponse. Le recommandé te donne une preuve de sa réception. Il est payant à La Poste.' : m0.canal_pourquoi || null },
    apres: 'Toujours rien 15 jours après ? Reviens ici : l\'étape suivante t\'attendra.',
    prudence: (x.wait && x.wait.c) || (ADMIN.test(x.org) ? 'Avec une administration, 2 mois sans réponse peuvent valoir un refus, et un délai court alors pour aller plus loin. Ta relance ne l\'arrête pas forcément. Le 3039 (gratuit) te dit quoi faire dans ton cas.' : null) };
}
function openRelance(x) {
  const r = repGet(x.id), i = relInfo(x); if (!i) return;
  if (!r || !r.dossier || !r.dossier.sol || !(r.dossier.sol.message || {}).corps) return openAnswer(x);
  const n = i.n, a = i.a === 'recours' ? 'recours' : 'relancer';
  realFree(); S.real = { data: r.data, lang: r.lang || 'fr', demo: r.demo || undefined, dosId: x.id, dosH: x.h || '', pages: [], seen: true, paid: !!r.paid, pid: r.pid, dossier: null };
  const R = S.real;
  if (r.rel && r.rel.k === n && r.rel.a === a && r.rel.sol) R.dossier = { ...r.rel, err: null, busy: false };
  else {
    R.dossier = { qa: [], cur: null, sol: null, err: null, busy: false, done: {}, tr: false, rel: 1, k: n, a };
    if (a === 'relancer') { R.dossier.sol = relSol(x, r); normMsg(R.dossier.sol.message); repSave(R); }
    else { R.dossier.qa = [...(r.dossier.qa || []).slice(-6).map(q => ({ q: q.q, a: q.a })), { q: 'Où en est cette affaire ?', a: `Lettre « ${String(r.dossier.sol.message.objet || '').slice(0, 90)} » envoyée le ${dLong(x.sentAt)}${n ? `, relance envoyée le ${dLong(x.rel.at)}` : ''}. Aucune réponse au ${dLong(Date.now())}. Prépare l'étape d'après, sans refaire la même lettre.` }]; nextStep(); }
  }
  go('dossier', 1);
}
function relAgenda(x) { // un vrai rappel sur le téléphone, par son agenda (Google Agenda, ou fichier .ics ailleurs)
  const i = relInfo(x); if (!i) return; const p = v => String(v).padStart(2, '0'), d = i.left > 0 ? i.date : new Date(+NOW0() + 864e5), k = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const t = 'Pas de réponse ? Ma relance est prête sur C-Plié', u = location.origin + location.pathname;
  if (/android/i.test(navigator.userAgent)) return void window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t)}&dates=${k}T100000/${k}T101500&ctz=Europe/Paris&details=${encodeURIComponent(u)}`, '_blank', 'noopener');
  const f = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//C-Plie//FR', 'BEGIN:VEVENT', `UID:${x.id}-${k}@c-plie`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${k}T100000`, `DTEND:${k}T101500`, `SUMMARY:${t}`, `URL:${u}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const A = document.createElement('a'); A.href = URL.createObjectURL(new Blob([f], { type: 'text/calendar' })); A.download = 'rappel-c-plie.ics'; document.body.appendChild(A); A.click(); A.remove(); setTimeout(() => URL.revokeObjectURL(A.href), 60000);
}
function relCard(x) { // fiche : ce qui se passe après l'envoi
  const i = relInfo(x), due = i.left <= 0, org = dosOrg(x), rien = i.a === 'rien', p = Math.max(.04, Math.min(1, 1 - i.left / i.all));
  const T = rien ? 'Pas de nouvelles, bonne nouvelle' : due ? (i.a === 'recours' ? 'Toujours rien : on passe à la suite' : `${org} n'a pas répondu ?`) : 'On attend leur réponse';
  const P = rien ? esc(i.c || 'Tu n\'as rien à relancer. S\'ils t\'écrivent, scanne leur courrier.') : due ? (i.a === 'recours' ? (!i.n && i.c ? esc(i.c) : 'Je prépare l\'étape d\'après, à partir de tout ce que tu as déjà envoyé.') : 'Ta relance est prête. Il ne reste qu\'à la relire et l\'envoyer.') : `Rien reçu d'ici là ? ${i.a === 'recours' ? 'Je préparerai l\'étape d\'après.' : 'Ta relance t\'attendra ici, déjà écrite.'}`;
  return `<div class="rw ${due && !rien ? 'due' : ''}">
    <div class="rw-h">${ob(rien ? 'bouclier' : due ? 'avion' : 'sablier', 62)}<div><b dir="auto">${T}</b><p dir="auto">${P}</p></div></div>
    ${rien ? '' : `<div class="rw-t" style="--p:${(p * 100).toFixed(1)}%"><span class="rw-bar"><i></i></span><div><span><small>${i.n ? 'Relance partie' : 'Envoyée'}</small><b>${fmtS(i.from)}</b></span><span><small>${due ? 'Prête depuis' : i.a === 'recours' ? 'La suite' : 'Relance'}</small><b>${fmtS(i.date)}</b></span></div></div>`}
    ${rien ? '' : due ? `<button class="btn" data-dosact="relance">${I(i.a === 'recours' ? 'sparkles' : 'send', 19, '#fff', 2.2)}${i.a === 'recours' ? 'Préparer la suite' : 'Voir ma relance'}</button>` : `<button class="btn ghost" data-dosact="relcal">${I('bell-ring', 18, 'currentColor', 2.2)}Me le rappeler</button>`}
    <div class="rw-l">${rien ? '' : due ? '<button data-dosact="relplus">Attendre encore</button>' : `<button data-dosact="relance">${i.a === 'recours' ? 'Ne pas attendre' : 'Relancer maintenant'}</button>`}<button data-dosact="fin">C'est réglé</button></div>
  </div>`;
}
function openNoDoc(x) { // le papier est perdu : on repart de ce que dit la fiche, l'IA demande le reste
  realFree(); S.real = { lang: x.lang || 'fr', dosId: x.id, dosH: x.h || '', pages: [], seen: true, dossier: null, data: {
    organisme: x.org || '', type: x.type || '', titre: x.titre || '', montant: x.montant || null, date_limite: x.dl || (x.due ? dayFR(x.due) : null), urgence: x.urg || null, references: (x.refs || []).map(v => ({ nom: 'Référence', valeur: v })), a_verifier: x.pts || [], options: [],
    en_clair: 'Le courrier d\'origine n\'est plus disponible. Seules les informations de cette fiche sont connues : il faut demander à la personne ce qui manque, sans rien supposer.' } };
  closeSheet(); return S.premium ? openDossier() : go('reel', 1);
}
let repT = 0; const repSoon = () => { if (S.screen !== 'dossier') return; clearTimeout(repT); const R = S.real; repT = setTimeout(() => repSave(R), 700); }; // lettre modifiée : gardée aussi
document.addEventListener('input', repSoon); document.addEventListener('click', repSoon);
/* Exemples fictifs essayés : une fiche chacun, rangée à part. Jamais comptés dans « Trouvé pour toi », jamais envoyés à l'IA. */
const EX_K = 'cplie-ex';
function exAll() { try { const a = JSON.parse(localStorage.getItem(EX_K) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id) : []; } catch (e) { return []; } }
const exPut = a => { try { localStorage.setItem(EX_K, JSON.stringify(a)); } catch (e) {} };
const dosGet = id => dosAll().find(x => x.id === id) || exAll().find(x => x.id === id);
const dosUpd = x => x.demo ? exPut(exAll().map(y => y.id === x.id ? x : y)) : dosPut(dosAll().map(y => y.id === x.id ? x : y));
/* Photos gardées, seulement si la personne le veut (réglage 'cplie-garde'), dans la mémoire du téléphone (IndexedDB) */
const docDB = (mode, fn) => new Promise(res => { try { const o = indexedDB.open('cplie-docs', 1); o.onupgradeneeded = () => o.result.createObjectStore('s'); o.onerror = () => res(null); o.onsuccess = () => { try { const t = o.result.transaction('s', mode), q = fn(t.objectStore('s')); t.oncomplete = () => { res(q && q.result !== undefined ? q.result : true); o.result.close(); }; t.onerror = t.onabort = () => { res(null); o.result.close(); }; } catch (e) { res(null); } }; } catch (e) { res(null); } });
const docPref = () => ls.get('cplie-garde'); // '1' oui, '0' non, rien = pas encore demandé
async function docKeep(R) {
  if (!R || R.demo || R.bench || !R.dosId || !(R.pages || []).length) return false;
  const id = R.dosId, pages = R.pages.map(p => ({ blob: p.blob, quad: p.quad || null })), ok = await docDB('readwrite', st => st.put({ t: Date.now(), pages }, id));
  if (!ok) { toast('Plus assez de place sur ce téléphone : la photo n\'est pas gardée', false); return false; }
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} // demande au téléphone de ne pas faire le ménage tout seul
  const x = dosGet(id); if (!x) { docDel([id]); return false; } x.doc = pages.length; dosUpd(x); return true;
}
const docDel = ids => docDB('readwrite', st => { ids.forEach(i => st.delete(i)); });
async function docPages(x) { // les pages d'un courrier : photo gardée, ou image de l'exemple
  if (x.demo) { try { const q = await fetch(DEMOS[x.demo].img); return q.ok ? [{ blob: await q.blob(), quad: DEMOS[x.demo].quad }] : []; } catch (e) { return []; } }
  const v = x.doc ? await docDB('readonly', st => st.get(x.id)) : null; return v && Array.isArray(v.pages) ? v.pages : [];
}
async function docSheet(x) {
  const P = await docPages(x); if (!P.length) return toast('Photo introuvable sur ce téléphone', false);
  const U = P.map(p => URL.createObjectURL(p.blob));
  sheet(`<h3>${x.demo ? 'Le courrier d\'exemple' : 'Ton courrier'}</h3><p class="small">Touche la page pour zoomer.</p><div class="dv">${U.map((u, i) => `<button class="dv-p" data-dosact="zoom" aria-label="Zoomer sur la page ${i + 1}"><img src="${u}" alt="Page ${i + 1}"></button>`).join('')}</div>${x.demo ? '' : `<button class="btn ghost" data-dosact="docdel">Effacer cette photo</button>`}`);
}
function keepCard(R) { // proposé une seule fois, puis la réponse est retenue (modifiable dans Profil)
  if (!R || R.demo || R.bench || !R.data || !(R.pages || []).length || !dosGet(R.dosId)) return '';
  const p = docPref(); if (p === '1') return `<p class="rl-kept">${I('check', 14, 'currentColor', 3)}Courrier gardé sur ton téléphone</p>`; if (p === '0') return '';
  return `<div class="rl-suite rl-keep"><div class="rs-h"><i>${I('file-text', 19, '#fff', 2.2)}</i><div><b>Garder tes courriers ici ?</b></div></div><p>Tu pourras les revoir sans les rescanner. Les photos restent sur ton téléphone.</p><div class="rs-b"><button data-dosact="keepyes">Oui, les garder</button><button data-dosact="keepno">Non merci</button></div></div>`;
}
const dosDate = x => { if (!x || !x.due) return null; const [y, m, d] = x.due.split('-').map(Number); return new Date(y, m - 1, d); };
const dosLeft = x => { const d = dosDate(x); return d ? Math.round((d - NOW0()) / 86400000) : null; };
const MOIS_RE = { janv: 0, jan: 0, fevr: 1, fev: 1, feb: 1, mars: 2, mar: 2, avr: 3, apr: 3, mai: 4, may: 4, juin: 5, jun: 5, juil: 6, jul: 6, aout: 7, aug: 7, sept: 8, sep: 8, oct: 9, nov: 10, dec: 11 };
const moisOf = w => MOIS_RE[w.slice(0, 4)] ?? MOIS_RE[w.slice(0, 3)] ?? null;
function parseDue(s) { // « 18 décembre 2026, délai… », « 18/12/2026 », « 2026-12-18 », « December 18, 2026 » → 'AAAA-MM-JJ'
  const t = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); let y, m, d, r;
  if ((r = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, m, d] = [+r[1], +r[2] - 1, +r[3]];
  else if ((r = t.match(/(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4})/))) [d, m, y] = [+r[1], +r[2] - 1, +r[3] < 100 ? 2000 + +r[3] : +r[3]];
  else if ((r = t.match(/(\d{1,2})(?:er|st|nd|rd|th)?\s+([a-z]{3,})\.?\s+(\d{4})/)) && moisOf(r[2]) != null) [d, m, y] = [+r[1], moisOf(r[2]), +r[3]];
  else if ((r = t.match(/([a-z]{3,})\.?\s+(\d{1,2}),?\s+(\d{4})/)) && moisOf(r[1]) != null) [d, m, y] = [+r[2], moisOf(r[1]), +r[3]];
  else return null;
  const D = new Date(y, m, d); if (isNaN(D) || D.getDate() !== d || y < 2000 || y > 2100) return null;
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
async function dosSave(R) { // crochet appelé par runReal (analyse prête) et nextStep (solution prête)
  try {
    if (!R || R.bench || !R.data || R.data.courrier === false) return;
    if (R.dossier && R.dossier.rel) return repSave(R); // relance : la fiche garde la réponse d'origine
    const d = R.data, s = R.dossier && R.dossier.sol, str = (v, n) => String(v == null ? '' : v).slice(0, n);
    if (R.demo) { R.demo = demoKind(R); R.dosId = 'ex-' + R.demo; R.dosH = ''; } else if (R.dosH === undefined) R.dosH = (await pagesKey(R.pages) || '').slice(0, 16); // empreinte : reconnaître le même courrier rescanné
    const all = R.demo ? exAll() : dosAll(), u = !R.demo && d.suite && typeof d.suite === 'object' ? d.suite : null, tgt = u && all.find(x => x.id === String(u.id)), grp = tgt ? affOf(tgt) : [];
    const again = u && u.etat === 'meme_courrier' && (grp.find(x => x.dc && x.dc === d.date_courrier) || (grp.length === 1 && grp[0])); // même courrier, repris en photo : on retrouve sa fiche
    const old = all.find(x => x.id === R.dosId) || (R.dosH && all.find(x => x.h === R.dosH)) || again;
    const { g } = gainOf(d), gs = s && +s.gain_euros > 0 ? Math.round(+s.gain_euros * 100) / 100 : 0;
    const x = Object.assign(old || { ...(R.demo ? { demo: R.demo } : {}), id: R.demo ? R.dosId : 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: new Date().toISOString(), st: 'todo' }, {
      h: R.dosH, org: str(d.organisme, 80), type: str(d.type, 60), titre: str(d.titre, 140), montant: str(d.montant, 40), dl: str(d.date_limite, 90),
      due: parseDue(d.date_limite) || parseDue(s && s.date_limite) || (old && old.due) || null,
      gain: gs || g, sens: str((s && s.gain_sens) || (d.gain && d.gain.sens) || '', 12), urg: str(d.urgence, 10), lang: R.lang || 'fr'
    });
    const L = v => (Array.isArray(v) ? v : []).filter(Boolean);
    if (Array.isArray(d.references)) x.refs = L(d.references).slice(0, 5).map(y => str(y.valeur, 40));
    if (/^\d{4}-\d{2}-\d{2}$/.test(d.date_courrier || '')) x.dc = d.date_courrier;
    if (L(d.a_verifier).length) x.pts = L(d.a_verifier).slice(0, 6).map(y => str(y, 260)); // ce que la suite de l'affaire doit savoir : points repérés et réponses déjà données
    if (R.dossier && L(R.dossier.qa).length) x.qa = R.dossier.qa.slice(0, 8).map(y => str(y.q, 160) + ' → ' + str(y.a, 160));
    if (!old && tgt && u.etat !== 'meme_courrier') { x.aff = tgt.aff || tgt.id; x.suite = { p: str(u.pourquoi, 200), n: str(u.nouveau, 300), e: str(u.etat, 14) }; } // suite d'une affaire : reconnue toute seule
    if (s) { x.verdict = str(s.verdict, 160); if (x.st === 'todo') x.st = 'ready'; if (!x.plan || !old || s !== R.solSaved) { x.plan = L(s.etapes).slice(0, 5).map(y => ({ t: str(y.titre, 90), q: str(y.quand, 60) })); R.solSaved = s; } }
    R.dosId = x.id;
    (R.demo ? exPut : dosPut)([x].concat(all.filter(y => y.id !== x.id)));
    if (old && (repGet(old.id) || {}).paid) { R.paid = true; R.pid = R.pid || repGet(old.id).pid; } // déjà payé : on ne repaie pas en rescannant
    repSave(R); if (docPref() === '1' && (R.pages || []).length && !R.docOk) { R.docOk = 1; docKeep(R); }
    if (['accueil', 'historique', 'calendrier', 'fiche'].includes(S.screen)) rerender();
  } catch (e) {}
}
const DOS_ST = { todo: ['À traiter', 'u-amber'], ready: ['Réponse prête', 'u-calm'], done: ['Réglé', 'green'] };
/* Une AFFAIRE = tous les courriers d'un même problème (x.aff = id du premier). La liste montre une ligne par affaire : son dernier courrier. */
const affKey = x => x.aff || x.id, affDay = x => x.dc || String(x.at || '').slice(0, 10);
const affOf = x => x.demo ? [x] : dosAll().filter(y => affKey(y) === affKey(x)).sort((a, b) => affDay(a).localeCompare(affDay(b)) || (a.at || '').localeCompare(b.at || ''));
const affHead = x => affOf(x).pop() || x;
function dosHeads() {
  const g = {}, t = new Date().toLocaleDateString('sv-SE'); dosAll().forEach(x => (g[affKey(x)] = g[affKey(x)] || []).push(x));
  return Object.values(g).map(L => { const h = affHead(L[0]), due = L.filter(x => x.st !== 'done' && x.due && x.due >= t).map(x => x.due).sort()[0]; // la date la plus proche encore valable de toute l'affaire
    return { ...h, due: due || h.due, gain: Math.max(...L.map(x => +x.gain || 0)), nb: L.length }; });
}
const dayFR = s => { const [y, m, d] = String(s || '').slice(0, 10).split('-').map(Number); return y ? fmtS(new Date(y, m - 1, d)) : ''; };
const affList = () => dosHeads().sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 12).map(h => { const L = affOf(h); // résumé envoyé à l'IA pour qu'elle reconnaisse une suite
  return { id: affKey(h), org: h.org, type: h.type, titre: h.titre, montant: h.montant, refs: [...new Set(L.flatMap(x => x.refs || []))].join(', '), recu: affDay(h), etat: h.sentAt ? 'réponse envoyée le ' + h.sentAt.slice(0, 10) : { todo: 'pas encore traité', ready: 'réponse prête, pas envoyée', done: 'réglé' }[h.st] }; });
const affHist = R => { const x = R && R.dosId && dosGet(R.dosId); if (!x) return []; // ce qui s'est déjà passé, pour que la solution en tienne compte
  return affOf(x).filter(y => y.id !== x.id && affDay(y) <= affDay(x)).flatMap(y => [`${affDay(y)} : courrier de ${y.org}, ${y.type}. ${y.titre}.${y.montant ? ' Montant : ' + y.montant + '.' : ''}`, y.pts && y.pts.length ? `Points repérés alors : ${y.pts.join(' / ').slice(0, 800)}` : '', y.qa && y.qa.length ? `Réponses déjà données par la personne : ${y.qa.join(' / ').slice(0, 800)}` : '', y.verdict ? `Conseil donné alors : ${y.verdict}. ${y.sentAt ? 'La personne a envoyé sa réponse le ' + y.sentAt.slice(0, 10) + '.' : 'On ne sait pas si la réponse a été envoyée.'}` : '']).filter(Boolean).slice(-16); };
const dosOpen = () => dosHeads().filter(x => x.st !== 'done');
const dosSort = a => a.slice().sort((p, q) => (p.st === 'done') - (q.st === 'done') || (p.due ? 0 : 1) - (q.due ? 0 : 1) || (p.due || '').localeCompare(q.due || '') || (q.at || '').localeCompare(p.at || ''));
const dosSoon = () => S.reminders ? dosSort(dosOpen().filter(x => { const n = dosLeft(x); return n != null && n <= 7; })) : [];
const dosTotal = () => Math.round(dosHeads().reduce((a, x) => a + (+x.gain > 0 ? +x.gain : 0), 0) * 100) / 100;
const dosCol = org => ORGC[[...String(org || '?')].reduce((a, c) => a + c.charCodeAt(0), 0) % ORGC.length];
const dosIni = org => { const w = String(org || '?').replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean); return esc(((w[0] || '?')[0] + (w[1] ? w[1][0] : '')).toUpperCase()); };
const dosBadge = (x, size = 42) => `<span class="sender org dz-org" aria-hidden="true" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * .3)}px;--c:${dosCol(x.org)}">${dosIni(x.org)}</span>`;
const dosOrg = x => esc(String(x.org || '').replace(/\s*\([^)]*\)?\s*/g, ' ').replace(/\s+,/g, ',').trim() || 'Courrier');
const nbsp = t => String(t).replace(/(\d)\s(?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d)\s€/g, '$1\u00a0€'); // un montant ne se coupe jamais en deux lignes
const leftTxt = n => n < 0 ? `Dépassée de ${-n} j` : n === 0 ? 'Aujourd\'hui' : n === 1 ? 'Demain' : `J-${n}`;
const leftC = n => n <= 7 ? 'u-red' : n <= 30 ? 'u-amber' : 'u-calm';
const affWait = x => x.st === 'done' && !!x.sentAt && !x.fin; // réponse partie : on attend la leur
function dosPill(x) {
  if (affWait(x)) { const i = relInfo(x); return i.a !== 'rien' && i.left <= 0 ? '<span class="pill u-amber">À relancer</span>' : '<span class="pill u-calm">En attente</span>'; }
  if (x.st === 'done') return `<span class="pill green">${I('check', 12, 'currentColor', 3)}Réglé</span>`;
  const n = dosLeft(x); if (n != null) return `<span class="pill ${leftC(n)}">${leftTxt(n)}</span>`;
  return `<span class="pill ${DOS_ST[x.st][1]}">${DOS_ST[x.st][0]}</span>`;
}
function dosRow(x, v8) {
  const t = String(x.titre || x.type || 'Courrier'), m = String(x.montant || ''), bits = [m && !t.replace(/\s/g, '').includes(m.replace(/\s/g, '').replace(/,00/, '')) ? esc(nbsp(m)) : '', x.nb > 1 ? x.nb + ' courriers' : '', x.st === 'ready' ? 'réponse prête' : ''].filter(Boolean);
  return `<button class="row dz-row ${x.st}" data-dos="${esc(x.id)}">${v8 ? dosTile(x) : dosBadge(x)}<span class="rt"><b dir="auto">${esc(nbsp(t))}</b><small><em dir="auto">${dosOrg(x)}</em>${bits.length ? ' · ' + bits.join(' · ') : ''}</small></span>${dosPill(x)}</button>`;
}
/* ---------- La « feuille pliée » : le cadre d'un courrier, partout le même ----------
   Un objet 3D (le thème), un titre jamais coupé, un état en mots simples. Le coin plié a la couleur de l'état. */
const FIN_MOT = /[\s,;:(–—-]+(?:l[ea]s?|d[eu]s?|du|à|au|aux|et|ou|en|un|une|pour|par|sur|avec|chez|que|qui|ta|ton|tes|sa|son|ses|leur|n°)?$/i;
const net = (t, n) => { t = String(t || '').replace(/\s*(?:…|\.\.\.)\s*$/, '').trim(); if (t.length > n) { t = t.slice(0, n + 1); t = t.slice(0, Math.max(t.lastIndexOf(' '), 12)); } for (let i = 0; i < 4 && FIN_MOT.test(t); i++) t = t.replace(FIN_MOT, ''); return t || 'Courrier'; };
const orgCourt = o => { let t = String(o || '').replace(/\s*\([^)]*\)?\s*/g, ' ').split(/\s*[,·–—]\s*/)[0].trim(); if (t.length > 26) t = t.replace(/^(?:le|la|les|l')\s*/i, ''); if (t.length > 26) { const i = t.slice(10).search(/\s(?:d[eu]s?|du|d')[\s']?/i); if (i >= 0) t = t.slice(0, i + 10); } t = net(t, 30); return t[0].toUpperCase() + t.slice(1); };
function etatOf(x) { // [couleur, phrase]
  if (affWait(x)) { const i = relInfo(x); return i.a === 'rien' ? ['v', 'Rien à faire, on attend'] : i.left <= 0 ? ['a', 'Relance prête à partir'] : ['v', 'On attend leur réponse']; }
  if (x.st === 'done') return ['m', 'C\'est plié'];
  const n = dosLeft(x), d = dosDate(x), c = n == null ? 'v' : n <= 7 ? 'r' : n <= 30 ? 'a' : 'v';
  const q = n == null ? '' : n < 0 ? 'Date dépassée' : n === 0 ? 'À faire aujourd\'hui' : n === 1 ? 'À faire demain' : n <= 7 ? `Plus que ${n} jours` : `Avant le ${fmtS(d)}`;
  return [c, x.st === 'ready' ? (c === 'r' ? q : 'Réponse prête à envoyer') : q || 'À regarder'];
}
const E_C = { v: 'e-v', a: 'e-a', r: 'e-r', m: 'e-m' }; // violet en cours, orange bientôt, rouge urgent, menthe plié
// o : { at, ob, t, s, e: [couleur, phrase], g (gain déjà écrit), k, q, sw, cls }
const feuillet = o => `<div class="fr ${o.sw ? 'sw' : ''}" ${o.k ? `data-k="${esc(o.k)}"` : ''} ${o.q ? `data-q="${esc(o.q.toLowerCase())}"` : ''}>${o.sw ? `<div class="bg">${I('check', 20, 'currentColor', 3)}C'est plié</div>` : ''}
  <button class="fe fg ${E_C[o.e[0]]} ${o.cls || ''}" ${o.at}><span class="fe-o">${ob(o.ob, 68)}</span><span class="fe-t"><b dir="auto">${o.t}</b>${o.s ? `<small dir="auto">${o.s}</small>` : ''}<span class="fe-b"><span class="fe-e">${o.e[0] === 'm' ? I('check', 13, 'currentColor', 3.4) : '<i></i>'}${o.e[1]}</span>${o.g ? `<span class="fe-g">${o.g}</span>` : ''}</span></span><span class="fe-f" aria-hidden="true">${o.e[0] === 'm' ? I('check', 11, '#fff', 4) : ''}</span></button></div>`;
const gainTxt = (g, sens) => +g > 0 ? `<b>${v8Eur(+g < 100 ? +g : Math.round(+g))}</b><small>${sens === 'recupere' || sens === 'recevoir' ? 'pour toi' : 'en moins'}</small>` : ''; // jamais de signe : « 12 € en moins », « 46 € pour toi »
const catX = x => catOf([x.org, x.type, x.titre].join(' '))[0];
const feuilletX = (x, o = {}) => feuillet({ at: `data-dos="${esc(x.id)}"`, ob: catX(x), t: esc(nbsp(net(x.titre || x.type || 'Courrier', 52))), s: esc(orgCourt(x.org)) + (x.nb > 1 ? ` · ${x.nb} courriers` : ''), e: etatOf(x), g: gainTxt(x.gain, x.sens), q: [x.titre, x.org, x.type, catOf([x.org, x.type, x.titre].join(' '))[1]].join(' '), ...o });
// Exemples fictifs : ce que l'analyse de l'exemple montre, en une phrase
const EX_TXT = { recouv: ['Lettre de dette', '69 €', 'à ne pas payer', 'dette'], amende: ['Amende radar', '45 €', 'au lieu de 180 €', 'voiture'], caf: ['Dette Caf', '487 €', 'à contester', 'aides'], impots: ['Avis d\'impôt', '214 €', 'à récupérer', 'impots'] };
const exCarte = k => { const T = EX_TXT[k], ex = dosGet('ex-' + k), e = ex && ex.st !== 'todo' ? etatOf(ex) : null;
  return `<button class="fe xe ${E_C[e ? e[0] : 'v']}" data-open="${k}"><span class="fe-o">${ob(T[3], 104)}</span><b>${T[0]}</b>${e ? `<span class="fe-e">${e[0] === 'm' ? I('check', 13, 'currentColor', 3.4) : '<i></i>'}${e[1]}</span>` : `<span class="xe-g"><strong>${nbsp(T[1])}</strong> ${nbsp(T[2])}</span>`}<span class="fe-f" aria-hidden="true">${e && e[0] === 'm' ? I('check', 11, '#fff', 4) : ''}</span></button>`; };
const exTag = '<span class="dz-ex">Exemples fictifs</span>';
/* Compteur « trouvé pour toi » : monte depuis la dernière valeur vue (effet « ça grimpe ») */
function dosRoll() {
  const el = app.querySelector('.screen:last-child [data-dosroll]'); if (!el || el._r) return; el._r = 1;
  const to = +el.dataset.dosroll; let fr = 0; try { fr = +localStorage.getItem('cplie-vu') || 0; } catch (e) {}
  if (fr > to) fr = 0; const dec = to % 1 ? 2 : 0, f = v => v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  try { localStorage.setItem('cplie-vu', String(to)); } catch (e) {}
  if (fr === to) { el.textContent = f(to); return; }
  const card = el.closest('.ht-g'); card && card.classList.add('up');
  const t0 = performance.now() + 350, dur = 1500;
  const st = t => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 4); el.textContent = f(Math.round((fr + (to - fr) * e) * 100) / 100); if (p < 1) requestAnimationFrame(st); else card && card.classList.add('landed'); };
  el.textContent = f(fr); requestAnimationFrame(st);
}
function dosBellSheet() {
  const L = dosSoon(), W = S.reminders ? relDue() : [], n = L.length + W.length;
  if (!n) return toast(S.reminders ? 'Rien d\'urgent dans les 7 prochains jours' : 'Rappels désactivés (Profil)', false);
  const row = (x, sub, pill) => `<button class="dz-sl" data-dos="${esc(x.id)}">${dosTile(x, 42)}<span><b dir="auto">${esc(x.titre || x.type || 'Courrier')}</b><small>${dosOrg(x)}${sub ? ' · ' + sub : ''}</small></span>${pill}</button>`;
  sheet(`${shOb('cloche')}<h3>${!L.length ? (W.length === 1 ? 'Une relance est prête' : W.length + ' relances sont prêtes') : n === 1 ? 'Une date approche' : n + ' choses à faire'}</h3>
    <div class="dz-sheetlist">${L.map(x => row(x, fmtS(dosDate(x)), `<span class="pill ${leftC(dosLeft(x))}">${leftTxt(dosLeft(x))}</span>`)).join('')}${W.map(x => row(x, '', '<span class="pill u-amber">À relancer</span>')).join('')}</div>
    <p class="small">Rappel affiché dans l'appli (pas de notification sur le téléphone pour l'instant).</p>`);
}
/* Écran « fiche » : le résumé d'un vrai courrier, rouvert depuis l'accueil, l'historique ou les échéances */
function affNow(x) { // « Maintenant » : une phrase, une action
  const d = dosDate(x), av = d && dosLeft(x) >= 0 ? ` avant le ${fmtS(d)}` : '', next = (x.plan || []).find(p => !p.ok);
  if (x.st === 'done') return ['circle-check', 'C\'est réglé', 'Rien à faire. Si un nouveau courrier arrive, scanne-le : l\'affaire reprendra ici.'];
  if (x.st === 'ready') return next ? ['route', next.t, next.q || 'Prochaine étape de ton plan'] : ['send', `Envoie ta réponse${av}`, x.verdict || ''];
  return ['sparkles', `Choisis ta réponse${av}`, ansState(x) ? 'Je t\'ai expliqué le courrier. Il reste à choisir ta solution.' : 'Je n\'ai plus la photo de ce courrier. Reprends-la, et je prépare ta réponse.'];
}
V.fiche = () => {
  const x0 = dosGet(S.dosId);
  if (!x0) return `<section class="screen light acc acc-fiche">${hdr('Mon courrier')}<div class="scroll pad"><div class="ac-empty">${I('info', 20, 'currentColor', 2)}<span>Ce courrier a été effacé.</span></div></div></section>`;
  const L = affOf(x0), x = dosHeads().find(h => affKey(h) === affKey(x0)) || x0, multi = L.length > 1; S.dosId = x.id;
  const n = dosLeft(x), d = dosDate(x), an = ansState(x), et = etatOf(x);
  const gain = +x.gain > 0 ? fmtE(+x.gain) : '', gw = x.sens === 'recupere' ? 'à récupérer' : x.sens === 'economise' ? 'à économiser' : 'à ne pas payer';
  const fact = (k, v, cls = '') => `<div class="fz-f ${cls}"><small>${k}</small><b dir="auto">${v}</b></div>`, [ic, t, p] = affNow(x), plan = x.st !== 'done' ? x.plan || [] : [];
  const ev = L.flatMap(y => [[affDay(y), 'file-text', y.titre || y.type || 'Courrier', y.suite && y.suite.n, dosOrg(y)], y.sentAt ? [y.sentAt.slice(0, 10), 'send', 'Ta réponse est partie', y.verdict, 'Toi', 1] : null, y.rel ? [y.rel.at.slice(0, 10), 'send', y.rel.n > 1 ? 'Ta dernière lettre est partie' : 'Ta relance est partie', '', 'Toi', 1] : null]).filter(Boolean);
  const others = x.demo ? [] : dosHeads().filter(h => affKey(h) !== affKey(x)), canKeep = !x.demo && !x.doc && S.real && S.real.dosId === x.id && (S.real.pages || []).length;
  const ansBtn = `${I(an === 'sol' ? 'file-text' : an ? 'sparkles' : 'camera', 19, 'currentColor', 2.2)}${an === 'sol' ? (x.st === 'done' ? 'Revoir ma réponse' : 'Ouvrir ma réponse') : an ? (x.st === 'done' ? 'Revoir l\'analyse' : 'Préparer ma réponse') : 'Reprendre en photo'}`;
  return `
<section class="screen light acc acc-fiche v3h v8">
  <div class="v3-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  ${hdr(multi ? 'Mon affaire' : x.demo ? 'Exemple' : 'Mon courrier')}
  <div class="scroll pad">
    ${x.demo ? '<span class="dz-ex fz-ex">Exemple fictif</span>' : ''}
    <div class="fe fz-s ${E_C[et[0]]}"><span class="fe-o">${ob(catX(x), 92)}</span>
      <p class="fz-o" dir="auto"><b>${esc(orgCourt(x.org))}</b>${multi ? `${L.length} courriers · depuis le ${dayFR(affDay(L[0]))}` : `Ajouté le ${fmtS(new Date(x.at))}`}</p>
      <h1 class="fz-h1" dir="auto">${esc(nbsp(x.titre || x.type || 'Courrier'))}</h1>
      <span class="fe-e">${et[0] === 'm' ? I('check', 14, 'currentColor', 3.4) : '<i></i>'}${et[1]}</span><span class="fe-f" aria-hidden="true">${et[0] === 'm' ? I('check', 13, '#fff', 4) : ''}</span></div>
    <div class="fz-seg" role="radiogroup" aria-label="Où en es-tu ?" style="--i:${['todo', 'ready', 'done'].indexOf(x.st)}"><i class="fz-thumb" aria-hidden="true"></i>${Object.entries(DOS_ST).map(([k, v]) => `<button role="radio" aria-checked="${x.st === k}" class="${x.st === k ? 'on' : ''}" data-dosact="st" data-v="${k}">${k === 'done' ? I('check', 14, 'currentColor', 3) : ''}${k === 'done' && affWait(x) ? 'Envoyé' : v[0]}</button>`).join('')}</div>
    ${affWait(x) ? relCard(x) : `<div class="rw" data-dosact="answer"><div class="rw-h">${ob(x.st === 'done' ? 'plie' : x.st === 'ready' ? 'avion' : 'dossier', 62)}<div>${x.st === 'done' ? '' : '<small>Maintenant</small>'}<b dir="auto">${esc(t)}</b>${p ? `<p dir="auto">${esc(p)}</p>` : ''}</div></div>
      <button class="btn ${x.st === 'done' ? 'ghost' : ''}" data-dosact="answer">${ansBtn}</button></div>`}
    ${affWait(x) ? `<div class="fz-act"><button class="btn ghost" data-dosact="answer">${ansBtn}</button></div>` : ''}
    ${plan.length ? `<h2 class="fz-h2">Ton plan<small>${plan.filter(q => q.ok).length}/${plan.length}</small></h2><div class="fz-plan">${plan.map((q, i) => `<button role="checkbox" aria-checked="${!!q.ok}" class="${q.ok ? 'on' : ''}" data-dosact="step" data-v="${i}"><i>${I('check', 13, 'currentColor', 3.4)}</i><span><b dir="auto">${esc(q.t)}</b>${q.q ? `<small dir="auto">${esc(q.q)}</small>` : ''}</span></button>`).join('')}</div>` : ''}
    <div class="fz-facts">
      ${x.montant ? fact('Montant', esc(x.montant)) : ''}
      ${d ? fact('Date limite', `${fmtS(d)} ${d.getFullYear()}${x.st !== 'done' ? ` <span class="pill ${leftC(n)}">${leftTxt(n)}</span>` : ''}`, 'dl') : x.dl ? fact('Date limite', esc(x.dl)) : ''}
      ${gain ? fact('Trouvé pour toi', `<span class="fz-g">${gain}</span> <em>${gw}</em>`, 'g') : ''}
    </div>
    ${ev.length > 1 ? `<h2 class="fz-h2">Le fil de l'affaire</h2><ol class="fz-tl">${ev.map(([day, ic, t, n, who, me]) => `<li class="${me ? 'moi' : ''}"><i>${I(ic, 14, 'currentColor', 2.3)}</i><div><small>${dayFR(day)} · ${who}</small><b dir="auto">${esc(t)}</b>${n ? `<p dir="auto">${esc(n)}</p>` : ''}</div></li>`).join('')}</ol>` : ''}
    ${x.doc || x.demo ? `<button class="fz-doc" data-dosact="doc"><i>${I('file-text', 18, 'currentColor', 2.2)}</i><span><b>Voir le courrier</b><small>${x.demo ? 'Document inventé' : `${x.doc} page${x.doc > 1 ? 's' : ''} · gardé sur ton téléphone`}</small></span>${I('chevron-right', 18, 'currentColor', 2.2)}</button>` : canKeep ? `<button class="fz-doc" data-dosact="dockeep"><i>${I('file-text', 18, 'currentColor', 2.2)}</i><span><b>Garder la photo du courrier</b><small>Pour le revoir sans le rescanner</small></span>${I('plus', 18, 'currentColor', 2.2)}</button>` : ''}
    <div class="fz-act">${x.demo ? `<button class="btn ghost" data-dosact="replay">${I('sparkles', 19, 'currentColor', 2.2)}Rejouer l'analyse</button>` : `<button class="btn ghost" data-go="scan">${I('camera', 19, 'currentColor', 2.2)}${affWait(x) ? 'J\'ai reçu leur réponse' : 'Scanner la suite'}</button>`}</div>
    <p class="ah-legal">${I('shield-check', 14, 'currentColor', 2)}<span>${x.demo ? 'Courrier inventé pour essayer. Il ne compte pas dans tes gains.' : x.doc ? 'Ta fiche, ta réponse et la photo sont gardées sur ce téléphone seulement.' : 'Ta fiche et ta réponse sont gardées sur ce téléphone. La photo n\'est pas gardée.'}</span></p>
    <div class="fz-links">${others.length && !multi ? `<button class="fz-del lk" data-dosact="linkask">${I('layers', 15, 'currentColor', 2.2)}Relier à une autre affaire</button>` : ''}
    ${multi && x.aff ? `<button class="fz-del lk" data-dosact="unlink">${I('undo-2', 15, 'currentColor', 2.2)}Séparer le dernier courrier</button>` : ''}
    <button class="fz-del" data-dosact="del">${I('x', 15, 'currentColor', 2.4)}${multi ? 'Retirer cette affaire' : x.demo ? 'Retirer cet exemple' : 'Retirer de mes courriers'}</button></div>
  </div>
</section>`;
};
function suiteCard(R) { // sur le résultat : « ce courrier va avec… », et la porte de sortie si c'est faux
  const x = R && R.dosId && dosGet(R.dosId); if (!x || !x.aff || !x.suite) return ''; const L = affOf(x); if (L.length < 2) return '';
  return `<div class="rl-suite"><div class="rs-h"><i>${I('layers', 17, '#fff', 2.2)}</i><div><small>${x.suite.e === 'termine' ? 'L\'affaire se termine' : 'Suite de ton affaire'}</small><b>${dosOrg(L[0])} · ${L.length}<sup>e</sup> courrier</b></div></div>${x.suite.n ? `<p dir="auto">${esc(x.suite.n)}</p>` : ''}<div class="rs-b"><button data-dosact="affsee">Voir l'affaire</button><button data-dosact="affno">Rien à voir</button></div></div>`;
}
const affUnlink = x => { const y = { ...x }; delete y.aff; delete y.suite; dosPut(dosAll().map(z => z.id === x.id ? y : z)); };
document.addEventListener('click', e => { // actions de la zone accueil (attributs data-dos / data-dosact, à part du gestionnaire principal)
  const b = e.target.closest('[data-dos],[data-dosact]'); if (!b) return;
  const ds = b.dataset;
  if (ds.dos) { if (document.getElementById('sheet').classList.contains('open')) closeSheet(); if (!dosGet(ds.dos)) return toast('Ce courrier a été effacé', false); S.dosId = ds.dos; return S.screen === 'fiche' ? rerender() : go('fiche', 1); }
  const x = dosGet(S.dosId);
  switch (ds.dosact) {
    case 'bell': return dosBellSheet();
    case 'answer': return x && openAnswer(x);
    case 'nodoc': return x && openNoDoc(x);
    case 'relance': return x && openRelance(x);
    case 'relcal': return x && relAgenda(x);
    case 'relplus': if (!x) return; x.relAt = new Date(+NOW0() + 14 * 864e5 + 36e5 * 3).toISOString(); dosUpd(x); toast('D\'accord. On en reparle dans 2 semaines'); return rerender();
    case 'fin': if (!x) return; x.fin = 1; dosUpd(x); rerender(); return plieFX(plieOf(x));
    case 'doc': return x && docSheet(x);
    case 'zoom': return void b.classList.toggle('z');
    case 'docdel': { if (!x) return; docDel(affOf(x).filter(y => y.id === x.id).map(y => y.id)); delete x.doc; dosUpd(x); closeSheet(); toast('Photo effacée de ce téléphone'); return rerender(); }
    case 'dockeep': return docKeep(S.real).then(ok => { if (ok) { toast('Courrier gardé sur ton téléphone'); rerender(); } });
    case 'keepyes': ls.set('cplie-garde', '1'); return docKeep(S.real).then(ok => { if (S.real) S.real.docOk = 1; if (ok) toast('C\'est gardé, sur ton téléphone'); rerender(); });
    case 'keepno': ls.set('cplie-garde', '0'); toast('D\'accord. Tu peux changer dans Profil'); return rerender();
    case 'keepsw': { const on = docPref() === '1'; ls.set('cplie-garde', on ? '0' : '1'); toast(on ? 'Les prochaines photos ne seront pas gardées' : 'Tes prochains courriers seront gardés ici', !on); return rerender(); }
    case 'replay': return x && x.demo && startDemoReal(x.demo);
    case 'st': { if (x && ds.v === 'ready') return openAnswer(x); // « Réponse prête » ouvre la réponse
      if (!x || x.st === ds.v) return; const was = x.st; x.st = ds.v; if (ds.v !== 'done') ['sentAt', 'fin', 'rel', 'relAt', 'wait'].forEach(k => delete x[k]); else x.fin = 1; dosUpd(x);
      rerender(); if (ds.v === 'done' && was !== 'done') plieFX(plieOf(x)); return; }
    case 'step': { const y = x && dosGet(x.id); if (!y || !y.plan || !y.plan[ds.v]) return; y.plan[ds.v].ok = y.plan[ds.v].ok ? 0 : 1; dosUpd(y); navigator.vibrate && navigator.vibrate(8); return rerender(); }
    case 'affsee': if (!S.real || !dosGet(S.real.dosId)) return; S.dosId = S.real.dosId; return go('fiche', 1);
    case 'affno': { const y = S.real && dosGet(S.real.dosId); if (!y) return; affUnlink(y); toast('C\'est noté : une affaire à part'); return rerender(); }
    case 'unlink': if (!x) return; affUnlink(x); toast('Courrier séparé'); return rerender();
    case 'linkask': return sheet(`<h3>Il va avec quelle affaire ?</h3><div class="dz-sheetlist">${dosHeads().filter(h => affKey(h) !== affKey(x)).slice(0, 8).map(h => `<button class="dz-sl" data-dosact="linkok" data-v="${esc(affKey(h))}">${dosTile(h, 42)}<span><b dir="auto">${esc(h.titre || h.type || 'Courrier')}</b><small>${dosOrg(h)}</small></span></button>`).join('')}</div>`);
    case 'linkok': { if (!x) return; dosPut(dosAll().map(z => z.id === x.id ? { ...z, aff: ds.v } : z)); closeSheet(); toast('Courrier relié'); return rerender(); }
    case 'live': { const D = S.real && S.real.dossier; return go(D && (D.sol || D.cur || D.busy) ? 'dossier' : 'reel', 1); }
    case 'del': return sheet(`${shOb('corbeille')}<h3>${affOf(x).length > 1 ? 'Retirer cette affaire' : 'Retirer ce courrier'} ?</h3><p>${affOf(x).length > 1 ? `Les résumés de ses ${affOf(x).length} courriers seront effacés` : 'Son résumé sera effacé'} de ce téléphone. Le vrai courrier n'est pas touché.</p><button class="btn" data-dosact="delok">Retirer</button><button class="btn ghost" data-act="close">Garder</button>`);
    case 'delok': { const o = repAll(), I2 = affOf(x || {}).map(y => y.id); I2.forEach(i => delete o[i]); repPut(o); docDel(I2); if (x && x.demo) exPut(exAll().filter(y => y.id !== x.id)); } dosPut(dosAll().filter(y => affKey(y) !== affKey(x || {}))); if (S.real && S.real.dosId === S.dosId) S.real.dosId = null; closeSheet(); toast('Courrier retiré'); return back();
    case 'clearask': return sheet(`${shOb('corbeille')}<h3>Tout effacer ?</h3><p>${dosAll().length > 1 ? `Les résumés de tes ${dosAll().length} courriers seront effacés` : 'Le résumé de ton courrier sera effacé'} de ce téléphone. Impossible d'annuler.</p><button class="btn" data-dosact="clear">Tout effacer</button><button class="btn ghost" data-act="close">Annuler</button>`);
    case 'clear': try { localStorage.removeItem(DOS_K); localStorage.removeItem(REP_K); localStorage.removeItem(EX_K); docDB('readwrite', st => st.clear()); localStorage.removeItem('cplie-vu'); } catch (e) {} if (S.real) S.real.dosId = null; closeSheet(); toast('Tout est effacé de ce téléphone'); return rerender();
  }
});

const instBtn = () => INSTALL ? `<button class="inst-chip in" data-act="install">${I('download', 15, 'currentColor', 2.4)}<span>Installer</span></button>` : '';
V.accueil = () => {
  const mine = dosSort(dosHeads()), todo = mine.filter(x => x.st !== 'done'), soon = dosSoon().concat(S.reminders ? relDue() : []), total = dosTotal();
  const nxR = todo.find(x => x.due && dosLeft(x) >= -30), wt = relWait(), late = wt.filter(w => w[1].left <= 0).length, nTo = todo.length + late;
  const nW = wt[0] && (!nxR || (wt[0][1].left <= 0 ? dosLeft(nxR) > 7 : wt[0][1].left < dosLeft(nxR))) ? wt[0] : null; // la prochaine chose à faire est une relance
  const sub = mine.length ? (nTo ? (late && !todo.length ? (late === 1 ? 'Une relance est prête à partir.' : late + ' relances sont prêtes à partir.') : `${nTo === 1 ? 'Un courrier attend' : nTo + ' courriers attendent'} une action.`) : 'Tout est plié. Bravo !')
    : 'Prends ton premier courrier en photo.';
  setTimeout(dosRoll, 0); // compteur animé, une fois l'écran inséré
  const done = mine.filter(x => x.st === 'done' && !affWait(x)).length;
  // Tableau de bord : 2 tuiles (trouvé pour toi + prochaine échéance réelle), puis le scanner. Sans vrai courrier : scanner d'abord, compteur vide ensuite.
  let tiles = '';
  if (mine.length) {
    // Deux tuiles jumelles : même gabarit (titre, valeur, détail à gauche, objet à droite). Rien n'est jamais coupé.
    let D;
    if (nW) {
      const [x, i] = nW, n = i.left;
      D = { cls: '', at: `data-dos="${esc(x.id)}"`, ic: n <= 0 ? 'send' : 'hourglass', k: i.a === 'recours' ? 'La suite' : 'Relance', v: n <= 0 ? '<b class="ht-w">À envoyer</b>' : n === 1 ? '<b class="ht-w">Demain</b>' : `<b>${n}</b><i class="ht-u">jours</i>`, s: esc(net(orgCourt(orgTxt(x)), 20)), cal: `<u>${MOIS[i.date.getMonth()].replace('.', '')}</u><b>${i.date.getDate()}</b>` };
    } else if (nxR) {
      const n = dosLeft(nxR), d = dosDate(nxR), a = Math.abs(n);
      D = { cls: n <= 7 ? 'ht-red' : '', at: `data-dos="${esc(nxR.id)}"`, ic: n <= 7 ? 'bell-ring' : 'calendar-days', k: n < 0 ? 'En retard' : 'Échéance',
        v: n === 0 ? '<b class="ht-w">Aujourd\'hui</b>' : n === 1 ? '<b class="ht-w">Demain</b>' : `<b>${a}</b><i class="ht-u">jour${a > 1 ? 's' : ''}</i>`, s: esc(net(orgCourt(orgTxt(nxR)), 20)), cal: `<u>${MOIS[d.getMonth()].replace('.', '')}</u><b>${d.getDate()}</b>` };
    } else D = { cls: 'ht-calm', at: 'data-tab="calendrier"', ic: 'calendar-days', k: 'Échéance', v: '<b class="ht-w">Tranquille</b>', s: 'Aucune date', cal: `<u></u><s>${I('check', 25, 'currentColor', 3.4)}</s>` };
    const tot = total >= 1000 ? Math.floor(total) : total, txt = rlEur(tot, tot % 1 ? 2 : 0), nb = { done: 0, ready: 0, todo: 0 }; mine.forEach(x => nb[affWait(x) ? 'ready' : x.st]++);
    tiles = `<div class="ht-row"><button class="ht ht-g" data-tab="historique" aria-label="${fmtE(total)} trouvés pour toi">
      <span class="ht-k">${I('sparkles', 15, 'currentColor', 2.2)}Trouvé pour toi</span>
      <span class="ht-v ${txt.length > 5 ? 'ht-long' : ''}" dir="ltr"><b data-dosroll="${tot}">${txt}</b><i>€</i></span>
      <span class="ht-s">${done ? `${done} plié${done > 1 ? 's' : ''} sur ${mine.length}` : `sur ${mine.length} courrier${mine.length > 1 ? 's' : ''}`}<span class="ht-bar" aria-hidden="true">${Object.entries(nb).filter(e => e[1]).map(e => `<i data-s="${e[0]}" style="flex-grow:${e[1]}"></i>`).join('')}</span></span>
      <span class="ht-o">${ob('aides', 64)}</span>
    </button><button class="ht ht-d ${D.cls}" ${D.at}>
      <span class="ht-k">${I(D.ic, 15, 'currentColor', 2.2)}${D.k}</span><span class="ht-v">${D.v}</span><span class="ht-s" dir="auto">${D.s}</span>
      <span class="ht-o ht-j" aria-hidden="true">${ob(D.cls === 'ht-red' ? 'jourr' : 'jour', 76)}<span>${D.cal}</span></span>
    </button></div>`;
  }
  const zero = `<div class="be large">${ob('aides', 76)}<span><b>Trouvé pour toi : 0 €</b><small>Frais en trop, aide oubliée : je cherche dans chaque courrier.</small></span></div>`;
  return `
<section class="screen light acc acc-home v3h v8">
  <div class="v3-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  <header class="homebar">${logo(22, '#1B1340')}${instBtn()}<button class="iconbtn dz-bell ${soon.length ? 'on' : ''}" data-dosact="bell" aria-label="Rappels${soon.length ? ' : ' + soon.length + ' date' + (soon.length > 1 ? 's' : '') + ' proche' + (soon.length > 1 ? 's' : '') : ''}">${CI('cloche', 21)}${soon.length ? `<span class="dz-dot">${soon.length}</span>` : ''}</button></header>
  <div class="scroll pad tabpad">
    <p class="ah-date">${JOURS[NOW0().getDay()]} ${fmtS(NOW0()).replace('.', '')}</p>
    <h1 class="ah-h1">Bonjour${prenom() ? ' ' + esc(prenom()) : ''}</h1>
    <p class="ah-sub">${sub}</p>
    ${tiles}
    <div class="ah-scan v3" data-tilt>
      <span class="v3-gl" aria-hidden="true"><i></i><i></i></span><span class="v3-spec" aria-hidden="true"></span>
      <button class="ah-go" data-go="scan">
        <span class="v3-stage" aria-hidden="true"><span class="br a"></span><span class="br b"></span><span class="br c"></span><span class="br d"></span>
          <span class="v3-doc"><u></u><i></i><i></i><i></i><i></i><i></i><i></i><s></s><span class="v3-laser"></span></span>
          <span class="v3-ok">${I('check', 16, 'currentColor', 3.2)}</span><span class="v3-spk s1">${I('sparkles', 14, '#fff', 2)}</span><span class="v3-spk s2">${I('sparkles', 11, '#fff', 2)}</span></span>
        <span class="ah-t"><b>Scanner un courrier</b><small>Une photo, et c'est plié.</small></span>
        <span class="ah-cta">${PH('camera', 20)}Ouvrir l'appareil</span>
      </button>
      <div class="ah-foot"><p class="ah-all">Impôts, loyer, banque, santé… <b>tous tes courriers.</b></p>
      <button class="ah-imp" data-act="importpick">${CI('importer', 17, 'blanc', 2)}PDF</button></div>
    </div>
    ${mine.length ? '' : zero}
    ${mine.length ? `<div class="sec"><h2>Mes courriers</h2><button class="lnk" data-tab="historique">Tout voir</button></div>
    <div class="fs">${mine.slice(0, 3).map(x => feuilletX(x)).join('')}</div>` : ''}
    <div class="sec"><h2>${mine.length ? 'Pour découvrir' : 'Mes courriers'}</h2>${exTag}</div>
    ${dosGet('ex-saisie') ? `<div class="fs">${feuilletX(dosGet('ex-saisie'))}</div>` : ''}<div class="xs">${['recouv', 'amende', 'caf', 'impots'].map(exCarte).join('')}</div>
  </div>
  ${tabbar('accueil')}
</section>`;
};

/* ---------- Onglets « À faire » et « Mes papiers » (design v8, maquettes/simple8.html) ----------
   Branchés sur les vrais courriers (dosAll). Tant qu'il n'y en a pas : les exemples fictifs de DOCS. */
const PHX = __PH__; let phN = 0; // icônes Phosphor (MIT), version pleine
function PH(n, size = 22, grad = false) {
  const ps = PHX[n] || PHX['file-text'];
  if (!grad) return `<svg width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${ps.map(d => `<path d="${d}"/>`).join('')}</svg>`;
  const g = 'phg' + (++phN);
  return `<svg width="${size}" height="${size}" viewBox="0 0 256 256" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="var(--p1)"/><stop offset="1" stop-color="var(--p2)"/></linearGradient></defs>${ps.map(d => `<path d="${d}" fill="url(#${g})"/>`).join('')}</svg>`;
}
const dosTile = (x, s = 42) => v8Tile(catOf([x.org, x.type, x.titre].join(' '))[2], s); // l'icône du thème, la même partout
// Prénom : celui du compte, sinon celui que la personne a écrit. Jamais le nom fictif des exemples.
const prenom = () => { const n = (ME && ME.name) || (S.prof.nom !== 'Inès Moreau' ? S.prof.nom : ''); return n.trim().split(/\s+/)[0]; };
/* Objets 3D C-Plié (brand/objets, rendus avec Blender) : une seule image, un objet par case */
const OBJ = __OBJ__, OB_OF = { 'hand-coins': 'aides', receipt: 'impots', car: 'voiture', 'envelope-simple': 'dette', lightning: 'energie', house: 'logement', bank: 'banque', heart: 'sante', phone: 'telecom', scales: 'justice', briefcase: 'travail', 'graduation-cap': 'ecole', 'file-text': 'autre', 'seal-check': 'plie', 'calendar-dots': 'calendrier', 'bell-ringing': 'cloche', moon: 'lune', 'text-aa': 'lettres', 'shield-check': 'bouclier', 'arrow-counter-clockwise': 'rejouer', 'download-simple': 'installer', diamond: 'diamant', crown: 'couronne' };
const ob = (n, s = 64, cls = '') => { const i = Math.max(0, OBJ.n.indexOf(n)), c = OBJ.c, l = OBJ.l; return `<span class="o3 ${cls}" style="--s:${s}px;background-position:${(i % c * 100 / (c - 1)).toFixed(3)}% ${(Math.floor(i / c) * 100 / Math.max(1, l - 1)).toFixed(3)}%" aria-hidden="true"></span>`; };
const shOb = n => `<div class="sh-ob">${ob(n, 84)}</div>`;
const v8Tile = (n, s = 42, cls = '') => OB_OF[n] ? ob(OB_OF[n], Math.round(s * 1.24), cls) : `<span class="v8-ti ${cls}" style="--s:${s}px" aria-hidden="true">${cls.includes('so') ? PH(n, Math.round(s * .5)) : PH(n, Math.round(s * .52), true)}</span>`;
// Thème d'un courrier (l'ordre compte : une relance de dette pour un opérateur reste une dette)
const CATS = [
  ['aides', 'Aides', 'hand-coins', /\b(caf|apl|allocation|aide au logement|prestation|rsa|msa|france travail|p[ôo]le emploi)\b/i],
  ['impots', 'Impôts', 'receipt', /(imp[ôo]t|dgfip|fiscal|\btaxe)/i],
  ['voiture', 'Voiture', 'car', /(amende|antai|radar|contravention|stationnement|v[ée]hicule|carte grise|fourri[èe]re|permis)/i],
  ['dette', 'Dettes', 'envelope-simple', /(recouvrement|mise en demeure|\bsaisie|huissier|commissaire de justice|cr[ée]ance|impay[ée]|\bdette)/i],
  ['justice', 'Justice', 'scales', /(tribunal|justice|\bjuge|jugement|\bpeine|p[ée]nitentiaire|greffe|avocat|audience|procureur|police|gendarmerie)/i],
  ['energie', 'Énergie', 'lightning', /([ée]nergie|[ée]lectricit|\bgaz\b|\bedf\b|engie|r[ée]gularisation)/i],
  ['logement', 'Logement', 'house', /(loyer|\bbail|logement|charges locatives|syndic|habitation|bailleur)/i],
  ['banque', 'Banque', 'bank', /(banque|bancaire|cr[ée]dit|\bpr[êe]t\b|compte courant|frais de tenue)/i],
  ['sante', 'Santé', 'heart', /(sant[ée]|ameli|cpam|mutuelle|h[ôo]pital|m[ée]dical|soins)/i],
  ['travail', 'Travail', 'briefcase', /(employeur|contrat de travail|licenciement|salaire|urssaf|prud'?hom|formation)/i],
  ['ecole', 'École', 'graduation-cap', /([ée]cole|coll[èe]ge|lyc[ée]e|universit|cr[èe]che|cantine|bourse|rectorat|scolaire)/i],
  ['telecom', 'Téléphone', 'phone', /(t[ée]l[ée]com|internet|mobile|\bbox\b|op[ée]rateur|forfait)/i],
  ['autre', 'Autres', 'file-text', /$^/]
];
const DEMO_CAT = { caf: 'aides', amende: 'voiture', recouv: 'dette', impots: 'impots' };
const catOf = t => CATS.find(c => c[3].test(t)) || CATS[CATS.length - 1];
const catK = k => CATS.find(c => c[0] === k) || CATS[CATS.length - 1];
const v8Eur = n => fmtE(Math.round(n * 100) / 100).replace(' €', '&nbsp;€');
// Courriers à faire : les vrais, sinon les exemples (marqués fictifs)
function v8Todo() {
  const real = dosOpen().map(x => ({ real: x, id: x.id, cat: catOf([x.org, x.type, x.titre].join(' ')), org: dosOrg(x), title: esc(x.titre || x.type || 'Courrier'),
    gain: +x.gain > 0 ? +x.gain : 0, amt: x.montant ? esc(x.montant) : '', date: dosDate(x), n: dosLeft(x), st: x.st }));
  relDue().forEach(x => real.push({ real: x, id: x.id, rel: relInfo(x).a, cat: catOf([x.org, x.type, x.titre].join(' ')), org: dosOrg(x), title: esc(x.titre || x.type || 'Courrier'), gain: +x.gain > 0 ? +x.gain : 0, amt: x.montant ? esc(x.montant) : '', date: null, n: 0, st: 'ready' }));
  if (dosAll().length) return { demo: false, items: real.sort((a, b) => (a.st === 'ready' ? 0 : 1) - (b.st === 'ready' ? 0 : 1) || (a.n ?? 999) - (b.n ?? 999)) };
  const D = [
    { doc: 'recouv', title: 'Réponds à Arvel', org: 'Arvel · relance de dette', gain: 69, st: 'ready', why: 'frais interdits' },
    { doc: 'amende', title: 'Paie ton amende au bon prix', org: 'Radar · 45 € au lieu de 68 €', gain: 23, st: 'todo', why: 'en payant à temps' },
    { doc: 'caf', title: 'Réponds à la CAF', org: 'CAF · trop-perçu d\'APL', gain: 0, amt: '487,32&nbsp;€', st: 'todo' }
  ].filter(e => !S.sent[e.doc]).map(e => Object.assign(e, { id: e.doc, cat: catK(DEMO_CAT[e.doc]), date: DOCS[e.doc].deadline, n: daysLeft(DOCS[e.doc].deadline) }));
  return { demo: true, items: D };
}
function v8Done(demo) {
  if (!demo) return dosHeads().filter(x => x.st === 'done' && !affWait(x)).sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 4)
    .map(x => ({ real: x, id: x.id, title: esc(x.titre || x.type || 'Courrier'), sub: dosOrg(x), gain: +x.gain > 0 ? +x.gain : 0, plus: x.sens === 'recupere' }));
  return [{ doc: 'impots', title: 'Remboursement d\'impôt', sub: 'Impôts · rien à faire', gain: 214, plus: 1 }]
    .concat(['recouv', 'amende', 'caf'].filter(k => S.sent[k]).map(k => ({ doc: k, title: DOCS[k].short, sub: DOCS[k].org + ' · ' + S.sent[k], gain: 0 })));
}
const v8Open = e => e.real ? `data-dos="${esc(e.id)}"` : `data-open="${e.doc}"`;
// Jauge : un arc par source, proportionnel à ce qu'elle rapporte
function v8Gauge(src) {
  const R = 118, cx = 140, cy = 136, ARC = `M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}`;
  let ticks = '';
  for (let i = 0; i <= 40; i++) { const a = Math.PI + Math.PI * i / 40, l = i % 5 ? 2.5 : 5, r1 = R - 17, r2 = r1 - l; ticks += `<line x1="${(cx + r1 * Math.cos(a)).toFixed(1)}" y1="${(cy + r1 * Math.sin(a)).toFixed(1)}" x2="${(cx + r2 * Math.cos(a)).toFixed(1)}" y2="${(cy + r2 * Math.sin(a)).toFixed(1)}"/>`; }
  const tot = src.reduce((a, s) => a + s.gain, 0), gap = 5, avail = 100 - 3.2 - gap * Math.max(0, src.length - 1);
  let o = 1.6; const segs = src.map((s, i) => { const l = tot ? Math.max(4, avail * s.gain / tot) : 0, r = { k: s.id, c: `var(--g${i + 1})`, o, l }; o += l + gap; return r; });
  const p = cls => segs.map((s, i) => `<path class="sg ${cls}" data-k="${esc(s.k)}" d="${ARC}" pathLength="100" style="stroke:${s.c};--l:${s.l.toFixed(1)};--o:${(-s.o).toFixed(1)};animation-delay:${(.3 + i * .16).toFixed(2)}s"/>`).join('');
  return `<svg class="v8-gsv" viewBox="0 0 280 146" aria-hidden="true"><defs><filter id="v8gb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter></defs>
    <g class="tks">${ticks}</g><path class="trk" d="${ARC}" pathLength="100"/><g filter="url(#v8gb)" class="glo">${p('gw')}</g>${p('')}<path class="run" d="${ARC}" pathLength="100"/></svg>`;
}
// Étapes de la carte « Maintenant »
function v8Steps(e) {
  const when = e.date ? `Avant le ${fmtS(e.date)}` : 'Quand tu veux';
  const L = e.rel ? [['d', 'Ta lettre est partie', `Le ${fmtS(new Date(e.real.sentAt))} · toujours pas de réponse`], ['c', e.rel === 'recours' ? 'Je prépare la suite' : 'Ta relance est écrite', e.rel === 'recours' ? '1 min · l\'étape d\'après' : '1 min · relis-la'], ['', 'Tu envoies', 'La copie de ta lettre est dedans']] : e.st === 'ready'
    ? [['d', 'Réponse rédigée', 'Avec la bonne loi, à ton nom'], ['c', 'Tu relis', '1 min · tu peux tout modifier'], ['', 'Tu envoies', `${when} · par e-mail`]]
    : [['d', 'Courrier expliqué', 'En mots simples, sans jargon'], ['c', 'Tu choisis ta solution', '1 min · on te dit la meilleure'], ['', 'Ta réponse est prête', `${when} · on la rédige pour toi`]];
  return `<ol class="v8-tl">${L.map(s => `<li class="${s[0]}"><i></i><span class="t"><b>${s[1]}</b><small>${s[2]}</small></span>${s[0] === 'd' ? `<em class="ok">${I('check', 11, 'currentColor', 3.4)}</em>` : s[0] === 'c' ? '<em class="nw">En cours</em>' : ''}</li>`).join('')}</ol>`;
}
const v8Letter = (hl, seal) => `<span class="v8-lt" aria-hidden="true"><span class="b"></span><span class="p"><span class="h"><i></i><em></em></span><span class="l" style="width:70%"></span><span class="l" style="width:88%"></span>${hl ? `<span class="hl"><b>${hl}</b></span>` : '<span class="l" style="width:76%"></span>'}<span class="l" style="width:80%"></span><span class="l" style="width:55%"></span><svg class="sg2" viewBox="0 0 60 20"><path d="M2 14c6-9 9-10 10-6s-2 9 2 7 6-11 9-9-1 8 3 8 5-6 8-6 2 5 5 5 6-3 9-4 6 0 10-1"/></svg></span><span class="seal">${I('check', 11, 'currentColor', 3.4)}${seal}</span></span>`;
function v8Now(e, demo) {
  const n = e.n, ring = n == null ? 0 : Math.max(.06, Math.min(1, n / 30)), cd = n == null ? 'Sans date' : e.rel ? 'Relance' : n < 0 ? 'En retard' : n === 0 ? 'Jour J' : n === 1 ? 'Demain' : `${n} jours`;
  const sg = '', hl = e.gain ? `${sg}${v8Eur(e.gain)}` : e.amt || '';
  const title = e.rel ? `Relance ${e.org}` : e.real ? (e.st === 'ready' ? `Ta réponse à ${e.org} est prête` : `Règle ton courrier ${e.org}`) : e.title;
  const sub = e.real ? e.title : e.org;
  return `<div class="v8-nx">
    <span class="v8-aura" aria-hidden="true"></span>
    ${v8Letter(hl, e.st === 'ready' ? 'Prête' : 'Lu')}
    <span class="v8-live"><span class="lv"><i></i></span><b>Maintenant</b>${e.rel ? '' : `<span class="sp"></span><svg class="cdr" viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="8"/><circle class="f" cx="10" cy="10" r="8" pathLength="100" style="--r:${Math.round(ring * 100)}"/></svg><span class="dd">${cd}</span>`}</span>
    <h3 dir="auto">${title}</h3><p class="v8-np" dir="auto">${sub}${demo ? ' · exemple fictif' : ''}</p>
    ${e.gain ? `<div class="v8-ng"><b class="num">${sg}${fmtE(Math.round(e.gain * 100) / 100).replace(/\s*€/, '')}</b><span>€</span><small>${e.real ? (e.real.sens === 'recupere' ? 'à récupérer' : e.real.sens === 'economise' ? 'à économiser' : 'en moins') : 'en moins'}<br>${e.why || 'trouvés pour toi'}</small></div>` : e.amt ? `<div class="v8-ng amt"><small>Montant réclamé</small><b>${e.amt}</b></div>` : ''}
    ${v8Steps(e)}
    <div class="v8-acts"><button class="v8-pb" ${v8Open(e)}>${PH('paper-plane-tilt', 18)}${e.rel === 'recours' ? 'Voir la suite' : e.rel ? 'Voir ma relance' : e.st === 'ready' ? 'Relire et envoyer' : 'Voir les solutions'}</button><button class="v8-sb" data-v8="later">Plus tard</button></div>
  </div>`;
}
function v8Row(e, swipe) {
  if (e.real) return feuilletX(e.real, { sw: swipe, k: e.id });
  return feuillet({ at: v8Open(e), ob: e.cat[0], t: e.title, s: e.org, e: ['v', e.st === 'ready' ? 'Réponse prête' : 'À regarder'], g: e.gain ? gainTxt(e.gain) : '', k: e.id });
}
function v8Cal() { // calendrier du mois (dates limites), replié par défaut
  if (!S.calNow) { const t = NOW0(); S.calY = t.getFullYear(); S.calM = t.getMonth(); S.calNow = 1; }
  const y = S.calY, m = S.calM, T0 = NOW0(), first = new Date(y, m, 1), start = (first.getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
  const real = dosOpen().filter(x => x.due).map(x => ({ date: dosDate(x), id: x.id, label: esc(x.titre || x.type || 'Courrier'), sub: dosOrg(x), n: dosLeft(x) })).concat(relWait().map(([x, i]) => ({ date: i.date, id: x.id, label: `Relancer ${dosOrg(x)}`, sub: esc(x.titre || 'Courrier'), n: 31 })));
  const demo = dosAll().length ? [] : EVENTS.filter(e => !S.sent[e.doc]).map(e => ({ date: e.date, doc: e.doc, label: e.label, sub: DOCS[e.doc].org + ' · ' + e.amount, n: daysLeft(e.date) }));
  const all = real.concat(demo), cells = [];
  for (let i = 0; i < start; i++) cells.push('<span class="cd out"></span>');
  for (let d = 1; d <= nd; d++) {
    const date = new Date(y, m, d), ev = all.filter(e => +e.date === +date), w = ev.length ? Math.min(...ev.map(e => e.n)) : 0;
    cells.push(`<button class="cd ${+date === +T0 ? 'today' : ''} ${date < T0 ? 'past' : ''} ${ev.length ? 'ev ' + urgC(w) : ''} ${S.selDay === d ? 'sel' : ''}" data-day="${d}" aria-label="${d} ${MOIS_L[m]}${ev.length ? ', ' + ev.length + ' échéance' + (ev.length > 1 ? 's' : '') : ''}">${d}${ev.length ? '<i></i>' : ''}</button>`);
  }
  const sel = S.selDay ? all.filter(e => e.date.getFullYear() === y && e.date.getMonth() === m && e.date.getDate() === S.selDay) : [];
  return `<div class="v8-cal ac-cal">
      <div class="cal-nav"><button class="iconbtn clear" data-cal="-1" aria-label="Mois précédent">${I('chevron-left', 20, 'currentColor', 2.2)}</button><b>${MOIS_L[m]} <span>${y}</span></b><button class="iconbtn clear" data-cal="1" aria-label="Mois suivant">${I('chevron-right', 20, 'currentColor', 2.2)}</button></div>
      <div class="grid7">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<span class="wd">${x}</span>`).join('')}${cells.join('')}</div>
      ${S.selDay ? `<div class="v8-cday">${sel.length ? sel.map(e => `<button class="v8-cev" ${e.id ? `data-dos="${esc(e.id)}"` : `data-open="${e.doc}"`}><b dir="auto">${e.label}</b><small>${e.sub}</small></button>`).join('') : `<p>Rien le ${S.selDay} ${MOIS_L[m].toLowerCase()}.</p>`}</div>` : ''}
    </div>`;
}
V.calendrier = () => {
  const { demo, items } = v8Todo(), done = v8Done(demo);
  const now = items[0], rest = items.slice(1);
  const src = items.filter(e => e.gain > 0).sort((a, b) => b.gain - a.gain).slice(0, 3), total = Math.round(items.reduce((a, e) => a + e.gain, 0) * 100) / 100;
  const nAll = demo ? 4 : dosHeads().length, nDone = demo ? 1 + ['recouv', 'amende', 'caf'].filter(k => S.sent[k]).length : dosHeads().filter(x => x.st === 'done' && !affWait(x)).length, due = relDue().map(x => x.id), wait = demo ? [] : dosHeads().filter(x => affWait(x) && !due.includes(x.id));
  const mins = items.reduce((a, e) => a + (e.st === 'ready' ? 2 : 3), 0);
  const soon = rest.filter(e => e.n != null && e.n <= 31), later = rest.filter(e => !(e.n != null && e.n <= 31));
  const sum = L => L.reduce((a, e) => a + e.gain, 0);
  const T0 = NOW0();
  return `
<section class="screen light acc acc-cal v3h v8">
  <div class="v3-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  <header class="homebar"><h1 class="ah-h1">À faire</h1><button class="iconbtn dz-bell" data-dosact="bell" aria-label="Rappels">${CI('cloche', 21)}</button></header>
  <div class="scroll pad tabpad">
    <p class="ah-date">${JOURS[T0.getDay()]} ${fmtS(T0).replace('.', '')}${demo ? ' ' + exTag : ''}</p>
    ${items.length ? `
    <div class="v8-vault" data-tilt>
      <span class="gl" aria-hidden="true"><i></i><i></i></span><span class="spec" aria-hidden="true"></span>
      <div class="vt"><span>${total ? 'Tes courriers en cours' : 'Courriers à régler'}</span><em><i></i>${items.length} courrier${items.length > 1 ? 's' : ''}</em></div>
      <div class="gauge">${v8Gauge(src)}<div class="gc"><small id="v8gl">${total ? 'Trouvé pour toi' : 'Rien à payer en trop repéré'}</small><span class="ow" dir="ltr"><b class="odo" data-v8roll="${Math.round(total)}"></b><span class="cur">€</span></span></div></div>
      ${src.length ? `<div class="srcs">${src.map((s, i) => `<button class="src" data-v8src="${esc(s.id)}" data-v="${Math.round(s.gain)}" data-n="${esc(s.cat[1])}" style="--c:var(--g${i + 1})"><span><i></i>${s.cat[1]}</span><b class="num">${v8Eur(s.gain)}</b></button>`).join('')}</div>` : ''}
      <div class="vp"><span>${nDone} sur ${nAll} réglé${nDone > 1 ? 's' : ''}</span><span class="bar"><i style="--p:${Math.round(100 * nDone / Math.max(1, nAll))}%"></i></span><span>≈ ${mins} min</span></div>
    </div>
    ${v8Now(now, demo)}
    ${soon.length ? `<div class="v8-sec"><b>Ce mois-ci</b>${sum(soon) ? `<small class="gg num">${v8Eur(sum(soon))} à gagner</small>` : ''}</div><div class="fs">${soon.map(e => v8Row(e, !demo)).join('')}</div>` : ''}
    ${later.length ? `<div class="v8-sec"><b>Plus tard</b><small>Rien d'urgent</small></div><div class="fs">${later.map(e => v8Row(e, !demo)).join('')}</div>` : ''}
    ${rest.length && !demo ? `<p class="v8-hint">Glisse un courrier vers la droite quand c'est plié${I('arrow-right', 13, 'currentColor', 2)}</p>` : ''}`
    : `<div class="vide">${ob('pile', 176)}<b>Tout est plié</b><p>Rien à faire. Un nouveau courrier ? Prends-le en photo.</p><button class="btn" data-go="scan">${PH('camera', 20)}Scanner un courrier</button></div>`}
    ${wait.length ? `<div class="v8-sec"><b>On attend leur réponse</b><small>${wait.length}</small></div><div class="fs">${wait.map(x => feuilletX(x)).join('')}</div>` : ''}
    <div class="v8-sec"><b>Rappels</b></div>
    <div class="bes">
      <button class="be ${S.v8cal ? 'on' : ''}" data-v8="cal" aria-expanded="${!!S.v8cal}">${ob('calendrier', 72)}<span class="be-c">${I('chevron-down', 18, 'currentColor', 2.4)}</span><b>Calendrier</b><small>${S.v8cal ? 'Le fermer' : 'Voir mes dates'}</small></button>
      <div class="be">${ob('cloche', 72)}<button role="switch" aria-checked="${S.reminders}" aria-label="Me prévenir" class="switch ${S.reminders ? 'on' : ''}" data-act="remind"><span></span></button><b>Me prévenir</b><small>${S.reminders ? '7 jours avant' : 'Désactivé'}</small></div>
    </div>
    ${S.v8cal ? `<div class="v8-card be-cal">${v8Cal()}</div>` : ''}
    ${done.length ? `<div class="v8-sec"><b>C'est plié</b><small>${done.length} courrier${done.length > 1 ? 's' : ''}</small></div>
    <div class="fs">${done.map(e => e.real ? feuilletX(e.real) : feuillet({ at: v8Open(e), ob: DEMO_CAT[e.doc] ? catK(DEMO_CAT[e.doc])[0] : 'plie', t: e.title, s: e.sub, e: ['m', 'C\'est plié'], g: gainTxt(e.gain, 'recupere') })).join('')}</div>` : ''}
  </div>
  ${tabbar('calendrier')}
</section>`;
};
// Exemples de dossiers tout prêts (à venir : remplis avec tes vrais papiers)
const V8_DOS = [['house', 'Location', 'Pour louer un logement', 3, 4, ['Avis d\'impôt', '3 dernières quittances', 'Pièce d\'identité'], 'Bulletins de salaire'],
  ['hand-coins', 'CAF', 'Pour une demande d\'aide', 4, 4, ['Avis d\'impôt', 'Bail du logement', 'RIB', 'Attestation employeur'], null],
  ['bank', 'Banque', 'Pour un prêt ou un compte', 2, 4, ['Avis d\'impôt', 'Justificatif de domicile'], '3 relevés de compte']];
V.historique = () => {
  const mine = dosSort(dosHeads()), demo = !mine.length;
  const L = demo ? ['recouv', 'amende', 'caf', 'impots'].map(k => ({ doc: k, id: k, cat: catK(DEMO_CAT[k]), title: DOCS[k].short, org: DOCS[k].org, done: k === 'impots' || !!S.sent[k], date: DOCS[k].deadline, n: DOCS[k].deadline ? daysLeft(DOCS[k].deadline) : null, gain: k === 'impots' ? 214 : 0, st: 'todo' }))
    : mine.map(x => ({ real: x, id: x.id, cat: catOf([x.org, x.type, x.titre].join(' ')), title: esc(x.titre || x.type || 'Courrier'), org: dosOrg(x), done: x.st === 'done', date: dosDate(x), n: dosLeft(x), gain: +x.gain > 0 ? +x.gain : 0, st: x.st, amt: x.montant ? esc(x.montant) : '' }));
  const f = S.v8cat, shown = f ? L.filter(e => e.cat[0] === f) : L, todo = shown.filter(e => !e.done), wait = shown.filter(e => e.done && e.real && affWait(e.real)), ok = shown.filter(e => e.done && !wait.includes(e));
  const cats = CATS.map(c => [c, L.filter(e => e.cat[0] === c[0]).length]).filter(c => c[1]);
  const row = e => e.real ? feuilletX(e.real) : feuillet({ at: v8Open(e), ob: e.cat[0], t: e.title, s: e.org, e: e.done ? ['m', 'C\'est plié'] : ['v', 'À regarder'], g: gainTxt(e.gain, 'recupere'), q: [e.title, e.org, e.cat[1]].join(' ') });
  return `
<section class="screen light acc acc-hist v3h v8">
  <div class="v3-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  <header class="homebar"><h1 class="ah-h1">Mes papiers</h1><button class="iconbtn" data-go="scan" aria-label="Ajouter un papier">${I('plus', 21, 'currentColor', 2.2)}</button></header>
  <div class="scroll pad tabpad">
    <div class="v8-ps"><div><span class="psn num">${L.length}</span><span class="psl">${demo ? 'papiers d\'exemple' : L.length > 1 ? 'papiers rangés' : 'papier rangé'}</span><span class="pst">${[[L.filter(e => !e.done).length, 'à traiter'], [L.filter(e => e.done && e.real && affWait(e.real)).length, 'en attente'], [L.filter(e => e.done && !(e.real && affWait(e.real))).length, 'réglé']].filter(q => q[0]).map(q => `${q[0]} ${q[1]}${q[1] === 'réglé' && q[0] > 1 ? 's' : ''}`).join(' · ')}</span></div>${ob('pile', 128)}</div>
    <p class="v8-sub">${demo ? exTag : PH('lock-simple', 14) + 'Gardés sur ton téléphone seulement.'}</p>
    <label class="v8-srch">${PH('magnifying-glass', 19)}<input type="search" class="v8-q" placeholder="Cherche un papier…" aria-label="Chercher un papier" autocomplete="off"></label>
    <div class="v8-sec"><b>Mes dossiers</b>${f ? `<button class="lnk" data-v8cat="">Tout voir</button>` : `<small>Rangés tout seuls</small>`}</div>
    <div class="pos">${cats.map(([c, n]) => `<button class="po ${f === c[0] ? 'on' : ''}" data-v8cat="${f === c[0] ? '' : c[0]}" aria-pressed="${f === c[0]}"><span class="po-d"></span><span class="po-p"></span><span class="po-p b"></span>${ob(c[0], 92)}<span class="po-f"><b>${c[1]}</b><small>${n} courrier${n > 1 ? 's' : ''}</small></span></button>`).join('')}${cats.length % 2 ? `<button class="po-n" data-go="scan"><i>${I('plus', 24, 'currentColor', 2.6)}</i><b>Ajouter</b></button>` : ''}</div>
    ${todo.length ? `<div class="v8-sec"><b>À traiter</b><small>${todo.length}</small></div><div class="fs v8-list">${todo.map(row).join('')}</div>` : ''}
    ${wait.length ? `<div class="v8-sec"><b>On attend leur réponse</b><small>${wait.length}</small></div><div class="fs v8-list">${wait.map(row).join('')}</div>` : ''}
    ${ok.length ? `<div class="v8-sec"><b>Réglés</b><small>${ok.length}</small></div><div class="fs v8-list">${ok.map(row).join('')}</div>` : ''}
    <p class="v8-none" hidden>Aucun papier ne correspond.</p>
    ${demo ? `<div class="v8-sec"><b>Prêts à envoyer</b>${exTag}</div>
    <div class="v8-car">${V8_DOS.map(([ic, t, s, n, tot, have, miss]) => `<button class="v8-dos" data-v8="dossier"><span class="t">${v8Tile(ic, 42, 'gl')}<span class="ring"><svg viewBox="0 0 46 46" width="46" height="46"><circle class="a" cx="23" cy="23" r="19"/><circle class="f" cx="23" cy="23" r="19" style="--o:${Math.round(119 * (1 - n / tot))}"/></svg><b>${n}/${tot}</b></span></span>
      <b class="h">Dossier ${t}</b><small>${s}</small><ul>${have.slice(0, 3).map(x => `<li><i>${I('check', 10, 'currentColor', 3.6)}</i>${x}</li>`).join('')}${miss ? `<li class="no"><i></i>${miss}<em>À ajouter</em></li>` : `<li><i>${I('check', 10, 'currentColor', 3.6)}</i>+ ${have.length - 3} autre</li>`}</ul></button>`).join('')}</div>` : ''}
    <button class="v8-clear" data-dosact="clearask" ${demo ? 'hidden' : ''}>Tout effacer de ce téléphone</button>
  </div>
  ${tabbar('historique')}
</section>`;
};
// Animations et gestes des 2 onglets (appelé par after)
function v8After() {
  const sc = app.querySelector('.screen:last-child'); if (!sc || !sc.classList.contains('v8')) return;
  const od = sc.querySelector('[data-v8roll]');
  const roll = to => { if (!od) return; const s = String(to); let c = [...od.children];
    if (c.length !== s.length) { od.innerHTML = s.split('').map(() => '<span class="dg"><span>' + '0123456789'.split('').map(n => '<i>' + n + '</i>').join('') + '</span></span>').join(''); c = [...od.children]; od.offsetWidth; }
    s.split('').forEach((d, i) => { const r = c[i].firstChild; r.style.transitionDelay = (RM() ? 0 : .25 + i * .1) + 's'; r.style.transform = 'translateY(' + (-d * 10) + '%)'; const g = r.children[d]; if (g) c[i].style.width = g.offsetWidth + 'px'; }); }; // chaque chiffre prend sa vraie largeur (le « 1 » est fin)
  if (od) requestAnimationFrame(() => roll(+od.dataset.v8roll));
  // toucher une source : l'arc s'allume, le montant change
  let sel = null; const gl = sc.querySelector('#v8gl');
  sc.querySelectorAll('[data-v8src]').forEach(b => b.addEventListener('click', () => { buzz(); sel = sel === b.dataset.v8src ? null : b.dataset.v8src;
    sc.querySelectorAll('.src').forEach(x => x.classList.toggle('on', x.dataset.v8src === sel));
    sc.querySelectorAll('.sg').forEach(p => { p.classList.toggle('dim', !!sel && p.dataset.k !== sel); p.classList.toggle('hi', !p.classList.contains('gw') && p.dataset.k === sel); });
    if (gl) gl.textContent = sel ? b.dataset.n : 'À récupérer'; roll(sel ? +b.dataset.v : +od.dataset.v8roll); }));
  // glisser vers la droite = c'est plié (vrais courriers)
  sc.querySelectorAll('.fr.sw').forEach(sw => { const fg = sw.querySelector('.fg'); let x0 = null, id, moved = 0;
    fg.addEventListener('pointerdown', e => { x0 = e.clientX; id = e.pointerId; moved = 0; fg.style.transition = 'none'; });
    fg.addEventListener('pointermove', e => { if (x0 == null || e.pointerId !== id) return; const dx = Math.max(0, e.clientX - x0); if (dx > 8) { moved = 1; sw.classList.add('mv'); fg.setPointerCapture(id); } fg.style.transform = `translateX(${dx}px)`; const arm = dx > sw.offsetWidth * .33; if (arm !== sw.classList.contains('arm')) { sw.classList.toggle('arm', arm); if (arm) buzz(); } });
    const end = () => { if (x0 == null) return; x0 = null; fg.style.transition = 'transform .4s cubic-bezier(.2,.8,.2,1)';
      if (sw.classList.contains('arm')) { fg.style.transform = 'translateX(105%)'; const x = dosGet(sw.dataset.k);
        setTimeout(() => { if (x) { x.st = 'done'; x.fin = 1; dosPut(dosAll().map(y => y.id === x.id ? x : y)); } rerender(); if (x) plieFX(plieOf(x)); }, 280); }
      else { fg.style.transform = ''; sw.classList.remove('mv'); } };
    fg.addEventListener('pointerup', end); fg.addEventListener('pointercancel', end);
    fg.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); } }, true); });
  // recherche dans Mes papiers
  const q = sc.querySelector('.v8-q');
  if (q) q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); let any = 0;
    sc.querySelectorAll('.v8-list .fr').forEach(r => { const on = !t || r.dataset.q.includes(t); r.hidden = !on; any += on; });
    sc.querySelectorAll('.v8-list').forEach(l => { const v = [...l.children].some(r => !r.hidden); l.hidden = !v; const h = l.previousElementSibling; if (h && h.classList.contains('v8-sec')) h.hidden = !v; });
    sc.querySelector('.v8-none').hidden = !!any; });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-v8],[data-v8cat]'); if (!b) return;
  if (b.dataset.v8cat !== undefined) { S.v8cat = b.dataset.v8cat || null; return rerender(); }
  switch (b.dataset.v8) {
    case 'cal': S.v8cal = !S.v8cal; return rerender();
    case 'later': return toast(S.reminders ? 'D\'accord. Je te le rappelle 7 jours avant la date limite.' : 'D\'accord. Active « Me prévenir » pour un rappel.', true);
    case 'dossier': return toast('Bientôt : tes dossiers se rempliront tout seuls avec tes papiers.', false);
  }
});

/* Bloc Premium du profil : état gratuit / premium, gains repérés (seulement ceux de tes courriers débloqués) */
function premBlock() {
  const G = S.gains || [], g = G.reduce((a, x) => a + (x.g || 0), 0), t = G.reduce((a, x) => a + (x.t || 0), 0);
  const won = G.length ? `<div class="cv-pf-won"><div><small>Repéré pour toi</small><b dir="ltr">${g ? pwEur(Math.round(g * 100) / 100) : '≈ ' + dur(t)}</b></div><span>${G.length} courrier${G.length > 1 ? 's' : ''} débloqué${G.length > 1 ? 's' : ''}<em>estimation de l'analyse</em></span></div>` : '';
  if (S.premium) return `<div class="cv-pf on v8w2"><span class="gl" aria-hidden="true"><i></i><i></i></span>
      <div class="cv-pf-top">${v8Tile('crown', 42, 'so')}<div><small>Ton offre</small><b>Premium</b></div><span class="cv-pf-st"><i></i>Actif</span></div>
      <p class="cv-pf-p">Solutions, lettres et rappels pour tous tes courriers. 4,99&nbsp;€/mois, sans engagement.</p>
      ${won}
      <div class="cv-pf-foot"><span>Mode test : aucune vraie carte débitée</span><button class="cv-pf-off" data-act="unsub">Arrêter Premium</button></div>
    </div>`;
  return `<div class="cv-pf v8w2"><span class="gl" aria-hidden="true"><i></i><i></i></span>
      <div class="cv-pf-top">${v8Tile('diamond', 42, 'so')}<div><small>Ton offre</small><b>Gratuit</b></div><span class="cv-pf-st ${S.freeUsed ? 'used' : ''}">${I('gift', 13, 'currentColor', 2.4)}1,99 € le courrier</span></div>
      <p class="cv-pf-p">L'analyse de tes courriers est gratuite. Les solutions clé en main : 1,99&nbsp;€ par courrier ou 4,99&nbsp;€/mois.</p>
      ${won}
      <button class="btn on-v cv-pf-go" data-act="paywall" data-from="profil">${PH('sparkle', 18)}Découvrir Premium</button>
    </div>`;
}
V.profil = () => `
<section class="screen light acc acc-prof v3h v8">
  <div class="v3-sky" aria-hidden="true"><i></i><i></i><i></i></div>
  <header class="homebar"><h1 class="ah-h1">Profil</h1><span></span></header>
  <div class="scroll pad tabpad">
    ${meCard()}
    ${premBlock()}
    ${ME && ME.admin ? `<a class="be large" href="/tableau">${ob('couronne', 64)}<span><b>Mon tableau</b><small>Visites et ventes</small></span>${I('chevron-right', 20, 'currentColor', 2.4)}</a>` : ''}
    ${INSTALL ? `<button class="be large" data-act="install">${ob('installer', 64)}<span><b>Installer C-Plié</b><small>Comme une vraie appli</small></span>${I('chevron-right', 20, 'currentColor', 2.4)}</button>` : ''}
    <div class="sec"><h2>Affichage</h2></div>
    <div class="ths" role="radiogroup" aria-label="Affichage">${[['auto', 'Auto', 't-auto'], ['light', 'Clair', 't-light'], ['dark', 'Sombre', 't-dark']].map(([k, t, c]) => `<button role="radio" aria-checked="${S.theme === k}" class="th ${S.theme === k ? 'on' : ''}" data-act="theme" data-v="${k}"><span class="th-s ${c}" aria-hidden="true"><i></i><u></u><u></u><s></s></span><b>${t}</b></button>`).join('')}</div>
    <div class="sec"><h2>Réglages</h2></div>
    <div class="bes">
      <div class="be">${ob('lettres', 72)}<button role="switch" aria-checked="${S.big}" aria-label="Grand texte" class="switch ${S.big ? 'on' : ''}" data-act="big"><span></span></button><b>Grand texte</b><small>Plus facile à lire</small></div>
      <div class="be">${ob('cloche', 72)}<button role="switch" aria-checked="${S.reminders}" aria-label="Rappels" class="switch ${S.reminders ? 'on' : ''}" data-act="remind"><span></span></button><b>Me prévenir</b><small>${S.reminders ? '7 jours avant' : 'Désactivé'}</small></div>
      <div class="be">${ob('dossier', 72)}<button role="switch" aria-checked="${docPref() === '1'}" aria-label="Garder mes courriers" class="switch ${docPref() === '1' ? 'on' : ''}" data-dosact="keepsw"><span></span></button><b>Garder mes courriers</b><small>Sur ce téléphone</small></div>
      <button class="be" data-act="restart">${ob('rejouer', 72)}<b>Revoir le début</b><small>L'écran de bienvenue</small></button>
    </div>
    <div class="be large">${ob('bouclier', 64)}<span><b>Mes données</b><small>${dosAll().length ? `${dosAll().length} courrier${dosAll().length > 1 ? 's' : ''} sur ce téléphone` : 'Rien de gardé ici'}</small></span>${dosAll().length ? '<button class="dz-clr" data-dosact="clearask">Effacer</button>' : ''}</div>
    <p class="ah-legal">${I('info', 14, 'currentColor', 2)}<span>C-Plié IA est une app indépendante, non affiliée à la CAF, l'ANTAI, l'Assurance Maladie, la DGFiP ou France Travail.</span></p>
    <p class="pf-lg"><a href="confidentialite">Confidentialité</a><a href="conditions">Conditions</a></p>
  </div>
  ${tabbar('profil')}
</section>`;

/* Logo « Ruban lumière » (brand/ruban/ruban.py, fonction lumiere) : un C en papier plié + un point menthe. */
const BRAND_SVG = `<defs>
 <radialGradient id="@@bg" cx="28%" cy="12%" r="100%"><stop offset="0" stop-color="#3B27A8"/><stop offset=".5" stop-color="#160D47"/><stop offset="1" stop-color="#05031A"/></radialGradient>
 <radialGradient id="@@gm" cx="85%" cy="92%" r="55%"><stop offset="0" stop-color="#2BE3A6" stop-opacity=".45"/><stop offset="1" stop-color="#2BE3A6" stop-opacity="0"/></radialGradient>
 <radialGradient id="@@gv" cx="45%" cy="45%" r="45%"><stop offset="0" stop-color="#8B6BFF" stop-opacity=".6"/><stop offset="1" stop-color="#8B6BFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="@@top" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient>
 <linearGradient id="@@bot" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".55" stop-color="#6E45FF"/><stop offset="1" stop-color="#B49CFF"/></linearGradient>
 <linearGradient id="@@sh" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#0A0430" stop-opacity=".75"/><stop offset=".35" stop-color="#0A0430" stop-opacity="0"/></linearGradient>
 <linearGradient id="@@spec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".52" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="@@rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="@@ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#03010F" flood-opacity=".7"/></filter>
 <filter id="@@gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
 <rect width="100" height="100" rx="23" fill="url(#@@bg)"/><rect width="100" height="100" rx="23" fill="url(#@@gm)"/>
 <circle cx="52" cy="50" r="42" fill="url(#@@gv)"/>
 <rect width="100" height="100" rx="23" fill="url(#@@rim)"/>
 <rect x=".5" y=".5" width="99" height="99" rx="22.5" fill="none" stroke="#fff" stroke-opacity=".1"/>
 <g transform="translate(2.5 0)"><g filter="url(#@@ds)"><path d="M70.15 70.86 A29 29 0 0 1 23.11 60.86 L34.84 46.78 A15.5 15.5 0 0 0 61.52 60.37 Z" fill="url(#@@bot)"/><path d="M70.15 70.86 A29 29 0 0 1 23.11 60.86 L34.84 46.78 A15.5 15.5 0 0 0 61.52 60.37 Z" fill="url(#@@sh)"/>
 <path d="M23.11 60.86 A29 29 0 0 1 71.55 30.60 L60.77 38.85 A15.5 15.5 0 0 0 34.84 46.78 Z" fill="url(#@@top)"/><path d="M23.11 60.86 A29 29 0 0 1 71.55 30.60 L60.77 38.85 A15.5 15.5 0 0 0 34.84 46.78 Z" fill="url(#@@spec)" opacity=".5"/></g>
 <path d="M23.11 60.86 L34.84 46.78" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
 <circle cx="77.5" cy="74" r="6" fill="#3EF0B0" filter="url(#@@gl)" opacity=".8"/>
 <circle cx="77.5" cy="74" r="4.4" fill="#3EF0B0"/><circle cx="76.3" cy="72.7" r="1.5" fill="#fff" opacity=".7"/></g>`;
function brandIcon(px) {
  const id = 'r' + Math.random().toString(36).slice(2, 7);
  return `<svg class="brand-ic" aria-hidden="true" width="${px}" height="${px}" viewBox="0 0 100 100">${BRAND_SVG.replace(/@@/g, id)}</svg>`;
}
function logo(size = 40, color = '#fff') {
  return `<span class="logo-l" style="gap:${Math.round(size * .28)}px">${brandIcon(Math.round(size * 1.12))}<b class="wm ${color === '#fff' ? 'on-dark' : 'on-light'}" style="font-size:${size}px"><span class="wm-t">C-Plié</span><sup>IA</sup></b></span>`;
}
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Liens officiels vérifiés (un bouton = la bonne page) ---------- */
const OFFICIAL = {
  payAmende: { url: 'https://www.amendes.gouv.fr/tai', host: 'amendes.gouv.fr', label: 'Payer 45 € sur amendes.gouv.fr' },
  contest: { url: 'https://www.antai.gouv.fr/particulier/designation-ou-contestation/', host: 'antai.gouv.fr', label: 'Contester sur antai.gouv.fr' },
  caf: { url: 'https://www.caf.fr', host: 'caf.fr', label: 'Ouvrir mon espace CAF', steps: ['Mon Compte', 'Contacter ma Caf', 'Par mail ou réclamation'] },
  impots: { url: 'https://www.impots.gouv.fr', host: 'impots.gouv.fr', label: 'Ouvrir impots.gouv.fr', steps: ['Votre espace particulier', 'Documents', 'Avis d\'impôt 2026'] }
};
const offBtn = (k, act, ghost) => { const o = OFFICIAL[k]; return `<a class="btn off ${ghost ? 'ghost' : ''}" href="${o.url}" target="_blank" rel="noopener" ${act ? `data-act="${act}"` : ''}>${I('external-link', 18, ghost ? '#5122EE' : '#fff', 2.2)}<span class="ob-t">${o.label}<small>${I('shield-check', 12, ghost ? '#047857' : '#BFF5DB', 2.4)}Site officiel vérifié</small></span></a>`; };
const stepsPath = k => OFFICIAL[k].steps ? `<div class="path">${OFFICIAL[k].steps.map((x, i) => `<span>${x}</span>${i < OFFICIAL[k].steps.length - 1 ? I('chevron-right', 14, '#A79FC4', 2.2) : ''}`).join('')}</div>` : '';
const TELEPAY = { num: '44121083281126', cle: '07' };
const telepayBox = inSheet => `<div class="tp ${inSheet ? 'in-sheet' : 'card'}">
  <div class="tp-h">${I('copy', 15, '#6A3DFF', 2.2)}<b>Ce qu'on te demandera sur amendes.gouv.fr</b></div>
  <div class="tp-row"><span class="tp-n">1</span><div class="tp-v"><small>N° de télépaiement · 14 chiffres</small><b>${TELEPAY.num.replace(/(\d{4})(\d{4})(\d{4})(\d{2})/, '$1 $2 $3 $4')}</b></div><button class="tp-copy" data-act="copyv" data-v="${TELEPAY.num}" data-what="Numéro">${I('copy', 15, 'currentColor', 2.2)}<span>Copier</span></button></div>
  <div class="tp-row"><span class="tp-n">2</span><div class="tp-v"><small>Clé · 2 chiffres</small><b class="tp-key">${TELEPAY.cle}</b></div><button class="tp-copy" data-act="copyv" data-v="${TELEPAY.cle}" data-what="Clé">${I('copy', 15, 'currentColor', 2.2)}<span>Copier</span></button></div>
  ${inSheet ? '' : `<p class="tp-warn">${I('triangle-alert', 14, '#9A5B00', 2.2)}Payer = reconnaître l'infraction. Si tu veux contester, ne paie pas.</p>`}
</div>`;

/* ---------- Outils (apparaissent selon le courrier) ---------- */
const LAWS = {
  l1118: { s: 'Art. L111-8 · procédures civiles d\'exécution', ref: 'Article L111-8 du code des procédures civiles d\'exécution', t: 'Sans décision de justice, les frais de recouvrement restent à la charge de l\'entreprise qui réclame l\'argent, pas à la tienne.' },
  r1244: { s: 'Art. R124-4 · procédures civiles d\'exécution', ref: 'Article R124-4 du code des procédures civiles d\'exécution', t: 'Une lettre de recouvrement amiable doit contenir certaines mentions obligatoires, dont le texte de l\'article L111-8 sur les frais.' },
  l2182: { s: 'Art. L218-2 · code de la consommation', ref: 'Article L218-2 du code de la consommation', t: 'Une entreprise a 2 ans pour réclamer en justice le paiement d\'un produit ou d\'un service vendu à un particulier. Les lettres de relance ne prolongent pas ce délai.' },
  c1416: { s: 'Art. 1416 · procédure civile', ref: 'Article 1416 du code de procédure civile', t: 'Quand un commissaire de justice te remet une injonction de payer, tu as 1 mois pour t\'y opposer.' },
  r1421: { s: 'Art. R142-1 · sécurité sociale', ref: 'Articles L142-4 et R142-1 du code de la sécurité sociale', t: 'Pour contester une décision de la Caf, tu saisis d\'abord sa commission de recours amiable, dans les 2 mois. Si elle ne répond pas en 2 mois, c\'est un refus et tu peux aller au tribunal.' },
  l5532: { s: 'Art. L553-2 · sécurité sociale', ref: 'Article L553-2 du code de la sécurité sociale, appliqué à l\'APL par l\'article L823-9 du code de la construction et de l\'habitation', t: 'La Caf peut réduire ou annuler une dette si ta situation est précaire, sauf fraude ou fausse déclaration. Ce n\'est pas automatique : il faut le demander.' },
  p5292: { s: 'Art. 529-2 · procédure pénale', ref: 'Article 529-2 du code de procédure pénale', t: 'Tu as 45 jours après l\'envoi de l\'avis pour payer ou contester. Passé ce délai, l\'amende est majorée.' },
  p52910: { s: 'Art. 529-10 · procédure pénale', ref: 'Article 529-10 du code de procédure pénale', t: 'Pour contester une amende radar sans désigner un autre conducteur, tu verses une consignation égale à l\'amende forfaitaire. Elle ne retire pas de point et elle est remboursée si tu gagnes.' },
  l2236: { s: 'Art. L223-6 · code de la route', ref: 'Article L223-6 du code de la route', t: 'Un point perdu revient au bout de 6 mois sans nouvelle infraction.' },
  a2009: { s: 'Arrêté du 4 juin 2009 · radars', ref: 'Arrêté du 4 juin 2009 relatif aux cinémomètres de contrôle routier', t: 'Chaque radar doit être vérifié une fois par an par un organisme désigné par l\'État.' },
  p13113: { s: 'Art. 131-13 · code pénal', ref: 'Article 131-13 du code pénal', t: 'Une contravention de 3e classe peut aller jusqu\'à 450 € si un juge fixe l\'amende.' }
};
const law = (...ks) => `<span class="laws">${ks.map(k => `<button class="law" data-law="${k}">${I('scale', 12, 'currentColor', 2.4)}${LAWS[k].s}</button>`).join('')}</span>`;
const lawSheet = k => `${shOb('justice')}<h3>Ce que dit la loi</h3><p class="law-ref">${LAWS[k].ref}</p><p>${LAWS[k].t}</p><p class="small">Résumé en mots simples. Le texte officiel complet est sur Légifrance, le site du gouvernement qui publie les lois.</p><a class="btn ghost" href="https://www.legifrance.gouv.fr" target="_blank" rel="noopener">${I('external-link', 17, 'currentColor', 2.2)}Ouvrir Légifrance</a><button class="btn" data-act="close">J'ai compris</button>`;
const CONTEST_END = new Date(2027, 0, 17);
const WHO = [
  { i: 'user-round', bg: '#EFEAFF', fg: '#6A3DFF', t: 'C\'était moi', s: 'Tu paies 45 € et perds 1 point' },
  { i: 'users', bg: '#E6F6F0', fg: '#047857', t: 'Quelqu\'un d\'autre conduisait', s: 'Tu le désignes : 0 € et 0 point pour toi' },
  { i: 'car', bg: '#FFF1D6', fg: '#9A5B00', t: 'Voiture volée, vendue ou plaques copiées', s: 'Tu contestes sans rien payer' },
  { i: 'scale', bg: '#FFE4EA', fg: '#C21740', t: 'C\'était moi, mais je conteste', s: 'Tu avances 68 € et un juge décide' }
];
const whoCard = () => `<div class="tool-card who">
  <div class="tc-h"><b>Qui conduisait ce jour-là ?</b><span class="pill violet sm">Choisis ton cas</span></div>
  ${WHO.map((w, i) => `<button class="who-row" data-who="${i}"><span class="si" style="background:${w.bg}">${I(w.i, 20, w.fg, 2.2)}</span><span class="rt"><b>${w.t}</b><small>${w.s}</small></span>${I('chevron-right', 18, '#A79FC4')}</button>`).join('')}
</div>`;
const avisCheck = () => `<div class="tool-card checks">
  <div class="tc-h"><b>J'ai vérifié ton avis</b><span class="pill green sm">Aucune erreur</span></div>
  <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Radar contrôlé à temps</b><small>Dernière vérification le 14 mars 2026, moins d'un an avant ton passage. Un radar doit être vérifié chaque année : sinon, ce serait un motif de contestation.</small>${law('a2009')}</span></div>
  <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>C'est bien ta voiture</b><small>AB-123-CD, comme sur ton profil.</small></span></div>
  <div class="ck ok">${I('circle-check', 18, '#059669', 2.2)}<span><b>Marge d'erreur appliquée</b><small>92 − 5 = 87 km/h retenus.</small></span></div>
  <div class="ck warn">${I('clock-3', 18, '#9A5B00', 2.2)}<span><b>Pour contester : avant le ${fmtD(CONTEST_END)}</b><small>45 jours après l'envoi de l'avis.</small>${law('p5292')}</span></div>
</div>`;
function whoSheet(i) {
  const w = WHO[i], head = `<div class="sh-ic" style="background:${w.bg}">${I(w.i, 24, w.fg, 2.2)}</div><h3>${w.t}</h3>`;
  const facts = (a) => `<div class="facts3">${a.map(f => `<div><small>${f[0]}</small><b class="${f[2] || ''}">${f[1]}</b></div>`).join('')}</div>`;
  if (i === 0) return `${head}${facts([['Tu paies', '45 €'], ['Points', '−1', 'red'], ['Avant le', '2 janv.']])}<p>Payer, c'est reconnaître l'infraction : tu ne pourras plus contester ensuite.</p>${telepayBox(true)}${offBtn('payAmende', 'payopen')}<button class="btn ghost" data-act="close">Plus tard</button>`;
  if (i === 1) return `${head}${facts([['Tu paies', '0 €', 'green'], ['Tes points', 'Aucun retiré', 'green'], ['Avant le', '17 janv.']])}
    <p>Tu indiques qui conduisait. L'amende et le retrait de point iront à cette personne.</p>
    <div class="need"><b>Prépare ces infos sur le conducteur</b><span>${I('check', 14, '#059669', 3)}Nom, prénom et adresse</span><span>${I('check', 14, '#059669', 3)}Numéro de permis de conduire</span><span>${I('check', 14, '#059669', 3)}Ton numéro d'avis : 2026 1083 2811</span></div>
    <p class="small">Ne désigne que la personne qui conduisait vraiment : une fausse désignation est un délit.</p>${law('p5292')}${offBtn('contest')}<button class="btn ghost" data-act="close">Plus tard</button>`;
  if (i === 2) return `${head}${facts([['Tu paies', '0 €', 'green'], ['Points', 'Aucun', 'green'], ['Avant le', '17 janv.']])}
    <p>Tu contestes en ligne en joignant la preuve qui correspond à ton cas.</p>
    <div class="need"><b>La preuve à joindre</b><span>${I('check', 14, '#059669', 3)}Vol ou plaques copiées : récépissé de plainte</span><span>${I('check', 14, '#059669', 3)}Vente : déclaration de cession</span><span>${I('check', 14, '#059669', 3)}Voiture détruite : certificat de destruction</span></div>${offBtn('contest')}<button class="btn ghost" data-act="close">Plus tard</button>`;
  return `${head}${facts([['Tu avances', '68 €'], ['Si tu gagnes', 'Remboursé', 'green'], ['Avant le', '17 janv.']])}
    <p>Tu verses une consignation égale à l'amende forfaitaire, puis un juge examine ta contestation.</p>
    <div class="need warn"><b>À savoir avant de te lancer</b><span>${I('triangle-alert', 14, '#9A5B00', 2.4)}Si le juge te donne tort, l'amende peut être plus élevée, jusqu'à 450 € pour ce type d'infraction.</span><span>${I('info', 14, '#9A5B00', 2.4)}Ici, je n'ai trouvé aucune erreur sur ton avis.</span></div>${law('p52910', 'p13113')}${offBtn('contest')}<button class="btn ghost" data-act="close">Plus tard</button>`;
}
function toolsHead(t, sub) {
  return `<div class="tools-h"><span class="spark sm">${I('sparkles', 13, '#fff', 2.2)}</span><div><b>${t}</b><small>${sub}</small></div></div>`;
}
function speedo(r) {
  const max = r.max || 160, a0 = -120, span = 240, ang = v => a0 + span * v / max;
  const R = 92, cx = 120, cy = 118;
  const pt = (v, rr) => { const t = (ang(v) - 90) * Math.PI / 180; return [cx + rr * Math.cos(t), cy + rr * Math.sin(t)]; };
  const arc = (v1, v2, rr) => { const [x1, y1] = pt(v1, rr), [x2, y2] = pt(v2, rr); return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${rr} ${rr} 0 ${(v2 - v1) / max * span > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  const ticks = Array.from({ length: max / 10 + 1 }, (_, i) => { const v = i * 10, [x1, y1] = pt(v, R - 4), [x2, y2] = pt(v, R - (i % 2 ? 10 : 16)); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${v > r.limite ? '#FF8DA1' : 'rgba(255,255,255,.55)'}" stroke-width="${i % 2 ? 1.2 : 2}"/>${i % 2 || v === r.limite ? '' : (() => { const [tx, ty] = pt(v, R - 30); return `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}">${v}</text>`; })()}`; }).join('');
  const [lx, ly] = pt(r.limite, R + 9);
  return `<div class="dash" style="--rot:${ang(r.retenue)}deg">
    <div class="dash-top"><span>${I('gauge', 15, '#C4B2FF', 2)}Ta vitesse ce jour-là</span><span class="mono">${r.quand}</span></div>
    <div class="gauge">
      <svg viewBox="0 0 240 196" role="img" aria-label="Vitesse retenue ${r.retenue} km/h pour une limite de ${r.limite} km/h">
        <defs><linearGradient id="gArc" x1="0" x2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset=".55" stop-color="#C084FC"/><stop offset="1" stop-color="#FF5C7A"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <path d="${arc(0, max, R)}" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path class="g-fill" d="${arc(0, r.retenue, R)}" stroke="url(#gArc)" stroke-width="12" fill="none" stroke-linecap="round" pathLength="100"/>
        <path class="g-fill" d="${arc(0, r.retenue, R)}" stroke="url(#gArc)" stroke-width="12" fill="none" stroke-linecap="round" pathLength="100" filter="url(#glow)" opacity=".7"/>
        <path d="${arc(r.limite, max, R + 9)}" stroke="#FF5C7A" stroke-width="3" fill="none" stroke-dasharray="2 4"/>
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="11" fill="#fff" stroke="#E0344F" stroke-width="3"/><text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" class="lim">${r.limite}</text>
        <g class="tk">${ticks}</g>
        <g class="needle"><path d="M${cx - 4} ${cy}L${cx} ${cy - R + 14}L${cx + 4} ${cy}Z" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="9" fill="#1C0F57" stroke="#fff" stroke-width="3"/></g>
      </svg>
      <div class="g-read"><b data-countint="${r.retenue}">${r.retenue}</b><small>km/h retenus</small></div>
    </div>
    <div class="dash-row">
      <div><small>Mesurée</small><b>${r.mesuree} km/h</b></div>
      <div class="minus"><small>Marge</small><b>−${r.mesuree - r.retenue} km/h</b></div>
      <div><small>Limite</small><b>${r.limite} km/h</b></div>
      <div class="over"><small>Excès</small><b>+${r.retenue - r.limite} km/h</b></div>
    </div>
    <p class="dash-note">On retire à la vitesse mesurée la marge d'erreur du radar : 5 km/h en dessous de 100 km/h, 5 % au-dessus.</p>
  </div>`;
}
/* ---------- Carte 3D v5 : scène en relief, voiture animée, flash, replay ---------- */
const ROUTE = 'M-20 262 C 70 236, 120 214, 170 176 S 250 96, 300 70 S 380 30, 430 12';
const BLD = [[205, 175, 18, 12, 10], [228, 166, 14, 14, 15], [214, 194, 22, 10, 8], [248, 148, 16, 12, 12], [242, 182, 12, 16, 9], [264, 163, 20, 12, 17], [200, 212, 14, 10, 7], [272, 192, 16, 12, 10], [290, 176, 12, 12, 13], [128, 148, 14, 12, 8], [146, 126, 18, 10, 11], [112, 170, 12, 12, 6], [232, 210, 18, 10, 6]];
function rnd(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
function trees(x, y, w, h, n, seed) {
  const r = rnd(seed); let o = '';
  for (let i = 0; i < n; i++) { const cx = x + r() * w, cy = y + r() * h, rr = 3 + r() * 4; o += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="#123A33"/><circle cx="${(cx - rr * .25).toFixed(1)}" cy="${(cy - rr * .3).toFixed(1)}" r="${(rr * .55).toFixed(1)}" fill="#1B5446"/>`; }
  return o;
}
function map3d(r, big) {
  const g = `
  <svg class="m3-ground" viewBox="0 0 400 300" preserveAspectRatio="none">
    <defs>
      <pattern id="m3rows" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="6" height="6" fill="#17153A"/><path d="M0 3H6" stroke="#221F4E" stroke-width="2"/></pattern>
      <pattern id="m3rows2" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)"><rect width="7" height="7" fill="#191A3C"/><path d="M0 3.5H7" stroke="#252656" stroke-width="2.4"/></pattern>
      <pattern id="m3grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#221E4C" stroke-width=".6"/></pattern>
      <radialGradient id="m3pond" cx=".4" cy=".35"><stop offset="0" stop-color="#2D5FB8"/><stop offset="1" stop-color="#16306E"/></radialGradient>
      <linearGradient id="m3route" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#8B6BFF"/><stop offset=".5" stop-color="#C77DFF"/><stop offset="1" stop-color="#FF8BD8"/></linearGradient>
      <radialGradient id="m3zone"><stop offset="0" stop-color="#FF4D6D" stop-opacity=".6"/><stop offset=".55" stop-color="#FF4D6D" stop-opacity=".2"/><stop offset="1" stop-color="#FF4D6D" stop-opacity="0"/></radialGradient>
      <filter id="m3glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter>
      <filter id="m3soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4"/></filter>
    </defs>
    <rect x="-60" y="-60" width="520" height="420" fill="#0D0A24"/>
    <rect x="-60" y="-60" width="520" height="420" fill="url(#m3grid)"/>
    <path d="M0 0H150L130 60 40 80 0 70Z" fill="url(#m3rows)"/><path d="M300 100H400V210L330 200 310 150Z" fill="url(#m3rows2)"/>
    <path d="M0 190 60 175 80 230 0 245Z" fill="url(#m3rows2)"/><path d="M290 230 400 220V300H280Z" fill="url(#m3rows)"/>
    <path d="M150 0H260L240 40 170 50Z" fill="url(#m3rows2)"/>
    <g class="m3-ponds">
      <path d="M22 92c8-22 52-26 70-10s4 36-26 38S14 112 22 92Z" fill="url(#m3pond)"/>
      <path d="M296 238c10-18 70-22 86-4s-6 38-44 38-52-16-42-34Z" fill="url(#m3pond)"/>
      <path d="M344 112c6-10 32-12 40 0s-6 22-22 22-24-12-18-22Z" fill="url(#m3pond)"/>
      <path d="M68 276c6-10 34-12 42-2s-8 20-24 20-24-8-18-18Z" fill="url(#m3pond)"/>
      <path class="m3-shine" d="M34 92q20-8 40-2M310 240q30-8 60-2M352 114q12-4 22 0M78 278q12-4 22 0" stroke="#8FB6FF" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    </g>
    ${trees(4, 130, 70, 50, 26, 7)}${trees(150, 230, 70, 60, 22, 3)}${trees(320, 0, 80, 40, 20, 11)}${trees(96, 70, 40, 30, 10, 5)}
    <g fill="none" stroke-linecap="round">
      <path d="M40 0C60 80 120 120 200 128S330 120 400 100" stroke="#28245A" stroke-width="7"/>
      <path d="M120 300C150 240 200 220 232 150" stroke="#28245A" stroke-width="5"/>
      <path d="M300 0C300 60 340 90 400 96" stroke="#28245A" stroke-width="5"/>
      <path d="M200 150 300 210M226 140 214 230M190 200 300 170" stroke="#231F50" stroke-width="3.2"/>
      <path class="m3-traffic" d="M40 0C60 80 120 120 200 128S330 120 400 100" stroke="#FFE6A0" stroke-width="1.6" stroke-dasharray="5 70"/>
      <path class="m3-traffic t2" d="M400 96C340 90 300 60 300 0" stroke="#FF6B86" stroke-width="1.6" stroke-dasharray="4 60"/>
      <path class="m3-traffic t3" d="M120 300C150 240 200 220 232 150" stroke="#FFE6A0" stroke-width="1.4" stroke-dasharray="4 50"/>
    </g>
    <path d="${ROUTE}" fill="none" stroke="#2E2868" stroke-width="22" stroke-linecap="round"/>
    <path d="${ROUTE}" fill="none" stroke="#3D3683" stroke-width="17" stroke-linecap="round"/>
    <path d="${ROUTE}" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1" stroke-dasharray="6 7"/>
    <path d="${ROUTE}" fill="none" stroke="#FFE3A3" stroke-width="2.6" stroke-dasharray="0 15" stroke-linecap="round" filter="url(#m3soft)" opacity=".75" transform="translate(0 -9)"/>
    <path d="${ROUTE}" fill="none" stroke="url(#m3route)" stroke-width="7" stroke-linecap="round" filter="url(#m3glow)" opacity=".85"/>
    <path class="m3-trace" d="${ROUTE}" fill="none" stroke="url(#m3route)" stroke-width="4" stroke-linecap="round" pathLength="100"/>
    <path class="m3-ref" d="${ROUTE}" fill="none" stroke="none"/>
    <g class="m3-zone-g">
      <ellipse class="m3-zone" rx="62" ry="46" fill="url(#m3zone)"/>
      <ellipse rx="62" ry="46" fill="none" stroke="#FF5C7A" stroke-width="1.1" stroke-dasharray="4 4" opacity=".85"/>
      <circle class="m3-pulse" r="12" fill="none" stroke="#FF5C7A" stroke-width="2"/><circle class="m3-pulse p2" r="12" fill="none" stroke="#FF5C7A" stroke-width="2"/>
    </g>
    <g transform="translate(64 246) rotate(-14)"><rect x="-17" y="-9" width="34" height="18" rx="4" fill="#FFD43B" stroke="#1B1340" stroke-width="1.5"/><text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1B1340">D1083</text></g>
    <text x="214" y="236" class="m3-lbl">VILLARS-LES-DOMBES</text>
    <text x="22" y="128" class="m3-lbl sm">Étang</text><text x="322" y="282" class="m3-lbl sm">Étang</text>
  </svg>`;
  const blds = BLD.map(b => `<div class="m3-b" style="left:${b[0] / 4}%;top:${b[1] / 3}%;width:${b[2] / 4}%;height:${b[3] / 3}%;--h:${b[4] * 1.3}px"><i class="f n"></i><i class="f s"></i><i class="f e"></i><i class="f w"></i><i class="rf"></i></div>`).join('');
  const car = `<div class="m3-car"><i class="m3-shadow"></i><i class="m3-beam"></i>
    <svg viewBox="-14 -8 28 16"><defs><linearGradient id="m3body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".5" stop-color="#E9E2FF"/><stop offset="1" stop-color="#B9A6FF"/></linearGradient></defs>
      <rect x="-13" y="-7" width="26" height="14" rx="5" fill="url(#m3body)" stroke="#5B33E8" stroke-width=".9"/>
      <path d="M2-5.2h5.2c1 0 1.6 1 1.6 2v6.4c0 1-.6 2-1.6 2H2Z" fill="#1F1652"/><path d="M-9.6-5h3.4v10h-3.4c-.8 0-1.2-.8-1.2-1.6v-6.8c0-.8.4-1.6 1.2-1.6Z" fill="#1F1652"/>
      <rect x="-5.6" y="-5.6" width="7" height="11.2" rx="1.6" fill="#D6CBFF" opacity=".6"/>
      <rect x="10.6" y="-6" width="2" height="3" rx="1" fill="#FFF6C8"/><rect x="10.6" y="3" width="2" height="3" rx="1" fill="#FFF6C8"/>
      <rect x="-13.4" y="-6" width="1.6" height="3" rx=".6" fill="#FF3B5C"/><rect x="-13.4" y="3" width="1.6" height="3" rx=".6" fill="#FF3B5C"/>
      <rect x="1" y="-8.2" width="2.4" height="1.6" rx=".6" fill="#B9A6FF"/><rect x="1" y="6.6" width="2.4" height="1.6" rx=".6" fill="#B9A6FF"/>
    </svg></div>`;
  const radar = `<div class="m3-bb m3-radar"><span class="m3-tag">Zone du contrôle</span><span class="m3-cab">${I('scan-line', 13, '#fff', 2.4)}<em></em></span><span class="m3-pole"></span></div>`;
  return `<div class="m3 ${big ? 'big' : ''}" ${big ? '' : 'aria-hidden="true"'}>
    <div class="m3-stage"><div class="m3-plane">${g}${blds}${radar}${car}</div></div>
    <div class="m3-fog"></div><div class="m3-flashfx"></div>
    <div class="m3-hud"><span class="m3-spd"><b data-spd>${r.retenue}</b><small>km/h</small></span><span class="m3-lim">${r.limite}</span></div>
    <div class="m3-ftag">${I('zap', 13, '#fff', 2.4)}Flashé · ${r.mesuree} km/h mesurés</div>
    <div class="m3-compass"><span>N</span></div>
    ${big ? `<div class="m3-views" role="group" aria-label="Vue de la carte">
        <button data-mview="over" class="on">Vue d'ensemble</button><button data-mview="follow">Vue conducteur</button><button data-mview="flat">2D</button></div>
      <p class="m3-hint">${I('hand', 13, '#C4B2FF', 2)}Glisse sur la carte pour la tourner</p>`
      : `<div class="m3-dir">${I('navigation', 12, '#fff', 2.4)}${r.sens}</div>`}
  </div>`;
}

let mapStops = [];
function mapInit(root) {
  const big = root.classList.contains('big'), path = root.querySelector('.m3-ref'), plane = root.querySelector('.m3-plane'), stage = root.querySelector('.m3-stage');
  const car = root.querySelector('.m3-car'), spdEl = root.querySelector('[data-spd]'), hud = root.querySelector('.m3-hud'), cmp = root.querySelector('.m3-compass span');
  const L = path.getTotalLength(), N = 400, P = [];
  for (let i = 0; i <= N; i++) { const p = path.getPointAtLength(L * i / N); P.push([p.x, p.y]); }
  let ir = 0, best = 1e9; P.forEach((p, i) => { const d = (p[0] - 190) ** 2 + (p[1] - 158) ** 2; if (d < best) { best = d; ir = i; } });
  const ur = ir / N, [rx, ry] = P[ir], u0 = .07, u1 = .93;
  root.querySelector('.m3-zone-g').setAttribute('transform', `translate(${rx} ${ry})`);
  const rd = root.querySelector('.m3-radar'); rd.style.left = rx / 4 + '%'; rd.style.top = (ry - 4) / 3 + '%';
  const K = [[0, 80], [ur - .22, 85], [ur - .06, 91], [ur, 92], [ur + .07, 84], [ur + .22, 77], [1, 79]];
  const speedAt = u => { for (let i = 1; i < K.length; i++) if (u <= K[i][0]) { const [a, va] = K[i - 1], [b, vb] = K[i], t = (u - a) / (b - a), e = (1 - Math.cos(Math.PI * t)) / 2; return va + (vb - va) * e; } return K[K.length - 1][1]; };
  const at = u => { const f = Math.max(0, Math.min(N - 1, u * N)), i = Math.floor(f), t = f - i, a = P[i], b = P[i + 1]; const j0 = Math.max(0, i - 3), j1 = Math.min(N, i + 4); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, Math.atan2(P[j1][1] - P[j0][1], P[j1][0] - P[j0][0]) * 180 / Math.PI]; };
  const m = { u: big ? u0 : ur - .2, playing: true, mode: 'over', rz: big ? -12 : -10, tilt: big ? 54 : 58 };
  const cam = { cx: rx, cy: ry, rz: m.rz, tilt: 8, zoom: 1.5, sy: 0 };
  root._m = m;
  const spark = root.querySelector('.m3-spark'), thumb = root.querySelector('.m3-thumb'), scrub = root.querySelector('[data-mscrub]'), playB = root.querySelector('[data-mplay]');
  if (spark) {
    const W = 300, H = 40, lo = 70, hi = 96, y = v => (H - (v - lo) / (hi - lo) * H).toFixed(1);
    const pts = Array.from({ length: 61 }, (_, i) => { const u = u0 + (u1 - u0) * i / 60; return `${(W * i / 60).toFixed(1)},${y(speedAt(u))}`; }).join(' ');
    const xr = ((ur - u0) / (u1 - u0) * W).toFixed(1);
    spark.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="spk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF5C7A" stop-opacity=".45"/><stop offset="1" stop-color="#FF5C7A" stop-opacity="0"/></linearGradient><clipPath id="spkc"><rect width="${W}" height="${y(80)}"/></clipPath></defs>
      <polygon points="0,${H} ${pts} ${W},${H}" fill="url(#spk)" clip-path="url(#spkc)"/><polyline points="${pts}" fill="none" stroke="#C4B2FF" stroke-width="2" vector-effect="non-scaling-stroke"/>
      <line x1="0" x2="${W}" y1="${y(80)}" y2="${y(80)}" stroke="#FF5C7A" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>
      <line x1="${xr}" x2="${xr}" y1="0" y2="${H}" stroke="#fff" stroke-opacity=".5" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/></svg>
      <span class="sp-l">${I('zap', 11, '#FF8DA1', 2.4)}radar</span><span class="sp-80">80</span>`;
    spark.querySelector('.sp-l').style.left = (ur - u0) / (u1 - u0) * 100 + '%';
    spark.querySelector('.sp-80').style.top = y(80) / H * 100 + '%';
  }
  const flash = () => { root.classList.remove('fl'); void root.offsetWidth; root.classList.add('fl'); };
  const setPlay = p => { m.playing = p; if (playB) { playB.innerHTML = I(p ? 'pause' : 'play', 18, '#fff', 2.4); playB.setAttribute('aria-label', p ? 'Pause' : 'Lecture'); } };
  m.setPlay = setPlay;
  if (scrub) scrub.addEventListener('input', () => { const nu = u0 + (u1 - u0) * scrub.value / 1000; if ((m.u < ur) !== (nu < ur)) flash(); m.u = nu; setPlay(false); });
  if (big) {
    let d = null;
    stage.addEventListener('pointerdown', e => { d = { x: e.clientX, y: e.clientY, rz: m.rz, tilt: m.tilt }; stage.setPointerCapture(e.pointerId); if (m.mode !== 'over') { m.mode = 'over'; root.querySelectorAll('[data-mview]').forEach(b => b.classList.toggle('on', b.dataset.mview === 'over')); } root.classList.add('touched'); });
    stage.addEventListener('pointermove', e => { if (!d) return; m.rz = d.rz + (e.clientX - d.x) * .45; m.tilt = Math.max(0, Math.min(66, d.tilt - (e.clientY - d.y) * .3)); });
    const up = () => d = null; stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  }
  let last = performance.now(), raf, hold = 0;
  const lerpA = (a, b, k) => { let df = ((b - a + 540) % 360) - 180; return a + df * k; };
  const frame = t => {
    const dt = Math.min(50, t - last); last = t;
    const prev = m.u;
    if (m.playing) {
      if (hold > 0) hold -= dt; else { m.u += dt / 7600 * (u1 - u0) * speedAt(m.u) / 84; if (m.u >= u1) { m.u = u0; hold = 500; } }
      if (prev < ur && m.u >= ur) flash();
    }
    const [x, y, h] = at(m.u), v = speedAt(m.u);
    car.style.left = x / 4 + '%'; car.style.top = y / 3 + '%'; car.style.transform = `translate(-50%,-50%) rotate(${h}deg) translateZ(2px)`;
    const rv = Math.round(v); if (rv !== m.lastV) { m.lastV = rv; spdEl.textContent = rv; const ov = v > 80.5; if (ov !== m.lastO) { m.lastO = ov; hud.classList.toggle('over', ov); } }
    if (thumb) { const p = (m.u - u0) / (u1 - u0); thumb.style.left = p * 100 + '%'; if (document.activeElement !== scrub) scrub.value = Math.round(p * 1000); }
    let T;
    if (m.mode === 'follow') { const hr = h * Math.PI / 180; T = { cx: x + Math.cos(hr) * 26, cy: y + Math.sin(hr) * 26, rz: -90 - h, tilt: 62, zoom: 2.3, sy: 0 }; }
    else if (m.mode === 'flat') T = { cx: 200, cy: 150, rz: 0, tilt: 0, zoom: big ? 1.05 : 1.2, sy: 0 };
    else T = { cx: rx + 8, cy: ry - 4, rz: m.rz, tilt: m.tilt, zoom: big ? 1.35 : 1.42, sy: big ? 10 : 6 };
    const k = Math.min(1, dt * (m.mode === 'follow' ? .006 : .0045));
    cam.cx += (T.cx - cam.cx) * k; cam.cy += (T.cy - cam.cy) * k; cam.rz = lerpA(cam.rz, T.rz, k); cam.tilt += (T.tilt - cam.tilt) * k; cam.zoom += (T.zoom - cam.zoom) * k; cam.sy += (T.sy - cam.sy) * k;
    plane.style.transform = `translate(-50%,-50%) translateY(${cam.sy}%) rotateX(${cam.tilt}deg) rotateZ(${cam.rz}deg) scale(${cam.zoom}) translate(${(200 - cam.cx) / 4}%,${(150 - cam.cy) / 3}%)`;
    plane.style.setProperty('--rz', cam.rz + 'deg'); plane.style.setProperty('--tilt', cam.tilt + 'deg');
    if (cmp) cmp.style.transform = `rotate(${cam.rz}deg)`;
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => root.classList.add('go'));
  mapStops.push(() => cancelAnimationFrame(raf));
}

function mapCard(r) {
  const q = encodeURIComponent(r.query);
  return `<div class="tool-card map-card">
    <div class="mc-map" data-go="radar" role="button" aria-label="Revoir la scène en 3D">${map3d(r, false)}</div>
    <span class="mc-txt"><b>Où j'ai été flashé</b><small>${r.route} · ${r.commune}</small><span class="approx">${I('info', 13, '#9A5B00', 2.2)}Position approximative · plan stylisé</span></span>
    <div class="mc-btns">
      <button class="btn ghost" data-go="radar">${I('maximize-2', 17, 'currentColor', 2.2)}Voir en 3D</button>
      <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${I('map-pin', 17, '#fff', 2.2)}Ouvrir Maps</a>
    </div>
  </div>`;
}
function pointsCard() {
  const back = new Date(2027, 5, 5), n = Math.round((back - TODAY) / 86400000);
  return `<div class="tool-card points">
    <div class="permis"><div class="pm-h"><b>PERMIS</b><span>Solde estimé</span></div>
      <div class="pm-dots">${Array.from({ length: 12 }, (_, i) => `<i class="${i === 11 ? 'lost' : ''}"></i>`).join('')}</div>
      <div class="pm-n"><b>11</b>/12 points</div>
    </div>
    <div class="pt-txt"><span class="pill red sm">−1 point</span><b>Il revient le ${fmtD(back)}</b><small>Si tu paies aujourd'hui et ne commets aucune autre infraction pendant 6 mois.</small>
      <div class="pt-bar"><i style="--p:0%"></i></div><small class="pt-left">${n} jours à tenir</small>${law('l2236')}</div>
  </div>`;
}
V.radar = () => {
  const r = DOCS.amende.radar;
  const q = encodeURIComponent(r.query);
  return `
<section class="screen dark radar-screen">
  <div class="radar-map">${map3d(r, true)}
    <header class="topbar on-dark floating">
      <button class="iconbtn glass" data-act="back" aria-label="Retour">${I('chevron-left', 22, '#fff', 2.2)}</button>
      <h2>Où j'ai été flashé</h2><span></span>
    </header>
  </div>
  <div class="radar-sheet">
    <div class="approx-banner">${I('info', 16, '#9A5B00', 2.2)}<span><b>Reconstitution.</b> Position approximative, plan stylisé. Seules ${r.mesuree} km/h (mesurée) et ${r.retenue} km/h (retenue) viennent de ton avis.</span></div>
    <div class="rs-grid">
      <div><small>Lieu</small><b>${r.route}, ${r.commune}</b></div>
      <div><small>Sens</small><b>${r.sens}</b></div>
      <div><small>Date et heure</small><b>${r.quand}</b></div>
      <div><small>Vitesse retenue</small><b>${r.retenue} km/h <em>(limite ${r.limite})</em></b></div>
    </div>
    <div class="rs-btns">
      <a class="btn" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${I('external-link', 18, '#fff', 2.2)}Voir le lieu dans Google Maps</a>
    </div>
    <p class="affil">Exemple fictif de démonstration.</p>
  </div>
</section>`;
};

V.pdf = () => {
  return `
<section class="screen light dm">
  ${hdr('Lettre à imprimer')}
  <div class="scroll pad">
    <div class="printer"><div class="slot"></div>
      <div class="a4"><div class="a4-in">${letterHTML('pdf')}</div></div>
    </div>
    ${attNote('post')}
    <p class="note">${I('info', 15, '#6B6585')}Format A4, prêt pour un envoi en lettre recommandée avec accusé de réception.</p>
  </div>
  <div class="dock two">
    <button class="btn" data-act="toast" data-msg="Démo : dans l'app, le PDF se télécharge ici">${I('file-up', 18, '#fff')}Télécharger le PDF</button>
    <button class="btn ghost" data-act="sent">J'ai envoyé ma lettre</button>
  </div>
</section>`;
};
function attNote(ch) {
  const N = needs(); if (!N.length) return '';
  const files = N.flatMap(n => attOf(n.k)), miss = attMissing(), pl = files.length > 1 ? 's' : '';
  const how = { mail: 'Le bouton « Envoyer avec les pièces » les joint à ta lettre.', caf: 'Dans le formulaire de caf.fr, ajoute-les avec le bouton pour joindre un document.', post: 'Imprime-les et glisse-les dans l\'enveloppe avec ta lettre.' }[ch];
  return `<div class="att-note ${miss.length ? 'warn' : ''}">${I('paperclip', 17, miss.length ? '#9A5B00' : '#047857', 2.2)}<div><b>${miss.length ? `Il manque : ${miss.map(n => n.t.toLowerCase()).join(', ')}` : `${files.length} pièce${pl} jointe${pl} prête${pl}`}</b><small>${miss.length ? 'Ajoute-la sur l\'écran de ta lettre. ' : ''}${how}</small></div></div>`;
}
const copyRows = () => `<div class="cp">
  <div class="cp-row"><div class="cp-v"><small>Case « Objet »</small><b>${esc(mailSubject())}</b></div><button class="tp-copy" data-act="copyk" data-k="subj" data-what="Objet">${I('copy', 15, 'currentColor', 2.2)}<span>Copier</span></button></div>
  <div class="cp-row tall"><div class="cp-v"><small>Case « Message »</small><span class="cp-msg">${esc(mailBody()).replace(/\n/g, '<br>')}</span></div><button class="tp-copy" data-act="copyk" data-k="body" data-what="Message">${I('copy', 15, 'currentColor', 2.2)}<span>Copier</span></button></div>
</div>`;
function sendSheet() {
  if (S.doc === 'recouv') {
    const t = letterText(), su = encodeURIComponent(mailSubject()), bo = encodeURIComponent(mailBody()), to = encodeURIComponent(t.mail);
    const href = `mailto:${t.mail}?subject=${su}&body=${bo}`, hasAtt = needs().some(n => attOf(n.k).length);
    return `${shOb('avion')}<h3>Comment l'envoyer ?</h3>
  <p>Le plus rapide : un e-mail à l'adresse écrite sur le courrier. Pour contester, garde une preuve : ajoute un envoi en recommandé.</p>
  <div class="send-opts">
    ${hasAtt ? `<button class="send-opt best" data-act="share"><span class="so-i">${I('paperclip', 20, '#fff', 2)}</span><span class="rt"><b>Envoyer avec les pièces</b><small>Choisis Gmail : lettre et documents partent ensemble. L'adresse est copiée, colle-la dans « À ».</small></span>${I('chevron-right', 16, '#A79FC4')}</button>` : ''}
    <a class="send-opt ${hasAtt ? '' : 'best'}" href="${href}"><span class="so-i ${hasAtt ? 'v' : ''}">${I('mail', 20, hasAtt ? '#6A3DFF' : '#fff', 2)}</span><span class="rt"><b>${hasAtt ? 'E-mail sans les pièces' : 'Ouvrir mon appli e-mail'}</b><small>${hasAtt ? 'Tout est rempli, mais ajoute les pièces toi-même avec le trombone.' : 'Destinataire, objet et message déjà remplis. Tu relis et tu envoies.'}</small></span>${I('external-link', 16, '#A79FC4')}</a>
    ${attNote('mail')}
    <p class="cp-or">Si l'appli ne s'ouvre pas, copie les deux cases :</p>
    ${copyRows()}
    <button class="send-opt" data-go="pdf" data-close="1"><span class="so-i v">${I('file-text', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Recommandé avec accusé de réception</b><small>Lettre PDF à imprimer : ta preuve en cas de litige</small></span>${I('chevron-right', 16, '#A79FC4')}</button>
  </div>
  <p class="small">Démo : l'adresse ${t.mail} est fictive.</p>
  <button class="btn ghost" data-act="sent" data-close="1">J'ai envoyé ma lettre</button>`;
  }
  return `${shOb('avion')}<h3>Comment l'envoyer ?</h3>
  <p>La CAF ne répond pas aux e-mails. Écris-lui depuis ton espace sur caf.fr : le formulaire a une case « Objet » et une case « Message », comme un e-mail.</p>
  <div class="send-opts">
    ${stepsPath('caf')}
    ${copyRows()}
    ${attNote('caf')}
    ${offBtn('caf')}
    <button class="send-opt" data-go="pdf" data-close="1"><span class="so-i v">${I('file-text', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Imprimer et envoyer par la poste</b><small>Lettre PDF au format administratif</small></span>${I('chevron-right', 16, '#A79FC4')}</button>
  </div>
  <button class="btn ghost" data-act="sent" data-close="1">J'ai envoyé ma lettre</button>`;
}

/* ---------- Vraie analyse par l'IA (dans l'appli Claude, avec le compte de la personne) ---------- */
// Hors de l'appli Claude (GitHub Pages), SAMPLE reste null : la démo marche comme avant.
let SAMPLE = null, SAMPLE_IMG = false, SAMPLE_MAX = 0;
// Moteur du site public : l'adresse du Worker Cloudflare (moteur/worker.js). Vide = pas encore installé.
const ENGINE_URL = 'https://c-plie.c-plie.workers.dev';
const canAnalyse = () => SAMPLE_IMG || !!ENGINE_URL;
const b64 = blob => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(blob); });
async function engineJSON(lang, pages, signal, onPart, aff) { // même réponse que SAMPLE.json, mais via le Worker ; avec onPart, le texte arrive au fil de l'eau
  const images = await Promise.all(pages.map(async p => ({ type: p.blob.type || 'image/jpeg', data: await b64(p.blob) })));
  const call = async live => {
    let r;
    try { r = await fetch(ENGINE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, images, ...(live ? { stream: 1, v: 2, aff: aff || [] } : {}) }), signal }); }
    catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
    if (live && r.ok && r.body && /text\/plain/.test(r.headers.get('Content-Type') || '')) {
      const rd = r.body.getReader(), dec = new TextDecoder(); let t = '', last = 0;
      const J = x => JSON.parse(x.slice(x.indexOf('{'), x.lastIndexOf('}') + 1)); // le flux contient l'analyse et, glissée entre \u0001 et \u0002, la recopie du courrier
      const cut = () => { const i = t.indexOf('\u0001'), j = t.indexOf('\u0002'); return i < 0 ? [t, ''] : [t.slice(0, i) + (j < 0 ? '' : t.slice(j + 1)), j < 0 ? '' : t.slice(i + 1, j)]; };
      let early = false; const part = () => { const [a, b] = cut(); let d = null; if (!early && b) { const k = a.search(/,\s*"dates_cles"\s*:/); if (k > 0) { early = true; try { d = mergeRead(JSON.parse(a.slice(a.indexOf('{'), k) + '}'), J(b)); } catch (e) {} } } onPart(a, d); };
      try { for (;;) { const { done, value } = await rd.read(); if (done) break; t += dec.decode(value, { stream: true }); const now = Date.now(); if (now - last > 90) { last = now; try { part(); } catch (e) {} } } }
      catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
      try { part(); } catch (e) {}
      if (t.includes('\u0000')) throw { code: 'retry' };
      try { const [a, b] = cut(), d = J(a); return d.courrier === false ? d : mergeRead(d, J(b)); } catch (e) { throw { code: 'retry' }; }
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.data) throw { code: j.code || 'api' };
    return j.data;
  };
  if (!onPart || !window.TextDecoder) return call(false);
  try { return await call(true); } catch (e) { if (e && e.code === 'retry') return call(false); throw e; } // refus ou texte coupé : une fois sans le direct
}
/* Analyse en direct : on lit le JSON pendant qu'il s'écrit (champs encore ouverts compris) */
function liveField(t, k) {
  const m = t.match(new RegExp('"' + k + '"\\s*:\\s*(null|"((?:[^"\\\\]|\\\\.)*)(")?)')); if (!m) return null;
  if (m[1] === 'null') return { v: '', done: true };
  let v = m[2].replace(/\\+$/, ''); try { v = JSON.parse('"' + v + '"'); } catch (e) {}
  return { v: v.replace(/\s+/g, ' ').trim(), done: !!m[3] };
}
function liveFeed(t) { // pendant la lecture, seul le titre s'écrit ; les détails arrivent un par un, avec le surligneur (rxFind)
  const sc = app.querySelector('.screen:last-child'); if (!sc || !sc.classList.contains('rx-screen')) return;
  const X = sc._rx;
  const ti = liveField(t, 'titre');
  if (ti && ti.v && X && !X.found) { X.liveT = 1; const st = sc.querySelector('.an-status'); if (st.textContent !== ti.v) { st.textContent = ti.v; st.classList.add('typing', 'lv2'); } if (ti.done) st.classList.remove('typing'); }
}
if (window.claude && claude.use) claude.use('sample').then(async s => {
  if (!s) return; SAMPLE = s;
  const l = await s.limits().catch(() => null); SAMPLE_IMG = !!(l && l.images); SAMPLE_MAX = (l && l.images && l.images.maxCount) || 0;
}).catch(() => {});
const LANGS = [['fr', 'Français', 'français'], ['ar', 'العربية', 'arabe', 1], ['en', 'English', 'anglais'], ['es', 'Español', 'espagnol'], ['pt', 'Português', 'portugais'], ['tr', 'Türkçe', 'turc'], ['it', 'Italiano', 'italien'], ['de', 'Deutsch', 'allemand'], ['pl', 'Polski', 'polonais'], ['ro', 'Română', 'roumain'], ['uk', 'Українська', 'ukrainien'], ['ru', 'Русский', 'russe'], ['bg', 'Български', 'bulgare'], ['sr', 'Srpski', 'serbe'], ['sq', 'Shqip', 'albanais'], ['ka', 'ქართული', 'géorgien'], ['hy', 'Հայերեն', 'arménien'], ['kab', 'Taqbaylit', 'kabyle'], ['ku', 'Kurdî', 'kurde (kurmandji)'], ['fa', 'فارسی', 'persan', 1], ['prs', 'دری', 'dari', 1], ['ps', 'پښتو', 'pachto', 1], ['ur', 'اردو', 'ourdou', 1], ['hi', 'हिन्दी', 'hindi'], ['pa', 'ਪੰਜਾਬੀ', 'pendjabi'], ['bn', 'বাংলা', 'bengali'], ['ta', 'தமிழ்', 'tamoul'], ['si', 'සිංහල', 'cingalais'], ['zh', '中文', 'chinois simplifié'], ['vi', 'Tiếng Việt', 'vietnamien'], ['tl', 'Tagalog', 'tagalog'], ['wo', 'Wolof', 'wolof'], ['ff', 'Pulaar', 'peul'], ['bm', 'Bamanankan', 'bambara'], ['snk', 'Soninkanxaane', 'soninké'], ['ln', 'Lingála', 'lingala'], ['sw', 'Kiswahili', 'swahili'], ['so', 'Soomaali', 'somali'], ['ti', 'ትግርኛ', 'tigrigna'], ['am', 'አማርኛ', 'amharique'], ['ht', 'Kreyòl ayisyen', 'créole haïtien']];
const FLAG = { fr: '🇫🇷', ar: '<b class="fl-ar">ع</b>', en: '🇬🇧', es: '🇪🇸', pt: '🇵🇹', tr: '🇹🇷', it: '🇮🇹', de: '🇩🇪', pl: '🇵🇱', ro: '🇷🇴', uk: '🇺🇦', ru: '🇷🇺', bg: '🇧🇬', sr: '🇷🇸', sq: '🇦🇱', ka: '🇬🇪', hy: '🇦🇲', kab: '<b class="fl-ar">ⵣ</b>', ku: '<b class="fl-ar">Ku</b>', fa: '🇮🇷', prs: '🇦🇫', ps: '🇦🇫', ur: '🇵🇰', hi: '🇮🇳', pa: '<b class="fl-ar">ਪ</b>', bn: '🇧🇩', ta: '<b class="fl-ar">த</b>', si: '🇱🇰', zh: '🇨🇳', vi: '🇻🇳', tl: '🇵🇭', wo: '🇸🇳', ff: '<b class="fl-ar">Ff</b>', bm: '🇲🇱', snk: '<b class="fl-ar">Sn</b>', ln: '🇨🇩', sw: '<b class="fl-ar">Sw</b>', so: '🇸🇴', ti: '🇪🇷', am: '🇪🇹', ht: '🇭🇹' };
const langOf = c => LANGS.find(l => l[0] === c) || LANGS[0];
const phoneLang = () => { const c = (navigator.language || 'fr').toLowerCase().replace(/^fa-af.*/, 'prs').split('-')[0]; return LANGS.some(l => l[0] === c) ? c : 'fr'; };
const UI = { // petits textes de l'écran résultat, traduits ; le reste vient de l'IA dans la langue choisie
  fr: ['En clair', 'Si tu ne fais rien', 'Ce que tu peux faire', 'À vérifier', 'Références', 'Tu dois payer', 'Tu vas recevoir', 'Montant', 'Date limite', 'Scanner un autre courrier'],
  en: ['In plain words', 'If you do nothing', 'What you can do', 'To check', 'References', 'You must pay', 'You will receive', 'Amount', 'Deadline', 'Scan another letter'],
  ar: ['بكلمات بسيطة', 'إذا لم تفعل شيئًا', 'ما يمكنك فعله', 'للتحقق', 'المراجع', 'عليك أن تدفع', 'ستتلقى', 'المبلغ', 'آخر أجل', 'مسح رسالة أخرى'],
  es: ['En claro', 'Si no haces nada', 'Lo que puedes hacer', 'A verificar', 'Referencias', 'Debes pagar', 'Vas a recibir', 'Importe', 'Fecha límite', 'Escanear otra carta']
};
const ui = (i) => (UI[S.real && S.real.lang] || UI.fr)[i];
// Règles juridiques que l'IA doit connaître (voir notes/FAITS-JURIDIQUES.md, à revérifier avant lancement).
/*PROMPTS*/
async function shrink(file) { // photo réduite (1600 px) : plus rapide à envoyer
  try {
    const bm = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bm.width, bm.height));
    const c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
    c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(b => r(b || file), 'image/jpeg', .86));
  } catch (e) { return file; }
}
function startReal() {
  const lang = (S.real && S.real.lang) || phoneLang(); realFree();
  S.real = { pages: S.pages.slice(), lang, data: null };
  camStop(); go('lecture', 1); runReal();
}
const ACACHE = new Map(); // en mémoire seulement : rien n'est gardé après fermeture
async function pagesKey(pages) {
  try { const bufs = await Promise.all(pages.map(p => p.blob.arrayBuffer())), all = new Uint8Array(bufs.reduce((a, b) => a + b.byteLength, 0)); let o = 0; bufs.forEach(b => { all.set(new Uint8Array(b), o); o += b.byteLength; });
    const h = await crypto.subtle.digest('SHA-256', all); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return null; }
}
const TR_KEYS = ['organisme', 'type', 'titre', 'en_clair', 'date_limite', 'date_note', 'risque', 'options', 'a_verifier', 'references', 'premiere_question', 'confiance_note', 'gain'];
async function translateData(src, lang, signal) { // traduit seulement les textes ; chiffres, zones, extraits et radar restent identiques
  const part = {}; TR_KEYS.forEach(k => { if (src[k] != null) part[k] = src[k]; });
  const t = await SAMPLE.json(`Traduis en ${langOf(lang)[2]} toutes les valeurs de texte de cet objet JSON, avec des mots simples (tutoiement si la langue le permet). Garde exactement la même structure, les mêmes clés et le même nombre d'éléments dans chaque liste. Ne traduis pas : les montants, les dates écrites en chiffres, les noms propres, les références, les numéros, les nombres, et les valeurs "haute", "moyenne", "basse", "evite", "recupere", "economise". Réponds UNIQUEMENT avec le JSON.\n${JSON.stringify(part)}`, { signal });
  const d = JSON.parse(JSON.stringify(src));
  if (t && typeof t === 'object') TR_KEYS.forEach(k => { if (t[k] == null || d[k] == null) return; if (k === 'gain' && typeof d.gain === 'object') { if (t.gain && t.gain.phrase) d.gain.phrase = t.gain.phrase; } else if (Array.isArray(d[k]) && (!Array.isArray(t[k]) || t[k].length !== d[k].length)) return; else d[k] = t[k]; });
  return d;
}
/* Démo du site public (sans moteur IA) : un courrier FICTIF et une analyse écrite à l'avance, pour vivre le vrai parcours */
const DEMO_IMG = 'demo/courrier-fictif.jpg';
const DEMO_A = { courrier: true, demo: true, organisme: 'Arvel Recouvrement (fictif)', type: 'Mise en demeure', titre: 'On te réclame 289 € pour une box internet', en_clair: 'Une société de recouvrement réclame une facture Lumio Télécom impayée de 220 €, plus 69 € de frais.', sens: 'payer', montant: '289,00 €', date_limite: '18 décembre 2026, délai commercial seulement', gain: { euros: 69, sens: 'evite', temps: 75, complexite: 3, phrase: 'Les 69 € de frais ne sont pas dus : tu peux refuser de les payer.' }, zones: [{ quoi: 'organisme', page: 1, x: 31, y: 9 }, { quoi: 'montant', page: 1, x: 84, y: 55 }, { quoi: 'date', page: 1, x: 40, y: 58 }, { quoi: 'danger', page: 1, x: 50, y: 52.5 }, { quoi: 'reference', page: 1, x: 24, y: 32 }], date_note: null, urgence: 'moyenne', risque: 'Sans réponse, ils peuvent saisir un juge. Mais les 69 € de frais ne sont pas dus.', options: [{ titre: 'Contester les 69 € de frais', quand: 'Toujours' }, { titre: 'Payer seulement 220 €', quand: 'Si la facture est juste' }], a_verifier: ['Les frais de recouvrement de 69 € : sans décision de justice, ils restent à la charge du créancier.', 'La facture date de mars 2025 : vérifie que tu ne l\'as pas déjà payée.'], references: [{ nom: 'Dossier', valeur: 'ARV-55120' }], extraits: ['Arvel Recouvrement, 12 rue des Lilas, 69003 Lyon', 'Dossier n° ARV-55120 — Créancier : Lumio Télécom', 'Facture Lumio Télécom du 14/03/2025 : 220,00 €', 'Frais de recouvrement : 69,00 €', 'Total à payer : 289,00 €', 'Sans paiement avant le 18 décembre 2026'], premiere_question: { question: 'As-tu déjà payé tout ou partie de cette facture Lumio ?', pourquoi: 'Si tu as déjà payé, la lettre demandera l\'arrêt des poursuites.', choix: ['Non, rien payé', 'Oui, en partie', 'Oui, tout payé'] } };
const DEMO_Q2 = { etape: 'question', question: 'La somme de 220 € te semble-t-elle juste ?', pourquoi: 'Si la facture est fausse, on la conteste aussi.', choix: ['Oui, c\'est juste', 'Non, c\'est trop', 'Je ne me souviens plus'] };
const DEMO_SOL = { etape: 'solution', silence: { jours: 30, action: 'rien', conseil: 'Leur silence joue pour toi. Garde ta lettre : elle prouve que tu as contesté. S\'ils t\'écrivent, scanne leur courrier.' }, verdict: 'Ne paie pas les 69 € : conteste-les par e-mail', pourquoi: 'Sans décision de justice, les frais de recouvrement sont à la charge du créancier. Tu dois seulement la facture de 220 €.', gain: '69 € de frais en moins', gain_euros: 69, gain_sens: 'evite', complexite: 3, temps_gagne: 75, a_payer: '220,00 €', a_payer_quand: 'en une fois, par virement', date_limite: 'ven. 18 déc. 2026', date_conseil: 'Envoie ta réponse avant le 15 : les fêtes ralentissent tout.', etapes: [{ titre: 'Envoie la lettre par e-mail', detail: 'Touche « E-mail » plus bas : tout est déjà rempli. Relis et envoie.', quand: 'Aujourd\'hui', type: 'envoyer', lien: null }, { titre: 'Paie 220 € à Lumio Télécom, pas plus', detail: 'Par virement, avec la référence ARV-55120 dans le libellé.', quand: 'Avant le 18 décembre', type: 'payer', lien: null }, { titre: 'Garde les preuves', detail: 'Capture du virement et de l\'e-mail envoyé.', quand: 'Après l\'envoi', type: 'documents', lien: null }], documents: [{ nom: 'Copie de la facture Lumio', detail: 'Dans ton espace client Lumio', obligatoire: false }], message: { canal_conseille: 'email', canal_pourquoi: 'Un e-mail suffit ici : aucun délai légal, et il te sert de preuve.', destinataire: 'Arvel Recouvrement, service recouvrement', email: 'contact@arvel.example', adresse_postale: '12 rue des Lilas\n69003 Lyon', expediteur: 'Inès Moreau\n8 allée des Tilleuls\n31000 Toulouse', ville: 'Toulouse', objet: 'Dossier ARV-55120 : contestation des frais de recouvrement', corps: 'Madame, Monsieur,\n\nJe fais suite à votre courrier du 2 décembre 2026 concernant le dossier ARV-55120.\n\nJe conteste les 69,00 € de frais de recouvrement. Selon l\'article L111-8 du code des procédures civiles d\'exécution, sans titre exécutoire, ces frais restent à la charge du créancier.\n\nJe règle la somme de 220,00 € par virement le [date du virement].\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\n[Ton prénom et nom]', champs: [{ cle: '[date du virement]', aide: 'Le jour où tu feras le virement de 220 €', exemple: '15 décembre 2026' }, { cle: '[Ton prénom et nom]', aide: 'Ton prénom et ton nom', exemple: 'Inès Moreau' }] }, apres: 'Arvel doit te répondre. S\'ils maintiennent les frais, reviens : on prépare la suite.', prudence: 'Si tu reçois une convocation au tribunal, appelle le 3039 (numéro national d\'accès au droit).' };
/* Les 4 courriers d'exemple (caf, amende, recouv, impots) vivent le même parcours que « Voir un exemple d'analyse » :
   photo FICTIVE (demo/) → scanner → gain → résultat → questions → solution. Réponses écrites à l'avance, faits juridiques
   tirés uniquement de notes/FAITS-JURIDIQUES.md. Les réponses changent la solution, comme avec la vraie IA. */
const DEMO_CAF_A = { courrier: true, demo: true, organisme: 'Caf (exemple fictif)', type: 'Notification de dette', titre: 'La Caf te réclame 487,32 € d\'APL', en_clair: 'La Caf pense t\'avoir versé trop d\'aide au logement (APL) de juillet à septembre 2026. Ce n\'est pas une amende. Si tu ne fais rien, elle se remboursera sur tes prochaines aides.', sens: 'payer', montant: '487,32 €', date_limite: 'mar. 2 févr. 2027', date_note: 'Délai légal de 2 mois pour contester devant la commission de recours amiable (art. R142-1 du code de la sécurité sociale).', urgence: 'moyenne', risque: 'La Caf retiendra 487,32 € sur tes prochaines aides.', options: [{ titre: 'Contester le calcul', quand: 'Si ta situation n\'a pas changé : recours avant le 2 février' }, { titre: 'Rembourser en plusieurs fois', quand: 'Si la somme est juste mais trop lourde d\'un coup' }, { titre: 'Demander une remise de dette', quand: 'Si tu es en difficulté financière (sauf fraude)' }], a_verifier: ['Le calcul mois par mois : vérifie que tes revenus et ton loyer de juillet à septembre 2026 sont les bons.'], references: [{ nom: 'N° dossier', valeur: '1234567 X' }, { nom: 'Référence', valeur: '2026-IND-4821' }], extraits: ['Caf, TSA 00000, 69000 Lyon — téléphone 3230', 'N° dossier : 1234567 X — Référence : 2026-IND-4821', 'MME MOREAU INES, 12 rue des Tanneurs, 69001 Lyon', 'Le 02/12/2026 — Notification de dette', 'Aide personnalisée au logement perçue à tort : 487,32 € (07/2026 à 09/2026)', '07/2026 : versé 312,40, dû 150,96, indu 161,44', '08/2026 : versé 312,40, dû 149,80, indu 162,60', '09/2026 : versé 312,40, dû 149,12, indu 163,28', 'Somme récupérée par retenues sur les prochaines prestations', 'Contestation auprès de la commission de recours amiable avant le 02/02/2027'], gain: { euros: null, sens: null, temps: 80, complexite: 3, phrase: 'Je trouve la bonne démarche et j\'écris la lettre : tu n\'as qu\'à choisir.' }, radar: null, zones: [{ quoi: 'organisme', page: 1, x: 21.8, y: 14.3 }, { quoi: 'montant', page: 1, x: 81.1, y: 40.5 }, { quoi: 'date', page: 1, x: 57.7, y: 64.8 }, { quoi: 'danger', page: 1, x: 63.7, y: 58.6 }, { quoi: 'reference', page: 1, x: 21.5, y: 22.3 }], confiance: 'haute', confiance_note: null, premiere_question: { question: 'Ta situation a-t-elle changé entre juillet et septembre 2026 ?', pourquoi: 'Revenus, logement, famille… Si rien n\'a changé, le calcul est peut-être faux : on le conteste.', choix: ['Oui, elle a changé', 'Non, rien n\'a changé', 'Je ne sais plus'] } };
const DEMO_CAF_Q2 = { etape: 'question', question: 'Peux-tu rembourser 487,32 € d\'un coup ?', pourquoi: 'Sinon, je demande à la Caf d\'étaler. À l\'amiable, aucune loi ne fixe de durée : la Caf peut accepter ou refuser.', choix: ['Je peux tout payer d\'un coup'], mensualites: { montant: 487.32, min: 2, max: 12, conseil: 6 } };
const DEMO_CAF_ME = 'Inès Moreau\n12 rue des Tanneurs\n69001 Lyon', DEMO_CAF_REF = 'dossier 1234567 X, référence 2026-IND-4821';
const DEMO_REMISE = 'En grande difficulté ? Tu peux aussi demander une remise de dette (art. L553-2 du code de la sécurité sociale), sauf en cas de fraude.';
const demoCafSol = qa => {
  const a1 = qa[0] && qa[0].a, a2 = qa[1] && qa[1].a, n = +((String(a2 || '').match(/en (\d+) mensualités/) || [])[1] || 0);
  if (a1 === DEMO_CAF_A.premiere_question.choix[1]) return { etape: 'solution', verdict: 'Conteste le calcul avant le 2 février', pourquoi: 'Ta situation n\'a pas changé : la Caf a peut-être fait une erreur. Tu as 2 mois pour saisir la commission de recours amiable, par écrit.', gain: null, gain_euros: null, gain_sens: null, complexite: 3, temps_gagne: 90, a_payer: null, a_payer_quand: null, date_limite: 'mar. 2 févr. 2027', date_conseil: 'Envoie-la avant mi-janvier : tu gardes de la marge.', etapes: [{ titre: 'Envoie la lettre en recommandé', detail: 'Touche « Lettre » plus bas : elle est prête, à ton nom. Imprime-la ou fais-la envoyer par La Poste en ligne.', quand: 'Avant le 2 février', type: 'envoyer', lien: null }, { titre: 'Joins tes justificatifs', detail: 'Tes revenus et ton loyer de juillet à septembre 2026.', quand: 'Avec la lettre', type: 'documents', lien: null }, { titre: 'Garde l\'accusé de réception', detail: 'Il prouve la date de ton recours.', quand: 'Après l\'envoi', type: 'attendre', lien: null }], documents: [{ nom: 'Justificatifs de revenus et de loyer', detail: 'Juillet à septembre 2026', obligatoire: false }], message: { canal_conseille: 'recommande', canal_pourquoi: 'C\'est un recours avec un délai légal : le recommandé prouve la date d\'envoi.', destinataire: 'Commission de recours amiable de la Caf', email: null, adresse_postale: 'Caf\nTSA 00000\n69000 Lyon', expediteur: DEMO_CAF_ME, ville: 'Lyon', objet: 'Recours contre la notification de dette du 2 décembre 2026 (' + DEMO_CAF_REF + ')', corps: 'Madame, Monsieur,\n\nJe conteste la notification de dette du 2 décembre 2026 (' + DEMO_CAF_REF + '), d\'un montant de 487,32 €, au titre de l\'aide personnalisée au logement de juillet à septembre 2026.\n\nMa situation n\'a pas changé pendant cette période. Je vous demande de réexaminer mes droits et de m\'envoyer le détail du calcul.\n\nCe recours est formé dans le délai de deux mois prévu par l\'article R142-1 du code de la sécurité sociale. Je joins mes justificatifs.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nInès Moreau', champs: [] }, apres: 'La commission a 2 mois pour répondre. Sans réponse, c\'est un refus : reviens, on prépare la suite.', prudence: 'Besoin d\'aide ? Caf : 3230. Point-justice, gratuit : 3039.' };
  if (n >= 2) { const [each, last] = mensTxt({ montant: 487.32 }, n); return { etape: 'solution', verdict: `Demande à la Caf de payer en ${n} fois`, pourquoi: 'La somme semble due, mais tu ne peux pas tout payer d\'un coup. Je demande à la Caf un remboursement en plusieurs fois, au lieu de retenues sur tes aides.', gain: null, gain_euros: null, gain_sens: null, complexite: 2, temps_gagne: 60, a_payer: eur(each), a_payer_quand: `par mois, pendant ${n} mois`, date_limite: 'mar. 2 févr. 2027', date_conseil: 'Envoie ta demande cette semaine : avant que les retenues commencent.', etapes: [{ titre: 'Envoie le message dans ton espace Caf', detail: 'Sur caf.fr, ouvre « Mon Compte », puis la messagerie. Colle le message prêt plus bas.', quand: 'Aujourd\'hui', type: 'en_ligne', lien: 'https://www.caf.fr' }, { titre: 'Attends la réponse de la Caf', detail: 'Elle peut accepter ou refuser ton rythme.', quand: 'Après l\'envoi', type: 'attendre', lien: null }, { titre: `Paie ${eur(each)} par mois`, detail: 'Seulement une fois la réponse de la Caf reçue, selon ses consignes.', quand: 'Après accord', type: 'payer', lien: null }], documents: [], message: { canal_conseille: 'en_ligne', canal_pourquoi: 'La Caf a une messagerie dans ton espace : c\'est le plus simple, et ça laisse une trace.', destinataire: 'Caf, service prestations', email: null, adresse_postale: 'Caf\nTSA 00000\n69000 Lyon', expediteur: DEMO_CAF_ME, ville: 'Lyon', objet: 'Demande d\'échéancier — notification de dette du 2 décembre 2026', corps: `Madame, Monsieur,\n\nJ'ai reçu votre notification de dette du 2 décembre 2026 (${DEMO_CAF_REF}), d'un montant de 487,32 €, au titre de l'aide personnalisée au logement de juillet à septembre 2026.\n\nJe ne peux pas rembourser cette somme en une seule fois. Je vous demande de m'accorder un remboursement en ${n} mensualités de ${eur(each)}${last !== each ? ` (la dernière de ${eur(last)})` : ''}, la première le [date de la 1re mensualité].\n\nJe vous remercie de me confirmer votre accord.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nInès Moreau`, champs: [{ cle: '[date de la 1re mensualité]', aide: 'Le jour où tu peux faire le premier versement', exemple: '5 janvier 2027' }] }, apres: 'La Caf peut accepter ou refuser. Sans réponse d\'ici un mois, appelle le 3230.', prudence: DEMO_REMISE }; }
  return { etape: 'solution', verdict: 'Rien à envoyer : la Caf se rembourse seule', pourquoi: 'Le courrier le dit : la somme sera retenue sur tes prochaines aides. Si tu peux supporter ces retenues, tu n\'as aucune lettre à écrire.', gain: null, gain_euros: null, gain_sens: null, complexite: 1, temps_gagne: 30, a_payer: '487,32 €', a_payer_quand: 'retenus sur tes prochaines aides', date_limite: null, date_conseil: 'Si tu changes d\'avis, tu peux encore contester jusqu\'au 2 février 2027.', etapes: [{ titre: 'Vérifie tes prochains paiements', detail: 'Dans « Mon Compte » sur caf.fr, regarde les retenues.', quand: 'Chaque mois', type: 'verifier', lien: 'https://www.caf.fr' }, { titre: 'Garde ce courrier', detail: 'Il te sert si un montant ne colle pas.', quand: 'Aujourd\'hui', type: 'documents', lien: null }], documents: [], message: null, apres: 'Si une retenue te semble trop forte, reviens : on prépare une demande d\'étalement.', prudence: DEMO_REMISE };
};
const DEMO_AMENDE_A = { courrier: true, demo: true, organisme: 'ANTAI (avis fictif)', type: 'Avis de contravention', titre: 'Radar : 45 € et 1 point en jeu', en_clair: 'Ta voiture a été flashée le 28 novembre 2026 à 87 km/h (vitesse retenue) au lieu de 80. Si c\'était toi, tu paies 45 € en faisant vite. Si ce n\'était pas toi, tu ne paies pas.', sens: 'payer', montant: '45 €', date_limite: 'sam. 2 janv. 2027', date_note: 'Tarif minoré en ligne jusqu\'à cette date. Tu as 45 jours pour payer ou contester (art. 529-2 du code de procédure pénale).', urgence: 'moyenne', risque: 'Sans paiement ni contestation dans les 45 jours, l\'amende passe à 180 €.', options: [{ titre: 'Payer 45 € en ligne', quand: 'Si c\'est toi qui conduisais : avant le 2 janvier' }, { titre: 'Désigner le conducteur', quand: 'Si quelqu\'un d\'autre conduisait : tu ne paies rien' }, { titre: 'Demander l\'exonération', quand: 'Si la voiture était déjà vendue : sans consignation' }], a_verifier: [], references: [{ nom: 'N° de l\'avis', valeur: '2026 1083 2811' }, { nom: 'Immatriculation', valeur: 'AB-123-CD' }], extraits: ['Avis de contravention n° 2026 1083 2811 du 03/12/2026', 'MOREAU INES, 12 rue des Tanneurs, 69001 Lyon', 'Excès de vitesse inférieur à 20 km/h, vitesse maximale autorisée supérieure à 50 km/h', 'Vitesse contrôlée : 92 km/h — limite : 80 km/h — vitesse retenue : 87 km/h', 'Le 28/11/2026 à 17h42, D1083, direction Lyon vers Bourg-en-Bresse, Villars-les-Dombes 01330', 'Véhicule AB-123-CD, Peugeot', 'Cinémomètre fixe, dernière vérification le 14/03/2026', 'Retrait de 1 point', 'Amende minorée 45 €, forfaitaire 68 €, majorée 180 €', 'Contestation : véhicule vendu ou autre conducteur, sans paiement ni consignation'], gain: { euros: 135, sens: 'evite', temps: 35, complexite: 2, phrase: 'Agir à temps : 45 € au lieu de 180 € si tu oublies.' }, radar: { mesuree: 92, retenue: 87, limite: 80, points: 1, lieu: 'D1083, Villars-les-Dombes (01330), direction Lyon vers Bourg-en-Bresse', quand: '28/11/2026 · 17 h 42' }, zones: [{ quoi: 'reference', page: 1, x: 16.5, y: 20.4 }, { quoi: 'date', page: 1, x: 49.9, y: 27.3, l: 44.2, t: 26.5, w: 11.6, h: 1.7 }, { quoi: 'organisme', page: 1, x: 65.8, y: 64, l: 55.9, t: 63.1, w: 20.2, h: 1.7 }, { quoi: 'danger', page: 1, x: 31.5, y: 66.3 }, { quoi: 'montant', page: 1, x: 50.1, y: 79.5, l: 47.9, t: 78.4, w: 4.8, h: 2.1 }], confiance: 'haute', confiance_note: null, premiere_question: { question: 'Qui conduisait la voiture le 28 novembre ?', pourquoi: 'Si ce n\'était pas toi, tu ne paies rien et tu ne perds pas de point.', choix: ['C\'était moi', 'Quelqu\'un d\'autre', 'La voiture était vendue'] } };
const demoAmendeSol = qa => {
  const k = DEMO_AMENDE_A.premiere_question.choix.indexOf(qa[0] && qa[0].a), ME = 'Inès Moreau\n12 rue des Tanneurs\n69001 Lyon';
  if (k === 1) return { etape: 'solution', verdict: 'Ne paie pas : désigne le conducteur', pourquoi: 'Quelqu\'un d\'autre conduisait. Tu le désignes en ligne : tu ne paies rien, ni amende ni consignation, et tu gardes ton point.', gain: '45 € et 1 point gardés', gain_euros: 45, gain_sens: 'evite', complexite: 2, temps_gagne: 40, a_payer: null, a_payer_quand: null, date_limite: null, date_conseil: 'Fais-le tout de suite : tu as 45 jours à partir de l\'avis.', etapes: [{ titre: 'Désigne le conducteur sur antai.gouv.fr', detail: 'Choisis « Désigner », entre le n° de l\'avis 2026 1083 2811, puis les informations du conducteur.', quand: 'Aujourd\'hui', type: 'en_ligne', lien: 'https://www.antai.gouv.fr' }, { titre: 'Préviens le conducteur', detail: 'Il recevra un nouvel avis à son nom.', quand: 'Aujourd\'hui', type: 'verifier', lien: null }, { titre: 'Garde la confirmation', detail: 'Capture de l\'écran final ou e-mail reçu.', quand: 'Après l\'envoi', type: 'documents', lien: null }], documents: [{ nom: 'Nom, adresse et n° de permis du conducteur', detail: 'Demande-les au conducteur', obligatoire: true }], message: null, apres: 'Le conducteur désigné reçoit un nouvel avis à son nom.', prudence: null };
  if (k === 2) return { etape: 'solution', verdict: 'Ne paie pas : demande l\'exonération', pourquoi: 'La voiture était déjà vendue. Tu fais une requête en exonération avec la déclaration de cession et son accusé d\'enregistrement, sans consignation (art. 529-10 du code de procédure pénale).', gain: '45 € et 1 point gardés', gain_euros: 45, gain_sens: 'evite', complexite: 2, temps_gagne: 50, a_payer: null, a_payer_quand: null, date_limite: null, date_conseil: 'Fais-le tout de suite : tu as 45 jours à partir de l\'avis.', etapes: [{ titre: 'Fais la requête sur antai.gouv.fr', detail: 'Choisis « Contester », cas du véhicule vendu, et colle le message prêt plus bas.', quand: 'Aujourd\'hui', type: 'en_ligne', lien: 'https://www.antai.gouv.fr' }, { titre: 'Joins les deux justificatifs', detail: 'Déclaration de cession et accusé d\'enregistrement.', quand: 'Avec la requête', type: 'documents', lien: null }], documents: [{ nom: 'Déclaration de cession', detail: 'Signée avec l\'acheteur lors de la vente', obligatoire: true }, { nom: 'Accusé d\'enregistrement de la cession', detail: 'Reçu après avoir déclaré la vente en ligne', obligatoire: true }], message: { canal_conseille: 'en_ligne', canal_pourquoi: 'La requête se fait sur le site de l\'ANTAI : c\'est le plus rapide, et tu reçois une preuve.', destinataire: 'Officier du ministère public', email: null, adresse_postale: null, expediteur: ME, ville: 'Lyon', objet: 'Avis n° 2026 1083 2811 : requête en exonération (véhicule cédé)', corps: 'Madame, Monsieur,\n\nJe forme une requête en exonération pour l\'avis de contravention n° 2026 1083 2811 du 3 décembre 2026 (véhicule AB-123-CD, infraction du 28 novembre 2026 à 17 h 42).\n\nÀ cette date, je n\'étais plus propriétaire de ce véhicule : je l\'ai vendu le [date de la vente].\n\nJe joins la déclaration de cession et son accusé d\'enregistrement. Conformément à l\'article 529-10 du code de procédure pénale, cette requête n\'est pas accompagnée d\'une consignation.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\nInès Moreau', champs: [{ cle: '[date de la vente]', aide: 'Le jour de la vente (il est sur la déclaration de cession)', exemple: '12 novembre 2026' }] }, apres: 'Tu recevras la réponse par courrier. Garde les justificatifs jusque-là.', prudence: null };
  return { etape: 'solution', verdict: 'Paie 45 € en ligne avant le 2 janvier', pourquoi: 'C\'était toi au volant et le radar a moins d\'un an de vérification. En payant vite, tu paies le tarif le plus bas.', gain: '135 € évités par rapport à l\'amende majorée', gain_euros: 135, gain_sens: 'evite', complexite: 1, temps_gagne: 30, a_payer: '45 €', a_payer_quand: 'en ligne, avant le 2 janv.', date_limite: 'sam. 2 janv. 2027', date_conseil: 'Fais-le maintenant : après le 2 janvier, c\'est 68 €.', etapes: [{ titre: 'Paie 45 € sur amendes.gouv.fr', detail: 'Entre les numéros écrits sur ton avis, puis paie par carte.', quand: 'Avant le 2 janvier', type: 'payer', lien: 'https://www.amendes.gouv.fr' }, { titre: 'Garde la preuve de paiement', detail: 'Capture ou e-mail de confirmation.', quand: 'Après le paiement', type: 'documents', lien: null }], documents: [{ nom: 'Ton avis de contravention', detail: 'Pour les numéros de paiement', obligatoire: true }], message: null, apres: '1 point est retiré. Il revient au bout de 6 mois sans nouvelle infraction (art. L223-6 du code de la route).', prudence: null };
};
const DEMO_IMPOTS_A = { courrier: true, demo: true, organisme: 'Finances publiques (avis fictif)', type: 'Avis d\'impôt sur le revenu', titre: 'Bonne nouvelle : 214 € te reviennent', en_clair: 'En 2025, tu as payé 1 320 € d\'impôt par prélèvement à la source, mais tu ne devais que 1 106 €. Les 214 € en trop te sont remboursés par virement.', sens: 'recevoir', montant: '214 €', date_limite: null, date_note: null, urgence: 'basse', risque: null, options: [{ titre: 'Ne rien faire', quand: 'Si ton compte bancaire n\'a pas changé' }, { titre: 'Vérifier ton compte bancaire', quand: 'Si tu as changé de banque : dans ton espace sur impots.gouv.fr' }], a_verifier: [], references: [{ nom: 'Numéro fiscal', valeur: '30 12 345 678 901' }, { nom: 'Référence de l\'avis', valeur: '26 69 A123456 78' }], extraits: ['Avis d\'impôt 2026 sur les revenus de l\'année 2025', 'Numéro fiscal : 30 12 345 678 901', 'Référence de l\'avis : 26 69 A123456 78', 'Date d\'établissement : 16/11/2026', 'MME MOREAU INES, 12 rue des Tanneurs, 69001 Lyon', 'Revenu fiscal de référence : 21 480 €', 'Impôt sur le revenu net : 1 106 €', 'Prélèvement à la source déjà payé en 2025 : 1 320 €', 'Montant remboursé : 214 €, par virement'], gain: { euros: null, sens: null, temps: 15, complexite: 1, phrase: 'Tu sais en 10 secondes que tu n\'as rien à payer.' }, radar: null, zones: [{ quoi: 'organisme', page: 1, x: 49.5, y: 25.2 }, { quoi: 'reference', page: 1, x: 26.5, y: 37.6 }, { quoi: 'montant', page: 1, x: 83.2, y: 64.6 }], confiance: 'haute', confiance_note: null, premiere_question: { question: 'As-tu changé de compte bancaire cette année ?', pourquoi: 'Le virement part sur le compte connu des impôts : s\'il a changé, il faut le mettre à jour.', choix: ['Non, c\'est le même', 'Oui, j\'ai changé', 'Je ne sais pas'] } };
const demoImpotsSol = qa => {
  const same = (qa[0] && qa[0].a) === DEMO_IMPOTS_A.premiere_question.choix[0], keep = { titre: 'Garde ton avis', detail: 'Il sert souvent de justificatif de revenus (logement, aides, crédit).', quand: 'Aujourd\'hui', type: 'documents', lien: null };
  return same ? { etape: 'solution', verdict: 'Rien à faire : 214 € arrivent sur ton compte', pourquoi: 'L\'avis le dit : tu as trop payé en 2025, la différence est remboursée par virement sur ton compte connu des impôts.', gain: null, gain_euros: null, gain_sens: null, complexite: 1, temps_gagne: 15, a_payer: null, a_payer_quand: null, date_limite: null, date_conseil: null, etapes: [{ titre: 'Surveille ton compte bancaire', detail: 'Le virement des Finances publiques arrive tout seul.', quand: 'Ensuite', type: 'attendre', lien: null }, keep], documents: [], message: null, apres: 'Si le virement n\'arrive pas, écris aux impôts par la messagerie de ton espace, avec la référence 26 69 A123456 78.', prudence: null }
    : { etape: 'solution', verdict: 'Vérifie ton compte sur impots.gouv.fr', pourquoi: 'Le remboursement part sur le compte bancaire connu des impôts. S\'il a changé, mets le nouveau pour recevoir tes 214 €.', gain: null, gain_euros: null, gain_sens: null, complexite: 1, temps_gagne: 20, a_payer: null, a_payer_quand: null, date_limite: null, date_conseil: 'Fais-le aujourd\'hui : ça prend 2 minutes.', etapes: [{ titre: 'Ouvre ton espace particulier', detail: 'Sur impots.gouv.fr, connecte-toi avec ton numéro fiscal 30 12 345 678 901.', quand: 'Aujourd\'hui', type: 'en_ligne', lien: 'https://www.impots.gouv.fr' }, { titre: 'Vérifie le compte bancaire enregistré', detail: 'Mets ton nouveau compte si besoin (garde ton RIB sous la main).', quand: 'Aujourd\'hui', type: 'verifier', lien: null }, keep], documents: [{ nom: 'Ton RIB', detail: 'Dans l\'appli de ta banque', obligatoire: false }], message: null, apres: 'Si le virement n\'arrive pas, écris aux impôts par la messagerie de ton espace, avec la référence 26 69 A123456 78.', prudence: null };
};
/* Exemple principal : « Dernier avis avant saisie » (courrier FICTIF : Cabinet Varenne, Novéa Shop, Inès Moreau sont inventés).
   Photo : demo/avis-saisie.jpg, générée par demo/src/photo.py ; zones et coins de la feuille MESURÉS dans ce rendu (en % de la photo).
   Faits juridiques utilisés : uniquement ceux de notes/FAITS-JURIDIQUES.md (L111-2, L111-3, L111-8, R124-4 CPCE ; L218-2 code de la consommation ; art. 1416 CPC ; 3039). */
const DEMO_SAISIE_IMG = 'demo/avis-saisie.jpg', DEMO_SAISIE_QUAD = [[16.11, 7.81], [87.64, 9.27], [93.89, 92.29], [8.06, 90.62]];
const DEMO_SAISIE_A = { courrier: true, demo: true, organisme: 'Cabinet Varenne Recouvrement (fictif)', type: 'Dernier avis avant saisie', titre: 'On te menace de saisie pour 1 248 €', en_clair: 'Une société de recouvrement te réclame 1 248 € pour une facture de smartphone de février 2023, et menace de saisir ton salaire et ton compte sous 8 jours. Respire : sans titre exécutoire (un jugement, par exemple), elle ne peut rien saisir.', sens: 'payer', montant: '1 248,00 €', date_limite: '11 décembre 2026, délai fixé par la société, pas par la loi', date_note: 'Ces 8 jours sont un délai commercial, pas un délai légal.', urgence: 'moyenne', risque: 'Ne rien faire du tout n\'est pas idéal : la société peut saisir un juge. Mais aujourd\'hui, sans titre exécutoire, aucune saisie n\'est possible.', gain: { euros: 1248, sens: 'evite', temps: 90, complexite: 2, phrase: 'Jusqu\'à 1 248 € que tu n\'as peut-être pas à payer : la dette est sans doute prescrite, et les frais ne sont pas dus.' }, options: [{ titre: 'Contester par écrit et ne pas payer', quand: 'Si tu n\'as rien payé ni reconnu depuis 2023' }, { titre: 'Refuser les 107,30 € de frais', quand: 'Dans tous les cas' }], a_verifier: ['Frais non dus — sans titre exécutoire, les frais de recouvrement restent à la charge du créancier (art. L111-8 du code des procédures civiles d\'exécution).', 'Saisie impossible pour l\'instant — sans titre exécutoire (un jugement, par exemple), aucune saisie sur salaire ni sur compte (art. L111-2 et L111-3 du même code).', 'Dette sans doute prescrite — facture de février 2023 : un professionnel a 2 ans pour agir contre un consommateur (art. L218-2 du code de la consommation), si tu n\'as rien payé ni reconnu depuis.', 'Mention obligatoire absente — le courrier ne reproduit pas l\'article L111-8, alors qu\'une société de recouvrement doit le faire (art. R124-4 du même code).'], references: [{ nom: 'Dossier', valeur: 'VAR-2026-08841' }], extraits: ['Cabinet Varenne Recouvrement, 41 avenue des Platanes, 75012 Paris — contentieux@varenne-recouvrement.example', 'Dossier n° VAR-2026-08841 — Créancier : Novéa Shop', 'Paris, le 3 décembre 2026 — DERNIER AVIS AVANT SAISIE', 'Facture n° NS-23-0412 du 14/02/2023 (smartphone) : 1 086,40 €', 'Intérêts de retard : 54,30 €', 'Frais de recouvrement : 79,00 € — Frais de dossier : 28,30 €', 'TOTAL À RÉGLER : 1 248,00 €', 'Sous huit jours : saisie sur salaire et sur vos comptes bancaires'], zones: [{ quoi: 'organisme', page: 1, x: 36.11, y: 11.95, l: 26.6, t: 10.92, w: 19.01, h: 2.07 }, { quoi: 'montant', page: 1, x: 42.04, y: 53.87, l: 17.96, t: 51.84, w: 48.16, h: 4.06 }, { quoi: 'danger', page: 1, x: 42.14, y: 50.03, l: 18.22, t: 47.28, w: 47.84, h: 5.51 }, { quoi: 'danger', page: 1, x: 68.62, y: 59.07, l: 54.14, t: 58.2, w: 28.98, h: 1.73 }, { quoi: 'date', page: 1, x: 41.03, y: 57.13, l: 35.43, t: 56.44, w: 11.21, h: 1.37 }, { quoi: 'danger', page: 1, x: 32.94, y: 44.14, l: 18.85, t: 43.35, w: 28.2, h: 1.58 }, { quoi: 'reference', page: 1, x: 57.03, y: 26.12, l: 30.7, t: 25.03, w: 52.66, h: 2.18 }], radar: null, confiance: 'haute', confiance_note: null, premiere_question: { question: 'Depuis février 2023, as-tu payé quelque chose ou reconnu cette dette par écrit ?', pourquoi: 'Si tu n\'as rien payé ni reconnu, la dette est sans doute prescrite : ta lettre le dira.', choix: ['Non, rien du tout', 'Oui, j\'ai payé une partie', 'Je ne sais plus'] } };
const DEMO_SAISIE_Q2 = { etape: 'question', question: 'As-tu reçu un courrier d\'un tribunal ou d\'un commissaire de justice pour cette dette ?', pourquoi: 'Sans décision de justice, aucune saisie n\'est possible. Avec une décision, les délais sont stricts.', choix: ['Non, jamais', 'Oui', 'Je ne sais pas'] };
const DEMO_SAISIE_ME = 'Inès Moreau\n8 allée des Tilleuls\n31000 Toulouse', DEMO_SAISIE_MSG = { canal_conseille: 'recommande', canal_pourquoi: 'Le recommandé avec accusé de réception prouve la date d\'envoi de ta contestation. Tu peux aussi l\'envoyer par e-mail en plus.', destinataire: 'Cabinet Varenne Recouvrement, service contentieux', email: 'contentieux@varenne-recouvrement.example', adresse_postale: '41 avenue des Platanes\n75012 Paris', expediteur: DEMO_SAISIE_ME, ville: 'Toulouse', objet: 'Dossier VAR-2026-08841 : contestation de la créance' };
const DEMO_SAISIE_SOL = { etape: 'solution', silence: { jours: 30, action: 'rien', conseil: 'Leur silence joue pour toi. Garde ta lettre : elle prouve que tu as contesté. S\'ils t\'écrivent, scanne leur courrier.' }, verdict: 'Ne paie pas : envoie ta lettre de contestation', pourquoi: 'La facture date de février 2023 : un professionnel a 2 ans pour agir, la dette est sans doute prescrite. Les frais ne sont pas dus, et aucune saisie n\'est possible sans titre exécutoire.', gain: '1 248 € que tu n\'as sans doute pas à payer', gain_euros: 1248, gain_sens: 'evite', complexite: 2, temps_gagne: 90, a_payer: null, a_payer_quand: null, date_limite: null, date_conseil: 'Aucun délai légal ici. Envoie quand même ta lettre cette semaine : tu gardes une trace.', etapes: [{ titre: 'Ne règle rien pour l\'instant', detail: 'Ni la somme, ni les frais, tant que la société n\'a pas répondu à ta lettre.', quand: 'Aujourd\'hui', type: 'attendre', lien: null }, { titre: 'Envoie la lettre en recommandé', detail: 'Touche « Lettre » plus bas : elle est prête, à ton nom. Imprime-la ou fais-la envoyer par La Poste en ligne.', quand: 'Cette semaine', type: 'envoyer', lien: null }, { titre: 'Garde toutes les preuves', detail: 'Ce courrier, l\'enveloppe et la preuve d\'envoi.', quand: 'Après l\'envoi', type: 'documents', lien: null }], documents: [{ nom: 'Copie de ce courrier', detail: 'Garde l\'original chez toi', obligatoire: false }], message: { ...DEMO_SAISIE_MSG, corps: 'Madame, Monsieur,\n\nJ\'ai reçu votre courrier du 3 décembre 2026 intitulé « Dernier avis avant saisie » (dossier VAR-2026-08841), qui me réclame 1 248,00 € pour le compte de Novéa Shop.\n\nJe conteste cette créance.\n\n1. Elle porte sur une facture du 14 février 2023. Selon l\'article L218-2 du code de la consommation, l\'action des professionnels pour les biens qu\'ils fournissent aux consommateurs se prescrit par deux ans. Je n\'ai effectué aucun paiement ni aucune reconnaissance de dette depuis.\n\n2. Les frais de recouvrement et de dossier (107,30 €) restent à la charge du créancier en l\'absence de titre exécutoire (article L111-8 du code des procédures civiles d\'exécution). Votre courrier ne reproduit d\'ailleurs pas cet article, comme l\'impose l\'article R124-4 du même code.\n\n3. Aucune saisie ne peut être pratiquée sans titre exécutoire (articles L111-2 et L111-3 du même code).\n\nJe vous demande donc de cesser vos relances et de clôturer ce dossier.\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\n[Ton prénom et nom]', champs: [{ cle: '[Ton prénom et nom]', aide: 'Ton prénom et ton nom', exemple: 'Inès Moreau' }] }, apres: 'La société doit cesser ses relances ou te répondre. Si tu reçois un courrier d\'un tribunal, reviens : on prépare la suite.', prudence: 'Si tu reçois une assignation ou une injonction de payer, ne l\'ignore pas : tu as 1 mois pour faire opposition à une injonction de payer. Appelle le 3039 (numéro national d\'accès au droit, gratuit).' };
const DEMO_SAISIE_SOL2 = { ...DEMO_SAISIE_SOL, verdict: 'Ne paie pas les frais : demande le détail de la dette', pourquoi: 'Tu as payé une partie : la prescription n\'est plus sûre. Mais les 107,30 € de frais ne sont pas dus, et aucune saisie n\'est possible sans titre exécutoire.', gain: '107,30 € de frais en moins', gain_euros: 107, message: { ...DEMO_SAISIE_MSG, objet: 'Dossier VAR-2026-08841 : contestation des frais et demande de justificatifs', corps: 'Madame, Monsieur,\n\nJ\'ai reçu votre courrier du 3 décembre 2026 intitulé « Dernier avis avant saisie » (dossier VAR-2026-08841), qui me réclame 1 248,00 € pour le compte de Novéa Shop.\n\nJe conteste les frais de recouvrement et de dossier (107,30 €) : en l\'absence de titre exécutoire, ils restent à la charge du créancier (article L111-8 du code des procédures civiles d\'exécution). Votre courrier ne reproduit d\'ailleurs pas cet article, comme l\'impose l\'article R124-4 du même code.\n\nJe vous demande de m\'adresser la copie de la facture du 14 février 2023 et le décompte détaillé des sommes réclamées, en tenant compte des paiements déjà effectués.\n\nJe vous rappelle qu\'aucune saisie ne peut être pratiquée sans titre exécutoire (articles L111-2 et L111-3 du même code).\n\nVeuillez agréer, Madame, Monsieur, mes salutations distinguées.\n\n[Ton prénom et nom]', champs: [{ cle: '[Ton prénom et nom]', aide: 'Ton prénom et ton nom', exemple: 'Inès Moreau' }] }, apres: 'Attends leur décompte. S\'ils maintiennent les frais, reviens : on prépare la suite.' };
const DEMO_SAISIE_SOL3 = { ...DEMO_SAISIE_SOL, verdict: 'Appelle le 3039 avant toute chose', pourquoi: 'Un courrier du tribunal change tout : les délais sont stricts. Le 3039 (gratuit) t\'oriente vers un point-justice près de chez toi. Les frais restent non dus.', etapes: [{ titre: 'Appelle le 3039', detail: 'Numéro national d\'accès au droit, gratuit. Garde le courrier du tribunal sous la main.', quand: 'Aujourd\'hui', type: 'appeler', lien: 'tel:3039' }, ...DEMO_SAISIE_SOL.etapes.slice(1)] };
function demoSaisieNext(qa, T) { // les réponses gardent le texte du choix affiché (traduit ou non) : on compare par position
  const c1 = (T.a && T.a.premiere_question && T.a.premiere_question.choix) || DEMO_SAISIE_A.premiere_question.choix, c2 = (T.q2 && T.q2.choix) || DEMO_SAISIE_Q2.choix;
  if (qa.length < 2) return demoMerge(DEMO_SAISIE_Q2, T.q2);
  const paid = c1.indexOf(qa[0].a) === 1, court = c2.indexOf(qa[1].a) === 1;
  return court ? demoMerge(demoMerge(DEMO_SAISIE_SOL3, T.sol), T.sol3) : paid ? demoMerge(demoMerge(DEMO_SAISIE_SOL2, T.sol), T.sol2) : demoMerge(DEMO_SAISIE_SOL, T.sol);
}
const DEMO_SAISIE_TR = {
  en: {
    a: { organisme: 'Cabinet Varenne Recouvrement (fictional)', type: 'Last notice before seizure', titre: 'They threaten to seize €1,248', en_clair: 'A debt collection company is claiming €1,248 for a smartphone bill from February 2023, and threatens to seize your wages and your bank account within 8 days. Breathe: without an enforceable title (a court judgment, for example), it cannot seize anything.', date_limite: '11 December 2026, a deadline set by the company, not by law', date_note: 'These 8 days are a commercial deadline, not a legal one.', risque: 'Doing nothing at all is not ideal: the company can go to a judge. But today, without an enforceable title, no seizure is possible.', gain: { phrase: 'Up to €1,248 you may not have to pay: the debt is probably time-barred, and the fees are not owed.' }, options: [{ titre: 'Dispute in writing and don\'t pay', quand: 'If you have paid or acknowledged nothing since 2023' }, { titre: 'Refuse the €107.30 in fees', quand: 'In every case' }], a_verifier: ['Fees not owed — without an enforceable title, collection fees must be paid by the creditor (art. L111-8 of the French code of civil enforcement procedures).', 'No seizure possible for now — without an enforceable title (a judgment, for example), no seizure of wages or bank account (art. L111-2 and L111-3 of the same code).', 'Debt probably time-barred — bill from February 2023: a business has 2 years to act against a consumer (art. L218-2 of the French consumer code), if you have paid or acknowledged nothing since.', 'Required notice missing — the letter does not reproduce article L111-8, although a debt collection company must do so (art. R124-4 of the same code).'], references: [{ nom: 'File' }], premiere_question: { question: 'Since February 2023, have you paid anything or acknowledged this debt in writing?', pourquoi: 'If you have paid or acknowledged nothing, the debt is probably time-barred: your letter will say so.', choix: ['No, nothing at all', 'Yes, I paid part of it', 'I don\'t remember'] } },
    q2: { question: 'Have you received a letter from a court or a judicial officer about this debt?', pourquoi: 'Without a court decision, no seizure is possible. With a decision, the deadlines are strict.', choix: ['No, never', 'Yes', 'I don\'t know'] },
    sol: { verdict: 'Don\'t pay: send your letter disputing the debt', pourquoi: 'The bill dates from February 2023: a business has 2 years to act, so the debt is probably time-barred. The fees are not owed, and no seizure is possible without an enforceable title.', gain: '€1,248 you probably don\'t have to pay', date_conseil: 'No legal deadline here. Still, send your letter this week: you keep a record.', etapes: [{ titre: 'Don\'t pay anything for now', detail: 'Neither the sum nor the fees, until the company has answered your letter.', quand: 'Today' }, { titre: 'Send the letter by registered post', detail: 'Tap “Letter” below: it is ready, in your name. Print it or have La Poste send it online.', quand: 'This week' }, { titre: 'Keep all the proof', detail: 'This letter, the envelope and the proof of sending.', quand: 'After sending' }], documents: [{ nom: 'Copy of this letter', detail: 'Keep the original at home' }], message: { canal_pourquoi: 'Registered post with acknowledgement of receipt proves the date you sent your dispute. You can also e-mail it as well.', champs: [{ aide: 'Your first and last name' }], traduction: 'Dear Sir or Madam,\n\nI have received your letter of 3 December 2026 entitled “Last notice before seizure” (file VAR-2026-08841), claiming €1,248.00 on behalf of Novéa Shop.\n\nI dispute this claim.\n\n1. It concerns a bill dated 14 February 2023. Under article L218-2 of the French consumer code, a business\'s action for goods supplied to consumers is time-barred after two years. I have made no payment and no acknowledgement of debt since.\n\n2. The collection and file fees (€107.30) must be paid by the creditor in the absence of an enforceable title (article L111-8 of the French code of civil enforcement procedures). Your letter does not reproduce this article, as required by article R124-4 of the same code.\n\n3. No seizure can be carried out without an enforceable title (articles L111-2 and L111-3 of the same code).\n\nI therefore ask you to stop your reminders and close this file.\n\nYours faithfully,\n\n[Your first and last name]' }, apres: 'The company must stop its reminders or answer you. If you get a letter from a court, come back: we will prepare the next step.', prudence: 'If you receive a court summons or an order to pay, don\'t ignore it: you have 1 month to oppose an order to pay. Call 3039 (free national legal access line).' },
    sol2: { verdict: 'Don\'t pay the fees: ask for the details of the debt', pourquoi: 'You paid part of it: the time bar is no longer certain. But the €107.30 in fees are not owed, and no seizure is possible without an enforceable title.', gain: '€107.30 in fees saved', message: { traduction: 'Dear Sir or Madam,\n\nI have received your letter of 3 December 2026 entitled “Last notice before seizure” (file VAR-2026-08841), claiming €1,248.00 on behalf of Novéa Shop.\n\nI dispute the collection and file fees (€107.30): in the absence of an enforceable title, they must be paid by the creditor (article L111-8 of the French code of civil enforcement procedures). Your letter does not reproduce this article, as required by article R124-4 of the same code.\n\nPlease send me a copy of the bill of 14 February 2023 and a detailed statement of the sums claimed, taking into account the payments already made.\n\nI remind you that no seizure can be carried out without an enforceable title (articles L111-2 and L111-3 of the same code).\n\nYours faithfully,\n\n[Your first and last name]' }, apres: 'Wait for their statement. If they keep the fees, come back: we will prepare the next step.' },
    sol3: { verdict: 'Call 3039 first', pourquoi: 'A letter from a court changes everything: the deadlines are strict. 3039 (free) directs you to a legal help point near you. The fees are still not owed.', etapes: [{ titre: 'Call 3039', detail: 'Free national legal access line. Keep the court letter at hand.', quand: 'Today' }] }
  },
  es: {
    a: { organisme: 'Cabinet Varenne Recouvrement (ficticio)', type: 'Último aviso antes del embargo', titre: 'Te amenazan con un embargo por 1 248 €', en_clair: 'Una empresa de cobros te reclama 1 248 € por una factura de smartphone de febrero de 2023 y amenaza con embargar tu sueldo y tu cuenta en 8 días. Respira: sin título ejecutivo (una sentencia, por ejemplo), no puede embargar nada.', date_limite: '11 de diciembre de 2026, plazo fijado por la empresa, no por la ley', date_note: 'Estos 8 días son un plazo comercial, no legal.', risque: 'No hacer nada no es lo ideal: la empresa puede acudir a un juez. Pero hoy, sin título ejecutivo, no es posible ningún embargo.', gain: { phrase: 'Hasta 1 248 € que quizá no tengas que pagar: la deuda probablemente ha prescrito y los gastos no se deben.' }, options: [{ titre: 'Contestar por escrito y no pagar', quand: 'Si no has pagado ni reconocido nada desde 2023' }, { titre: 'Rechazar los 107,30 € de gastos', quand: 'En todos los casos' }], a_verifier: ['Gastos no debidos — sin título ejecutivo, los gastos de cobro corren a cargo del acreedor (art. L111-8 del código francés de procedimientos civiles de ejecución).', 'Embargo imposible por ahora — sin título ejecutivo (una sentencia, por ejemplo), no hay embargo de sueldo ni de cuenta (art. L111-2 y L111-3 del mismo código).', 'Deuda probablemente prescrita — factura de febrero de 2023: un profesional tiene 2 años para actuar contra un consumidor (art. L218-2 del código francés de consumo), si no has pagado ni reconocido nada desde entonces.', 'Falta una mención obligatoria — la carta no reproduce el artículo L111-8, aunque una empresa de cobros debe hacerlo (art. R124-4 del mismo código).'], references: [{ nom: 'Expediente' }], premiere_question: { question: 'Desde febrero de 2023, ¿has pagado algo o reconocido esta deuda por escrito?', pourquoi: 'Si no has pagado ni reconocido nada, la deuda probablemente ha prescrito: tu carta lo dirá.', choix: ['No, nada', 'Sí, pagué una parte', 'No me acuerdo'] } },
    q2: { question: '¿Has recibido una carta de un tribunal o de un agente judicial por esta deuda?', pourquoi: 'Sin decisión judicial, no es posible ningún embargo. Con una decisión, los plazos son estrictos.', choix: ['No, nunca', 'Sí', 'No lo sé'] },
    sol: { verdict: 'No pagues: envía tu carta de impugnación', pourquoi: 'La factura es de febrero de 2023: un profesional tiene 2 años para actuar, la deuda probablemente ha prescrito. Los gastos no se deben y no es posible ningún embargo sin título ejecutivo.', gain: '1 248 € que probablemente no tengas que pagar', date_conseil: 'Aquí no hay plazo legal. Aun así, envía tu carta esta semana: te queda constancia.', etapes: [{ titre: 'No pagues nada por ahora', detail: 'Ni la suma ni los gastos, hasta que la empresa responda a tu carta.', quand: 'Hoy' }, { titre: 'Envía la carta certificada', detail: 'Toca «Carta» abajo: está lista, a tu nombre. Imprímela o haz que La Poste la envíe en línea.', quand: 'Esta semana' }, { titre: 'Guarda todas las pruebas', detail: 'Esta carta, el sobre y el justificante de envío.', quand: 'Después del envío' }], documents: [{ nom: 'Copia de esta carta', detail: 'Guarda el original en casa' }], message: { canal_pourquoi: 'La carta certificada con acuse de recibo prueba la fecha de envío de tu impugnación. También puedes enviarla por e-mail.', champs: [{ aide: 'Tu nombre y apellido' }], traduction: 'Señora, señor:\n\nHe recibido su carta del 3 de diciembre de 2026 titulada «Último aviso antes del embargo» (expediente VAR-2026-08841), que me reclama 1 248,00 € por cuenta de Novéa Shop.\n\nImpugno esta deuda.\n\n1. Se refiere a una factura del 14 de febrero de 2023. Según el artículo L218-2 del código francés de consumo, la acción de los profesionales por los bienes que suministran a los consumidores prescribe a los dos años. No he realizado ningún pago ni reconocimiento de deuda desde entonces.\n\n2. Los gastos de cobro y de expediente (107,30 €) corren a cargo del acreedor a falta de título ejecutivo (artículo L111-8 del código francés de procedimientos civiles de ejecución). Su carta no reproduce este artículo, como exige el artículo R124-4 del mismo código.\n\n3. No puede practicarse ningún embargo sin título ejecutivo (artículos L111-2 y L111-3 del mismo código).\n\nLes pido, por tanto, que cesen sus reclamaciones y cierren este expediente.\n\nAtentamente,\n\n[Tu nombre y apellido]' }, apres: 'La empresa debe dejar de reclamar o responderte. Si recibes una carta de un tribunal, vuelve: preparamos lo siguiente.', prudence: 'Si recibes una citación o un requerimiento judicial de pago, no lo ignores: tienes 1 mes para oponerte a un requerimiento de pago. Llama al 3039 (número nacional gratuito de acceso al derecho).' },
    sol2: { verdict: 'No pagues los gastos: pide el detalle de la deuda', pourquoi: 'Pagaste una parte: la prescripción ya no es segura. Pero los 107,30 € de gastos no se deben y no es posible ningún embargo sin título ejecutivo.', gain: '107,30 € de gastos menos', message: { traduction: 'Señora, señor:\n\nHe recibido su carta del 3 de diciembre de 2026 titulada «Último aviso antes del embargo» (expediente VAR-2026-08841), que me reclama 1 248,00 € por cuenta de Novéa Shop.\n\nImpugno los gastos de cobro y de expediente (107,30 €): a falta de título ejecutivo, corren a cargo del acreedor (artículo L111-8 del código francés de procedimientos civiles de ejecución). Su carta no reproduce este artículo, como exige el artículo R124-4 del mismo código.\n\nLes pido que me envíen la copia de la factura del 14 de febrero de 2023 y el detalle de las sumas reclamadas, teniendo en cuenta los pagos ya realizados.\n\nLes recuerdo que no puede practicarse ningún embargo sin título ejecutivo (artículos L111-2 y L111-3 del mismo código).\n\nAtentamente,\n\n[Tu nombre y apellido]' }, apres: 'Espera su detalle. Si mantienen los gastos, vuelve: preparamos lo siguiente.' },
    sol3: { verdict: 'Llama primero al 3039', pourquoi: 'Una carta de un tribunal lo cambia todo: los plazos son estrictos. El 3039 (gratuito) te orienta hacia un punto de asesoría jurídica cerca de ti. Los gastos siguen sin deberse.', etapes: [{ titre: 'Llama al 3039', detail: 'Número nacional gratuito de acceso al derecho. Ten a mano la carta del tribunal.', quand: 'Hoy' }] }
  },
  ar: {
    a: { organisme: 'Cabinet Varenne Recouvrement (وهمية)', type: 'آخر إنذار قبل الحجز', titre: 'يهددونك بالحجز مقابل 1 248 €', en_clair: 'شركة تحصيل ديون تطالبك بـ 1 248 € عن فاتورة هاتف ذكي من فبراير 2023، وتهدد بالحجز على راتبك وحسابك البنكي خلال 8 أيام. اطمئن: بدون سند تنفيذي (حكم قضائي مثلًا)، لا يمكنها حجز أي شيء.', date_limite: '11 ديسمبر 2026، مهلة حددتها الشركة وليس القانون', date_note: 'هذه الأيام الثمانية مهلة تجارية وليست مهلة قانونية.', risque: 'عدم فعل أي شيء ليس الحل الأفضل: يمكن للشركة اللجوء إلى القاضي. لكن اليوم، بدون سند تنفيذي، لا يمكن أي حجز.', gain: { phrase: 'حتى 1 248 € قد لا يكون عليك دفعها: الدين على الأرجح سقط بالتقادم، والرسوم غير مستحقة.' }, options: [{ titre: 'الاعتراض كتابيًا وعدم الدفع', quand: 'إذا لم تدفع شيئًا ولم تعترف بالدين منذ 2023' }, { titre: 'رفض رسوم الـ 107,30 €', quand: 'في كل الحالات' }], a_verifier: ['رسوم غير مستحقة — بدون سند تنفيذي، يتحمل الدائن رسوم التحصيل (المادة L111-8 من قانون إجراءات التنفيذ المدنية الفرنسي).', 'الحجز غير ممكن حاليًا — بدون سند تنفيذي (حكم مثلًا)، لا حجز على الراتب ولا على الحساب (المادتان L111-2 وL111-3 من القانون نفسه).', 'الدين على الأرجح متقادم — فاتورة من فبراير 2023: لدى المهني سنتان لمقاضاة المستهلك (المادة L218-2 من قانون الاستهلاك الفرنسي)، إذا لم تدفع شيئًا ولم تعترف بالدين منذ ذلك الحين.', 'بيان إلزامي غائب — الرسالة لا تنقل نص المادة L111-8، مع أن شركة التحصيل ملزمة بذلك (المادة R124-4 من القانون نفسه).'], references: [{ nom: 'الملف' }], premiere_question: { question: 'منذ فبراير 2023، هل دفعت أي مبلغ أو اعترفت بهذا الدين كتابيًا؟', pourquoi: 'إذا لم تدفع ولم تعترف، فالدين على الأرجح متقادم: ستذكر رسالتك ذلك.', choix: ['لا، لا شيء', 'نعم، دفعت جزءًا', 'لا أتذكر'] } },
    q2: { question: 'هل وصلتك رسالة من محكمة أو من مفوض قضائي بخصوص هذا الدين؟', pourquoi: 'بدون حكم قضائي، لا يمكن أي حجز. ومع وجود حكم، تكون المواعيد صارمة.', choix: ['لا، أبدًا', 'نعم', 'لا أعرف'] },
    sol: { verdict: 'لا تدفع: أرسل رسالة الاعتراض', pourquoi: 'الفاتورة من فبراير 2023: لدى المهني سنتان للمقاضاة، فالدين على الأرجح متقادم. والرسوم غير مستحقة، ولا يمكن أي حجز بدون سند تنفيذي.', gain: '1 248 € على الأرجح لست ملزمًا بدفعها', date_conseil: 'لا توجد مهلة قانونية هنا. ومع ذلك أرسل رسالتك هذا الأسبوع: ليبقى لديك أثر.', etapes: [{ titre: 'لا تدفع شيئًا الآن', detail: 'لا المبلغ ولا الرسوم، حتى ترد الشركة على رسالتك.', quand: 'اليوم' }, { titre: 'أرسل الرسالة بالبريد المضمون', detail: 'المس « رسالة » في الأسفل: إنها جاهزة باسمك. اطبعها أو اطلب من La Poste إرسالها عبر الإنترنت.', quand: 'هذا الأسبوع' }, { titre: 'احتفظ بكل الإثباتات', detail: 'هذه الرسالة والظرف وإثبات الإرسال.', quand: 'بعد الإرسال' }], documents: [{ nom: 'نسخة من هذه الرسالة', detail: 'احتفظ بالأصل في بيتك' }], message: { canal_pourquoi: 'البريد المضمون مع إشعار بالاستلام يثبت تاريخ إرسال اعتراضك. ويمكنك إرساله بالبريد الإلكتروني أيضًا.', champs: [{ aide: 'اسمك ولقبك' }], traduction: 'سيدتي، سيدي،\n\nتلقيت رسالتكم المؤرخة 3 ديسمبر 2026 بعنوان « آخر إنذار قبل الحجز » (الملف VAR-2026-08841)، التي تطالبني بمبلغ 1 248,00 € لحساب Novéa Shop.\n\nأعترض على هذا الدين.\n\n1. يتعلق بفاتورة مؤرخة 14 فبراير 2023. وفقًا للمادة L218-2 من قانون الاستهلاك الفرنسي، تسقط دعوى المهنيين عن السلع التي يقدمونها للمستهلكين بمرور سنتين. ولم أقم بأي دفع ولا بأي اعتراف بالدين منذ ذلك الحين.\n\n2. رسوم التحصيل والملف (107,30 €) يتحملها الدائن في غياب سند تنفيذي (المادة L111-8 من قانون إجراءات التنفيذ المدنية الفرنسي). ورسالتكم لا تنقل نص هذه المادة كما تفرض المادة R124-4 من القانون نفسه.\n\n3. لا يمكن إجراء أي حجز بدون سند تنفيذي (المادتان L111-2 وL111-3 من القانون نفسه).\n\nلذا أطلب منكم التوقف عن المطالبات وإغلاق هذا الملف.\n\nتقبلوا فائق الاحترام،\n\n[اسمك ولقبك]' }, apres: 'على الشركة أن تتوقف عن المطالبات أو ترد عليك. إذا وصلتك رسالة من محكمة، عد إلينا: نجهز الخطوة التالية.', prudence: 'إذا وصلك استدعاء إلى المحكمة أو أمر بالدفع، لا تتجاهله: لديك شهر واحد للاعتراض على الأمر بالدفع. اتصل بالرقم 3039 (الرقم الوطني المجاني للوصول إلى القانون).' },
    sol2: { verdict: 'لا تدفع الرسوم: اطلب تفاصيل الدين', pourquoi: 'دفعت جزءًا: لم يعد التقادم مؤكدًا. لكن رسوم الـ 107,30 € غير مستحقة، ولا يمكن أي حجز بدون سند تنفيذي.', gain: '107,30 € رسوم أقل', message: { traduction: 'سيدتي، سيدي،\n\nتلقيت رسالتكم المؤرخة 3 ديسمبر 2026 بعنوان « آخر إنذار قبل الحجز » (الملف VAR-2026-08841)، التي تطالبني بمبلغ 1 248,00 € لحساب Novéa Shop.\n\nأعترض على رسوم التحصيل والملف (107,30 €): في غياب سند تنفيذي، يتحملها الدائن (المادة L111-8 من قانون إجراءات التنفيذ المدنية الفرنسي). ورسالتكم لا تنقل نص هذه المادة كما تفرض المادة R124-4 من القانون نفسه.\n\nأطلب منكم إرسال نسخة من فاتورة 14 فبراير 2023 وكشف مفصل بالمبالغ المطالب بها، مع احتساب المبالغ التي دفعتها.\n\nوأذكّركم بأنه لا يمكن إجراء أي حجز بدون سند تنفيذي (المادتان L111-2 وL111-3 من القانون نفسه).\n\nتقبلوا فائق الاحترام،\n\n[اسمك ولقبك]' }, apres: 'انتظر كشفهم. إذا أبقوا على الرسوم، عد إلينا: نجهز الخطوة التالية.' },
    sol3: { verdict: 'اتصل بالرقم 3039 أولًا', pourquoi: 'رسالة من المحكمة تغيّر كل شيء: المواعيد صارمة. الرقم 3039 (مجاني) يوجهك إلى نقطة مساعدة قانونية قريبة منك. والرسوم تبقى غير مستحقة.', etapes: [{ titre: 'اتصل بالرقم 3039', detail: 'الرقم الوطني المجاني للوصول إلى القانون. أبقِ رسالة المحكمة في متناولك.', quand: 'اليوم' }] }
  }
};
const DEMOS = {
  saisie: { img: DEMO_SAISIE_IMG, quad: DEMO_SAISIE_QUAD, a: DEMO_SAISIE_A, next: demoSaisieNext },
  recouv: { img: DEMO_IMG, a: DEMO_A, next: (qa, T) => qa.length < 2 ? demoMerge(DEMO_Q2, T.q2) : demoMerge(DEMO_SOL, T.sol) },
  caf: { img: 'demo/courrier-fictif-caf.jpg', a: DEMO_CAF_A, next: qa => qa.length < 1 || (qa.length < 2 && qa[0].a !== DEMO_CAF_A.premiere_question.choix[1]) ? DEMO_CAF_Q2 : demoCafSol(qa) },
  amende: { img: 'demo/courrier-fictif-amende.jpg', a: DEMO_AMENDE_A, next: demoAmendeSol },
  impots: { img: 'demo/courrier-fictif-impots.jpg', a: DEMO_IMPOTS_A, next: demoImpotsSol }
};
/* Exemple traduit (textes seulement ; montants, dates, références, zones et lettre en français restent identiques) */
const DEMO_TR = {
  en: { recouv: {
    a: { organisme: 'Arvel Recouvrement (fictional)', type: 'Formal notice to pay', titre: '€289 claimed for an internet box', en_clair: 'A debt collection company is claiming an unpaid Lumio Télécom bill of €220, plus €69 in fees.', date_limite: '18 December 2026, commercial deadline only', gain: { phrase: 'The €69 in fees are not owed: you can refuse to pay them.' }, risque: 'If you don\'t reply, they can go to a judge. But the €69 in fees are not owed.', options: [{ titre: 'Dispute the €69 in fees', quand: 'Always' }, { titre: 'Pay only €220', quand: 'If the bill is correct' }], a_verifier: ['The €69 collection fees: without a court decision, they must be paid by the creditor.', 'The bill dates from March 2025: check that you have not already paid it.'], references: [{ nom: 'File', valeur: 'ARV-55120' }], premiere_question: { question: 'Have you already paid all or part of this Lumio bill?', pourquoi: 'If you have, the letter will ask them to stop.', choix: ['No, nothing paid', 'Yes, partly', 'Yes, all of it'] } },
    q2: { question: 'Does the €220 seem right to you?', pourquoi: 'If the bill is wrong, we dispute it too.', choix: ['Yes, it\'s right', 'No, it\'s too much', 'I don\'t remember'] },
    sol: { verdict: 'Don\'t pay the €69: dispute them by e-mail', pourquoi: 'Without a court decision, collection fees must be paid by the creditor. You only owe the €220 bill.', gain: '€69 in fees saved', a_payer_quand: 'in one go, by bank transfer', date_limite: 'Fri 18 Dec 2026', date_conseil: 'Send your reply before the 15th: the holidays slow everything down.', etapes: [{ titre: 'Send the letter by e-mail', detail: 'Tap “E-mail” below: everything is filled in. Read it and send it.', quand: 'Today' }, { titre: 'Pay €220 to Lumio Télécom, no more', detail: 'By bank transfer, with the reference ARV-55120.', quand: 'Before 18 December' }, { titre: 'Keep the proof', detail: 'Screenshot of the transfer and of the e-mail sent.', quand: 'After sending' }], documents: [{ nom: 'Copy of the Lumio bill', detail: 'In your Lumio customer account' }], message: { canal_pourquoi: 'An e-mail is enough here: no legal deadline, and it is your proof.', champs: [{ aide: 'The day you will make the €220 transfer' }, { aide: 'Your first and last name' }], traduction: 'Dear Sir or Madam,\n\nFurther to your letter of 2 December 2026 about file ARV-55120.\n\nI dispute the €69.00 in collection fees. Under article L111-8 of the French code of civil enforcement procedures, without an enforceable title these fees must be paid by the creditor.\n\nI am paying €220.00 by bank transfer on [date of transfer].\n\nYours faithfully,\n\n[Your first and last name]' }, apres: 'Arvel must reply. If they keep the fees, come back: we will prepare the next step.', prudence: 'If you are summoned to court, call 3039 (national free legal access line).' } } },
  es: { recouv: {
    a: { organisme: 'Arvel Recouvrement (ficticio)', type: 'Requerimiento de pago', titre: 'Te reclaman 289 € por una box de internet', en_clair: 'Una empresa de cobros reclama una factura impagada de Lumio Télécom de 220 €, más 69 € de gastos.', date_limite: '18 de diciembre de 2026, solo plazo comercial', gain: { phrase: 'Los 69 € de gastos no se deben: puedes negarte a pagarlos.' }, risque: 'Si no respondes, pueden acudir a un juez. Pero los 69 € de gastos no se deben.', options: [{ titre: 'Contestar los 69 € de gastos', quand: 'Siempre' }, { titre: 'Pagar solo 220 €', quand: 'Si la factura es correcta' }], a_verifier: ['Los 69 € de gastos de cobro: sin decisión judicial, los paga el acreedor.', 'La factura es de marzo de 2025: comprueba que no la hayas pagado ya.'], references: [{ nom: 'Expediente', valeur: 'ARV-55120' }], premiere_question: { question: '¿Ya pagaste toda o parte de esta factura de Lumio?', pourquoi: 'Si ya pagaste, la carta pedirá que paren el cobro.', choix: ['No, nada', 'Sí, una parte', 'Sí, todo'] } },
    q2: { question: '¿Te parece correcta la suma de 220 €?', pourquoi: 'Si la factura está mal, también la contestamos.', choix: ['Sí, es correcta', 'No, es demasiado', 'No me acuerdo'] },
    sol: { verdict: 'No pagues los 69 €: contéstalos por e-mail', pourquoi: 'Sin decisión judicial, los gastos de cobro los paga el acreedor. Solo debes la factura de 220 €.', gain: '69 € de gastos menos', a_payer_quand: 'en una vez, por transferencia', date_limite: 'vie. 18 dic. 2026', date_conseil: 'Envía tu respuesta antes del 15: las fiestas lo ralentizan todo.', etapes: [{ titre: 'Envía la carta por e-mail', detail: 'Toca «E-mail» abajo: todo está rellenado. Revísalo y envíalo.', quand: 'Hoy' }, { titre: 'Paga 220 € a Lumio Télécom, ni un euro más', detail: 'Por transferencia, con la referencia ARV-55120.', quand: 'Antes del 18 de diciembre' }, { titre: 'Guarda las pruebas', detail: 'Captura de la transferencia y del e-mail enviado.', quand: 'Después del envío' }], documents: [{ nom: 'Copia de la factura de Lumio', detail: 'En tu área de cliente Lumio' }], message: { canal_pourquoi: 'Aquí basta un e-mail: no hay plazo legal y te sirve de prueba.', champs: [{ aide: 'El día en que harás la transferencia de 220 €' }, { aide: 'Tu nombre y apellido' }], traduction: 'Señora, señor:\n\nLe escribo en relación con su carta del 2 de diciembre de 2026 sobre el expediente ARV-55120.\n\nContesto los 69,00 € de gastos de cobro. Según el artículo L111-8 del código francés de procedimientos civiles de ejecución, sin título ejecutivo estos gastos corren a cargo del acreedor.\n\nPago la suma de 220,00 € por transferencia el [fecha de la transferencia].\n\nAtentamente,\n\n[Tu nombre y apellido]' }, apres: 'Arvel debe responderte. Si mantienen los gastos, vuelve: preparamos lo siguiente.', prudence: 'Si recibes una citación del tribunal, llama al 3039 (número nacional gratuito de acceso al derecho).' } } },
  ar: { recouv: {
    a: { organisme: 'Arvel Recouvrement (وهمية)', type: 'إنذار بالدفع', titre: 'يطالبونك بـ 289 € مقابل علبة إنترنت', en_clair: 'شركة تحصيل ديون تطالب بفاتورة غير مدفوعة من Lumio Télécom بقيمة 220 €، مع 69 € رسومًا.', date_limite: '18 ديسمبر 2026، مهلة تجارية فقط', gain: { phrase: 'رسوم الـ 69 € غير مستحقة: يمكنك رفض دفعها.' }, risque: 'إن لم ترد، قد يلجؤون إلى القاضي. لكن رسوم الـ 69 € غير مستحقة.', options: [{ titre: 'الاعتراض على رسوم الـ 69 €', quand: 'دائمًا' }, { titre: 'دفع 220 € فقط', quand: 'إذا كانت الفاتورة صحيحة' }], a_verifier: ['رسوم التحصيل 69 €: بدون حكم قضائي، يتحملها الدائن.', 'الفاتورة من مارس 2025: تأكد أنك لم تدفعها من قبل.'], references: [{ nom: 'الملف', valeur: 'ARV-55120' }], premiere_question: { question: 'هل دفعت هذه الفاتورة من Lumio كلها أو جزءًا منها؟', pourquoi: 'إذا كنت قد دفعت، ستطلب الرسالة وقف المطالبة.', choix: ['لا، لم أدفع شيئًا', 'نعم، جزءًا منها', 'نعم، كلها'] } },
    q2: { question: 'هل يبدو لك مبلغ 220 € صحيحًا؟', pourquoi: 'إذا كانت الفاتورة خاطئة، نعترض عليها أيضًا.', choix: ['نعم، صحيح', 'لا، إنه كثير', 'لا أتذكر'] },
    sol: { verdict: 'لا تدفع الـ 69 €: اعترض عليها بالبريد الإلكتروني', pourquoi: 'بدون حكم قضائي، يتحمل الدائن رسوم التحصيل. أنت مدين فقط بفاتورة 220 €.', gain: '69 € رسوم أقل', a_payer_quand: 'دفعة واحدة، بتحويل بنكي', date_limite: 'الجمعة 18 ديسمبر 2026', date_conseil: 'أرسل ردك قبل يوم 15: الأعياد تبطئ كل شيء.', etapes: [{ titre: 'أرسل الرسالة بالبريد الإلكتروني', detail: 'المس « بريد » في الأسفل: كل شيء جاهز. راجعه وأرسله.', quand: 'اليوم' }, { titre: 'ادفع 220 € لـ Lumio Télécom، لا أكثر', detail: 'بتحويل بنكي، مع المرجع ARV-55120.', quand: 'قبل 18 ديسمبر' }, { titre: 'احتفظ بالإثباتات', detail: 'لقطة شاشة للتحويل وللبريد المرسل.', quand: 'بعد الإرسال' }], documents: [{ nom: 'نسخة من فاتورة Lumio', detail: 'في حسابك لدى Lumio' }], message: { canal_pourquoi: 'البريد الإلكتروني يكفي هنا: لا توجد مهلة قانونية، وهو دليل لك.', champs: [{ aide: 'اليوم الذي ستقوم فيه بتحويل 220 €' }, { aide: 'اسمك ولقبك' }], traduction: 'سيدتي، سيدي،\n\nأكتب إليكم بخصوص رسالتكم المؤرخة 2 ديسمبر 2026 المتعلقة بالملف ARV-55120.\n\nأعترض على رسوم التحصيل البالغة 69,00 €. وفقًا للمادة L111-8 من قانون إجراءات التنفيذ المدنية الفرنسي، بدون سند تنفيذي تبقى هذه الرسوم على عاتق الدائن.\n\nسأدفع مبلغ 220,00 € بتحويل بنكي بتاريخ [تاريخ التحويل].\n\nتقبلوا فائق الاحترام،\n\n[اسمك ولقبك]' }, apres: 'على Arvel أن ترد عليك. إذا أبقوا على الرسوم، عد إلينا: نجهز الخطوة التالية.', prudence: 'إذا تلقيت استدعاء إلى المحكمة، اتصل بالرقم 3039 (الرقم الوطني المجاني للوصول إلى القانون).' } } }
};
['en', 'es', 'ar'].forEach(l => { DEMO_TR[l].saisie = DEMO_SAISIE_TR[l]; });
const demoMerge = (b, o) => { if (o == null) return b; if (Array.isArray(b) && Array.isArray(o)) return b.map((x, i) => demoMerge(x, o[i])); if (b && typeof b === 'object' && o && typeof o === 'object' && !Array.isArray(o)) { const r = { ...b }; Object.keys(o).forEach(k => { r[k] = demoMerge(b[k], o[k]); }); return r; } return o; };
const demoTr = (kind, lang) => (DEMO_TR[lang] || {})[kind] || null;
const demoKind = R => DEMOS[R.demo] ? R.demo : 'saisie';
function demoA(R) { const k = demoKind(R), T = demoTr(k, R.lang) || {}; return demoMerge(DEMOS[k].a, T.a); }
function demoNext(R) { // étape suivante selon les réponses (les réponses gardent le texte du choix affiché)
  const k = demoKind(R), T = demoTr(k, R.lang) || {};
  return DEMOS[k].next(R.dossier.qa, T);
}
const demoWait = (ms, signal, v) => new Promise((ok, ko) => { const t = setTimeout(() => ok(JSON.parse(JSON.stringify(v))), ms); signal && signal.addEventListener('abort', () => { clearTimeout(t); ko({ code: 'cancelled' }); }); });
async function startDemoReal(kind) {
  kind = DEMOS[kind] ? kind : 'saisie';
  let blob; try { const r = await fetch(DEMOS[kind].img); if (!r.ok) throw 0; blob = await r.blob(); } catch (e) { return toast('Exemple indisponible. Vérifie ta connexion.', false); }
  const ph = phoneLang();
  realFree(); S.real = { pages: [{ blob, url: URL.createObjectURL(blob), quad: DEMOS[kind].quad }], lang: demoTr(kind, ph) ? ph : 'fr', data: null, demo: kind };
  camStop(); go('lecture', 1); runReal();
}
async function runReal() {
  const R = S.real; if (!R) return;
  R.ctl && R.ctl.abort(); R.ctl = new AbortController(); R.data = null; R.part = null; R.err = null; if (R.dossier && R.dossier.ctl) R.dossier.ctl.abort(); R.dossier = null;
  try {
    // Même courrier déjà analysé (dans cette session) : on traduit l'analyse au lieu de la refaire → mêmes résultats, plus vite
    const key = R.demo ? null : await pagesKey(R.pages), hit = key && ACACHE.get(key); let d;
    if (R.demo) { cnt('demo'); // exemple fictif : traduit s'il existe dans cette langue, sinon en français (et on le dit)
      if (R.lang !== 'fr' && !demoTr(demoKind(R), R.lang)) { R.lang = 'fr'; toast('L\'exemple existe en français ; avec ton propre courrier, l\'IA répond dans ta langue', false); }
      const dj = JSON.stringify(demoA(R)), ms = R.seen ? 1200 : 2200, t0 = Date.now(); // l'exemple « s'écrit » aussi en direct
      const feed = () => { if (S.real !== R || S.screen !== 'lecture' || R.data) return; const k = Math.min(1, (Date.now() - t0) / (ms * .9)); liveFeed(dj.slice(0, Math.round(Math.min(dj.length, 700) * k))); if (k < 1) timers.push(setTimeout(feed, 90)); };
      if (!R.seen) timers.push(setTimeout(feed, 300));
      d = await demoWait(ms, R.ctl.signal, demoA(R)); // la scène du scanner dure ~2,6 s avant les trouvailles : l'exemple arrive juste à temps
    }
    else if (hit && hit.lang === R.lang) d = JSON.parse(JSON.stringify(hit.data));
    else if (hit && SAMPLE) d = await translateData(hit.data, R.lang, R.ctl.signal);
    else {
      cnt('scan', 'scans');
      d = SAMPLE_IMG ? await SAMPLE.json(realPrompt(langOf(R.lang)[2], R.pages.length), { images: R.pages.map(p => p.blob), modelTier: 'complex', signal: R.ctl.signal }) : await engineJSON(R.lang, R.pages, R.ctl.signal, (t, d) => { if (S.real !== R || S.screen !== 'lecture') return; liveFeed(t); if (d && !R.part) { R.part = d; lectureDone(R); } }, affList()); // les trouvailles s'animent pendant que la fin s'écrit
      if (key && d && typeof d === 'object') ACACHE.set(key, { lang: R.lang, data: JSON.parse(JSON.stringify(d)) });
    }
    if (S.real !== R) return;
    R.data = d && typeof d === 'object' ? d : { courrier: false, en_clair: String(d) };
    if (R.data.titre) R.data.titre = String(R.data.titre).replace(/ ([:;?!»])/g, '\u00a0$1'); // jamais un « : » seul en début de ligne
    if (!R.demo && !hit) cnt(R.data.courrier === false ? 'fail' : 'ok');
    dosSave(R); // zone accueil : garde un résumé (pas pour les démos)
    if (S.screen === 'lecture') lectureDone(R); else if (S.screen === 'reel') rerender();
  } catch (e) {
    if (S.real !== R || (e && e.code) === 'cancelled') return;
    if (!R.demo) cnt('fail');
    const msg = gui('err')[e && e.code] || gui('err').def;
    if (S.screen === 'lecture') back(); toast(msg);
  }
}
const GUI = { // textes fixes : gain, voix, cases à remplir
  fr: { say: 'Écouter', stop: 'Stop', cta: 'Débloquer ma solution clé en main', ctaDemo: 'Voir la solution', demoFree: 'Démo · puis scanne ton courrier', priceU: '1,99 € ce courrier · ou 4,99 €/mois', free: '1er courrier offert', gainT: 'Ce que C-Plié peut te faire gagner', evite: 'que tu peux éviter de payer', recupere: 'que tu peux récupérer', economise: 'que tu peux économiser', upTo: 'jusqu\'à', time: 'de paperasse en moins', diff: 'Difficulté', tg: 'Temps gagné', est: 'estimation', sol: 'Ta solution', ready: 'Prête', lock: 'à débloquer', roi: n => `L'abonnement rentabilisé ${n} fois avec ce seul courrier (4,99 €/mois).`, cplx: ['', 'Simple', 'Facile', 'Moyen', 'Difficile', 'Très difficile'], fill: 'À compléter', fillHint: 'Écris ou dis ta réponse : elle se met toute seule dans la lettre.', done: 'C\'est rempli', name: 'Ton prénom et ton nom', addr: 'Ton adresse', city: 'Ta ville', orgaddr: 'L\'adresse de l\'organisme (elle est sur le courrier)', speak: 'Parler', listen: 'Je t\'écoute… parle maintenant', noMic: 'Le micro est bloqué ici (appli Claude). Il marchera sur le vrai site, ouvert dans Chrome.', micNo: 'Autorise le micro pour parler à C-Plié.', heard: 'Je n\'ai rien entendu. Réessaie.', noVoice: 'La voix est bloquée ici (appli Claude). Elle marchera sur le vrai site, ouvert dans Chrome.', voice: 'Dis ta réponse avec tes mots, dans ta langue.' },
  en: { say: 'Listen', stop: 'Stop', ctaDemo: 'See the solution', demoFree: 'Demo · then scan your letter', priceU: '€1.99 this letter · or €4.99/month', cta: 'Unlock my ready-made solution', free: '1st letter free', gainT: 'What C-Plié can save you', evite: 'you can avoid paying', recupere: 'you can get back', economise: 'you can save', upTo: 'up to', time: 'of paperwork saved', diff: 'Difficulty', tg: 'Time saved', est: 'estimate', sol: 'Your solution', ready: 'Ready', lock: 'to unlock', roi: n => `The subscription paid back ${n} times with this one letter (€4.99/month).`, cplx: ['', 'Simple', 'Easy', 'Technical', 'Complex', 'Very complex'], fill: 'To fill in', fillHint: 'Type or say your answer: it goes into the letter by itself.', done: 'Filled', name: 'Your first and last name', addr: 'Your address', city: 'Your town', orgaddr: 'The organisation\'s address (it is on the letter)', speak: 'Speak', listen: 'I\'m listening… speak now', noMic: 'The microphone does not work here. It will work on the real website (the GitHub link), with Chrome.', micNo: 'Allow the microphone to talk to C-Plié.', heard: 'I heard nothing. Try again.', noVoice: 'Reading aloud does not work in this browser.', voice: 'Say your answer in your own words, in your language.' },
  ar: { say: 'استمع', stop: 'توقف', ctaDemo: 'شاهد الحل', demoFree: 'عرض تجريبي · ثم امسح رسالتك', priceU: '1,99 € لهذه الرسالة · أو 4,99 € شهريًا', cta: 'افتح الحل الجاهز', free: 'الرسالة الأولى مجانًا', gainT: 'ما يمكن أن يوفّره لك C-Plié', evite: 'يمكنك تجنّب دفعها', recupere: 'يمكنك استرجاعها', economise: 'يمكنك توفيرها', upTo: 'حتى', time: 'من الأوراق أقل', diff: 'الصعوبة', tg: 'الوقت الموفَّر', est: 'تقدير', sol: 'حلّك', ready: 'جاهز', lock: 'للفتح', roi: n => `ثمن الاشتراك مُسترجَع ${n} مرات بهذه الرسالة وحدها (4,99 € شهريًا).`, cplx: ['', 'بسيط', 'سهل', 'تقني', 'معقّد', 'معقّد جدًا'], fill: 'للإكمال', fillHint: 'اكتب أو قل إجابتك: ستوضع في الرسالة تلقائيًا.', done: 'تمّ', name: 'اسمك ولقبك', addr: 'عنوانك', city: 'مدينتك', orgaddr: 'عنوان الجهة (موجود في الرسالة)', speak: 'تكلّم', listen: 'أنا أستمع… تكلّم الآن', noMic: 'الميكروفون لا يعمل هنا. سيعمل على الموقع الحقيقي (رابط GitHub) مع Chrome.', micNo: 'اسمح باستخدام الميكروفون للتحدث مع C-Plié.', heard: 'لم أسمع شيئًا. حاول مرة أخرى.', noVoice: 'القراءة بصوت عالٍ لا تعمل في هذا المتصفح.', voice: 'قل إجابتك بكلماتك، بلغتك.' },
  es: { say: 'Escuchar', stop: 'Parar', ctaDemo: 'Ver la solución', demoFree: 'Demo · luego escanea tu carta', priceU: '1,99 € esta carta · o 4,99 €/mes', cta: 'Desbloquear mi solución lista', free: '1.ª carta gratis', gainT: 'Lo que C-Plié te puede ahorrar', evite: 'que puedes evitar pagar', recupere: 'que puedes recuperar', economise: 'que puedes ahorrar', upTo: 'hasta', time: 'de papeleo menos', diff: 'Dificultad', tg: 'Tiempo ahorrado', est: 'estimación', sol: 'Tu solución', ready: 'Lista', lock: 'por desbloquear', roi: n => `La suscripción amortizada ${n} veces con esta sola carta (4,99 €/mes).`, cplx: ['', 'Simple', 'Fácil', 'Técnico', 'Complejo', 'Muy complejo'], fill: 'Por completar', fillHint: 'Escribe o di tu respuesta: se pone sola en la carta.', done: 'Completado', name: 'Tu nombre y apellido', addr: 'Tu dirección', city: 'Tu ciudad', orgaddr: 'La dirección del organismo (está en la carta)', speak: 'Hablar', listen: 'Te escucho… habla ahora', noMic: 'El micrófono no funciona aquí. Funcionará en el sitio real (el enlace GitHub), con Chrome.', micNo: 'Permite el micrófono para hablar con C-Plié.', heard: 'No oí nada. Inténtalo de nuevo.', noVoice: 'La lectura en voz alta no funciona en este navegador.', voice: 'Di tu respuesta con tus palabras, en tu idioma.' }
};
const gui = k => (GUI[S.real && S.real.lang] || GUI.fr)[k] ?? GUI.fr[k];
/* Voix : lire à voix haute (dans la langue choisie) et dicter une réponse */
const BCP = { fr: 'fr-FR', ar: 'ar-SA', en: 'en-GB', es: 'es-ES', pt: 'pt-PT', tr: 'tr-TR', it: 'it-IT', de: 'de-DE', pl: 'pl-PL', ro: 'ro-RO', uk: 'uk-UA', ru: 'ru-RU', bg: 'bg-BG', sr: 'sr-RS', sq: 'sq-AL', ka: 'ka-GE', hy: 'hy-AM', kab: 'kab-DZ', ku: 'ku-TR', fa: 'fa-IR', prs: 'fa-AF', ps: 'ps-AF', ur: 'ur-PK', hi: 'hi-IN', pa: 'pa-IN', bn: 'bn-BD', ta: 'ta-IN', si: 'si-LK', zh: 'zh-CN', vi: 'vi-VN', tl: 'fil-PH', wo: 'wo-SN', ff: 'ff-SN', bm: 'bm-ML', snk: 'fr-FR', ln: 'ln-CD', sw: 'sw-KE', so: 'so-SO', ti: 'ti-ER', am: 'am-ET', ht: 'ht-HT' };
let sayBtn = null;
function sayStop() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} if (sayBtn) { sayBtn.classList.remove('on'); sayBtn = null; } }
function say(text, lang, btn) {
  const ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return toast(gui('noVoice'), false);
  const again = btn && btn === sayBtn; sayStop(); if (again) return;
  // Android : on lit phrase par phrase (une à la fois), avec une petite pause après cancel(), sinon Chrome avale la lecture
  const parts = (String(text).replace(/\s+/g, ' ').match(/[^.!?؟。]+[.!?؟。]*/g) || [String(text)]).map(p => p.trim()).filter(Boolean), code = BCP[lang] || 'fr-FR';
  const vs = ss.getVoices(), v = vs.find(v => v.lang.replace('_', '-') === code) || vs.find(v => v.lang.slice(0, 2) === code.slice(0, 2));
  sayBtn = btn || null; btn && btn.classList.add('on'); let started = false, i = 0;
  const next = () => {
    if (sayBtn !== btn) return;
    if (i >= parts.length) return sayStop();
    const u = new SpeechSynthesisUtterance(parts[i++]); u.lang = code; if (v) u.voice = v; u.rate = .95; u.volume = 1;
    u.onstart = () => { started = true; };
    u.onend = next;
    u.onerror = e => { if (sayBtn !== btn) return; const er = e && e.error; if (er === 'interrupted' || er === 'canceled') return; sayStop(); toast(sayHelp(er, !!v), false); };
    try { ss.resume(); } catch (e) {}
    ss.speak(u);
  };
  setTimeout(next, 80);
  setTimeout(() => { if (!started && !ss.speaking && sayBtn === btn) { sayStop(); toast(sayHelp('nostart', !!v), false); } }, 4000);
}
function sayHelp(er, hasVoice) { // message utile selon la cause probable
  if (window.claude) return gui('noVoice');
  if (!hasVoice && speechSynthesis.getVoices().length) return 'Pas de voix pour cette langue sur ton téléphone. Paramètres → Gestion globale → Synthèse vocale → installe la langue.';
  return 'Pas de son ? Monte le volume média. Sinon : Paramètres → Gestion globale → Synthèse vocale → choisis « Google » ou « Samsung ».';
}
try { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {}); } catch (e) {}
const sayBtnHTML = (k, extra = '') => `<button class="say ${extra}" data-act="say" data-k="${k}" aria-label="${gui('say')}">${I('volume-2', 16, 'currentColor', 2.4)}<i class="say-eq" aria-hidden="true"><u></u><u></u><u></u><u></u></i><span>${gui('say')}</span></button>`;
let rec = null;
function listen(lang, onText, btn) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (rec) { try { rec.stop(); } catch (e) {} return; }
  if (!SR) return toast(gui('noMic'), false);
  sayStop(); const r = rec = new SR(); r.lang = BCP[lang] || 'fr-FR'; r.interimResults = true; r.maxAlternatives = 1; let got = false;
  r.onresult = e => { let t = ''; for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; got = !!t.trim(); onText(t.trim(), e.results[e.results.length - 1].isFinal); };
  r.onerror = e => { got = true; toast(e.error === 'not-allowed' || e.error === 'service-not-allowed' ? gui('noMic') : e.error === 'no-speech' ? gui('heard') : gui('noMic'), false); };
  r.onend = () => { rec = null; btn && btn.classList.remove('on'); if (!got) toast(gui('heard'), false); };
  try { r.start(); btn && btn.classList.add('on'); toast(gui('listen')); } catch (e) { rec = null; toast(gui('noMic'), false); }
}
/* Après le scanner : ce que la personne peut gagner (argent, sinon temps), pour donner envie de débloquer la solution */
const RUI = { // petits textes de l'écran résultat (zone « resultat »)
  fr: { price2: '1,99 € ce courrier, ou 4,99 €/mois pour tous tes courriers', title: 'Ton courrier', real: 'Vraie analyse', pages: 'pages', urg: { haute: 'Urgent', moyenne: 'À traiter bientôt', basse: 'Pas urgent' }, lockT: 'Ta réponse est prête', lockS: 'Lettre pré-remplie, e-mail et étapes à suivre', lk: ['Lettre pré-remplie à ton nom', 'E-mail prêt à envoyer', 'Les étapes, dans l\'ordre'], price: '1er courrier offert, puis 1,99 € ou 4,99 €/mois', more: 'Détails', rvK: 'Bonne nouvelle', rvT: 'J\'ai trouvé un raccourci', tap: 'Touche pour voir', langT: 'Dans quelle langue ?', langP: 'Je t\'explique ton courrier dans ta langue. La lettre à l\'administration reste en français.', find: 'Chercher une langue', sug: 'Suggérées', all: 'Toutes les langues', none: 'Aucune langue trouvée', phone: 'Ton téléphone' },
  en: { price2: '€1.99 this letter, or €4.99/month for all your letters', title: 'Your letter', real: 'Real analysis', pages: 'pages', urg: { haute: 'Urgent', moyenne: 'Deal with it soon', basse: 'Not urgent' }, lockT: 'Your reply is ready', lockS: 'Pre-filled letter, e-mail and next steps', lk: ['Letter pre-filled with your name', 'E-mail ready to send', 'The steps, in order'], price: '1st letter free, then €1.99 or €4.99/month', more: 'Details', rvK: 'Good news', rvT: 'I found a shortcut', tap: 'Tap to see' },
  ar: { price2: '1,99 € لهذه الرسالة، أو 4,99 € شهريًا لكل رسائلك', title: 'رسالتك', real: 'تحليل حقيقي', pages: 'صفحات', urg: { haute: 'عاجل', moyenne: 'يُعالج قريبًا', basse: 'غير عاجل' }, lockT: 'ردّك جاهز', lockS: 'رسالة مملوءة مسبقًا وبريد إلكتروني وخطوات', lk: ['رسالة مملوءة باسمك', 'بريد إلكتروني جاهز للإرسال', 'الخطوات بالترتيب'], price: 'الرسالة الأولى مجانًا، ثم 1,99 € أو 4,99 € شهريًا', more: 'تفاصيل', rvK: 'خبر سار', rvT: 'وجدت طريقًا أقصر', tap: 'المس للعرض' },
  es: { price2: '1,99 € esta carta, o 4,99 €/mes para todas tus cartas', title: 'Tu carta', real: 'Análisis real', pages: 'páginas', urg: { haute: 'Urgente', moyenne: 'A tratar pronto', basse: 'No urgente' }, lockT: 'Tu respuesta está lista', lockS: 'Carta rellenada, e-mail y pasos a seguir', lk: ['Carta rellenada a tu nombre', 'E-mail listo para enviar', 'Los pasos, en orden'], price: '1.ª carta gratis, luego 1,99 € o 4,99 €/mes', more: 'Detalles', rvK: 'Buenas noticias', rvT: 'Encontré un atajo', tap: 'Toca para ver' }
};
const rui = k => (RUI[S.real && S.real.lang] || RUI.fr)[k] ?? RUI.fr[k];
const gainOf = d => { const G = d.gain && typeof d.gain === 'object' ? d.gain : {}; return { G, g: +G.euros > 0 ? Math.round(+G.euros * 100) / 100 : 0, t: +G.temps > 0 ? Math.min(+G.temps, 600) : 0 }; };
const rlEur = (g, dec) => g.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
function gainCard(d, R) {
  const { G, g, t } = gainOf(d), c = Math.max(1, Math.min(5, Math.round(+G.complexite || 3)));
  if (!g && !t) return '';
  const done = R.won; R.won = true; const dec = g % 1 ? 2 : 0;
  const roi = Math.floor(g / 4.99), C = gui('cplx');
  return `<div class="ds-win rl-win ${done ? 'done' : ''}" data-win>
    <span class="rw-sheen" aria-hidden="true"></span><span class="gl" aria-hidden="true"><i></i><i></i></span>
    <div class="rw-k"><span class="rw-dot"></span>${gui('gainT')}</div>
    ${g ? `<div class="rw-amt"><small>${gui('upTo')}</small><div class="ds-wn" dir="ltr"><b data-count="${g}" data-dec="${dec}">${done ? rlEur(g, dec) : '0'}</b><span>€</span></div></div><p class="rw-what">${gui(G.sens === 'recupere' ? 'recupere' : G.sens === 'economise' ? 'economise' : 'evite')}</p>`
    : `<div class="rw-amt"><div class="ds-wn t" dir="ltr"><b>≈ ${dur(t)}</b></div></div><p class="rw-what">${gui('time')}</p>`}
    ${G.phrase ? `<p class="rw-ph">${esc(String(G.phrase))}</p>` : ''}
    <div class="ds-ws rw-ws"><div><small>${gui('diff')}</small><span class="rw-lvl"><i class="ds-lv">${[1, 2, 3, 4, 5].map(k => `<u class="${k <= c ? 'on' : ''}" style="transition-delay:${400 + k * 90}ms"></u>`).join('')}</i><em>${C[c]}</em></span></div>${g && t ? `<div><small>${gui('tg')}</small><b>≈ ${dur(t)}</b></div>` : ''}</div>
    ${roi >= 2 ? `<div class="rw-roi"><b dir="ltr">×${roi}</b><span>${esc(gui('roi')(roi))}</span></div>` : ''}
    <span class="ds-burst" aria-hidden="true">${Array.from({ length: 14 }, (_, k) => `<i style="--a:${k * 360 / 14}deg;--d:${60 + (k % 3) * 22}px;--t:${(k % 4) * 40}ms"></i>`).join('')}</span>
  </div>`;
}
/* Le « moment de révélation » : juste après le scanner, le gain plein écran, puis le rideau se lève (CSS seul ; toucher = passer) */
function revealHTML(d, L) {
  const { G, g, t } = gainOf(d); if (!g && !t) return '';
  const dec = g % 1 ? 2 : 0, n = Math.floor(g), cents = dec ? ',' + rlEur(g, 2).split(',')[1] : '';
  const big = g ? (g < 10000 ? `<b class="rv-c" style="--to:${n}" aria-hidden="true"></b>${cents ? `<b>${cents}</b>` : ''}<span>€</span>` : `<b>${rlEur(g, dec)}</b><span>€</span>`) : `<b class="rv-t">≈ ${dur(t)}</b>`;
  return `<label class="rv" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"><input type="checkbox" class="rv-x" aria-label="${rui('tap')}">
    <span class="rv-glow" aria-hidden="true"></span><span class="rv-ring" aria-hidden="true"></span><span class="rv-ring r2" aria-hidden="true"></span>
    <span class="rv-in">
      <span class="rv-k"><i></i>${g ? rui('rvK') : rui('rvT')}</span>
      ${g ? `<small class="rv-up">${gui('upTo')}</small>` : ''}
      <span class="rv-n" dir="ltr" role="img" aria-label="${g ? rlEur(g, dec) + ' €' : dur(t)}">${big}</span>
      <span class="rv-w">${g ? gui(G.sens === 'recupere' ? 'recupere' : G.sens === 'economise' ? 'economise' : 'evite') : gui('time')}</span>
    </span>
    <span class="rv-burst" aria-hidden="true">${Array.from({ length: 18 }, (_, k) => `<i style="--a:${k * 20}deg;--d:${90 + (k % 3) * 40}px"></i>`).join('')}</span>
    <span class="rv-tap">${rui('tap')}</span>
  </label>`;
}
const ORGC = ['#1F6FD1', '#0E9F6E', '#C2273E', '#6A3DFF', '#D97706', '#0891B2', '#BE185D'];
function radarReal(d) { // vraie amende radar : compteur + lieu sur Maps
  const r = d.radar; if (!r || typeof r !== 'object') return '';
  const n = k => Math.round(parseFloat(String(r[k] ?? '').replace(',', '.')) || 0), R = { mesuree: n('mesuree'), retenue: n('retenue'), limite: n('limite'), quand: esc(String(r.quand || '')) };
  if (!(R.retenue > 0 && R.limite > 0 && R.retenue < 300)) return '';
  if (R.mesuree < R.retenue) R.mesuree = R.retenue; R.max = Math.max(160, Math.ceil((R.mesuree + 10) / 20) * 20);
  const lieu = String(r.lieu || '').trim().slice(0, 160), pts = n('points');
  return `<div class="rl-sec rl-radar"><h3 class="rl-h"><span class="rl-hn">${I('gauge', 15, 'currentColor', 2.4)}</span>Ton excès de vitesse</h3><div class="rd-dash">${speedo(R)}</div>
    ${pts > 0 || lieu ? `<div class="rd-row">${pts > 0 ? `<div class="rd-pts"><b dir="ltr">−${pts}</b><span>point${pts > 1 ? 's' : ''} sur ton permis si tu paies</span></div>` : ''}${lieu ? `<a class="rd-map" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}" target="_blank" rel="noopener"><i class="rd-pin">${I('map-pin', 18, '#fff', 2.2)}</i><span><b>Voir le lieu sur Maps</b><small>${esc(lieu)}</small></span>${I('external-link', 15, 'currentColor', 2.2)}</a>` : ''}</div>` : ''}</div>`;
}
function lkObj(d) { // objet de la lettre (aperçu verrouillé) : uniquement ce que l'analyse a lu, rien d'inventé
  const r = (Array.isArray(d.references) ? d.references : []).find(x => x && x.valeur && /r[ée]f|dossier|n°|num[ée]ro|contrat|avis/i.test(String(x.nom || '')));
  if (r) return 'Dossier ' + String(r.valeur).slice(0, 28);
  const t = String(d.type || '').trim(); return t ? 'Votre ' + t.charAt(0).toLowerCase() + t.slice(1, 40) : 'Votre courrier';
}
const latePara = d => { // une date du courrier est passée : l'IA le dit, sinon le code le calcule
  if (d.date_passee) return String(d.date_passee);
  const p = pastDates(d); if (!p.length) return '';
  const fd = x => new Date(x + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  return p.map(x => `${String(x.quoi || 'La date').replace(/^./, c => c.toUpperCase())} : ${fd(x.date)}`).join(' · ') + '. Ce qui est proposé doit partir d\'aujourd\'hui : la solution en tient compte.';
};
V.reel = () => {
  const R = S.real || {}, d = R.data || {}, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [];
  const org = String(d.organisme || '?'), col = ORGC[[...org].reduce((a, c) => a + c.charCodeAt(0), 0) % ORGC.length];
  const urg = { haute: ['red', 'circle-alert'], moyenne: ['amber', 'clock-3'], basse: ['green', 'check'] }[d.urgence];
  const sens = d.sens === 'payer' ? ui(5) : d.sens === 'recevoir' ? ui(6) : ui(7);
  const first = R.data && !R.seen; if (R.data) R.seen = true;
  const locked = !(R.dossier && R.dossier.sol), pg = S.real && S.real.pages.length > 1 ? S.real.pages.length : 0;
  const rv = first && d.courrier !== false ? revealHTML(d, L) : '';
  const langs = R.data && !(R.pages || []).length ? '' : `<button class="rl-lang" data-act="langpick" aria-label="Changer de langue : ${esc(L[1])}"><span class="fl">${FLAG[L[0]]}</span>${L[0].toUpperCase()}${I('chevron-down', 14, 'currentColor', 2.4)}</button>`;
  const fact = (cls, icon, label, val) => `<div class="rf ${cls}"><i class="rf-i">${I(icon, 16, 'currentColor', 2.2)}</i><small>${label}</small><b>${esc(String(val))}</b></div>`;
  const more = A(d.a_verifier).length + A(d.references).length, opts = A(d.options);
  const sec = (n, icon, t) => `<h3 class="rl-h"><span class="rl-hn">${I(icon, 15, 'currentColor', 2.4)}</span>${t}</h3>`;
  const body = d.courrier === false ? `<div class="rl-card rl-plain"><p>${esc(String(d.en_clair || ''))}</p></div>` : `
    <div class="rl-hero">
      <div class="rl-from">${v8Tile(catOf([org, d.type, d.titre].join(' '))[2], 44)}<div><b>${esc(org)}</b><span>${esc(String(d.type || ''))}</span></div></div>
      <h1 class="rl-title">${esc(nbsp(d.titre || ''))}</h1>
      <div class="rl-tags">${urg ? `<span class="rl-urg ${urg[0]}"><i></i>${esc(rui('urg')[d.urgence])}</span>` : ''}${R.data ? sayBtnHTML('reel', 'rl-say') : ''}</div>
    </div>
    ${suiteCard(R)}
    ${latePara(d) ? `<div class="rl-risk rl-late"><i>${I('triangle-alert', 16, 'currentColor', 2.4)}</i><div><b>Date déjà passée</b><p>${esc(latePara(d))}</p></div></div>` : ''}
    ${gainCard(d, R)}
    ${shareGainBtn(d)}
    ${d.montant || d.date_limite ? `<div class="rl-facts">${d.montant ? fact(d.sens === 'recevoir' ? 'in' : d.sens === 'payer' ? 'out' : '', 'euro', sens, d.montant) : ''}${d.date_limite ? fact('dl', 'calendar-days', ui(8), d.date_limite) : ''}</div>` : ''}
    ${radarReal(d)}
    <div class="rl-sec rl-read"><div class="kicker">${I('sparkles', 14, 'currentColor', 2.4)}${ui(0)}</div><p>${esc(String(d.en_clair || ''))}</p></div>
    ${d.risque ? `<div class="rl-risk"><i>${I('triangle-alert', 16, 'currentColor', 2.4)}</i><div><b>${ui(1)}</b><p>${esc(String(d.risque))}</p></div></div>` : ''}
    ${opts.length ? `<div class="rl-sec">${sec(0, 'route', ui(2))}<ol class="rl-opts">${opts.map((o, i) => `<li class="rl-opt"><span>${i + 1}</span><div><b>${esc(String(o.titre || ''))}</b>${o.quand ? `<small>${esc(String(o.quand))}</small>` : ''}</div></li>`).join('')}</ol></div>` : ''}
    ${R.data && locked ? `<button class="rl-lock" data-act="regler">
      <span class="lk-win lk-v2" aria-hidden="true"><span class="lk-paper"><span class="lk-to"><small>À l'attention de</small><b>${esc(org)}</b></span><span class="lk-obj"><small>Objet :</small><b>${esc(lkObj(d))}</b></span><span class="lk-hi">Madame, Monsieur,</span><span class="lk-ty"><span>Je fais suite à votre courrier</span></span><i></i><i></i><i></i><u></u></span><span class="lk-glass"></span><span class="lk-pad">${I('lock', 18, '#fff', 2.4)}</span></span>
      <span class="lk-t"><small>${gui('sol')}</small><b>${rui('lockT')}</b>
        <span class="lk-list">${rui('lk').map(x => `<span>${I('check', 13, 'currentColor', 3)}${x}</span>`).join('')}</span>
        <em>${I(freeDemo(R) ? 'sparkles' : 'lock', 13, 'currentColor', 2.4)}${freeDemo(R) ? gui('demoFree') : rui('price2')}</em></span>
    </button>` : ''}
    ${keepCard(R)}
    ${more ? `<details class="rl-more"><summary><span>${[A(d.a_verifier).length ? ui(3) : '', A(d.references).length ? ui(4) : ''].filter(Boolean).join(' · ')}</span><em>${more}</em>${I('chevron-down', 16, 'currentColor', 2.4)}</summary><div class="rl-more-in">
      ${A(d.a_verifier).length ? `<ul class="rl-chk">${A(d.a_verifier).map(x => `<li>${I('file-search', 15, 'currentColor', 2.2)}<span>${esc(String(x))}</span></li>`).join('')}</ul>` : ''}
      ${A(d.references).length ? `<div class="rl-refs">${A(d.references).map(r => `<div><span>${esc(String(r.nom || ''))}</span><b>${esc(String(r.valeur || ''))}</b></div>`).join('')}</div>` : ''}
    </div></details>` : ''}
    ${d.confiance_note ? `<p class="rl-conf">${I('info', 14, 'currentColor', 2.2)}${esc(String(d.confiance_note))}</p>` : ''}`;
  return `
<section class="screen light rl-screen v8 ${first ? 'rl-in' : ''} ${rv ? 'rl-rv' : ''}">
  ${hdr(R.bench ? esc(R.bench) : esc(rui('title')), true, langs)}
  <div class="scroll pad">
    <div class="rl-body" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"><div class="rl-meta">${I('badge-check', 14, 'currentColor', 2.4)}${S.real && S.real.demo ? 'Exemple fictif' : rui('real')}${pg ? ` · ${pg} ${rui('pages')}` : ''}</div>${body}</div>
    <p class="rl-legal">Information générale produite par une IA, pas un conseil juridique. Vérifie les chiffres sur ton courrier. C-Plié ne garde pas ta photo sur ses serveurs.</p>
  </div>
  <div class="dock" dir="${L[3] ? 'rtl' : 'ltr'}">${d.courrier === false || !R.data ? `<button class="btn" data-go="scan">${I('camera', 20, '#fff')}${ui(9)}</button>` : !locked ? `<button class="btn ds-go" data-act="regler">${I('sparkles', 20, '#fff')}${dui(8)}${I('arrow-right', 18, '#fff', 2.4)}</button>` : `<button class="btn ds-go rl-cta" data-act="regler"><span class="rc-t"><b>${freeDemo(R) ? gui('ctaDemo') : gui('cta')}</b><small>${freeDemo(R) ? I('sparkles', 13, 'currentColor', 2.4) + gui('demoFree') : I('lock', 13, 'currentColor', 2.4) + gui('priceU')}</small></span><i class="rc-go">${I('arrow-right', 18, 'currentColor', 2.6)}</i></button>`}</div>
  ${rv}
</section>`;
};
const LECT = ['Je repère les montants et les dates…', 'Je cherche ce qui cloche…', 'Je compare avec les règles…', 'Je prépare tes options…', 'Encore un instant, je relis tout…'];
V.lecture = () => {
  const P = S.real ? S.real.pages : [], L = langOf(S.real && S.real.lang), lg = `dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"`;
  return `
<section class="screen dark an-screen rx-screen v8">
  <div class="rx-top">
    <button class="iconbtn rx-x" data-act="realstop" aria-label="${gui('cancel')}">${I('x', 19, '#fff', 2.2)}</button>
    <div class="an-prog" aria-hidden="true"><i></i></div>
    <b class="an-pct">0 %</b>
  </div>
  <div class="an-head" ${lg}>
    <div class="an-steps rx-eye">${[...gui('steps'), ''].map((t, i) => `<span class="as ${i ? '' : 'on'}" data-s="${i}"><em>${i < AN_STEPS.length ? `${i + 1}/${AN_STEPS.length}` : I('check', 11, 'currentColor', 3.2)}</em><span>${t}</span></span>`).join('')}</div>
    <h1 class="an-status" aria-live="polite">${gui('frame')}</h1>
  </div>
  <div class="rx-stage" dir="ltr">
    <div class="rx-amb"></div>
    ${P[0] ? `<img class="rx-photo" src="${P[0].url}" alt="${esc(gui('page')(1))}">` : ''}
    <svg class="rx-quad" aria-hidden="true"><path class="rx-dim" fill-rule="evenodd"></path><path class="rx-qpath"></path><path class="rx-kpath"></path></svg>
    <div class="rx-cam"><div class="rx-page">${P.map((p, i) => `<div class="rx-pg ${i ? '' : 'on'}" data-pg="${i}"><canvas class="rx-cv" role="img" aria-label="${esc(gui('page')(i + 1))}"></canvas><div class="rx-marks"></div></div>`).join('')}<i class="rx-beam"></i><i class="rx-gl"></i></div></div>
    <div class="rx-seal">${I('check', 28, '#fff', 3.2)}</div>
    ${P.length > 1 ? `<span class="rx-pgn" data-lpg>1 / ${P.length}</span>` : ''}
  </div>
  <div class="rx-foot"><div class="an-live" ${lg} aria-live="polite"></div><p class="rx-priv" ${lg}>${I('shield-check', 13, 'currentColor', 2.4)}<span>${S.real && S.real.demo ? gui('privDemo') : gui('priv')(P.length > 1, SAMPLE_IMG)}</span></p></div>
</section>`;
};
/* ---- Géométrie du scanner : homographie (4 coins → 4 coins), projection d'un point, matrice CSS ---- */
function rxH(s, d) {
  const A = [], b = [];
  for (let i = 0; i < 4; i++) { const [x, y] = s[i], [u, v] = d[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); }
  for (let c = 0; c < 8; c++) {
    let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    const k = A[c][c] || 1e-12;
    for (let r = 0; r < 8; r++) if (r !== c && A[r][c]) { const f = A[r][c] / k; for (let j = c; j < 8; j++) A[r][j] -= f * A[c][j]; b[r] -= f * b[c]; }
  }
  return [...b.map((v, i) => v / (A[i][i] || 1e-12)), 1];
}
const rxP = (h, x, y) => { const w = h[6] * x + h[7] * y + h[8]; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
const rxM3 = h => `matrix3d(${[h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, h[8]].map(v => +v.toPrecision(9)).join(',')})`;
const rxEase = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rxBack = t => { const c = 1.25; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
/* Trouve la feuille dans la photo : la plus grande zone claire, ses 4 coins (en px de la photo). null si on ne la trouve pas */
function rxQuad(src, iw, ih) {
  try {
    const W = 200, H = Math.max(8, Math.round(W * ih / iw)), N = W * H, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, L = new Uint8Array(N), hist = new Uint32Array(256);
    for (let i = 0; i < N; i++) { const v = (px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11) | 0; L[i] = v; hist[v]++; }
    let sum = 0, sB = 0, wB = 0, best = 0, th = 128; for (let i = 0; i < 256; i++) sum += i * hist[i];
    for (let t = 0; t < 256; t++) { wB += hist[t]; if (!wB) continue; const wF = N - wB; if (!wF) break; sB += t * hist[t]; const v = wB * wF * (sB / wB - (sum - sB) / wF) ** 2; if (v > best) { best = v; th = t; } }
    const lab = new Int32Array(N), q = new Int32Array(N); let bestN = 0, bestL = 0, cur = 0;
    for (let s0 = 0; s0 < N; s0++) {
      if (L[s0] <= th || lab[s0]) continue;
      cur++; let h = 0, t = 0; q[t++] = s0; lab[s0] = cur;
      while (h < t) { const p = q[h++], x = p % W; for (const n of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W]) if (n >= 0 && n < N && !lab[n] && L[n] > th) { lab[n] = cur; q[t++] = n; } }
      if (t > bestN) { bestN = t; bestL = cur; }
    }
    if (bestN < N * .15) return null;
    const E = [[0, 0, 1e9], [0, 0, -1e9], [0, 0, -1e9], [0, 0, 1e9]]; // HG : min x+y · HD : max x−y · BD : max x+y · BG : min x−y
    for (let p = 0; p < N; p++) if (lab[p] === bestL) { const x = p % W, y = (p / W) | 0, a = x + y, b = x - y; if (a < E[0][2]) E[0] = [x, y, a]; if (b > E[1][2]) E[1] = [x, y, b]; if (a > E[2][2]) E[2] = [x, y, a]; if (b < E[3][2]) E[3] = [x, y, b]; }
    const Q = E.map(([x, y]) => [(x + .5) / W * iw, (y + .5) / H * ih]);
    const area = Math.abs(Q.reduce((s, [x, y], i) => { const [x2, y2] = Q[(i + 1) % 4]; return s + x * y2 - x2 * y; }, 0)) / 2 / (iw * ih);
    if (area < .2) return null;
    if (area > .9) return [[0, 0], [iw, 0], [iw, ih], [0, ih]];
    for (let i = 0; i < 4; i++) { // forme plausible : convexe, angles entre 60° et 120°
      const [a, b, c2] = [Q[(i + 3) % 4], Q[i], Q[(i + 1) % 4]], u = [a[0] - b[0], a[1] - b[1]], v = [c2[0] - b[0], c2[1] - b[1]];
      const cos = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1), cr = u[0] * v[1] - u[1] * v[0];
      if (Math.abs(cos) > .5 || cr > 0) return null;
    }
    const cx = Q.reduce((s, p) => s + p[0], 0) / 4, cy = Q.reduce((s, p) => s + p[1], 0) / 4; // un poil vers l'intérieur : pas de bord de table
    return Q.map(([x, y]) => [x + (cx - x) * .012, y + (cy - y) * .012]);
  } catch (e) { return null; }
}
/* Redresse la feuille : copie la photo dans une page droite (pixel par pixel, par petits paquets pour ne pas figer l'animation) */
async function rxWarp(img, Q, cv, alive) {
  const iw = img.naturalWidth, ih = img.naturalHeight, ds = Math.min(1, 2200 / Math.max(iw, ih)), SW = Math.round(iw * ds), SH = Math.round(ih * ds);
  const sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sg = sc.getContext('2d', { willReadFrequently: true }); sg.imageSmoothingQuality = 'high'; sg.drawImage(img, 0, 0, SW, SH);
  const src = new Uint32Array(sg.getImageData(0, 0, SW, SH).data.buffer), q = Q.map(([x, y]) => [x * ds, y * ds]);
  const wq = (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) + Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1])) / 2, hq = (Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) + Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) / 2;
  let a = hq / Math.max(1, wq); if (Math.abs(a - 1.414) < .14) a = 1.414; a = Math.max(.6, Math.min(1.8, a));
  const PW = Math.round(Math.min(1400, Math.max(500, wq * 1.04))), PH = Math.round(PW * a);
  cv.width = PW; cv.height = PH;
  const g = cv.getContext('2d'), out = g.createImageData(PW, PH), o = new Uint32Array(out.data.buffer), h = rxH([[0, 0], [PW, 0], [PW, PH], [0, PH]], q);
  for (let y0 = 0; y0 < PH; y0 += 90) {
    for (let y = y0; y < Math.min(PH, y0 + 90); y++) {
      let X = h[1] * (y + .5) + h[2] + h[0] * .5, Y = h[4] * (y + .5) + h[5] + h[3] * .5, Wd = h[7] * (y + .5) + h[8] + h[6] * .5;
      for (let x = 0, k = y * PW; x < PW; x++, k++, X += h[0], Y += h[3], Wd += h[6]) {
        const sx = X / Wd - .5, sy = Y / Wd - .5, ix = sx | 0, iy = sy | 0;
        if (ix < 0 || iy < 0 || ix >= SW - 1 || iy >= SH - 1) { o[k] = 0xFFF4F6F7; continue; }
        const fx = sx - ix, fy = sy - iy, i0 = iy * SW + ix, p00 = src[i0], p10 = src[i0 + 1], p01 = src[i0 + SW], p11 = src[i0 + SW + 1];
        const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
        const r = (p00 & 255) * w00 + (p10 & 255) * w10 + (p01 & 255) * w01 + (p11 & 255) * w11;
        const gg = (p00 >> 8 & 255) * w00 + (p10 >> 8 & 255) * w10 + (p01 >> 8 & 255) * w01 + (p11 >> 8 & 255) * w11;
        const b = (p00 >> 16 & 255) * w00 + (p10 >> 16 & 255) * w10 + (p01 >> 16 & 255) * w01 + (p11 >> 16 & 255) * w11;
        o[k] = 0xFF000000 | (b << 16) | (gg << 8) | r;
      }
    }
    await new Promise(ok => setTimeout(ok, 0)); if (!alive()) return null;
  }
  g.putImageData(out, 0, 0);
  return a;
}
/* Repère les lignes de texte de la page redressée (bandes d'encre) et, dans chaque ligne, les blocs séparés par un grand blanc (colonnes) */
function textBands(cv) {
  try {
    const W = 420, H = Math.max(8, Math.round(W * cv.height / cv.width)), c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), I2 = new Float64Array((W + 1) * (H + 1));
    for (let i = 0; i < W * H; i++) L[i] = px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11;
    for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += L[y * W + x]; I2[(y + 1) * (W + 1) + x + 1] = I2[y * (W + 1) + x + 1] + s; } }
    const r = 10, mx = Math.round(W * .02), my = Math.round(H * .01), ink = new Uint8Array(W * H), rows = new Uint16Array(H);
    for (let y = my; y < H - my; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
      for (let x = mx; x < W - mx; x++) {
        const a = Math.max(0, x - r), b = Math.min(W, x + r + 1), M = (I2[y1 * (W + 1) + b] - I2[y0 * (W + 1) + b] - I2[y1 * (W + 1) + a] + I2[y0 * (W + 1) + a]) / ((b - a) * (y1 - y0));
        if (M > 105 && L[y * W + x] < M - 24) { ink[y * W + x] = 1; rows[y]++; }
      }
    }
    const on = y => rows[y] >= Math.max(2, W * .006), out = [];
    for (let y = 0, s = -1, gap = 0; y <= H; y++) {
      if (y < H && on(y)) { if (s < 0) s = y; gap = 0; continue; }
      if (s >= 0 && y < H && gap < 1 && on(y + 1)) { gap++; continue; }
      if (s >= 0) { const e = y - 1 - gap; if (e - s + 1 >= 3 && e - s + 1 <= H * .05) out.push([s, e]); s = -1; gap = 0; }
    }
    const gapMax = Math.round(W * .024);
    return out.map(([y0, y1]) => {
      const col = new Uint8Array(W); for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) if (ink[y * W + x]) col[x] = 1;
      const segs = []; let a = -1, last = -99;
      for (let x = 0; x < W; x++) if (col[x]) { if (a < 0) a = x; else if (x - last > gapMax) { segs.push([a, last]); a = x; } last = x; }
      a >= 0 && segs.push([a, last]);
      const sg = segs.filter(([p, q]) => q - p >= W * .006).map(([p, q]) => ({ l: p / W * 100, w: (q - p + 1) / W * 100 }));
      if (!sg.length) return null;
      const l = sg[0].l, rr = sg[sg.length - 1].l + sg[sg.length - 1].w;
      return { t: y0 / H * 100, h: (y1 - y0 + 1) / H * 100, l, w: rr - l, s: sg };
    }).filter(Boolean);
  } catch (e) { return []; }
}
/* Lecture exacte (vrais courriers) : la page redressée est découpée en morceaux de lignes, numérotés sur une planche ;
   le serveur fait recopier chaque morceau, et le surligneur se pose sur les mots exacts au lieu d'une position estimée. */
function textBlocks(cv) {
  const W = 1000, H = Math.round(W * cv.height / cv.width), c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), S1 = new Float64Array((W + 1) * (H + 1));
  for (let i = 0; i < W * H; i++) L[i] = px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += L[y * W + x]; S1[(y + 1) * (W + 1) + x + 1] = S1[y * (W + 1) + x + 1] + s; } }
  const r = 20, ink = new Uint8Array(W * H), m = 10;
  for (let y = m; y < H - m; y++) { const y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
    for (let x = m; x < W - m; x++) { const a = Math.max(0, x - r), b = Math.min(W, x + r + 1), M = (S1[y1 * (W + 1) + b] - S1[y0 * (W + 1) + b] - S1[y1 * (W + 1) + a] + S1[y0 * (W + 1) + a]) / ((b - a) * (y1 - y0)); if (L[y * W + x] < M * .86 - 4) ink[y * W + x] = 1; } }
  // les traits (cadres, tableaux) ne sont pas du texte
  for (let x = 0; x < W; x++) for (let y = 0, s = 0; y <= H; y++) { if (y < H && ink[y * W + x]) { s++; continue; } if (s > 60) for (let k = y - s; k < y; k++) ink[k * W + x] = 0; s = 0; }
  for (let y = 0; y < H; y++) for (let x = 0, s = 0; x <= W; x++) { if (x < W && ink[y * W + x]) { s++; continue; } if (s > 60) for (let k = x - s; k < x; k++) ink[y * W + k] = 0; s = 0; }
  const sm = new Uint8Array(W * H), G = 15; // on relie les lettres et les mots d'une même ligne
  for (let y = 0; y < H; y++) for (let x = 0, last = -99; x < W; x++) if (ink[y * W + x]) { if (x - last <= G) for (let k = last; k < x; k++) sm[y * W + k] = 1; sm[y * W + x] = 1; last = x; }
  const lab = new Int32Array(W * H), q = new Int32Array(W * H); let n = 0; const B = [];
  for (let s0 = 0; s0 < W * H; s0++) { if (!sm[s0] || lab[s0]) continue; n++; let h = 0, t = 0, l = W, rr = 0, tp = H, bt = 0, cnt = 0; q[t++] = s0; lab[s0] = n;
    while (h < t) { const p = q[h++], x = p % W, y = (p / W) | 0; if (x < l) l = x; if (x > rr) rr = x; if (y < tp) tp = y; if (y > bt) bt = y; if (ink[p]) cnt++;
      if (x > 0 && sm[p - 1] && !lab[p - 1]) { lab[p - 1] = n; q[t++] = p - 1; } if (x < W - 1 && sm[p + 1] && !lab[p + 1]) { lab[p + 1] = n; q[t++] = p + 1; }
      if (y > 0 && sm[p - W] && !lab[p - W]) { lab[p - W] = n; q[t++] = p - W; } if (y < H - 1 && sm[p + W] && !lab[p + W]) { lab[p + W] = n; q[t++] = p + W; } }
    B.push({ l, r: rr + 1, t: tp, b: bt + 1, n: cnt }); }
  B.sort((a, b) => (b.r - b.l) * (b.b - b.t) - (a.r - a.l) * (a.b - a.t)); // accents, points et bouts de mots : rattachés à leur ligne
  const O = []; for (const b of B) { const o = O.find(o => { const v = Math.min(o.b, b.b) - Math.max(o.t, b.t), hh = Math.min(o.b - o.t, b.b - b.t), dx = Math.max(o.l, b.l) - Math.min(o.r, b.r), H1 = Math.max(o.b, b.b) - Math.min(o.t, b.t); return (v > hh * .5 && dx <= Math.max(G, .55 * Math.max(o.b - o.t, b.b - b.t)) && H1 < (o.b - o.t) * 1.5) || (b.b - b.t < 7 && dx < 0 && v > -5); });
    if (o) { o.l = Math.min(o.l, b.l); o.r = Math.max(o.r, b.r); o.t = Math.min(o.t, b.t); o.b = Math.max(o.b, b.b); o.n += b.n; } else O.push({ ...b }); }
  const K = O.filter(b => { const w = b.r - b.l, h = b.b - b.t; return h >= 6 && h < H * .06 && w >= 10 && b.n > 14 && w > h * .7; }).sort((a, b) => a.t - b.t || a.l - b.l).slice(0, 150);
  K.forEach(b => { b.col = new Uint16Array(b.r - b.l); for (let y = b.t; y < b.b; y++) for (let x = b.l; x < b.r; x++) if (ink[y * W + x]) b.col[x - b.l]++; });
  return { W, H, K, ink };
}
function blockSheets(cv, T) { // la planche : morceaux rangés les uns après les autres, avec leur numéro
  const k = cv.width / T.W, W = 1240, out = []; let c, g, x, y, rh, open = false;
  const start = () => { c = document.createElement('canvas'); c.width = W; c.height = 1240; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, c.height); x = 8; y = 8; rh = 0; open = true; };
  const end = () => { if (!open) return; const d = document.createElement('canvas'); d.width = W; d.height = Math.min(c.height, y + rh + 8); d.getContext('2d').drawImage(c, 0, 0); out.push(d.toDataURL('image/jpeg', .82).split(',')[1]); open = false; };
  T.K.forEach((b, i) => { const p = 4, sw = b.r - b.l + p * 2, sh = b.b - b.t + p * 2, z = Math.min(1.35, (W - 70) / sw, 60 / sh), w = sw * z, h = sh * z;
    if (!open) start(); if (x > 8 && x + 46 + w > W - 8) { x = 8; y += rh + 8; rh = 0; } if (y + h > 1230) { end(); start(); }
    g.fillStyle = '#D4002A'; g.font = 'bold 17px Arial'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillText(i + 1, x + 36, y + h / 2);
    g.drawImage(cv, (b.l - p) * k, (b.t - p) * k, sw * k, sh * k, x + 44, y, w, h); x += 44 + w + 26; rh = Math.max(rh, h); });
  end(); return out.slice(0, 4);
}
async function rxLines(cv, signal) { // → morceaux avec leur texte ; [] si la lecture échoue (on garde alors la position estimée)
  try { const T = textBlocks(cv); if (!T.K.length) return null;
    const r = await fetch(ENGINE_URL + '/lignes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ images: blockSheets(cv, T) }), signal }); if (!r.ok) return null;
    String((await r.json()).t || '').split('\n').forEach(l => { const m = l.match(/^\s*(\d+)\s*\|\s*(.+?)\s*$/), b = m && T.K[m[1] - 1]; if (b) b.txt = m[2]; });
    return T; } catch (e) { return null; }
}
const lnKey = s => { const k = [], at = []; [...String(s)].forEach((ch, i) => { for (const c of ch.normalize('NFD').toLowerCase()) if (/[a-z0-9]/.test(c)) { k.push(c); at.push(i); } }); return { s: k.join(''), at }; };
function lnBox(T, b, i0, i1) { const eu = [...b.txt].slice(i1 + 1).join('').match(/^\s?[€%]/); if (eu) i1 += eu[0].length; // les lettres i0…i1 du morceau → rectangle : on compte les mots, sinon on répartit selon la largeur des lettres
  const ch = [...b.txt], w = b.r - b.l, words = []; ch.forEach((c, i) => { if (/\s/.test(c)) return; const q = words[words.length - 1]; if (q && q[1] === i - 1) q[1] = i; else words.push([i, i]); });
  const gaps = []; for (let x = 0, s = -1; x <= w; x++) { if (x < w && !b.col[x]) { if (s < 0) s = x; } else if (s >= 0) { gaps.push([s, x]); s = -1; } }
  const wd = c => /[ilIj.,:;'’|!]/.test(c) ? .5 : /\s/.test(c) ? .55 : /[mwMW€%]/.test(c) ? 1.55 : /[A-Z]/.test(c) ? 1.3 : 1, cum = [0]; ch.forEach(c => cum.push(cum[cum.length - 1] + wd(c))); const tot = cum[ch.length] || 1;
  let l = cum[i0] / tot * w, r = cum[i1 + 1] / tot * w; const a = words.findIndex(q => q[1] >= i0), z = words.findIndex(q => q[1] >= i1), big = gaps.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, words.length - 1).sort((p, q) => p[0] - q[0]);
  if (big.length === words.length - 1 && a >= 0 && z >= 0) { // le découpage en mots doit rester proche des proportions, sinon on ne s'y fie pas
    const L = a ? big[a - 1][1] : 0, R = z < words.length - 1 ? big[z][0] : w, tol = w * .06 + 14, el = cum[words[a][0]] / tot * w, er = cum[words[z][1] + 1] / tot * w;
    if (Math.abs(L - el) < tol && Math.abs(R - er) < tol && R > L) { l = L; r = R; } }
  l = Math.round(l + b.l); r = Math.round(r + b.l); let t = b.b, bt = b.t; for (let y = b.t; y < b.b; y++) for (let x = l; x < r; x++) if (T.ink[y * T.W + x]) { if (y < t) t = y; if (y > bt) bt = y; }
  if (bt <= t) { t = b.t; bt = b.b; } const P = (v, n) => v / n * 100;
  return { l: P(l, T.W), w: P(r - l, T.W), t: P(t, T.H), h: P(bt + 1 - t, T.H), band: { l: P(b.l, T.W), w: P(w, T.W) }, exact: 1 };
}
const dateForms = (v, due) => { const o = []; if (due) { const [y, m, d] = due.split('-').map(Number), M = new Date(y, m - 1, d).toLocaleDateString('fr-FR', { month: 'long' }), p = n => String(n).padStart(2, '0'); [`${d} ${M} ${y}`, `${p(d)}/${p(m)}/${y}`, `${d}er ${M} ${y}`, `${p(d)}/${p(m)}/${String(y).slice(2)}`].forEach(x => o.push(x)); } return o; };
function lnFind(T, needles, near) { // cherche les mots exacts ; plusieurs fois la même chose : on prend l'endroit le plus proche de la position estimée
  const B = T.K.filter(b => b.txt).map(b => ({ b, k: b.k || (b.k = lnKey(b.txt)) })), far = b => near ? Math.hypot((b.l + b.r) / 2 / T.W * 100 - near[0], ((b.t + b.b) / 2 / T.H * 100 - near[1]) * 2) : b.t / T.H;
  for (const nd of needles) { const n = lnKey(nd).s; if (n.length < 2) continue; const hit = [];
    B.forEach(({ b, k }) => { for (let i = k.s.indexOf(n); i >= 0; i = k.s.indexOf(n, i + 1)) { if (/\d/.test(n[0]) && /\d/.test(k.s[i - 1] || '') && k.at[i] - k.at[i - 1] === 1) continue; if (/\d/.test(n[n.length - 1]) && /\d/.test(k.s[i + n.length] || '') && k.at[i + n.length] - k.at[i + n.length - 1] === 1) continue; hit.push([far(b), b, k.at[i], k.at[i + n.length - 1]]); } });
    if (hit.length) { const h = hit.sort((p, q) => p[0] - q[0])[0]; return lnBox(T, h[1], h[2], h[3]); }
    if (n.length < 8) continue; // coupé sur deux lignes ou une lettre mal lue : le plus long passage commun
    let best = null; B.forEach(({ b, k }) => { for (let i = 0; i < n.length; i++) for (let j = k.s.indexOf(n.slice(i, i + 5)); j >= 0; j = k.s.indexOf(n.slice(i, i + 5), j + 1)) { let e = 5; while (i + e < n.length && j + e < k.s.length && n[i + e] === k.s[j + e]) e++; const sc = e - far(b) * .02; if (!best || sc > best[0]) best = [sc, b, k.at[j], k.at[j + e - 1], e]; } });
    if (best && best[4] >= Math.min(12, n.length * .5)) return lnBox(T, best[1], best[2], best[3]); }
  return null;
}
/* Prépare une page : coins de la feuille (donnés pour l'exemple, sinon détectés), page redressée, lignes de texte */
function rxPage(sc, i, alive) {
  const X = sc._rx; if (X.P[i]) return X.P[i];
  const pg = S.real && S.real.pages[i], cv = sc.querySelector(`.rx-pg[data-pg="${i}"] .rx-cv`);
  return X.P[i] = (async () => {
    if (!pg || !cv) return null;
    const img = new Image(); img.src = pg.url; try { await img.decode(); } catch (e) { return null; }
    const iw = img.naturalWidth, ih = img.naturalHeight;
    let Q = Array.isArray(pg.quad) && pg.quad.length === 4 ? pg.quad.map(([x, y]) => [x / 100 * iw, y / 100 * ih]) : rxQuad(img, iw, ih);
    if (!Q) Q = [[0, 0], [iw, 0], [iw, ih], [0, ih]];
    const a = await rxWarp(img, Q, cv, alive); if (a == null) return null;
    const toPage = rxH(Q.map(([x, y]) => [x / iw * 100, y / ih * 100]), [[0, 0], [100, 0], [100, 100], [0, 100]]);
    const R = S.real, lines = R && !R.demo && !R.bench ? rxLines(cv, R.ctl && R.ctl.signal) : null; // lecture exacte, en fond
    return { Q, iw, ih, a, cv, bands: textBands(cv), toPage, lines };
  })();
}
/* Place la feuille (et la photo d'origine) dans la scène ; renvoie les coins de la feuille à l'écran */
function rxLay(sc, p) {
  const X = sc._rx, stg = sc.querySelector('.rx-stage'), SW = stg.clientWidth, SH = stg.clientHeight, ph0 = sc.querySelector('.rx-photo');
  const pw = Math.max(150, Math.min(SW - 56, (SH - 44) / p.a)), phh = pw * p.a, fx = (SW - pw) / 2, fy = Math.max(8, (SH - phh) / 2);
  const ps = Math.min((SW - 20) / p.iw, (SH - 16) / p.ih), ox = (SW - p.iw * ps) / 2, oy = (SH - p.ih * ps) / 2;
  if (ph0) ph0.style.cssText = `left:${ox.toFixed(1)}px;top:${oy.toFixed(1)}px;width:${(p.iw * ps).toFixed(1)}px;height:${(p.ih * ps).toFixed(1)}px`;
  const pe = sc.querySelector('.rx-page'); pe.style.left = fx.toFixed(1) + 'px'; pe.style.top = fy.toFixed(1) + 'px'; pe.style.width = pw.toFixed(1) + 'px'; pe.style.height = phh.toFixed(1) + 'px';
  Object.assign(X, { SW, SH, pw, ph: phh, fx, fy });
  X.rect = [[fx, fy], [fx + pw, fy], [fx + pw, fy + phh], [fx, fy + phh]];
  return p.Q.map(([x, y]) => [ox + x * ps, oy + y * ps]);
}
/* Dessine le cadre : voile autour de la feuille, contour fin, et 4 coins qui suivent EXACTEMENT les bords de la feuille */
function rxFrame(sc, C, dimA) {
  const X = sc._rx, f = n => n.toFixed(1), P = C.map(([x, y]) => `${f(x)},${f(y)}`);
  sc.querySelector('.rx-dim').setAttribute('d', `M0,0H${X.SW}V${X.SH}H0Z M${P.join(' L')}Z`); sc.querySelector('.rx-dim').style.opacity = dimA;
  sc.querySelector('.rx-qpath').setAttribute('d', `M${P.join(' L')}Z`);
  sc.querySelector('.rx-kpath').setAttribute('d', C.map((p, i) => {
    const a = C[(i + 3) % 4], b = C[(i + 1) % 4], la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, k = Math.min(22, la * .16, lb * .16);
    return `M${f(p[0] + (a[0] - p[0]) * k / la)},${f(p[1] + (a[1] - p[1]) * k / la)} L${f(p[0])},${f(p[1])} L${f(p[0] + (b[0] - p[0]) * k / lb)},${f(p[1] + (b[1] - p[1]) * k / lb)}`;
  }).join(' '));
}
/* Anime les 4 coins de A vers B ; chaque image : cadre + feuille déformée pour coller à ces coins */
function rxMorph(sc, A, B, ms, ease, each) {
  const X = sc._rx, pe = sc.querySelector('.rx-page'), loc = [[0, 0], [X.pw, 0], [X.pw, X.ph], [0, X.ph]];
  return new Promise(ok => {
    const t0 = performance.now(), f = now => {
      if (!pe.isConnected) return ok();
      const t = Math.min(1, (now - t0) / ms), e = ease(t), C = A.map((p, i) => [p[0] + (B[i][0] - p[0]) * e, p[1] + (B[i][1] - p[1]) * e]);
      X.C = C; each && each(C, t);
      if (X.flat) pe.style.transform = rxM3(rxH(loc, C.map(([x, y]) => [x - X.fx, y - X.fy])));
      t < 1 ? requestAnimationFrame(f) : ok();
    };
    requestAnimationFrame(f);
  });
}
function lectureAnim() {
  const sc = app.querySelector('.screen:last-child'); if (!sc || !sc.classList.contains('rx-screen') || sc._rx) return;
  const stg = sc.querySelector('.rx-stage'), st = sc.querySelector('.an-status'), bar = sc.querySelector('.an-prog i'), pct = sc.querySelector('.an-pct'), pe = sc.querySelector('.rx-page'), cam = sc.querySelector('.rx-cam');
  const R = S.real, X = sc._rx = { t0: performance.now(), pv: 0, P: [], lines: 0, intro: false, pg: 0 }, alive = () => sc.isConnected && S.screen === 'lecture' && S.real === R;
  const wait = ms => new Promise(ok => timers.push(setTimeout(ok, ms)));
  X.step = k => sc.querySelectorAll('.as').forEach((e, i) => { e.classList.toggle('on', i === k); e.classList.toggle('ok', i < k); });
  X.bar = v => { X.pv = v; bar.style.width = v.toFixed(1) + '%'; const t = Math.round(v) + ' %'; if (pct.textContent !== t) pct.textContent = t; };
  // Progression : 0 → 30 % pendant la mise en place, puis s'approche doucement de 90 % en attendant l'IA (jamais figée, jamais pleine)
  const tick = () => { if (!alive() || X.found) return; const s = (performance.now() - X.t0) / 1000; X.bar(Math.min(30, s * 11.5) + 60 * (1 - Math.exp(-Math.max(0, s - 2.6) / 14))); timers.push(setTimeout(tick, 120)); };
  tick();
  st.textContent = gui('frame'); fitSay(st);
  const red = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (async () => {
    const p = await rxPage(sc, 0, alive); if (!alive()) return;
    if (!p) { X.intro = true; sc.classList.add('flat'); return X.go && X.go(); }
    const Qs = rxLay(sc, p), m = 14, V0 = [[m, m], [X.SW - m, m], [X.SW - m, X.SH - m], [m, X.SH - m]];
    stg.classList.add('in'); rxFrame(sc, V0, 0);
    await wait(red ? 0 : 240); if (!alive()) return;
    // 1. Détection : le viseur se resserre et se pose sur les 4 coins de la feuille
    stg.classList.add('det');
    await rxMorph(sc, V0, Qs, red ? 1 : 540, rxBack, C => rxFrame(sc, C, .62));
    navigator.vibrate && navigator.vibrate(6);
    await wait(red ? 0 : 120); if (!alive()) return;
    // 2. Redressement : la feuille se met à plat, droite, la photo d'origine s'efface
    X.flat = true; pe.style.transform = rxM3(rxH([[0, 0], [X.pw, 0], [X.pw, X.ph], [0, X.ph]], Qs.map(([x, y]) => [x - X.fx, y - X.fy]))); stg.classList.add('flat');
    await rxMorph(sc, Qs, X.rect, red ? 1 : 600, rxEase, (C, t) => rxFrame(sc, C, .62 * (1 - t)));
    pe.style.transform = ''; X.flat = false; stg.classList.add('flat2'); if (!alive()) return;
    // 3. Balayage : une seule passe de lumière ; chaque ligne lue s'allume au passage
    const B = p.bands, mk = sc.querySelector('.rx-pg[data-pg="0"] .rx-marks');
    mk.innerHTML = B.map((b, k) => b.s.map(s => `<i class="rx-ln" data-k="${k}" style="top:${(b.t + b.h).toFixed(2)}%;left:${s.l.toFixed(2)}%;width:${s.w.toFixed(2)}%"></i>`).join('')).join('');
    const SWP = red ? 300 : 860; pe.classList.add('swp'); pe.style.setProperty('--swp', SWP + 'ms');
    B.forEach((b, k) => timers.push(setTimeout(() => { if (!alive()) return; mk.querySelectorAll(`.rx-ln[data-k="${k}"]`).forEach(e => e.classList.add('rd')); X.lines++; if (!X.found && !X.liveT) rxSay(st, gui('lines')(X.lines)); }, (b.t + b.h / 2) / 100 * SWP)));
    await wait(SWP + 80); if (!alive()) return;
    X.step(1); X.intro = true; stg.classList.add('rd');
    for (let i = 1; i < (S.real.pages || []).length; i++) rxPage(sc, i, alive); // autres pages : préparées en fond
    if (X.go) return X.go();
    // 4. L'IA n'a pas encore répondu : la caméra parcourt la feuille, lentement, et les phrases avancent sans jamais boucler
    if (!X.liveT) rxSay(st, gui('lect')[0]);
    let n = 0; const tour = () => {
      if (!alive() || X.go) return;
      const LT = gui('lect'), k = n++; if (k && k < LT.length && !X.liveT) rxSay(st, LT[k]);
      const npg = S.real.pages.length; if (npg > 1 && k % 2 === 1) rxShow(sc, (X.pg + 1) % npg);
      const y = [.28, .62, .45, .8][k % 4]; cam.classList.add('drift');
      cam.style.transform = `translate3d(${(X.SW / 2 - 1.14 * (X.fx + X.pw / 2)).toFixed(1)}px,${(X.SH / 2 - 1.14 * (X.fy + X.ph * y)).toFixed(1)}px,0) scale(1.14)`;
      timers.push(setTimeout(tour, 3400));
    };
    tour();
  })();
}
/* Affiche la page i (documents de plusieurs pages) */
function rxShow(sc, i) {
  const X = sc._rx; if (X.pg === i) return; X.pg = i;
  sc.querySelectorAll('.rx-pg').forEach(e => e.classList.toggle('on', +e.dataset.pg === i));
  const lp = sc.querySelector('[data-lpg]'); if (lp) lp.textContent = `${i + 1} / ${sc.querySelectorAll('.rx-pg').length}`;
}
/* Change la phrase d'état ; petite transition seulement quand la phrase change (pas pour le compteur de lignes) */
function rxSay(st, t) { if (!st || st.textContent === t) return; st.classList.remove('lv2', 'typing'); const k = s => s.replace(/\d+/g, ''); const sw = k(st.textContent) !== k(t); st.textContent = t; fitSay(st); if (sw) { st.classList.remove('sw'); void st.offsetWidth; st.classList.add('sw'); } }
const ZCOL = { organisme: 'v', montant: 'r', date: 'y', reference: 'b', danger: 'r' };
/* Textes trouvés par l'IA, mis en forme pour l'étiquette : MAJUSCULES adoucies, partie principale + précision */
function rxNice(v) {
  v = String(v || '').replace(/\s+/g, ' ').trim(); if (!v) return ['', ''];
  const SMALL = /^(de|du|des|la|le|les|et|à|au|aux|en|sur|pour|d|l)$/i;
  const soft = t => { const L = t.replace(/[^\p{L}]/gu, ''); if (L.length < 5 || L !== L.toUpperCase()) return t; return t.split(/(\s+|-|['’])/).map((w, i) => !/\p{L}/u.test(w) ? w : w.length <= 3 && !SMALL.test(w) ? w : i && SMALL.test(w) ? w.toLowerCase() : w.charAt(0) + w.slice(1).toLowerCase()).join(''); };
  const m = v.match(/^(.{4,}?)(?:\s+[—–-]\s+|\s*,\s+|\s*;\s*|\s+(?=\())(.+)$/);
  let a = soft(m ? m[1] : v), b = m ? soft(m[2]) : '';
  a = a.charAt(0).toUpperCase() + a.slice(1);
  return [a, b];
}
/* La ligne exacte à surligner (en % de la page redressée).
   Zone avec cadre (exemple, mesurée) : on la resserre sur l'encre réellement présente.
   Zone approximative (vraie IA, un point x,y) : on s'accroche à la ligne de texte détectée la plus proche, puis au bloc de cette ligne le plus proche de x. */
function rxSnap(p, z, taken) {
  const P = (x, y) => rxP(p.toPage, x, y), B = p.bands || [];
  if (isFinite(+z.w) && isFinite(+z.h) && +z.w > 0) {
    const c = [P(+z.l, +z.t), P(+z.l + +z.w, +z.t), P(+z.l + +z.w, +z.t + +z.h), P(+z.l, +z.t + +z.h)];
    let l = Math.min(...c.map(v => v[0])), r = Math.max(...c.map(v => v[0])), t = Math.min(...c.map(v => v[1])), b = Math.max(...c.map(v => v[1]));
    const hit = B.filter(n => Math.min(b, n.t + n.h) - Math.max(t, n.t) > n.h * .45 && n.s.some(s => s.l < r && s.l + s.w > l));
    if (hit.length) {
      const segs = hit.flatMap(n => n.s.filter(s => s.l < r && s.l + s.w > l));
      t = Math.min(...hit.map(n => n.t)); b = Math.max(...hit.map(n => n.t + n.h));
      l = Math.max(l, Math.min(...segs.map(s => s.l))); r = Math.min(r, Math.max(...segs.map(s => s.l + s.w)));
    }
    return { l, t, w: r - l, h: b - t, band: hit.length === 1 ? hit[0] : null };
  }
  const [x, y] = P(isFinite(+z.x) ? +z.x : 50, +z.y);
  let best = null, sc0 = 5;
  B.forEach((n, i) => { const dy = Math.abs(n.t + n.h / 2 - y), dx = x < n.l ? n.l - x : x > n.l + n.w ? x - n.l - n.w : 0, s = dy + dx * .08 + (taken.has(i) ? 3 : 0); if (s < sc0) { sc0 = s; best = i; } });
  if (best == null) return { l: Math.max(2, x - 16), t: y - 1.3, w: 32, h: 2.6 };
  taken.add(best); const n = B[best];
  let s = n.s.find(s => x >= s.l && x <= s.l + s.w) || n.s.reduce((a, s) => Math.abs(s.l + s.w / 2 - x) < Math.abs(a.l + a.w / 2 - x) ? s : a);
  return { l: s.l, t: n.t, w: s.w, h: n.h, band: n };
}
function lectureDone(R) { // l'IA a répondu : la caméra va d'une trouvaille à l'autre, chaque ligne surlignée pile dessus, puis « C'est plié »
  const sc = app.querySelector('.screen:last-child');
  const go2 = () => { if (S.real !== R || S.screen !== 'lecture') return; if (!R.data) { timers.push(setTimeout(go2, 120)); return; } S.stack = S.stack.filter(x => x !== 'lecture'); S.screen = 'reel'; render(1); };
  if (!sc || !sc.classList.contains('rx-screen') || !sc._rx) return go2();
  const X = sc._rx; if (X.go) return; sc.classList.add('got');
  sc.addEventListener('click', e => { if (!e.target.closest('[data-act]')) go2(); });
  X.go = () => rxFind(sc, R, go2);
  if (X.intro) X.go();
}
async function rxFind(sc, R, go2) {
  const X = sc._rx, d = R.data || R.part || {}, st = sc.querySelector('.an-status'), stg = sc.querySelector('.rx-stage'), cam = sc.querySelector('.rx-cam'), pe = sc.querySelector('.rx-page');
  const alive = () => sc.isConnected && S.screen === 'lecture' && S.real === R, wait = ms => new Promise(ok => timers.push(setTimeout(ok, ms)));
  const L = langOf(R.lang), dir = L[3] ? 'rtl' : 'ltr';
  X.found = true; cam.classList.remove('drift'); stg.classList.add('got');
  const prog = (to, dur) => { const from = X.pv, t0 = performance.now(); const f = t => { if (!alive()) return; const k = Math.min(1, (t - t0) / dur); X.bar(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if (d.courrier === false) { X.step(4); prog(100, 400); rxSay(st, gui('readEnd')); await wait(900); return go2(); }
  const A = v => Array.isArray(v) ? v.filter(Boolean) : [], ref = A(d.references)[0], bad = A(d.a_verifier);
  // Ce qu'on montre : jusqu'à 5 trouvailles, montant d'abord, puis du haut vers le bas de la feuille (la caméra descend, sans aller-retour)
  let di = 0;
  const val = z => z.quoi === 'danger' ? [gui('check'), 'triangle-alert', bad[di++], 'r', 2] : ({
    organisme: [gui('sender'), 'building-2', d.organisme, 'v', 4],
    montant: [d.sens === 'recevoir' ? gui('toGet') : d.sens === 'payer' ? gui('toPay') : gui('amount'), 'euro', d.montant, d.sens === 'recevoir' ? 'g' : 'r', 1],
    date: [gui('deadline'), 'calendar-days', d.date_limite, 'y', 3],
    reference: [ref ? String(ref.nom || gui('ref')) : gui('ref'), 'file-text', ref && ref.valeur, 'b', 5]
  })[z.quoi];
  let items = A(d.zones).filter(z => ZCOL[z.quoi] && isFinite(+z.y)).map(z => { const v = val(z); return v && v[2] && String(v[2]).trim() ? { q: z.quoi, z, lab: v[0], ic: v[1], v: rxNice(v[2]), c: v[3], pri: v[4], pg: Math.max(0, Math.min(sc.querySelectorAll('.rx-pg').length - 1, (+z.page || 1) - 1)) } : null; }).filter(Boolean);
  const seenQ = new Set(); items = items.filter(it => it.q === 'danger' || (!seenQ.has(it.q) && seenQ.add(it.q)));
  items = items.sort((a, b) => a.pri - b.pri).slice(0, 6).sort((a, b) => (a.q === 'montant' ? -1 : b.q === 'montant' ? 1 : a.pg - b.pg || +a.z.y - +b.z.y));
  if (!items.length) items = [['organisme', 'v', 4], ['montant', d.sens === 'recevoir' ? 'g' : 'r', 1], ['date', 'y', 3]].map(([q]) => { const v = val({ quoi: q }); return v[2] ? { q, lab: v[0], ic: v[1], v: rxNice(v[2]), c: v[3], pg: 0 } : null; }).filter(Boolean);
  const taken = new Set(), P = [];
  for (const it of items) { const p = P[it.pg] || (P[it.pg] = await rxPage(sc, it.pg, alive)); if (!alive()) return; 
    const T = p && p.lines && await Promise.race([p.lines, new Promise(ok => setTimeout(() => ok(null), 3000))]); if (!alive()) return;
    if (T && it.z) { const z = it.z, or = String(d.organisme || ''), nd = [z.texte, ...(it.q === 'montant' ? [d.montant] : it.q === 'date' ? dateForms(d.date_limite, parseDue(d.date_limite)) : it.q === 'reference' ? [ref && ref.valeur] : it.q === 'organisme' ? [or.replace(/\s*[(,].*$/, ''), or] : [])].filter(Boolean);
      it.box = lnFind(T, nd, rxP(p.toPage, +z.x || 50, +z.y)); }
    if (!it.box) it.box = p && it.z ? rxSnap(p, it.z, taken) : null; }
  sc.querySelectorAll('.rx-ln').forEach(e => e.classList.add('off'));
  // La caméra : cadre la ligne (et toute sa ligne si elle tient) sans jamais la couper, la pose au tiers haut ; renvoie sa position à l'écran
  const dpr = window.devicePixelRatio || 2;
  const camTo = it => {
    if (!it || !it.box) { cam.style.transform = 'translate3d(0,0,0) scale(1)'; return null; }
    const b = it.box, cw = (P[it.pg] || P[0] || { cv: { width: 1000 } }).cv.width, bw = b.w / 100 * X.pw, bh = b.h / 100 * X.ph;
    const smax = Math.max(1.6, Math.min(2.6, cw / (X.pw * dpr) * 1.9));
    let s = Math.min(smax, X.SW * .86 / Math.max(1, bw), X.SH * .2 / Math.max(1, bh)), cx = b.l + b.w / 2;
    const n = b.band; if (n) { const s2 = Math.min(s, X.SW * .9 / (n.w / 100 * X.pw)); if (s2 >= 1.5) { s = s2; cx = n.l + n.w / 2; } }
    s = Math.max(1.05, s);
    const px = X.fx + cx / 100 * X.pw, py = X.fy + (b.t + b.h / 2) / 100 * X.ph;
    let tx = X.SW / 2 - s * px; const ty = X.SH * .34 - s * py;
    if (s * X.pw > X.SW) tx = Math.min(-s * X.fx + 0, Math.max(X.SW - s * (X.fx + X.pw), tx)); // la feuille remplit la largeur : pas de vide sur le côté
    const bx = tx + s * (X.fx + b.l / 100 * X.pw); if (bx < 8) tx += 8 - bx; const bx2 = tx + s * (X.fx + (b.l + b.w) / 100 * X.pw); if (bx2 > X.SW - 8) tx -= bx2 - (X.SW - 8);
    cam.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
    return { x1: tx + s * (X.fx + b.l / 100 * X.pw), x2: tx + s * (X.fx + (b.l + b.w) / 100 * X.pw), y1: ty + s * (X.fy + b.t / 100 * X.ph), y2: ty + s * (X.fy + (b.t + b.h) / 100 * X.ph) };
  };
  const hl = it => { // le surligneur, posé pile sur la ligne
    if (!it.box) return; const b = it.box, el = document.createElement('i'), py = b.h * .28, px2 = .6;
    el.className = 'rx-hl ' + it.c; el.style.cssText = `left:${(b.l - px2).toFixed(2)}%;top:${(b.t - py).toFixed(2)}%;width:${(b.w + px2 * 2).toFixed(2)}%;height:${(b.h + py * 2).toFixed(2)}%`;
    sc.querySelector(`.rx-pg[data-pg="${it.pg}"] .rx-marks`).appendChild(el); it.el = el;
  };
  const bubble = (it, pos) => { // l'étiquette : sous la ligne (ou au-dessus s'il n'y a pas la place), jamais dessus
    stg.querySelectorAll('.rx-bub').forEach(o => { o.classList.add('out'); setTimeout(() => o.remove(), 260); });
    if (!it) return;
    const el = document.createElement('div'); el.className = `rx-bub ${it.c}`; el.setAttribute('dir', dir);
    el.innerHTML = `<span class="rb-ic">${I(it.ic, 16, 'currentColor', 2.3)}</span><span class="rb-tx"><small>${esc(it.lab)}</small><b>${esc(it.v[0])}</b>${it.v[1] ? `<em>${esc(it.v[1])}</em>` : ''}</span>`;
    stg.appendChild(el);
    const w = el.offsetWidth, h = el.offsetHeight, cx = pos ? (pos.x1 + pos.x2) / 2 : X.SW / 2;
    let y = pos ? pos.y2 + 12 : X.SH * .62, up = false; if (pos && y + h > X.SH - 6) { y = pos.y1 - 12 - h; up = true; }
    const x = Math.max(10, Math.min(X.SW - w - 10, cx - w / 2));
    el.style.left = x.toFixed(0) + 'px'; el.style.top = Math.max(4, y).toFixed(0) + 'px'; el.style.setProperty('--ax', Math.max(18, Math.min(w - 18, cx - x)).toFixed(0) + 'px');
    el.classList.toggle('up', up); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  };
  const HIT = 860, slots = items.filter((it, i) => it.q !== 'danger' || i === items.findIndex(o => o.q === 'danger')).sort((a, b) => a.pri - b.pri).slice(0, 4), box = sc.querySelector('.an-live'); // en bas : une place vide par trouvaille…
  if (box) { box.innerHTML = items.filter(it => slots.includes(it)).map(it => `<div class="lv-r wait" data-n="${items.indexOf(it)}"></div>`).join(''); box.classList.toggle('odd', slots.length % 2 === 1); sc.classList.add('live'); }
  const land = it => { const el = box && box.querySelector(`[data-n="${items.indexOf(it)}"]`); if (!el) return; // …remplie au moment où le surligneur passe
    el.className = 'lv-r in ' + it.c; el.innerHTML = `<i>${I(it.ic, 14, 'currentColor', 2.3)}</i><b dir="auto">${esc(it.q === 'danger' ? (it.z && it.z.texte && it.z.texte.length < 21 ? it.z.texte : gui('check')) : it.q === 'date' ? it.v[0].replace(/^[a-zà-ÿ]{3,8}\.?\s+(?=\d)/i, '') : it.q === 'organisme' ? net(orgCourt(it.v[0]), 15) : it.v[0].length > 18 ? net(it.v[0].split(/,\s/)[0], 18) : it.v[0])}</b>`; };
  prog(91, 400); rxSay(st, d.type ? rxNice(d.type)[0].slice(0, 46) : gui('readOk')); st.classList.add('id');
  await wait(440); if (!alive()) return; st.classList.remove('id');
  for (const it of items) {
    rxSay(st, { organisme: gui('qOrg'), montant: d.sens === 'recevoir' ? gui('qGet') : gui('qPay'), date: gui('qDate'), danger: gui('qBad'), reference: gui('qRef') }[it.q]);
    prog(Math.min(97, X.pv + 6 / items.length * 1), HIT);
    if (it.pg !== X.pg) rxShow(sc, it.pg);
    bubble(null); const pos = camTo(it);
    await wait(340); if (!alive()) return; hl(it);
    await wait(110); if (!alive()) return; bubble(it, pos); land(it); navigator.vibrate && navigator.vibrate(8);
    await wait(HIT - 450); if (!alive()) return;
  }
  // Vue d'ensemble : la feuille entière, toutes les trouvailles visibles, chacune reçoit son sceau
  bubble(null); camTo(null); X.step(2); prog(99, 700); rxSay(st, bad.length ? gui('suspN')(bad.length) : gui('verify'));
  stg.classList.add('vfy');
  const all = items.filter(it => it.el).sort((a, b) => a.box.t - b.box.t);
  all.forEach((it, k) => timers.push(setTimeout(() => { if (!alive()) return; const pin = document.createElement('i'); pin.className = 'rx-pin ' + (it.c === 'r' ? 'w' : 'ok'); pin.style.cssText = `top:${(it.box.t + it.box.h / 2).toFixed(2)}%;left:${Math.min(97, it.box.l + it.box.w + 2.2).toFixed(2)}%`; pin.innerHTML = it.c === 'r' ? '!' : I('check', 9, '#fff', 3.6); it.el.parentNode.appendChild(pin); }, 260 + k * 90)));
  if (sc.querySelectorAll('.rx-pg').length > 1 && all[0] && all[0].pg !== X.pg) rxShow(sc, all[0].pg);
  await wait(760); if (!alive()) return;
  X.step(4); stg.classList.add('fin'); sc.classList.add('fin'); prog(100, 300);
  const last = sc.querySelector('.as[data-s="4"] span'); if (last) last.innerHTML = `${esc(gui('found')(items.length))}<span class="rx-dots">${items.map(it => `<i class="${it.c}"></i>`).join('')}</span>`;
  rxSay(st, gui('plie')); navigator.vibrate && navigator.vibrate([12, 60, 18]);
  await wait(950); go2();
}

/* ---------- Régler ce courrier : questions sur la situation, puis la solution clé en main ---------- */
const DUI = { // petits textes fixes de cet écran, traduits ; le reste vient de l'IA
  fr: ['Régler ce courrier', 'Je ne sais pas', 'Répondre autrement', 'Ce que je te conseille', 'À payer maintenant', 'À faire avant le', 'Ton plan', 'Pièces à joindre', 'Ta lettre est prête', 'Ensuite', 'Attention', 'Copier', 'E-mail', 'Partager', 'Voir la traduction', 'Voir la lettre en français', 'Question', 'Changer ma réponse', 'Je réfléchis à ta situation…', 'Tes réponses', 'Dossier prêt', 'À', 'Objet', 'Conseillé', 'ou'],
  en: ['Sort out this letter', 'I don\'t know', 'Other answer', 'My advice', 'To pay now', 'Act before', 'Your plan', 'Documents to attach', 'Your letter is ready', 'Next', 'Be careful', 'Copy', 'E-mail', 'Share', 'See the translation', 'See the French letter', 'Question', 'Change my answer', 'Thinking about your situation…', 'Your answers', 'Ready to go', 'To', 'Subject', 'Advised', 'or'],
  ar: ['حلّ هذه الرسالة', 'لا أعرف', 'إجابة أخرى', 'نصيحتي لك', 'للدفع الآن', 'قبل تاريخ', 'خطتك', 'الوثائق المرفقة', 'رسالتك جاهزة', 'بعد ذلك', 'انتبه', 'نسخ', 'بريد', 'مشاركة', 'عرض الترجمة', 'عرض الرسالة بالفرنسية', 'سؤال', 'تغيير إجابتي', 'أفكر في وضعك…', 'إجاباتك', 'الملف جاهز', 'إلى', 'الموضوع', 'مُستحسن', 'أو'],
  es: ['Resolver esta carta', 'No lo sé', 'Otra respuesta', 'Lo que te aconsejo', 'A pagar ahora', 'Antes del', 'Tu plan', 'Documentos a adjuntar', 'Tu carta está lista', 'Después', 'Cuidado', 'Copiar', 'E-mail', 'Compartir', 'Ver la traducción', 'Ver la carta en francés', 'Pregunta', 'Cambiar mi respuesta', 'Pienso en tu situación…', 'Tus respuestas', 'Expediente listo', 'Para', 'Asunto', 'Aconsejado', 'o']
};
const dui = i => (DUI[S.real && S.real.lang] || DUI.fr)[i];
const THINK = ['Je relis ton courrier avec tes réponses…', 'Je vérifie les délais et les montants…', 'Je cherche l\'option qui te protège le mieux…', 'Je rédige ta lettre…', 'Je relis tout une dernière fois…'];
const DUK = { // autres textes fixes de cet écran (mensualités, réflexion, lettre, panneaux), traduits
  fr: { perMonth: 'par mois', months: 'mois', last: 'dernière :', total: 'total :', pick: 'Je choisis ce rythme', nb: 'Nombre de mensualités', oops: 'Oups', retry: 'Réessayer', online: 'Message en ligne', reco: 'Lettre recommandée', noPost: 'Adresse postale non indiquée : regarde sur le courrier ou leur site', inbox: 'Dans la messagerie de ton espace en ligne : copie ce message', noMail: 'Pas d\'adresse e-mail sur le courrier : ton e-mail s\'ouvre déjà rempli, il te reste à ajouter l\'adresse (prends-la sur leur site officiel)', copyObj: 'Copier l\'objet', tapEdit: 'Touche le texte pour le modifier si besoin.', noPrinter: 'Pas d\'imprimante ? La Poste peut imprimer et envoyer ta lettre recommandée pour toi : sur laposte.fr, cherche « lettre recommandée en ligne », et colle le texte.', legal: 'Information générale et aide à la rédaction produites par une IA, pas un conseil juridique. Relis la lettre avant de l\'envoyer : c\'est toi qui décides.', ifHave: 'si tu l\'as', print: 'Imprimer', dlPdf: 'Télécharger ma lettre en PDF', copyMsg: 'Copier mon message', sendMail: 'Envoyer mon e-mail', holesT: n => `Il reste ${n} case${n > 1 ? 's' : ''} à remplir`, holesP: 'Sans elles, ta lettre partirait avec des [crochets].', holesGo: 'Je complète', holesAny: 'Continuer quand même', freeP: 'Écris ta réponse avec tes mots.', freePh: 'Ex. : j\'ai déjà payé le 3 mars, par virement', freeSend: 'Envoyer ma réponse', freeEmpty: 'Écris d\'abord ta réponse', think: THINK, asks: 'C-Plié te demande', paper: 'Lettre', mail: 'Message' },
  en: { perMonth: 'a month', months: 'months', last: 'last one:', total: 'total:', pick: 'I choose this pace', nb: 'Number of monthly payments', oops: 'Oops', retry: 'Try again', online: 'Online message', reco: 'Registered letter', noPost: 'No postal address given: check the letter or their website', inbox: 'In the inbox of your online account: copy this message', noMail: 'No e-mail address on the letter: your e-mail opens already filled in, you just add the address (take it from their official website)', copyObj: 'Copy the subject', tapEdit: 'Tap the text to change it if needed.', noPrinter: 'No printer? La Poste can print and send your registered letter for you: on laposte.fr, search for “lettre recommandée en ligne” and paste the text.', legal: 'General information and writing help produced by an AI, not legal advice. Read the letter again before sending it: you decide.', ifHave: 'if you have it', print: 'Print', dlPdf: 'Download my letter (PDF)', copyMsg: 'Copy my message', sendMail: 'Send my e-mail', holesT: n => `${n} box${n > 1 ? 'es' : ''} left to fill in`, holesP: 'Without them, your letter would go out with [brackets].', holesGo: 'Fill them in', holesAny: 'Continue anyway', freeP: 'Write your answer in your own words.', freePh: 'E.g. I already paid on 3 March, by bank transfer', freeSend: 'Send my answer', freeEmpty: 'Write your answer first', think: ['Rereading your letter with your answers…', 'Checking the deadlines and amounts…', 'Finding the option that protects you best…', 'Writing your letter…', 'Checking everything one last time…'], asks: 'C-Plié asks', paper: 'Letter', mail: 'Message' },
  ar: { perMonth: 'في الشهر', months: 'أشهر', last: 'الأخيرة:', total: 'المجموع:', pick: 'أختار هذا الإيقاع', nb: 'عدد الأقساط الشهرية', oops: 'عذرًا', retry: 'أعد المحاولة', online: 'رسالة عبر الإنترنت', reco: 'رسالة مضمونة', noPost: 'العنوان البريدي غير مذكور: انظر في الرسالة أو على موقعهم', inbox: 'في صندوق رسائل حسابك على الإنترنت: انسخ هذه الرسالة', noMail: 'لا يوجد بريد إلكتروني في الرسالة: يُفتح بريدك جاهزًا، ويبقى أن تضيف العنوان (خذه من موقعهم الرسمي)', copyObj: 'نسخ الموضوع', tapEdit: 'المس النص لتعديله إذا لزم الأمر.', noPrinter: 'لا توجد طابعة؟ يمكن لـ La Poste طباعة رسالتك المضمونة وإرسالها عنك: على laposte.fr ابحث عن « lettre recommandée en ligne » والصق النص.', legal: 'معلومات عامة ومساعدة في الكتابة من إنتاج ذكاء اصطناعي، وليست استشارة قانونية. أعد قراءة الرسالة قبل إرسالها: القرار لك.', ifHave: 'إن كانت لديك', print: 'طباعة', dlPdf: 'تحميل رسالتي (PDF)', copyMsg: 'نسخ رسالتي', sendMail: 'إرسال بريدي', holesT: n => `خانات باقية للملء: ${n}`, holesP: 'بدونها ستُرسَل رسالتك وفيها [أقواس].', holesGo: 'أُكمل الخانات', holesAny: 'المتابعة على أي حال', freeP: 'اكتب إجابتك بكلماتك.', freePh: 'مثال: دفعت يوم 3 مارس بتحويل بنكي', freeSend: 'إرسال إجابتي', freeEmpty: 'اكتب إجابتك أولًا', think: ['أعيد قراءة رسالتك مع إجاباتك…', 'أتحقق من المواعيد والمبالغ…', 'أبحث عن الخيار الذي يحميك أكثر…', 'أكتب رسالتك…', 'أراجع كل شيء مرة أخيرة…'], asks: 'C-Plié يسألك', paper: 'رسالة', mail: 'بريد' },
  es: { perMonth: 'al mes', months: 'meses', last: 'la última:', total: 'total:', pick: 'Elijo este ritmo', nb: 'Número de mensualidades', oops: 'Uy', retry: 'Reintentar', online: 'Mensaje en línea', reco: 'Carta certificada', noPost: 'Dirección postal no indicada: mira en la carta o en su web', inbox: 'En la mensajería de tu espacio en línea: copia este mensaje', noMail: 'No hay e-mail en la carta: tu correo se abre ya escrito, solo falta añadir la dirección (búscala en su web oficial)', copyObj: 'Copiar el asunto', tapEdit: 'Toca el texto para cambiarlo si hace falta.', noPrinter: '¿Sin impresora? La Poste puede imprimir y enviar tu carta certificada por ti: en laposte.fr busca «lettre recommandée en ligne» y pega el texto.', legal: 'Información general y ayuda para redactar generadas por una IA, no es asesoramiento jurídico. Relee la carta antes de enviarla: decides tú.', ifHave: 'si la tienes', print: 'Imprimir', dlPdf: 'Descargar mi carta (PDF)', copyMsg: 'Copiar mi mensaje', sendMail: 'Enviar mi e-mail', holesT: n => `Queda${n > 1 ? 'n' : ''} ${n} casilla${n > 1 ? 's' : ''} por rellenar`, holesP: 'Sin ellas, tu carta saldría con [corchetes].', holesGo: 'Las completo', holesAny: 'Seguir de todos modos', freeP: 'Escribe tu respuesta con tus palabras.', freePh: 'Ej.: ya pagué el 3 de marzo, por transferencia', freeSend: 'Enviar mi respuesta', freeEmpty: 'Escribe primero tu respuesta', think: ['Releo tu carta con tus respuestas…', 'Compruebo los plazos y los importes…', 'Busco la opción que mejor te protege…', 'Redacto tu carta…', 'Lo reviso todo una última vez…'], asks: 'C-Plié te pregunta', paper: 'Carta', mail: 'Mensaje' }
};
const duk = k => { const t = DUK[S.real && S.real.lang] || DUK.fr; return t[k] ?? DUK.fr[k]; };
/*I18N*/
const okM = m => { if (!m || typeof m !== 'object') return null; const montant = parseFloat(String(m.montant).replace(/\s/g, '').replace(',', '.')), min = Math.max(2, Math.round(+m.min || 2)), max = Math.min(84, Math.round(+m.max || 0)); return montant > 0 && max >= min ? { montant, min, max, v: Math.min(max, Math.max(min, Math.round(+m.conseil || Math.min(6, max)))) } : null; };
const okQ = q => { if (!q || typeof q !== 'object' || !q.question) return null; const m = okM(q.mensualites), choix = Array.isArray(q.choix) ? q.choix.slice(0, 5).map(String) : []; return choix.length || m ? { question: String(q.question), pourquoi: String(q.pourquoi || ''), choix, mens: m } : null; };
const eur = n => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const mensTxt = (m, k) => { const each = Math.ceil(m.montant / k * 100) / 100, last = Math.round((m.montant - each * (k - 1)) * 100) / 100; return [each, last]; };
function mensHTML(m) {
  const [each, last] = mensTxt(m, m.v), p = ((m.v - m.min) / Math.max(1, m.max - m.min) * 100).toFixed(1);
  return `<div class="ds-mens"><div class="ds-me"><b data-me>${eur(each)}</b><span>${duk('perMonth')}</span></div><div class="ds-mv"><span><b data-mk dir="ltr">${m.v}</b> ${duk('months')}</span><small data-ml>${last !== each ? `${duk('last')} ${eur(last)}` : `${duk('total')} ${eur(m.montant)}`}</small></div>
  <div class="ds-rw"><input type="range" class="ds-range" min="${m.min}" max="${m.max}" step="1" value="${m.v}" data-mens aria-label="${duk('nb')}" style="--p:${p}%"><div class="ds-ticks" aria-hidden="true">${Array.from({ length: Math.min(24, m.max - m.min + 1) }, () => '<i></i>').join('')}</div></div>
  <div class="ds-mr" dir="ltr"><span>${m.min} ${duk('months')}</span><span>${m.max} ${duk('months')}</span></div></div>
  <button class="btn ds-mok" data-act="dmens">${I('check', 19, '#fff', 2.6)}${duk('pick')}</button>`;
}
async function stepJSON(R, signal) {
  if (R.demo) return demoWait(2600, signal, demoNext(R));
  const historique = affHist(R);
  if (SAMPLE) return SAMPLE.json(stepPrompt({ ...R, data: { ...R.data, historique } }, langOf(R.lang)[2]), { modelTier: 'complex', signal });
  const base = { ...R.data, historique }; delete base.premiere_question;
  let r;
  try { r = await fetch(ENGINE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pay: { t: ls.get('cplie-ses') || undefined, cus: ls.get('cplie-cus') || undefined, pid: R.pid || undefined }, lang: R.lang, step: { data: base, qa: R.dossier.qa.map(x => ({ q: x.q, a: x.a })) } }), signal }); }
  catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.data) throw { code: j.code || 'api' };
  return j.data;
}
function openDossier() {
  const R = S.real; if (!R || !R.data) return;
  if (!R.dossier) { const q = okQ(R.data.premiere_question); R.dossier = { qa: [], cur: q, sol: null, err: null, busy: false, done: {}, tr: false }; if (!q) nextStep(); }
  repSave(R);
  go('dossier', 1);
}
async function nextStep() {
  const R = S.real, D = R && R.dossier; if (!D) return;
  D.ctl && D.ctl.abort(); D.ctl = new AbortController(); D.busy = true; D.err = null; D.cur = null; D.sol = null;
  if (S.screen === 'dossier') rerender();
  try {
    const d = await stepJSON(R, D.ctl.signal);
    if (S.real !== R || R.dossier !== D) return;
    const q = d && d.etape === 'question' ? okQ(d) : null;
    if (q) D.cur = q;
    else if (d && d.etape === 'solution' && d.verdict) { D.sol = d; if (d.message && d.message.corps) normMsg(d.message); }
    else throw { code: 'invalid_json' };
  } catch (e) {
    if (S.real !== R || R.dossier !== D || (e && e.code) === 'cancelled') return;
    if (e && e.code === 'unpaid') { // le serveur ne retrouve pas de paiement : retour au courrier, avec l'offre
      R.dossier = null; R.paid = false; if (S.premium) { S.premium = false; ls.set('cplie-premium', null); }
      const o = repAll(); if (o[R.dosId]) { o[R.dosId].paid = 0; delete o[R.dosId].pid; repPut(o); }
      if (S.screen === 'dossier') { S.stack = S.stack.filter(x => x !== 'reel'); S.screen = 'reel'; render(-1); S.after = 'dossier'; setTimeout(() => { if (S.screen === 'reel' && S.real === R) { sheet(paywall()); pwQuick(); } }, 500); }
      return toast('Débloque ce courrier pour avoir ta solution', false);
    }
    D.err = { rate_limited: duk('errRate'), network: duk('errNet'), not_granted: duk('errDenied') }[e && e.code] || duk('errGen');
  }
  D.busy = false; saveDossier(R); dosSave(R);
  if (S.screen === 'dossier') { rerender(); const sc = app.querySelector('.screen:last-child .scroll'); if (sc) sc.scrollTop = 0; }
}
function saveDossier(R) { // banc d'essai : on garde aussi les questions, les réponses et la solution
  if (!R.rec || !DB) return;
  const dossier = JSON.stringify({ qa: R.dossier.qa.map(x => ({ q: x.q, a: x.a })), question: R.dossier.cur, solution: R.dossier.sol, erreur: R.dossier.err });
  DB.doc(R.rec.key).set({ ...R.rec.base, dossier, dossier_at: new Date().toISOString() }).catch(() => {});
}
function answer(a) {
  const D = S.real && S.real.dossier; if (!D || !D.cur || !String(a).trim()) return;
  D.qa.push({ q: D.cur.question, a: String(a).trim().slice(0, 400), prev: D.cur }); nextStep();
}
const EMAIL_RE = /[^\s<>"'(),;]+@[^\s<>"'(),;]+\.[a-z]{2,}/i;
function normMsg(m) { // e-mail ET recommandé toujours possibles ; l'IA dit lequel est conseillé
  if (!m || m._n) return m; m._n = 1;
  const old = String(m.adresse || ''), em = old.match(EMAIL_RE);
  m.email = (String(m.email || '').match(EMAIL_RE) || [])[0] || (em && em[0]) || '';
  m.postale = String(m.adresse_postale || (!em && old) || '').trim();
  m.conseil = m.canal_conseille || (m.canal === 'courrier' ? 'recommande' : m.canal) || (m.email ? 'email' : 'recommande');
  m.mode = m.conseil === 'recommande' ? 'paper' : 'mail';
  m.corps = fillDate(m.corps);
  return m;
}
const isPaper = m => m.mode === 'paper';
/* Bloc d'adresse : une info par ligne (nom, rue, code postal + ville), comme sur une vraie enveloppe */
const blk = t => String(t || '').split('\n').flatMap(l => l.includes(',') ? l.split(/\s*,\s+/) : [l]).flatMap(l => l.split(/\s+(?=\d{5}\s+\S)/)).map(l => l.trim()).filter(Boolean).join('\n');
function paperText(m) { // version papier : en-têtes ajoutés par l'appli autour du même texte
  if (m.paper != null) return m.paper;
  const c = fillDate(m.corps);
  if (/^\s*objet\s*:/im.test(c.split('______')[0])) return m.paper = c; // ancienne réponse, déjà complète
  return m.paper = [blk(m.expediteur || '[Ton prénom et nom]\n[Ton adresse]'), blk([m.destinataire, m.postale || '[Adresse postale]'].filter(Boolean).join('\n')),
    `À ${m.ville || '[ta ville]'}, le ${DATE_FR()}`, m.conseil === 'recommande' || m.mode === 'paper' ? 'Lettre recommandée avec avis de réception' : '', m.objet ? 'Objet : ' + m.objet : '', c].filter(Boolean).join('\n\n');
}
const rawText = m => isPaper(m) ? paperText(m) : fillDate(m.corps);
/* Cases [entre crochets] : un petit formulaire, expliqué dans la langue de la personne, remplit la lettre en français */
const STDH = { '[ton prénom et nom]': 'name', '[ton adresse]': 'addr', '[ta ville]': 'city', '[adresse postale]': 'orgaddr' };
const hkey = t => String(t).toLowerCase().replace(/\s+/g, ' ').trim();
const applyFill = (m, t) => String(t || '').replace(/\[[^\]\n]{1,90}\]/g, x => ((m.fill || {})[hkey(x)] || '').trim() || x);
const curText = m => applyFill(m, rawText(m));
function fieldsOf(m) {
  const ch = Array.isArray(m.champs) ? m.champs.filter(c => c && c.cle) : [], seen = new Set(), bare = k => k.replace(/[\[\]]/g, '').trim();
  return holes(rawText(m)).filter(h => !seen.has(hkey(h)) && seen.add(hkey(h))).map(h => {
    const k = hkey(h), c = ch.find(c => hkey(c.cle) === k) || ch.find(c => bare(hkey(c.cle)) === bare(k));
    return { k, cle: h, aide: c && c.aide ? String(c.aide) : STDH[k] ? gui(STDH[k]) : bare(h), ex: c && c.exemple ? String(c.exemple) : '' };
  });
}
const markHTML = (m, t) => esc(t).replace(/\[[^\]\n]{1,90}\]/g, x => { const v = ((m.fill || {})[hkey(x)] || '').trim(); return v ? `<mark class="ds-m ok">${esc(v)}</mark>` : `<mark class="ds-m">${x}</mark>`; });
/* Version papier : mise en page d'une vraie lettre française (expéditeur à gauche, destinataire, lieu, date et signature à droite, objet en gras), pour pouvoir la recopier à la main sans se tromper */
const bodyHTML = m => {
  if (!isPaper(m)) return markHTML(m, rawText(m));
  const R = letterRight(m), right = l => R.has(applyFill(m, l).trim());
  let haut = /^\s*À .+, le /m.test(rawText(m));
  return rawText(m).replace(/\r/g, '').split(/\n\s*\n/).map(p => {
    const ls = p.split('\n'), first = ls.find(l => l.trim()) || ''; if (/^\s*À .+, le /.test(first)) haut = false;
    const cls = /^\s*objet\s*:/i.test(first) ? 'lp-obj' : /^\s*lettre recommandée/i.test(first) ? 'lp-rec' : first && right(first) && !(haut && applyFill(m, first).trim() === R.sig) ? (R.sig && applyFill(m, first).trim() === R.sig ? 'lp-r lp-sig' : 'lp-r') : '';
    return `<div class="lpar ${cls}">${markHTML(m, p)}</div>`;
  }).join('');
};
function fillHTML(m, R) {
  const F = fieldsOf(m); if (!F.length) return '';
  const n = F.filter(f => ((m.fill || {})[f.k] || '').trim()).length;
  return `<div class="ds-fill"><div class="ds-fh"><b><span class="ds-fi">${I('pencil', 14, 'currentColor', 2.4)}</span>${gui('fill')}</b><span data-fn dir="ltr">${n} / ${F.length}</span></div><p class="ds-fp">${gui('fillHint')}</p>
    ${F.map((f, i) => { const v = (m.fill || {})[f.k] || ''; return `<div class="ds-f ${v.trim() ? 'ok' : ''}" data-fi="${i}"><div class="ds-fl"><button class="say sm" data-act="say" data-k="f" data-i="${i}" aria-label="${gui('say')}">${I('volume-2', 14, 'currentColor', 2.4)}</button><span>${esc(nbsp(f.aide))}</span></div><div class="ds-fx"><input data-fill="${i}" value="${esc(v)}" placeholder="${esc(f.ex ? f.ex : f.cle)}" dir="ltr" lang="fr" enterkeyhint="next"><button class="ds-mic" data-act="dmic" data-i="${i}" aria-label="${gui('speak')}">${I('mic', 18, 'currentColor', 2.2)}</button></div>${R.lang !== 'fr' ? `<small class="ds-fk" dir="ltr">${esc(f.cle)}</small>` : ''}</div>`; }).join('')}</div>`;
}
function dActs(m) { // les boutons suivent la façon d'envoyer choisie
  if (isPaper(m)) return [['dpdf', 'file-down', 'PDF'], ['dprint', 'printer', duk('print')], ['dpdfshare', 'share', dui(13)], ['dcopy', 'copy', dui(11)]];
  return [['dmail', 'mail', dui(12)], ['dcopy', 'copy', dui(11)], ['dshare', 'share', dui(13)]];
}
const dMain = m => isPaper(m) ? ['dpdf', 'file-down', duk('dlPdf')] : m.conseil === 'en_ligne' && !m.email ? ['dcopy', 'copy', duk('copyMsg')] : ['dmail', 'mail', duk('sendMail')];
const STEPI = { envoyer: 'send', payer: 'euro', appeler: 'phone', en_ligne: 'external-link', documents: 'paperclip', attendre: 'hourglass', verifier: 'search' };
const CANAL = { email: ['mail', 'Par e-mail'], recommande: ['file-check', 'En recommandé avec avis de réception'], courrier: ['send', 'Par courrier'], en_ligne: ['external-link', 'Sur l\'espace en ligne'] };
const safeUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : '';
function msgText(m) { return isPaper(m) ? curText(m) : [m.objet ? 'Objet : ' + m.objet : '', curText(m)].filter(Boolean).join('\n\n'); }
/* Lettre en PDF (A4, sans bibliothèque) : pour un envoi en recommandé ou par courrier */
const DATE_FR = () => new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const fillDate = t => String(t || '').replace(/\[\s*(?:la\s+)?date(?:\s+du\s+jour)?\s*\]/gi, DATE_FR());
const holes = t => (String(t || '').match(/\[[^\]\n]{1,90}\]/g) || []);
const W1252 = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F, 0x202F: 0xA0, 0x2009: 0xA0, 0x2011: 0x2D, 0x2010: 0x2D };
const pdfStr = s => { let o = ''; for (const ch of s) { const c = ch.codePointAt(0), b = c < 128 ? c : c >= 0xA0 && c <= 0xFF ? c : W1252[c] || 63; o += b === 40 || b === 41 || b === 92 ? '\\' + String.fromCharCode(b) : b < 32 || b > 126 ? '\\' + b.toString(8).padStart(3, '0') : String.fromCharCode(b); } return o; };
function letterPDF(text, right) { // right : lignes à placer dans la colonne de droite (destinataire, lieu et date, signature), comme une vraie lettre française
  const ctx = document.createElement('canvas').getContext('2d'), FS = 11, LH = 15.5, X = 66, XR = 318, TOP = 780, BOT = 70, MAXW0 = 595 - 2 * X, RS = right || new Set();
  const lines = [], per = Math.floor((TOP - BOT) / LH) + 1; let haut = /^\s*À .+, le /m.test(text); // en haut, le nom de l'expéditeur reste à gauche avec son adresse (il est identique à la signature)
  for (const para of String(text).replace(/\r/g, '').split('\n')) {
    if (/^_{20,}$/.test(para.trim())) { while (lines.length % per) lines.push(['', 0]); continue; } // copie d'une ancienne lettre : nouvelle page
    if (/^\s*À .+, le /.test(para)) haut = false;
    if (!para.trim() && lines.length && !(lines.length % per) && !lines[lines.length - 1][0]) continue;
    const bold = /^\s*(objet\s*:|lettre recommandée)/i.test(para); ctx.font = `${bold ? 'bold ' : ''}${FS}px Helvetica, Arial, sans-serif`;
    if (!para.trim()) { lines.push(['', 0]); continue; }
    const sg = RS.sig && para.trim() === RS.sig; if (sg && !haut) lines.push(['', 0], ['', 0], ['', 0]); // place pour la signature à la main
    const rx = RS.has(para.trim()) && !(sg && haut) ? XR : X, MAXW = rx === XR ? 595 - XR - 50 : MAXW0;
    let cur = '';
    for (let w of para.split(/ +/)) {
      while (ctx.measureText(w).width > MAXW) { let k = w.length; while (k > 1 && ctx.measureText(w.slice(0, k)).width > MAXW) k--; if (cur) { lines.push([cur, bold, rx]); cur = ''; } lines.push([w.slice(0, k), bold, rx]); w = w.slice(k); }
      const t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > MAXW && cur) { lines.push([cur, bold, rx]); cur = w; } else cur = t;
    }
    if (cur) lines.push([cur, bold, rx]);
  }
  const pages = [];
  for (let i = 0; i < lines.length; i += per) pages.push(lines.slice(i, i + per));
  const objs = [], add = s => objs.push(s) && objs.length;
  add('<< /Type /Catalog /Pages 2 0 R >>'); add('');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = pages.map((pg, pi) => {
    let st = 'BT\n';
    pg.forEach(([t, b, x], i) => { if (t) st += `/F${b ? 2 : 1} ${FS} Tf 1 0 0 1 ${x || X} ${(TOP - i * LH).toFixed(1)} Tm (${pdfStr(t)}) Tj\n`; });
    if (pages.length > 1) st += `/F1 9 Tf 1 0 0 1 ${595 - X - 24} 40 Tm (${pi + 1}/${pages.length}) Tj\n`;
    st += 'ET';
    const c = add(`<< /Length ${st.length} >>\nstream\n${st}\nendstream`);
    return add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R >>`);
  });
  objs[1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n', offs = [];
  objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
  return new Blob([out], { type: 'application/pdf' });
}
const letterFull = m => applyFill(m, paperText(m));
function letterRight(m) { // destinataire, « À …, le … » et signature à droite (norme courante des lettres françaises, fenêtre d'enveloppe à droite)
  const R = new Set(), full = letterFull(m), paras = full.split('\n');
  [m.destinataire, m.postale || m.adresse_postale].filter(Boolean).forEach(b => [String(b), blk(b)].forEach(x => x.split('\n').forEach(l => l.trim() && R.add(applyFill(m, l).trim()))));
  paras.forEach(l => { if (/^\s*À .+, le /.test(l)) R.add(l.trim()); });
  const i = paras.map(l => /salutations|agréer|sentiments/i.test(l)).lastIndexOf(true);
  if (i >= 0) paras.slice(i + 1).forEach(l => { if (!l.trim()) return; if (!R.sig) R.sig = l.trim(); R.add(l.trim()); });
  return R;
}
const pdfName = m => 'lettre-' + String(m.objet || 'c-plie').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '.pdf';
function dMail() { const m = S.real.dossier.sol.message; location.href = `mailto:${m.email}?subject=${encodeURIComponent(m.objet || '')}&body=${encodeURIComponent(applyFill(m, fillDate(m.corps)))}`; }
let DL = null; // téléchargement dans le lien Claude (sur le vrai site : lien direct)
if (window.claude && claude.use) claude.use('downloads').then(d => { DL = d; }).catch(() => {});
async function dPdf(mode) {
  const m = S.real.dossier.sol.message, blob = letterPDF(letterFull(m), letterRight(m)), name = pdfName(m);
  if (mode === 'share') { const f = new File([blob], name, { type: 'application/pdf' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: m.objet || duk('myLetter') }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } }
  if (DL) { try { const r = await DL.save({ filename: name, data: blob }); if (r && r.status === 'saved') toast(duk('pdfSaved')); } catch (e) { const c = e && e.code; if (c === 'host_unavailable') toast(duk('pdfBrowser'), false); else if (c !== 'declined') toast(duk('pdfNo'), false); } return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast(duk('pdfReady'));
}
/* Recommandé en ligne de La Poste : La Poste imprime et poste la lettre. Son formulaire ne peut pas être pré-rempli
   depuis une autre appli : on prépare tout (PDF + adresses à coller) et on ouvre la bonne page. */
const LAPOSTE = 'https://www.laposte.fr/lettre-recommandee-en-ligne';
let lpN = 0;
const LP_IC = () => { const id = 'lp' + (++lpN); return `<svg viewBox="0 0 64 64" width="40" height="40" aria-hidden="true"><defs><linearGradient id="${id}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE58A"/><stop offset=".55" stop-color="#FFCB2E"/><stop offset="1" stop-color="#F2A900"/></linearGradient><linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EEF0F8"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F8FD"/><stop offset="1" stop-color="#DCE0EE"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#26407F"/><stop offset="1" stop-color="#14224D"/></linearGradient><filter id="${id}d" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="2.2" stdDeviation="2" flood-color="#8A5A00" flood-opacity=".38"/></filter><filter id="${id}d2" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx=".4" dy="1.4" stdDeviation="1.1" flood-color="#0B1533" flood-opacity=".45"/></filter><radialGradient id="${id}g" cx=".3" cy=".15" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><rect width="64" height="64" rx="18" fill="url(#${id}t)"/><rect width="64" height="64" rx="18" fill="url(#${id}g)"/><rect x=".75" y=".75" width="62.5" height="62.5" rx="17.3" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/><g filter="url(#${id}d)" transform="rotate(-6 30 36)"><rect x="11" y="22" width="38" height="27" rx="4" fill="url(#${id}e)"/><path d="M11.6 47.6 26.5 35.5M48.4 47.6 33.5 35.5" stroke="#CDD2E4" stroke-width="1.3" stroke-linecap="round"/><path d="M11.4 24.2Q11 22 13.6 22h32.8q2.6 0 2.2 2.2L32.3 37.6q-2.3 1.7-4.6 0Z" fill="url(#${id}f)"/><path d="M12.5 23.4 30 37.2l17.5-13.8" fill="none" stroke="#B9C0D8" stroke-width="1.1" stroke-linejoin="round"/><circle cx="30" cy="36.4" r="3.6" fill="#D6342B"/><circle cx="30" cy="36.4" r="2.1" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".8"/></g><g filter="url(#${id}d2)" transform="rotate(9 46 18)"><rect x="37" y="8" width="18" height="21" rx="1" fill="#fff"/><rect x="37" y="8" width="18" height="21" rx="1" fill="none" stroke="#FFCB2E" stroke-width="2.4" stroke-dasharray=".01 3" stroke-linecap="round"/><rect x="39.5" y="10.5" width="13" height="16" rx="1.4" fill="url(#${id}s)"/><text x="46" y="22.6" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="12" fill="#FFD84A">R</text></g></svg>`; };

const lpAddr = (m, who) => applyFill(m, who === 'me' ? String(m.expediteur || '[Ton prénom et nom]\n[Ton adresse]').trim() : [m.destinataire, m.postale || m.adresse_postale || '[Adresse postale]'].filter(Boolean).join('\n')).trim();
function dPoste() {
  const m = S.real.dossier.sol.message, to = lpAddr(m, 'to'), me = lpAddr(m, 'me');
  const box = (k, t, a) => `<div class="lp-ad"><small>${t}</small><p>${esc(a).replace(/\n/g, '<br>')}</p><button class="lp-cp" data-act="lpcopy" data-k="${k}">${I('copy', 15, 'currentColor', 2.2)}Copier</button></div>`;
  sheet(`<div class="lp"><div class="lp-hd"><span class="lp-ic">${LP_IC()}</span><div><h3>Envoyer avec La Poste</h3><p>La Poste imprime ta lettre et l'envoie en recommandé. Même valeur qu'au guichet.</p></div></div>
    <ol class="lp-steps">
      <li><b>Télécharge ta lettre</b><button class="btn lp-b" data-act="lppdf">${I('file-down', 18, '#fff', 2.2)}Ma lettre en PDF</button></li>
      <li><b>Garde ces adresses sous la main</b><span>La Poste te les demandera : touche « Copier », puis colle.</span>${box('to', 'Destinataire', to)}${box('me', 'Expéditeur (toi)', me)}</li>
      <li><b>Ouvre La Poste et importe le PDF</b><span>Choisis l'accusé de réception si tu veux une preuve de remise. Le prix est affiché par La Poste avant de payer.</span><a class="btn lp-go" href="${LAPOSTE}" target="_blank" rel="noopener">${I('external-link', 18, '#fff', 2.2)}Ouvrir La Poste</a></li>
    </ol>
    <p class="lp-ft">C-Plié n'est pas affilié à La Poste.</p></div>`);
}
function dPrint() {
  const m = S.real.dossier.sol.message; let z = document.getElementById('printzone');
  if (!z) { z = document.createElement('div'); z.id = 'printzone'; document.body.appendChild(z); }
  z.textContent = letterFull(m); window.print();
}
/* Après « Envoyer » : au retour dans l'appli, on propose de dire que c'est plié */
/* Lettre prête pour une étape (autre destinataire que la lettre principale : greffe, service, employeur…) */
function stLetterOf(i) {
  const D = S.real && S.real.dossier, e = D && D.sol && (D.sol.etapes || [])[i], l = e && e.lettre; if (!l || !l.corps) return null;
  const main = D.sol.message || {}, me = blk(main.expediteur);
  const to = blk([l.destinataire, l.adresse_postale].filter(Boolean).join('\n'));
  const lieu = main.ville ? `À ${main.ville}, le ${DATE_FR()}` : `Le ${DATE_FR()}`;
  const text = [me, to, lieu, l.objet ? 'Objet : ' + l.objet : '', fillDate(l.corps)].filter(Boolean).join('\n\n');
  return { l, text, right: new Set([...to.split('\n'), lieu].map(x => x.trim()).filter(Boolean)) };
}
function stLetter(i) {
  const x = stLetterOf(i); if (!x) return;
  sheet(`<div class="stl"><div class="stl-hd"><span class="stl-ic">${I('file-text', 20, 'currentColor', 2.2)}</span><div><h3>Lettre prête</h3><p>${esc(String(x.l.destinataire || ''))}</p></div></div>
    <div class="stl-paper" dir="ltr" lang="fr">${x.text.split(/\n\s*\n/).map(p => { const f = (p.split('\n')[0] || '').trim(); return `<div class="lpar ${/^objet\s*:/i.test(f) ? 'lp-obj' : x.right.has(f) ? 'lp-r' : ''}">${esc(p)}</div>`; }).join('')}</div>
    ${holes(x.text).length ? `<p class="stl-note">${I('pencil', 13, 'currentColor', 2.4)}Remplace les passages entre [crochets] avant d'envoyer.</p>` : ''}
    <div class="stl-acts">${x.l.email ? `<button class="btn" data-act="dstlm" data-i="${i}">${I('mail', 18, '#fff', 2.2)}Envoyer par e-mail</button>` : `<button class="btn" data-act="dstlp" data-i="${i}">${I('file-down', 18, '#fff', 2.2)}Télécharger en PDF</button>`}
    <div class="stl-2"><button class="btn ghost" data-act="dstlc" data-i="${i}">${I('copy', 17, 'currentColor', 2.2)}Copier</button>${x.l.email ? `<button class="btn ghost" data-act="dstlp" data-i="${i}">${I('file-down', 17, 'currentColor', 2.2)}PDF</button>` : ''}</div></div></div>`);
}
async function stLetterGo(a, i) {
  const x = stLetterOf(i); if (!x) return;
  if (a === 'dstlm') { location.href = `mailto:${x.l.email}?subject=${encodeURIComponent(x.l.objet || '')}&body=${encodeURIComponent(fillDate(x.l.corps))}`; return; }
  if (a === 'dstlc') { try { await navigator.clipboard.writeText(x.text); toast('Lettre copiée.'); } catch (e) { toast('Copie impossible ici.', false); } return; }
  const blob = letterPDF(x.text, x.right), name = pdfName(x.l), A = document.createElement('a');
  A.href = URL.createObjectURL(blob); A.download = name; document.body.appendChild(A); A.click(); A.remove(); setTimeout(() => URL.revokeObjectURL(A.href), 60000); toast(duk('pdfReady'));
}
function dTried() { const D = S.real && S.real.dossier; if (!D || D.tried) return; D.tried = Date.now(); setTimeout(() => { if (S.screen === 'dossier' && !document.hidden) rerender(); }, 1200); }
function dPlie() {
  closeSheet(); const R = S.real, d = (R && R.data) || {}, s = R && R.dossier && R.dossier.sol, x = R && R.dosId && dosGet(R.dosId);
  const D = R && R.dossier, now = new Date().toISOString();
  if (x) { // réponse partie : l'affaire attend la leur
    x.st = 'done'; delete x.fin; delete x.relAt;
    if (D && D.rel) x.rel = { n: ((x.rel && x.rel.n) || 0) + 1, at: now }; else x.sentAt = x.sentAt || now;
    const w = s && s.silence; if (w && typeof w === 'object') x.wait = { j: +w.jours || 30, a: ['relancer', 'recours', 'rien'].includes(w.action) ? w.action : 'relancer', c: String(w.conseil || '').slice(0, 260) };
    dosUpd(x); repSave(R); const o = repAll(), r = o[R.dosId]; if (r && s && s.message && !(D && D.rel)) { r.envoi = { d: now, t: msgText(s.message) }; repPut(o); } // copie exacte de ce qui est parti
  }
  const g = s && +s.gain_euros > 0 ? +s.gain_euros : gainOf(d).g, sens = (s && s.gain_sens) || (d.gain && d.gain.sens);
  if (R && R.dossier) R.dossier.plie = 1;
  plieFX({ gain: g, org: String(d.organisme || '').replace(/\s*\(.*?\)\s*/g, ' ').trim(), lbl: sens === 'recupere' ? 'À récupérer' : sens === 'economise' ? 'Économisé' : 'Évité', sent: 1 }, () => go('accueil', -1));
}
document.addEventListener('visibilitychange', () => {
  const D = S.real && S.real.dossier; if (document.hidden || S.screen !== 'dossier' || !D || !D.tried || D.asked || D.plie || Date.now() - D.tried > 3600e3) return;
  D.asked = 1; setTimeout(() => sheet(`${shOb('avion')}<h3>Ta lettre est partie ?</h3><p>Si tu l'as envoyée, on range ce courrier : c'est plié.</p><button class="btn" data-act="dplie">${I('check', 18, '#fff', 2.6)}Oui, c'est plié</button><button class="btn ghost" data-act="dnot">Pas encore</button>`), 450);
});
function checkHoles(go) { // avant d'envoyer : il reste des [cases] à remplir ?
  const m = S.real.dossier.sol.message, h = holes(curText(m)), u = [...new Set(h)];
  if (!h.length) return go();
  S.afterHoles = go;
  sheet(`<div class="ds-hh"><span class="ds-hn" dir="ltr">${u.length}</span><h3>${duk('holesT')(u.length)}</h3></div><p>${duk('holesP')}</p><div class="ds-holes" dir="ltr" lang="fr">${u.slice(0, 5).map((x, i) => `<mark class="ds-m" style="--i:${i}">${esc(x)}</mark>`).join('')}</div><button class="btn" data-act="dfill">${I('pencil', 18, '#fff')}${duk('holesGo')}</button><button class="btn ghost" data-act="dholesgo">${duk('holesAny')}</button>`);
}

const dsWords = t => { let k = 0; return esc(String(t)).split(/(\s+)/).map(w => /^\s*$/.test(w) ? w : `<span class="ds-w" style="--i:${k++}">${w}</span>`).join(''); };
V.dossier = () => {
  const R = S.real || {}, d = R.data || {}, D = R.dossier || { qa: [] }, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [];
  const n = D.qa.length, s = D.sol;
  // Les entrées animées ne se jouent qu'à la première apparition d'un état (pas quand on change d'onglet ou de mode d'envoi)
  const st = D.busy ? null : D.err || D.cur || s || null, still = !!st && D._seen === st; if (R.dossier) D._seen = st;
  // Fil des réponses : discret, en bas, avec « Changer ma réponse »
  const trail = n ? `<div class="ds-trail"><div class="ds-th"><small>${dui(19)}</small>${D.rel && !D.qa[n - 1].prev ? '' : `<button class="ds-undo" data-act="dundo">${I('undo-2', 14, 'currentColor', 2.4)}${dui(17)}</button>`}</div>${D.qa.map(x => `<div class="ds-qa"><span class="ds-qk">${I('check', 12, 'currentColor', 3)}</span><div><span>${esc(x.q)}</span><b>${esc(x.a)}</b></div></div>`).join('')}</div>` : '';
  let main;
  if (D.busy) main = `<div class="ds-think" role="status" aria-live="polite">
      <div class="ds-stage" aria-hidden="true"><i class="ds-glow"></i><div class="ds-fold"><div class="ds-pn p2"><b class="f"><i></i><i></i></b></div><div class="ds-pn p3"><b class="f"><i></i><i></i></b><b class="b"></b></div><div class="ds-pn p1"><b class="f"><i></i><i></i></b><b class="b"></b></div><span class="ds-seal">${I('check', 15, '#fff', 3.2)}</span></div><i class="ds-shadow"></i></div>
      <b class="ds-tt" data-think>${dui(18)}</b>
      <div class="ds-tp" aria-hidden="true">${duk('think').map((_, i) => `<i class="${i ? '' : 'cur'}"></i>`).join('')}</div>
    </div>${trail}`;
  else if (D.err) main = `<div class="ds-err"><span class="ds-erri">${I('circle-alert', 22, 'currentColor', 2.2)}</span><b>${duk('oops')}</b><p>${esc(D.err)}</p></div><button class="btn ghost ds-retry" data-act="dretry">${I('history', 18, 'currentColor')}${duk('retry')}</button>${trail}`;
  else if (D.cur) main = `
    <div class="ds-q">
      <div class="ds-qh"><span class="ds-ava">${brandIcon(28)}</span><span class="ds-step"><small>${duk('asks')}</small><span>${dui(16)} <b dir="ltr">${n + 1}</b></span></span>${sayBtnHTML('q')}</div>
      <h1 class="ds-qt">${dsWords(D.cur.question)}</h1>
      ${D.cur.pourquoi ? `<p class="ds-why">${I('info', 15, 'currentColor', 2.2)}<span>${esc(D.cur.pourquoi)}</span></p>` : ''}
      ${D.cur.mens ? mensHTML(D.cur.mens) : ''}
      ${D.cur.mens && D.cur.choix.length ? `<div class="ds-or"><span>${dui(24)}</span></div>` : ''}
      <div class="ds-ch">${D.cur.choix.map((c, i) => `<button class="ds-c" data-act="dans" data-i="${i}" style="--d:${i}"><i class="ds-k" dir="ltr">${i + 1}</i><span>${esc(c)}</span><span class="ds-ci">${I('arrow-right', 18, 'currentColor', 2.4)}${I('check', 18, 'currentColor', 3)}</span></button>`).join('')}</div>
      <div class="ds-alt" style="--d:${D.cur.choix.length}"><button data-act="dans" data-v="?">${I('message-circle-question', 16, 'currentColor', 2.2)}<span>${dui(1)}</span></button><button data-act="dfree">${I('pencil', 15, 'currentColor', 2.2)}<span>${dui(2)}</span></button><button class="ds-vo" data-act="dvoice" aria-label="${gui('speak')}">${I('mic', 19, 'currentColor', 2.2)}</button></div>
    </div>${trail}`;
  else if (s) {
    const m = s.message && typeof s.message === 'object' && s.message.corps ? normMsg(s.message) : null;
    const showTr = m && D.tr && m.traduction, P = m && isPaper(m);
    main = `
    <div class="ds-hero">
      <div class="ds-hin v8s">
        <span class="gl" aria-hidden="true"><i></i><i></i></span><i class="ds-sweep" aria-hidden="true"></i>
        <div class="ds-hk"><span class="v8s-live"><span class="lv"><i></i></span><b>${dui(20)}</b></span>${sayBtnHTML('sol', 'dk')}</div>
        <small class="ds-hl">${dui(3)}</small>
        <h1>${esc(String(s.verdict))}</h1>
        ${s.pourquoi ? `<p>${esc(String(s.pourquoi))}</p>` : ''}
        ${s.a_payer || s.date_limite ? `<div class="ds-figs">${s.a_payer ? `<div class="ds-fig ${String(s.a_payer).length > 18 ? 'long' : ''}"><small>${dui(4)}</small><b>${esc(String(s.a_payer))}</b>${s.a_payer_quand ? `<span>${esc(String(s.a_payer_quand))}</span>` : ''}</div>` : ''}${s.date_limite ? `<div class="ds-fig ${String(s.date_limite).length > 18 ? 'long' : ''}"><small>${dui(5)}</small><b>${esc(String(s.date_limite).replace(/^(?:lun|mar|mer|jeu|ven|sam|dim)[a-z]*\.?\s+(?=\d)/i, '').replace(/(\d\S*\s\S+)\s20\d\d$/, '$1').replace(/\s/g, '\u00a0'))}</b>${s.date_conseil ? `<span>${esc(String(s.date_conseil))}</span>` : ''}</div>` : ''}</div>` : ''}
        ${s.gain ? `<div class="ds-gain"><span>${I('trending-down', 15, 'currentColor', 2.6)}</span><b>${esc(String(s.gain))}</b></div>` : ''}
      </div>
    </div>
    ${A(s.etapes).length ? `<h3 class="ds-h">${dui(6)}</h3><ol class="ds-plan">${A(s.etapes).map((e, i) => { const u = safeUrl(e.lien); return `<li style="--d:${i}"><span class="ds-dot" dir="ltr">${i + 1}</span><div>${e.quand ? `<em>${I(STEPI[e.type] || 'check', 12, 'currentColor', 2.6)}${esc(String(e.quand))}</em>` : ''}<b>${esc(String(e.titre || ''))}</b><p>${esc(String(e.detail || ''))}</p>${e.lettre && e.lettre.corps ? `<button class="ds-stl" data-act="dstl" data-i="${i}">${I('file-text', 15, 'currentColor', 2.3)}<span>Lettre prête${e.lettre.destinataire ? ' · ' + esc(String(e.lettre.destinataire).split(/\s[–—-]\s/).pop().slice(0, 40)) : ''}</span>${I('chevron-right', 15, 'currentColor', 2.4)}</button>` : ''}${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${I('external-link', 14, 'currentColor', 2.4)}${esc(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>` : ''}</div></li>`; }).join('')}</ol>` : ''}
    ${A(s.documents).length ? `<h3 class="ds-h">${dui(7)}</h3><div class="ds-docs">${A(s.documents).map((x, i) => `<button class="ds-doc ${D.done[i] ? 'on' : ''}" data-act="ddoc" data-i="${i}"><span class="ds-box">${I('check', 14, '#fff', 3)}</span><span><b>${esc(String(x.nom || ''))}${x.obligatoire === false ? ` <small>(${duk('ifHave')})</small>` : ''}</b><small>${esc(String(x.detail || ''))}</small></span></button>`).join('')}</div>` : ''}
    ${m ? `<h3 class="ds-h">${dui(8)}</h3>
    <div class="ds-letter">
      <div class="ds-seg ${P ? 'r' : ''}" role="tablist">${[['mail', 'mail', m.conseil === 'en_ligne' ? duk('online') : dui(12), m.conseil !== 'recommande'], ['paper', 'file-check', duk('reco'), m.conseil === 'recommande']].map(([k, ic, t, rec]) => `<button role="tab" aria-selected="${m.mode === k}" class="${m.mode === k ? 'on' : ''}" data-act="dmode" data-v="${k}">${I(ic, 16, 'currentColor', 2.2)}<span>${t}</span>${rec ? `<em>${dui(23)}</em>` : ''}</button>`).join('')}</div>
      ${m.canal_pourquoi ? `<p class="ds-why2">${I('info', 14, 'currentColor', 2.2)}<span>${esc(String(m.canal_pourquoi))}</span></p>` : ''}
      ${showTr ? '' : fillHTML(m, R)}
      ${P ? `<div class="ds-env"><span class="ds-envi">${I('mail', 16, 'currentColor', 2.2)}</span><div class="ds-to"><small>${dui(21)}</small><b>${esc(String(m.destinataire || ''))}</b><span>${esc(m.postale || duk('noPost'))}</span></div></div>` : ''}
      <div class="ds-sheet ${P ? 'paper' : 'mail'}">
        ${P ? '<i class="ds-folds" aria-hidden="true"></i>' : `<div class="ds-mbar" aria-hidden="true">${I('mail', 13, 'currentColor', 2.4)}<span>${duk('mail')}</span></div><div class="ds-to"><small>${dui(21)}</small><div><b>${esc(String(m.destinataire || ''))}</b><span>${esc(m.email || (m.conseil === 'en_ligne' ? duk('inbox') : duk('noMail')))}</span></div></div>${m.objet && !showTr ? `<div class="ds-obj"><small>${dui(22)}</small><div><b>${esc(String(m.objet))}</b></div><button class="ds-cp" data-act="dcopyobj" aria-label="${duk('copyObj')}">${I('copy', 16, 'currentColor', 2.2)}</button></div>` : ''}`}
        <div class="ds-body" ${showTr ? `dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"` : 'contenteditable="true" spellcheck="false" data-dbody lang="fr" dir="ltr"'}>${showTr ? esc(String(m.traduction)) : bodyHTML(m)}</div>
      </div>
      ${showTr ? '' : `<p class="ds-hint">${I('pencil', 13, 'currentColor', 2.4)}${duk('tapEdit')}</p>`}
      <div class="ds-acts">${dActs(m).filter(([a]) => a !== dMain(m)[0]).map(([a, ic, t]) => `<button data-act="${a}">${I(ic, 17, 'currentColor', 2.2)}<span>${t}</span></button>`).join('')}</div>
      ${m.traduction && R.lang !== 'fr' ? `<button class="ds-tr" data-act="dtr">${I('languages', 15, 'currentColor', 2.4)}${showTr ? dui(15) : dui(14)}</button>` : ''}
      ${P ? `<button class="lp-card" data-act="dposte"><span class="lp-ic">${LP_IC()}</span><span class="lp-t"><b>Pas d'imprimante ?</b><small>La Poste l'imprime et l'envoie pour toi</small></span>${I('chevron-right', 18, 'currentColor', 2.4)}</button>` : ''}
    </div>` : ''}
    ${s.apres || s.prudence ? `<div class="ds-next">${s.apres ? `<div class="ds-nx"><span class="ds-ni">${I('clock-3', 16, 'currentColor', 2.2)}</span><div><small>${dui(9)}</small><p>${esc(String(s.apres))}</p></div></div>` : ''}${s.prudence ? `<div class="ds-nx warn"><span class="ds-ni">${I('shield-alert', 16, 'currentColor', 2.2)}</span><div><small>${dui(10)}</small><p>${esc(String(s.prudence))}</p></div></div>` : ''}</div>` : ''}
    ${trail}`;
  } else main = '';
  const steps = Math.max(3, n + 2);
  return `
<section class="screen light ds v8 ${D.busy ? 'is-busy' : D.cur ? 'is-q' : s ? 'is-sol' : ''} ${still ? 'still' : ''}">
  ${hdr(R.bench ? esc(R.bench) : dui(0), true)}
  ${!s && !D.err ? `<div class="ds-prog" style="--n:${steps}">${Array.from({ length: steps }, (_, i) => `<i class="${i < n ? 'on' : i === n ? 'cur' : ''}"></i>`).join('')}</div>` : ''}
  <div class="scroll pad">
    <div class="ds-ctx"><b>${esc(String(d.organisme || ''))}</b><span>${esc(String(d.type || d.titre || ''))}</span></div>
    <div class="rl-body" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}">${main}</div>
    ${s ? `<p class="rl-legal" dir="${L[3] ? 'rtl' : 'ltr'}">${duk('legal')}</p>` : ''}
  </div>
  ${s ? `<div class="dock ${D.tried ? 'ds-two' : ''}">${s.message && s.message.corps ? (([a, ic, t]) => D.tried ? `<button class="btn ds-plie" data-act="dplie">${I('check', 20, '#fff', 2.6)}<span>C'est envoyé · c'est plié</span></button><button class="ds-again" data-act="${a}">${I(ic, 16, 'currentColor', 2.2)}${t}</button>` : `<button class="btn ds-send" data-act="${a}">${I(ic, 20, '#fff')}<span>${t}</span></button>`)(dMain(s.message)) : `<button class="btn" data-go="scan">${I('camera', 20, '#fff')}${ui(9)}</button>`}</div>` : ''}
</section>`;
};
/* Le gain du courrier : l'argent économisé (compteur animé), sinon le temps et la complexité évités */
const CPLX = ['', 'Simple', 'Facile', 'Moyen', 'Difficile', 'Très difficile'];
const dur = n => { n = Math.round(+n || 0); return n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ' ' + String(n % 60).padStart(2, '0') : ''}`; };
function winAnim() {
  const w = app.querySelector('.screen:last-child [data-win]'); if (!w || w.classList.contains('done')) return;
  requestAnimationFrame(() => w.classList.add('go'));
  const b = w.querySelector('[data-count]'); if (!b) return;
  const to = +b.dataset.count, dec = +b.dataset.dec, t0 = performance.now(), T = 1500;
  const f = now => { if (!b.isConnected) return; const k = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - k, 4); b.textContent = (to * e).toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(f); else { w.classList.add('pop'); navigator.vibrate && navigator.vibrate(18); } };
  timers.push(setTimeout(() => requestAnimationFrame(f), 350));
}
function dossierAnim() {
  winAnim();
  const sc = app.querySelector('.screen:last-child'); if (!sc || !sc.classList.contains('ds')) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
  // Chaque toucher laisse une onde, partie du doigt
  sc.addEventListener('pointerdown', e => {
    const b = e.target.closest('.ds-c,.ds-alt button,.ds-acts button,.ds-doc,.ds-seg button,.ds-mok,.ds-tr,.ds-undo'); if (!b) return;
    const r = b.getBoundingClientRect(); b.style.setProperty('--rx', (e.clientX - r.left) + 'px'); b.style.setProperty('--ry', (e.clientY - r.top) + 'px');
    b.classList.remove('rp'); void b.offsetWidth; b.classList.add('rp');
  });
  // Une réponse choisie s'allume, les autres s'effacent, la question s'envole… puis on l'envoie
  sc.addEventListener('click', e => {
    const b = e.target.closest('[data-act=dans],[data-act=dmens]'); if (!b || b.dataset.sent) return;
    const q = sc.querySelector('.ds-q'); if (!q) return;
    e.stopPropagation(); e.preventDefault(); if (q.classList.contains('leaving')) return;
    q.classList.add('leaving'); b.classList.add('picked'); buzz(12);
    timers.push(setTimeout(() => { b.dataset.sent = '1'; b.click(); }, calm ? 0 : 460));
  }, true);
  // Le curseur des mensualités : textes traduits + le montant qui « respire » à chaque cran
  const rg = sc.querySelector('[data-mens]');
  if (rg) rg.addEventListener('input', () => requestAnimationFrame(() => {
    const m = S.real && S.real.dossier && S.real.dossier.cur && S.real.dossier.cur.mens; if (!m) return;
    const [each, last] = mensTxt(m, m.v), ml = sc.querySelector('[data-ml]'), me = sc.querySelector('[data-me]');
    if (ml) ml.textContent = last !== each ? `${duk('last')} ${eur(last)}` : `${duk('total')} ${eur(m.montant)}`;
    if (me) { me.classList.remove('tick'); void me.offsetWidth; me.classList.add('tick'); }
    buzz(4);
  }));
  // La réflexion : une phrase à la fois, et un point par étape
  const el = sc.querySelector('[data-think]');
  if (el) {
    const th = duk('think'), dots = sc.querySelectorAll('.ds-tp i'); let i = 0;
    const t = () => { if (!el.isConnected) return; const k = Math.min(i, th.length - 1); el.classList.remove('sw'); void el.offsetWidth; el.textContent = th[k]; el.classList.add('sw'); dots.forEach((x, j) => { x.className = j < k ? 'on' : j === k ? 'cur' : ''; }); if (++i < th.length) timers.push(setTimeout(t, 2800)); };
    timers.push(setTimeout(t, 1600));
  }
  // Le dossier arrive : le sceau se pose (petite vibration), une seule fois
  if (sc.querySelector('.ds-hero') && !sc.classList.contains('still')) timers.push(setTimeout(() => buzz([10, 70, 22]), calm ? 0 : 620));
}
async function dShare() {
  const m = S.real.dossier.sol.message, txt = msgText(m);
  if (navigator.share) { try { await navigator.share({ title: m.objet || duk('myLetter'), text: txt }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(txt); toast(duk('copiedAny')); } catch (e) { toast(duk('noCopy'), false); }
}

/* ---------- Banc d'essai : l'appli passe elle-même les courriers de test, et enregistre ses réponses ---------- */
// Les résultats vont dans la base de l'artifact (tests/<id>-<pdf|photo>), lisible par Claude pour comparer au corrigé.
let DB = null;
if (window.claude && claude.use) claude.use('db').then(d => { DB = d; }).catch(() => {});
S.banc = [];
const bancKey = f => { const n = f.name.replace(/\.[a-z0-9]+$/i, ''), m = n.match(/^(.*?)[-_ ]?(?:photo)?[-_ ]?p(?:age)?[-_ ]?(\d+)$/i); return m && m[1] ? [m[1], +m[2]] : [n, 0]; };
function bancAdd(files) {
  for (const f of files) {
    const [id, pg] = bancKey(f), pdf = f.type === 'application/pdf' || /\.pdf$/i.test(f.name), src = pdf ? 'pdf' : 'photo';
    let it = S.banc.find(x => x.id === id && x.src === src);
    if (!it) S.banc.push(it = { id, src, files: [], st: 'wait' });
    const same = it.files.findIndex(([q, g]) => (g.name === f.name && g.size === f.size) || (pg && q === pg));
    if (same >= 0) it.files[same] = [pg, f]; else it.files.push([pg, f]); // pas deux fois la même page
    it.files.sort((a, b) => a[0] - b[0]); it.st = 'wait'; it.data = null; it.err = null;
  }
  S.banc.sort((a, b) => a.id.localeCompare(b.id) || a.src.localeCompare(b.src));
  closeSheet(); rerender();
}
const BST = { wait: ['grey', 'En attente'], run: ['amber', 'Analyse…'], ok: ['green', 'Fait'], err: ['red', 'Erreur'] };
V.banc = () => {
  const n = S.banc.length, done = S.banc.filter(x => x.st === 'ok').length;
  return `
<section class="screen light">
  ${hdr('Banc d\'essai', true)}
  <div class="scroll pad">
    <div class="rl-badge">${I('flask-conical', 15, '#047857', 2.4)}L'appli analyse elle-même chaque courrier, comme pour un vrai utilisateur</div>
    <p class="bench-p">Ajoute tes PDF ou photos de test (fictifs). Les réponses sont gardées pour que Claude les compare à ton corrigé.</p>
    <label class="btn ghost bench-add">${I('file-up', 19, 'currentColor')}Ajouter des courriers<input type="file" accept="image/*,application/pdf,.pdf" multiple data-banc hidden></label>
    ${n ? `<div class="bench-list">${S.banc.map((x, i) => `<button class="bench-row" data-act="bancopen" data-i="${i}" ${x.st === 'ok' ? '' : 'disabled'}><span class="bench-id"><b>${esc(x.id)}</b><small>${x.src === 'pdf' ? 'PDF' : 'Photos'} · ${x.files.length} fichier${x.files.length > 1 ? 's' : ''}${x.ms ? ' · ' + Math.round(x.ms / 1000) + ' s' : ''}</small>${x.data ? `<small class="bench-t">${esc(String(x.data.titre || x.data.en_clair || ''))}</small>` : ''}${x.err ? `<small class="bench-e">${esc(x.err)}</small>` : ''}</span><span class="pill ${BST[x.st][0]}">${BST[x.st][1]}</span></button>`).join('')}</div>` : ''}
    ${S.bancMsg ? `<p class="bench-p"><b>${esc(S.bancMsg)}</b></p>` : ''}
  </div>
  <div class="dock">${n ? `<button class="btn" data-act="bancrun" ${S.bancOn ? 'disabled' : ''}>${I('play', 19, '#fff')}${S.bancOn ? `Analyse en cours… ${done}/${n}` : done === n ? 'Relancer tous les tests' : `Lancer les tests (${n - done})`}</button>` : ''}</div>
</section>`;
};
async function bancRun() {
  if (S.bancOn) return; S.bancOn = true; S.bancMsg = '';
  const all = S.banc.every(x => x.st === 'ok'), run = Date.now();
  for (const it of S.banc) {
    if (!all && it.st === 'ok') continue;
    it.st = 'run'; it.err = null; if (S.screen === 'banc') rerender();
    const t0 = performance.now();
    try {
      const blobs = [];
      for (const [, f] of it.files) {
        if (it.src === 'pdf') blobs.push(...await pdfPages(f, PG_MAX() - blobs.length));
        else blobs.push(await shrink(f));
      }
      if (!blobs.length) throw { code: 'image_rejected' };
      it.pages = blobs.map(blob => ({ blob, url: URL.createObjectURL(blob) }));
      it.data = await SAMPLE.json(realPrompt(langOf('fr')[2], blobs.length), { images: blobs, modelTier: 'complex' }); // exactement l'appel de l'appli
      it.ms = performance.now() - t0; it.st = 'ok';
    } catch (e) {
      it.ms = performance.now() - t0; it.st = 'err'; it.err = (e && e.code) || (e && e.message) || 'erreur';
      if (it.err === 'rate_limited') { S.bancMsg = 'Limite d\'utilisation de ton compte atteinte : réessaie plus tard, les tests faits sont gardés.'; }
    }
    it.rec = { key: `tests/${it.id}-${it.src}`, base: { id: it.id, source: it.src, pages: it.pages ? it.pages.length : 0, run, at: new Date().toISOString(), ms: Math.round(it.ms), langue: 'fr', resultat: it.data ? JSON.stringify(it.data) : null, erreur: it.err } };
    if (DB) { try { await DB.doc(it.rec.key).set(it.rec.base); } catch (e) { S.bancMsg = 'Résultat non enregistré (' + ((e && e.code) || 'base indisponible') + ').'; } }
    else S.bancMsg = 'Base de résultats indisponible : les réponses ne sont visibles qu\'ici.';
    if (S.screen === 'banc') rerender();
    if (it.err === 'rate_limited') break;
  }
  S.bancOn = false; if (S.screen === 'banc') rerender();
}

/* ---------- Plusieurs courriers d'un coup (grand public) ----------
   Chaque fichier = un courrier (des photos peuvent être regroupées en un seul). File d'attente analysée un par un,
   avec exactement l'appel de l'appli (comme le banc d'essai, sans toucher au banc), puis liste des résultats → V.reel. */
const LOT_MAX = 10;
const LQ_ST = { wait: 'lq-wait', prep: 'lq-prep', run: 'lq-run', ok: 'lq-ok', err: 'lq-err' };
S.lot = []; S.lotOn = false; S.lotMsg = '';
const lotPdf = f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
const lotImg = f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name);
const lotName = n => String(n || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_-]+/g, ' ').trim() || 'Courrier';
let LOT_ID = 0;
function lotAdd(files) {
  closeSheet();
  const ok = files.filter(f => lotPdf(f) || lotImg(f));
  if (ok.length < files.length) toast('Je ne lis que les photos et les PDF', false);
  let cut = 0;
  for (const f of ok) {
    if (S.lot.length >= LOT_MAX) { cut++; continue; }
    S.lot.push({ id: ++LOT_ID, files: [f], name: lotName(f.name), pdf: lotPdf(f), st: 'wait', fresh: true, thumb: lotPdf(f) ? null : URL.createObjectURL(f) });
  }
  if (cut) toast(`${LOT_MAX} courriers maximum à la fois : ${cut} fichier${cut > 1 ? 's' : ''} mis de côté`, false);
  if (S.screen !== 'lot') go('lot', 1); else rerender();
}
const LOT_ERR = { busy: 'Limite du jour atteinte : réessaie demain', rate_limited: 'Limite atteinte : réessaie plus tard', network: 'Pas de connexion', image_rejected: 'Fichier illisible', cancelled: 'Arrêté' };
const lotUrg = { haute: ['lq-u3', 'Urgent'], moyenne: ['lq-u2', 'À traiter'], basse: ['lq-u1', 'Pas urgent'] };
const lotDate = s => String(s || '').split(/[,(;]/)[0].trim();
function lotRow(it, i) {
  const d = it.R && it.R.data, th = it.thumb ? `<img src="${it.thumb}" alt="" onerror="this.remove()">` : '';
  const ico = `<span class="lq-thumb ${it.pdf ? 'pdf' : ''}">${th}${I(it.pdf ? 'file-text' : 'image', 18, 'currentColor', 2)}${it.files.length > 1 ? `<b>${it.files.length}</b>` : ''}</span>`;
  const cls = `lq-row ${LQ_ST[it.st] || ''} ${it.fresh ? 'lq-in' : ''}`, sty = `style="--i:${i}"`;
  if (it.st === 'ok' && d) {
    if (d.courrier === false) return `<button class="${cls}" ${sty} data-act="lotopen" data-i="${it.id}">${ico}<span class="lq-main"><b>Pas un courrier administratif</b><small>${esc(it.name)}</small></span>${I('chevron-right', 16, 'currentColor', 2.2)}</button>`;
    const { g } = gainOf(d), u = lotUrg[d.urgence], dl = lotDate(d.date_limite);
    return `<button class="${cls}" ${sty} data-act="lotopen" data-i="${it.id}">${ico}<span class="lq-main">
      <b>${esc(String(d.titre || it.name))}</b>
      <small>${[d.montant, d.organisme].filter(Boolean).map(x => esc(String(x))).join(' · ')}</small>
      <span class="lq-tags">${u ? `<em class="lq-urg ${u[0]}"><i></i>${u[1]}</em>` : ''}${dl ? `<em class="lq-dl">${I('calendar-days', 12, 'currentColor', 2.4)}${esc(dl)}</em>` : ''}${g ? `<em class="lq-gain">+${fmtE(g)}</em>` : ''}</span>
    </span>${I('chevron-right', 16, 'currentColor', 2.2)}</button>`;
  }
  const sub = it.st === 'wait' ? (it.files.length > 1 ? `${it.files.length} photos · un seul courrier` : it.pdf ? 'PDF · en attente' : 'Photo · en attente')
    : it.st === 'prep' ? 'Je prépare les pages…' : it.st === 'run' ? 'Je lis et je vérifie…' : esc(LOT_ERR[it.err] || 'Je n\'ai pas pu le lire');
  const side = it.st === 'wait' && !S.lotOn ? `${it.files.length > 1 ? `<button class="lq-x lq-split" data-act="lotsplit" data-i="${it.id}">Séparer</button>` : ''}<button class="lq-x" data-act="lotdel" data-i="${it.id}" aria-label="Retirer ${esc(it.name)}">${I('x', 15, 'currentColor', 2.4)}</button>`
    : it.st === 'run' || it.st === 'prep' ? '<span class="lq-spin"></span>' : it.st === 'err' ? `<span class="lq-retry">${I('rotate-cw', 15, 'currentColor', 2.4)}</span>` : '';
  return `<div class="${cls}" ${sty}>${ico}<span class="lq-main"><b>${esc(it.name)}</b><small>${sub}</small>${it.st === 'run' ? '<span class="lq-bar"><i></i></span>' : ''}</span>${side}</div>`;
}
V.lot = () => {
  const L = S.lot, n = L.length, ok = L.filter(x => x.st === 'ok'), todo = L.filter(x => x.st === 'wait' || x.st === 'err').length;
  const cur = L.findIndex(x => x.st === 'run' || x.st === 'prep'), allDone = n && !todo && !S.lotOn;
  const real = ok.filter(x => x.R.data && x.R.data.courrier !== false), gain = real.reduce((a, x) => a + gainOf(x.R.data).g, 0), urg = real.filter(x => x.R.data.urgence === 'haute').length;
  const imgs = L.filter(x => x.st === 'wait' && !x.pdf && x.files.length === 1).length;
  const pick = (cls, label, icon = 'plus') => `<label class="${cls}">${I(icon, 19, 'currentColor', 2.2)}${label}<input type="file" accept="image/*,application/pdf,.pdf" multiple data-lot hidden></label>`;
  const order = allDone ? L.slice().sort((a, b) => { const r = x => (x.R && x.R.data && { haute: 0, moyenne: 1, basse: 2 }[x.R.data.urgence]) ?? 3; return r(a) - r(b); }) : L;
  const head = !n ? '' : S.lotOn || cur >= 0 ? `
    <div class="lq-sum run">
      <div class="lq-sum-t"><b>Courrier ${Math.min(n, ok.length + L.filter(x => x.st === 'err').length + 1)} sur ${n}</b><span>${ok.length} prêt${ok.length > 1 ? 's' : ''}</span></div>
      <div class="lq-seg">${L.map(x => `<i data-s="${x.st}"></i>`).join('')}</div>
      <p>Tu peux quitter cet écran : je continue et je garde les résultats.</p>
    </div>` : allDone ? `
    <div class="lq-sum done">
      <span class="lq-sum-i">${I('check-check', 20, 'currentColor', 2.4)}</span>
      <div class="lq-sum-t"><b>${ok.length} courrier${ok.length > 1 ? 's' : ''} analysé${ok.length > 1 ? 's' : ''}</b><span>Le plus urgent en premier</span></div>
      <div class="lq-kpis">${urg ? `<span class="lq-k bad"><b>${urg}</b>urgent${urg > 1 ? 's' : ''}</span>` : ''}${gain ? `<span class="lq-k ok"><b>${fmtE(gain)}</b>à gagner</span>` : ''}</div>
    </div>` : `
    <div class="lq-sum">
      <div class="lq-sum-t"><b>${n} courrier${n > 1 ? 's' : ''} prêt${n > 1 ? 's' : ''} à analyser</b><span>${n}/${LOT_MAX}</span></div>
      <p>Chaque fichier = un courrier. ${PG_MAX()} pages maximum par courrier.</p>
      ${imgs > 1 ? `<button class="lq-group" data-act="lotgroup">${I('layers', 16, 'currentColor', 2.2)}<span>Ces ${imgs} photos sont un seul courrier ? <b>Les regrouper</b></span></button>` : ''}
    </div>`;
  const out = `
<section class="screen light lot">
  ${hdr('Plusieurs courriers', true)}
  <div class="scroll pad">
    ${n ? `${head}${S.lotMsg ? `<p class="lq-msg">${I('info', 15, 'currentColor', 2.2)}${esc(S.lotMsg)}</p>` : ''}<div class="lq-list">${order.map(lotRow).join('')}</div>` : `
    <div class="lq-empty">
      <div class="lq-stack" aria-hidden="true"><i></i><i></i><i><span></span><span></span><span></span><span></span></i></div>
      <h1>Plusieurs courriers d'un coup</h1>
      <p>Choisis tes PDF ou tes photos. Chaque fichier devient un courrier : je les lis un par un, tu vois l'essentiel d'un coup d'œil.</p>
      <ul class="lq-facts"><li><b>${LOT_MAX}</b>courriers max</li><li><b>${PG_MAX()}</b>pages par courrier</li><li><b>PDF</b>ou photos</li></ul>
    </div>`}
  </div>
  <div class="dock">${!n ? pick('btn', 'Choisir mes courriers', 'file-up')
    : S.lotOn ? `<button class="btn" disabled><span class="lq-bspin"></span>Analyse en cours · ${ok.length}/${n}</button>`
    : todo ? `<div class="lq-dock">${n < LOT_MAX ? pick('btn ghost lq-add', '', 'plus') : ''}<button class="btn" data-act="lotrun">${I('sparkles', 19, '#fff', 2.2)}Analyser ${todo > 1 ? `les ${todo} courriers` : 'le courrier'}</button></div>`
    : n < LOT_MAX ? pick('btn ghost', 'Ajouter d\'autres courriers') : ''}</div>
</section>`;
  L.forEach(x => { x.fresh = false; });
  return out;
};
const lotUpd = () => { if (S.screen === 'lot') rerender(); };
async function lotRun() {
  if (S.lotOn) return;
  if (!canAnalyse()) return sheet(noEngine());
  const todo = S.lot.filter(x => x.st === 'wait' || x.st === 'err'); if (!todo.length) return;
  S.lotOn = true; S.lotMsg = ''; todo.forEach(x => { x.st = 'wait'; x.err = null; }); lotUpd();
  const lang = phoneLang();
  for (const it of todo) {
    if (!S.lot.includes(it)) continue;
    try {
      if (!it.pages) {
        it.st = 'prep'; lotUpd();
        const blobs = [];
        for (const f of it.files) {
          if (blobs.length >= PG_MAX()) break;
          if (lotPdf(f)) blobs.push(...await pdfPages(f, PG_MAX() - blobs.length)); else blobs.push(await shrink(f));
        }
        if (!blobs.length) throw { code: 'image_rejected' };
        it.pages = blobs.map(blob => ({ blob, url: URL.createObjectURL(blob) }));
        if (!it.thumb || it.pdf) it.thumb = it.pages[0].url;
      }
      it.st = 'run'; lotUpd();
      const key = await pagesKey(it.pages), hit = key && ACACHE.get(key); let d;
      if (hit && hit.lang === lang) d = JSON.parse(JSON.stringify(hit.data));
      else {
        d = SAMPLE_IMG ? await SAMPLE.json(realPrompt(langOf(lang)[2], it.pages.length), { images: it.pages.map(p => p.blob), modelTier: 'complex' }) : await engineJSON(lang, it.pages);
        if (key && d && typeof d === 'object') ACACHE.set(key, { lang, data: JSON.parse(JSON.stringify(d)) });
      }
      it.R = { pages: it.pages, lang, data: d && typeof d === 'object' ? d : { courrier: false, en_clair: String(d) }, lot: true };
      it.st = 'ok'; dosSave(it.R); // mémoire locale des dossiers, comme une analyse seule
    } catch (e) {
      it.st = 'err'; it.err = (e && e.code) || 'def';
      if (it.err === 'rate_limited') { S.lotMsg = 'Limite d\'utilisation atteinte : réessaie plus tard. Les courriers déjà lus sont gardés.'; lotUpd(); break; }
    }
    lotUpd();
  }
  S.lotOn = false; lotUpd();
  const done = S.lot.filter(x => x.st === 'ok').length;
  if (S.screen !== 'lot' && done) toast(`${done} courrier${done > 1 ? 's' : ''} analysé${done > 1 ? 's' : ''} : résultats dans « Plusieurs courriers »`);
}
function lotFree(it) { if (it.thumb && !(it.pages || []).some(p => p.url === it.thumb)) URL.revokeObjectURL(it.thumb); if (S.real !== it.R) (it.pages || []).forEach(p => URL.revokeObjectURL(p.url)); }
function lotGroup() { // les photos seules en attente deviennent les pages d'un même courrier
  const ims = S.lot.filter(x => x.st === 'wait' && !x.pdf && x.files.length === 1); if (ims.length < 2) return;
  const files = ims.flatMap(x => x.files).slice(0, PG_MAX());
  if (ims.length > PG_MAX()) toast(`${PG_MAX()} pages maximum par courrier`, false);
  const at = S.lot.indexOf(ims[0]); ims.slice(1).forEach(lotFree);
  S.lot = S.lot.filter(x => !ims.includes(x) || x === ims[0]);
  Object.assign(S.lot[at], { files, name: `${files.length} photos`, fresh: true });
  rerender();
}
function lotSplit(id) {
  const it = S.lot.find(x => x.id === id); if (!it || it.files.length < 2) return;
  const parts = it.files.map(f => ({ id: ++LOT_ID, files: [f], name: lotName(f.name), pdf: false, st: 'wait', fresh: true, thumb: URL.createObjectURL(f) }));
  lotFree(it); S.lot.splice(S.lot.indexOf(it), 1, ...parts); S.lot = S.lot.slice(0, LOT_MAX); rerender();
}

/* ---------- Moteur de navigation ---------- */
const app = document.getElementById('app');
/* Mode sombre : Auto (comme le téléphone), Clair ou Sombre ; le choix est gardé sur l'appareil */
S.theme = (() => { try { return localStorage.getItem('cplie-theme') || 'auto'; } catch (e) { return 'auto'; } })();
const DARKQ = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
function applyTheme() { const d = S.theme === 'dark' || (S.theme === 'auto' && DARKQ && DARKQ.matches); document.documentElement.classList.toggle('dark', d); const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = d ? '#0B0820' : '#F5F2FF'; }
applyTheme(); DARKQ && DARKQ.addEventListener && DARKQ.addEventListener('change', applyTheme);
const ORDER = ['bienvenue', 'scan', 'analyse', 'resultat', 'solutions', 'reponse', 'regle'];
/* Finition du texte : un montant, une référence ou un « ? » ne se retrouve jamais seul à la ligne */
const FIN_T = /(\d)\s(?=[€%])|([A-Z]{2,})-(?=\d)|\s(?=[?!:;»])/g;
function finTxt(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t;
  while ((t = w.nextNode())) { const v = t.nodeValue; if (v.length < 4 || !/\d\s[€%]|[A-Z]{2}-\d|\s[?!:;»]/.test(v) || t.parentElement.closest('[contenteditable],textarea,.lpar,.lt,.hx-paper,script,style')) continue;
    const n = v.replace(FIN_T, (m, a, b) => a ? a + '\u00a0' : b ? b + '\u2011' : '\u00a0'); if (n !== v) t.nodeValue = n; }
}
function render(dir = 0) {
  const old = app.querySelector('.screen');
  app.insertAdjacentHTML('beforeend', V[S.screen]());
  const nu = app.lastElementChild;
  nu.classList.toggle('big', S.big); finTxt(nu);
  if (old && dir !== null) {
    nu.classList.add(dir < 0 ? 'in-back' : dir > 0 ? 'in-fwd' : 'in-fade');
    old.classList.add(dir < 0 ? 'out-back' : dir > 0 ? 'out-fwd' : 'out-fade');
    setTimeout(() => old.remove(), 380);
  } else if (old) old.remove();
  after();
}
function go(screen, dir = 1) {
  if (screen === S.screen) return;
  S.stack.push(S.screen); S.screen = screen; render(dir);
}
function back() {
  const p = S.stack.pop(); if (!p) return;
  if (p === 'analyse') return back();
  S.screen = p; render(-1);
}
function rerender() { // même écran, sans transition
  const all = app.querySelectorAll(':scope > .screen'), old = all[all.length - 1]; if (!old) return render(null);
  const y = old.querySelector('.scroll') ? old.querySelector('.scroll').scrollTop : 0;
  old.insertAdjacentHTML('afterend', V[S.screen]()); const nu = old.nextElementSibling; old.remove(); nu.classList.toggle('big', S.big); finTxt(nu);
  const sc = nu.querySelector('.scroll'); if (sc) sc.scrollTop = y;
  after(true);
}
function toast(msg, ok = true) {
  const t = document.createElement('div');
  t.className = 'toast'; t.setAttribute('role', 'status');
  t.innerHTML = `${ok ? I('circle-check', 18, '#34D399', 2.2) : I('info', 18, '#C4B2FF', 2.2)}<span>${msg}</span>`;
  document.getElementById('toasts').appendChild(t);
  setTimeout(() => t.classList.add('bye'), 2200); setTimeout(() => t.remove(), 2600);
}
function sheet(html) {
  const s = document.getElementById('sheet'); clearTimeout(sheetT);
  s.innerHTML = `<div class="scrim" data-act="close"></div><div class="sheet-card" role="dialog" aria-modal="true">${html}</div>`; finTxt(s);
  s.classList.add('open');
}
let sheetT;
function closeSheet() { const s = document.getElementById('sheet'); s.classList.remove('open'); clearTimeout(sheetT); sheetT = setTimeout(() => s.innerHTML = '', 300); }

let timers = [];
function after(quiet) {
  S.tabFrom = null;
  timers.forEach(clearTimeout); timers = [];
  sayStop(); if (rec) { try { rec.abort(); } catch (e) {} rec = null; }
  mapStops.forEach(f => f()); mapStops = [];
  app.querySelectorAll('.screen:last-child .m3').forEach(mapInit);
  if (S.screen === 'bienvenue') heroCycle();
  if (['accueil', 'calendrier', 'historique', 'profil'].includes(S.screen)) v3Home();
  if (['calendrier', 'historique'].includes(S.screen)) v8After();
  if (S.screen === 'accueil') { try { localStorage.setItem('cplie-entree', '1'); } catch (e) {} }
  if (S.screen === 'lecture') lectureAnim();
  if (S.screen === 'dossier') dossierAnim();
  if (S.screen === 'reel') { winAnim(); setTimeout(payWarm, 800); const rv = app.querySelector('.screen:last-child .rv'); if (rv && !matchMedia('(prefers-reduced-motion: reduce)').matches) { for (let t = 420; t < 1800; t += 130) timers.push(setTimeout(() => hap(4), t)); timers.push(setTimeout(() => hap([18, 40, 26]), 1850)); } }
  if (typeof instChip === 'function') instChip();
  if (S.screen === 'scan') camStart(); else camStop();
  app.classList.toggle('real', ['scan', 'lecture', 'reel', 'banc', 'dossier'].includes(S.screen));
  if (S.screen === 'analyse') {
    const sc = app.querySelector('.screen:last-child'), hx = sc.querySelector('.hx'), st = sc.querySelector('.an-status'), d = SCANS[S.doc] || SCANS.caf;
    const bar = sc.querySelector('.an-prog i'), pct = sc.querySelector('.an-pct'), beams = sc.querySelector('.hx-beams');
    const at = (ms, f) => timers.push(setTimeout(f, ms));
    const GL = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789€#%';
    const scramble = el => { const fin = el.dataset.final; if (!/\d/.test(fin)) return; const t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 700); el.textContent = p >= 1 ? fin : fin.split('').map((c, i) => c === ' ' || i < fin.length * p ? c : GL[Math.floor(Math.random() * GL.length)]).join(''); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    let pv = 0; const prog = (to, dur) => { const from = pv, t0 = performance.now(); const f = t => { if (S.screen !== 'analyse') return; const p = Math.min(1, (t - t0) / dur); pv = from + (to - from) * p; bar.style.width = pv + '%'; pct.textContent = Math.round(pv) + ' %'; if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const step = k => sc.querySelectorAll('.as').forEach((e, i) => { e.classList.toggle('on', i === k); e.classList.toggle('ok', i < k); });
    const beam = k => {
      const tg = sc.querySelector(`.hx-paper [data-t="${k}"]`), ch = sc.querySelector(`[data-c="${k}"]`); if (!tg || !ch) return;
      const R = sc.getBoundingClientRect(), a = tg.getBoundingClientRect(), c = ch.getBoundingClientRect();
      const x1 = a.left + a.width / 2 - R.left, y1 = a.top + a.height / 2 - R.top, x2 = c.left + c.width / 2 - R.left, y2 = c.top + 4 - R.top;
      const col = ch.classList.contains('r') ? '#FF5C7A' : ch.classList.contains('y') ? '#FFD23F' : '#C4B2FF';
      const dpath = `M${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + 60).toFixed(1)}, ${x2.toFixed(1)} ${(y2 - 70).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'bm');
      g.innerHTML = `<path d="${dpath}" stroke="${col}" stroke-width="5" fill="none" opacity=".35" filter="blur(3px)" pathLength="100" class="bm-p"/><path d="${dpath}" stroke="${col}" stroke-width="1.8" fill="none" pathLength="100" class="bm-p"/><circle r="4" fill="#fff" style="filter:drop-shadow(0 0 6px ${col})"><animateMotion dur=".55s" fill="freeze" path="${dpath}"/></circle><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="5" fill="none" stroke="${col}" stroke-width="2" class="bm-o"/>`;
      beams.appendChild(g); setTimeout(() => g.remove(), 1500);
    };
    const T0 = 300, OCR = 900, ID = 3200, EX = 4300, HIT = 780, VER = EX + 4 * HIT + 200, THINK = VER + 3 * 620 + 500, DONE = THINK + 1000;
    at(T0, () => { hx.classList.add('lock'); step(0); st.textContent = S.fileName ? 'Je redresse la page…' : 'Je redresse la photo…'; prog(8, 600); });
    const fit = () => { const k = Math.max(.6, Math.min(1.3, (hx.clientHeight - 36) / 296, (hx.clientWidth - 70) / 230)); sc.querySelector('.hx-sc').style.setProperty('--k', k.toFixed(3)); };
    fit();
    const paper = sc.querySelector('.pa'), ph = paper.offsetHeight;
    paper.querySelectorAll('.ob').forEach(e => e.style.setProperty('--od', ((e.offsetTop + e.offsetHeight * .5) / ph * (ID - OCR - 250)).toFixed(0) + 'ms'));
    at(OCR, () => { hx.classList.add('scan', 'ocr'); const t0 = performance.now(), dur = ID - OCR - 200; const f = t => { if (S.screen !== 'analyse') return; const p = Math.min(1, (t - t0) / dur); st.textContent = `Je lis ton courrier… ${Math.round(d.words * p)} mots`; if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); prog(32, dur); });
    at(ID, () => { hx.classList.remove('scan'); hx.classList.add('read', 'idd'); st.textContent = 'Document reconnu'; prog(40, 900); });
    at(EX, () => { hx.classList.remove('idd'); step(1); prog(64, 4 * HIT); });
    const msgs = ["Je repère l'expéditeur…", 'Je lis les montants…', 'Je cherche la date limite…', "Je repère ce qui peut t'arriver…"];
    [0, 1, 2, 3].forEach(k => at(EX + 150 + k * HIT, () => {
      hx.classList.add('hit' + k); st.textContent = msgs[k]; beam(k);
      const chip = sc.querySelector(`[data-c="${k}"]`); setTimeout(() => { if (chip) { chip.classList.add('in'); scramble(chip.querySelector('b')); } }, 420);
    }));
    at(VER, () => { hx.classList.add('verify'); step(2); st.textContent = 'Je vérifie avec les règles officielles…'; prog(88, 3 * 620 + 300); });
    [0, 1, 2].forEach(k => { at(VER + 150 + k * 620, () => sc.querySelector(`[data-v="${k}"]`).classList.add('in')); at(VER + 150 + k * 620 + 480, () => sc.querySelector(`[data-v="${k}"]`).classList.add('ok')); });
    at(THINK, () => { hx.classList.remove('verify'); hx.classList.add('think'); step(3); st.textContent = 'Je prépare tes solutions…'; prog(100, 900); });
    at(DONE, () => { hx.classList.remove('think'); hx.classList.add('done'); step(4); st.textContent = `Décodé en 11 s · ${d.found}`; });
    at(DONE + 1200, () => { S.stack = ['accueil']; S.screen = 'resultat'; S.highlight = false; render(1); });
  }
  if (!quiet) {
    const sc = app.querySelector('.screen:last-child');
    requestAnimationFrame(() => requestAnimationFrame(() => sc.querySelectorAll('.dash,.points').forEach(e => e.classList.add('go'))));
    sc.querySelectorAll('[data-countint]').forEach(el => { const to = +el.dataset.countint, t0 = performance.now(); const st = t => { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); });
  }
  if (!quiet) app.querySelectorAll('.screen:last-child [data-roll]').forEach(el => {
    const fr = +el.dataset.roll, to = +el.dataset.to, t0 = performance.now() + 500, dur = 1400;
    el.textContent = fmtE(fr);
    const step = t => { const p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 4); el.textContent = fmtE(Math.round((fr + (to - fr) * e) * 100) / 100); if (p < 1) requestAnimationFrame(step); else el.closest('.find')?.classList.add('landed'); };
    requestAnimationFrame(step);
  });
  if (!quiet) app.querySelectorAll('.screen:last-child [data-countmin]').forEach(el => {
    const to = +el.dataset.countmin, t0 = performance.now() + 250, dur = 1300;
    const step = t => { const p = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - p, 3); el.textContent = fmtMin(Math.round(to * e)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  if (!quiet) app.querySelectorAll('.screen:last-child [data-count]').forEach(el => {
    const to = +el.dataset.count, t0 = performance.now(), dur = 700;
    const step = t => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = fmtE(Math.round(to * e * 100) / 100); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

app.addEventListener('click', e => {
  const lw = e.target.closest('[data-law]');
  if (lw) { e.stopPropagation(); return sheet(lawSheet(lw.dataset.law)); }
  const wh = e.target.closest('[data-who]');
  if (wh) return sheet(whoSheet(+wh.dataset.who));
  const mv = e.target.closest('[data-mview],[data-mplay]');
  if (mv) { const root = mv.closest('.m3'), m = root && root._m; if (!m) return;
    if (mv.dataset.mview) { m.mode = mv.dataset.mview; if (m.mode === 'over' && m.tilt < 20) m.tilt = 54; root.querySelectorAll('[data-mview]').forEach(x => x.classList.toggle('on', x === mv)); if (!m.playing) m.setPlay(true); }
    else m.setPlay(!m.playing);
    return; }
  const b = e.target.closest('[data-go],[data-act],[data-tab],[data-sol],[data-scan],[data-open],[data-day],[data-cal],[data-months]');
  if (!b) return;
  const ds = b.dataset;
  if (ds.go && (ds.go === 'solutions' || ds.go === 'reponse') && S.screen === 'resultat' && !unlocked()) { S.after = ds.go; return (sheet(paywall()), pwQuick()); }
  if (ds.go) { if (ds.close) closeSheet(); if (ds.go === 'scan') { S.fileName = null; if (S.screen !== 'scan') resetPages(); } if (ds.reset) S.stack = []; return go(ds.go, ds.go === 'accueil' && ds.reset ? 0 : 1); }
  if (ds.tab) { S.stack = []; const from = S.screen; S.tabFrom = TABS.indexOf(from); S.screen = ds.tab; S.selDay = null; return render(0); }
  if (ds.sol !== undefined) { S.sol = +ds.sol; return rerender(); }
  if (ds.scan) { S.scanDoc = ds.scan; return rerender(); }
  if (ds.open && dosGet('ex-' + ds.open)) { S.dosId = 'ex-' + ds.open; return go('fiche', 1); } // exemple déjà essayé : sa fiche
  if (ds.open) { S.doc = ds.open; if (S.sent[ds.open]) return toast('Ce courrier est déjà réglé'); return startDemoReal(ds.open); } // exemples : le nouveau parcours (scanner → gain → solution)
  if (ds.day !== undefined) { S.selDay = +ds.day === S.selDay ? null : (+ds.day || null); return rerender(); }
  if (ds.cal) { S.calM += +ds.cal; if (S.calM < 0) { S.calM = 11; S.calY--; } if (S.calM > 11) { S.calM = 0; S.calY++; } S.selDay = null; return rerender(); }
  if (ds.months) { S.months = Math.max(2, Math.min(12, S.months + +ds.months)); return rerender(); }
  switch (ds.act) {
    case 'skipwel': S.stack = []; S.screen = 'accueil'; return render(1);
    case 'back': return back();
    case 'toast': return toast(ds.msg, false);
    case 'quote': S.highlight = !S.highlight; return rerender();
    case 'shoot': {
      S.doc = S.scanDoc; S.fileName = null;
      const sc = app.querySelector('.screen:last-child'); sc.classList.add('shot');
      return setTimeout(() => go('analyse', 0), 420);
    }
    case 'copy': {
      (navigator.clipboard ? navigator.clipboard.writeText(letterPlain()) : Promise.reject()).then(() => toast('Lettre complète copiée')).catch(() => toast('Lettre prête à copier (démo)'));
      return;
    }
    case 'sent': closeSheet(); S.sent[S.doc] = 'Envoyée'; return plieFX({ gain: S.doc === 'recouv' ? 69 : 0, lbl: 'Frais refusés', org: (DOCS[S.doc] || {}).org, sent: 1 }, () => go('regle', 0));
    case 'send': return sheet(sendSheet());
    case 'copyopen': { try { navigator.clipboard && navigator.clipboard.writeText(letterPlain()); } catch (e) {} toast('Lettre complète copiée : colle-la dans ta messagerie CAF'); return; }
    case 'snap': return snap();
    case 'camhelp': S.camHelp = true; return camStart(true);
    case 'pgdel': { const i = +ds.i, p = S.pages.splice(i, 1)[0]; if (p && !(S.real && S.real.pages.includes(p))) URL.revokeObjectURL(p.url); S.pgSel = null; updStrip(false); return toast(`Page ${i + 1} retirée`); }
    case 'pgview': return pgView(ds.i == null ? null : +ds.i);
    case 'pgmove': { const i = S.pgSel, j = i + +ds.d; if (i == null || j < 0 || j >= S.pages.length) return; [S.pages[i], S.pages[j]] = [S.pages[j], S.pages[i]]; S.pgSel = j; return updStrip(false); }
    case 'stagetap': return stageTap(e);
    case 'camretry': return camStart(true).then(() => { if (CAM_ST === 'denied') toast('L\'appareil photo est encore bloqué', false); });
    case 'camnative': { const sc = camOn(); return sc && sc.querySelector('[data-file="cam"]').click(); }
    case 'lotrun': return lotRun();
    case 'lotopen': { const it = S.lot.find(x => x.id === +ds.i); if (!it || !it.R) return; S.real = it.R; return go('reel', 1); }
    case 'lotdel': { const it = S.lot.find(x => x.id === +ds.i); if (!it || S.lotOn) return; lotFree(it); S.lot = S.lot.filter(x => x !== it); return rerender(); }
    case 'lotgroup': return lotGroup();
    case 'lotsplit': return lotSplit(+ds.i);
    case 'scandone': {
      if (!S.pages.length) return toast('Prends d\'abord ton courrier en photo', false);
      if (!canAnalyse()) return sheet(noEngine());
      return startReal();
    }
    case 'torch': {
      if (!CAM) return toast(CAM_ST === 'none' ? 'Le flash marche avec l\'appareil photo en direct' : 'Le flash s\'allume quand l\'appareil photo est ouvert', false);
      if (!CAM.caps.torch) return toast('Pas de flash sur cet appareil photo', false);
      CAM.torch = !CAM.torch;
      CAM.track.applyConstraints({ advanced: [{ torch: CAM.torch }] }).catch(() => { CAM && (CAM.torch = false); b.classList.remove('on'); toast('Le flash n\'a pas pu s\'allumer', false); });
      b.classList.toggle('on', CAM.torch); b.innerHTML = I(CAM.torch ? 'zap' : 'zap-off', 19, 'currentColor', 2.2); return;
    }
    case 'bancrun': return bancRun();
    case 'bancopen': { const it = S.banc[+ds.i]; if (!it || !it.data) return; S.real = { pages: it.pages, lang: 'fr', data: it.data, bench: it.id, rec: it.rec }; return go('reel', 1); }
    case 'regler': { // paywall (sauf démo, banc d'essai ou solution déjà débloquée)
      const R = S.real;
      if (freeDemo(R)) { R.paid = true; return openDossier(); }
      if (R && R.data && R.data.courrier !== false && !R.bench && !R.dossier && !R.paid && !S.premium) {
        if (R.pid = useCredit()) { R.paid = true; toast('Courrier payé : solution débloquée'); return openDossier(); }
        S.after = 'dossier'; return (sheet(paywall()), pwQuick());
      }
      return openDossier();
    }
    case 'dans': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; return answer(ds.v === '?' ? dui(1) : D.cur.choix[+ds.i]); }
    case 'dfree': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; sheet(`<div class="ds-fq"><span class="ds-ava">${brandIcon(24)}</span><small>${duk('asks')}</small></div><h3>${esc(D.cur.question)}</h3><p>${duk('freeP')}</p><div class="ds-fw"><textarea class="ds-free" data-dfree rows="4" maxlength="400" dir="auto" placeholder="${esc(duk('freePh'))}"></textarea><button class="ds-mic big" data-act="dmicfree" aria-label="${gui('speak')}">${I('mic', 22, 'currentColor', 2.2)}</button></div><p class="ds-fp">${I('mic', 13, 'currentColor', 2.4)} ${gui('voice')}</p><button class="btn" data-act="dfreego">${I('send', 18, '#fff')}${duk('freeSend')}</button>`); setTimeout(() => { const t = document.querySelector('[data-dfree]'); t && t.focus(); }, 350); return; }
    case 'dvoice': { const D = S.real && S.real.dossier; if (!D || !D.cur) return; b.dataset.act = 'dfree'; b.click(); b.dataset.act = 'dvoice'; setTimeout(() => { const m = document.querySelector('[data-act="dmicfree"]'); m && m.click(); }, 380); return; }
    case 'dmicfree': { const t = document.querySelector('[data-dfree]'); if (!t) return; const base = t.value.trim(); return listen(S.real.lang, x => { t.value = (base ? base + ' ' : '') + x; }, b); }
    case 'dmic': { const m = S.real.dossier.sol.message, inp = app.querySelector(`[data-fill="${ds.i}"]`); if (!inp) return; return listen('fr', x => { inp.value = x; inp.dispatchEvent(new Event('input', { bubbles: true })); }, b); }
    case 'say': { const R = S.real || {}, d = R.data || {}, D = R.dossier || {}, A = v => Array.isArray(v) ? v.filter(Boolean) : []; let t = '';
      if (ds.k === 'demo') { const D0 = DOCS[S.doc] || DOCS.caf, F0 = FIND[S.doc] || {}; t = [D0.headline + ' ' + (D0.amount ? fmtE(D0.amount) : ''), String(D0.summary || '').replace(/<[^>]+>/g, ''), F0.t, F0.note].filter(Boolean).join('. '); return say(t, 'fr', b); }
      if (ds.k === 'reel') t = [d.titre, d.en_clair, d.risque, d.gain && d.gain.phrase].filter(Boolean).join('. ');
      else if (ds.k === 'q' && D.cur) t = [D.cur.question, D.cur.pourquoi, ...D.cur.choix.map((c, i) => `${i + 1} : ${c}`)].filter(Boolean).join('. ');
      else if (ds.k === 'sol' && D.sol) t = [D.sol.verdict, D.sol.pourquoi, ...A(D.sol.etapes).map((e, i) => `${i + 1} : ${e.titre}. ${e.detail || ''}`), D.sol.apres].filter(Boolean).join('. ');
      else if (ds.k === 'f' && D.sol && D.sol.message) { const f = fieldsOf(D.sol.message)[+ds.i]; t = f ? f.aide : ''; }
      return t && say(t, R.lang, b); }
    case 'dfreego': { const t = document.querySelector('[data-dfree]'), v = t ? t.value.trim() : ''; if (!v) { toast(duk('freeEmpty'), false); return; } closeSheet(); return answer(v); }
    case 'dundo': { const D = S.real && S.real.dossier; if (!D || !D.qa.length) return; D.ctl && D.ctl.abort(); const x = D.qa.pop(); D.cur = x.prev; D.sol = null; D.err = null; D.busy = false; saveDossier(S.real); return rerender(); }
    case 'dretry': return nextStep();
    case 'dmens': { const D = S.real && S.real.dossier, m = D && D.cur && D.cur.mens; if (!m) return; const [each, last] = mensTxt(m, m.v); return answer(`Je choisis de payer ${eur(m.montant)} en ${m.v} mensualités : ${last !== each ? `${m.v - 1} de ${eur(each)} puis une de ${eur(last)}` : `${eur(each)} par mois`}`); }
    case 'ddoc': { const D = S.real.dossier; D.done[ds.i] = !D.done[ds.i]; b.classList.toggle('on', !!D.done[ds.i]); return; }
    case 'dtr': { S.real.dossier.tr = !S.real.dossier.tr; return rerender(); }
    case 'dcopy': { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (!m) return; dTried(); (navigator.clipboard ? navigator.clipboard.writeText(msgText(m)) : Promise.reject()).then(() => toast(duk('copied'))).catch(() => toast(duk('noCopy'), false)); return; }
    case 'dpdf': return checkHoles(() => { dTried(); dPdf(); });
    case 'dposte': return checkHoles(() => dPoste());
    case 'lppdf': return dPdf();
    case 'lpcopy': { const m = S.real.dossier.sol.message, t = lpAddr(m, ds.k); try { navigator.clipboard.writeText(t); } catch (e) {} b.classList.add('ok'); b.innerHTML = I('check', 15, 'currentColor', 2.6) + 'Copié'; return toast(ds.k === 'to' ? 'Adresse du destinataire copiée' : 'Ton adresse copiée'); }
    case 'dpdfshare': return checkHoles(() => { dTried(); dPdf('share'); });
    case 'dplie': return dPlie();
    case 'dstl': return stLetter(+ds.i);
    case 'dstlm': case 'dstlc': case 'dstlp': return stLetterGo(ds.act, +ds.i);
    case 'dnot': return closeSheet();
    case 'dprint': return checkHoles(dPrint);
    case 'dfill': { closeSheet(); const mk = app.querySelector('.screen:last-child .ds-body .ds-m'); if (mk) { mk.scrollIntoView({ block: 'center', behavior: 'smooth' }); const r = document.createRange(); r.selectNodeContents(mk); const sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); mk.closest('.ds-body').focus(); } return; }
    case 'dholesgo': { closeSheet(); const f = S.afterHoles; S.afterHoles = null; return f && f(); }
    case 'dmail': return checkHoles(() => { dTried(); dMail(); });
    case 'dcopyobj': { const m = S.real.dossier.sol.message; (navigator.clipboard ? navigator.clipboard.writeText(String(m.objet || '')) : Promise.reject()).then(() => toast(duk('objCopied'))).catch(() => toast(duk('noCopyObj'), false)); return; }
    case 'dmode': { const m = S.real.dossier.sol.message; if (m.mode === ds.v) return; m.mode = ds.v; return rerender(); }
    case 'dshare': return dShare();
    case 'realstop': { if (S.real && S.real.ctl) S.real.ctl.abort(); return back(); }
    case 'langpick': { // langue du téléphone d'abord, puis la langue choisie et le français ; recherche sans accents
      const cur = S.real && S.real.lang, ph = phoneLang(), top = [...new Set([ph, cur, 'fr'].filter(Boolean))], T = RUI.fr;
      const nrm = x => String(x).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
      const btn = l => `<button class="${l[0] === cur ? 'on' : ''}${l[0] === ph && ph !== 'fr' ? ' ph' : ''}" data-act="reallang" data-l="${l[0]}" data-q="${esc(nrm(l[1] + ' ' + l[2] + ' ' + l[0]))}"><span class="fl">${FLAG[l[0]]}</span><span class="lp-n"><b dir="auto">${l[1]}</b><small>${l[0] === ph && ph !== 'fr' ? T.phone : l[2]}</small></span><i class="lp-ok">${I('check', 13, '#fff', 3)}</i></button>`;
      sheet(`<div class="lp"><div class="lp-top"><div class="lp-h">${I('languages', 20, 'currentColor', 2.2)}<h3>${T.langT}</h3></div><p>${T.langP}</p></div>
        <div class="lp-sbar"><label class="lp-s">${I('search', 18, 'currentColor', 2.4)}<input type="search" placeholder="${T.find}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="${T.find}"></label></div>
        <div class="lp-sec"><small>${T.sug}</small><div class="lang-grid lp-grid">${top.map(c => btn(langOf(c))).join('')}</div></div>
        <div class="lp-sec"><small>${T.all} <em>${LANGS.length}</em></small><div class="lang-grid lp-grid">${LANGS.filter(l => !top.includes(l[0])).map(btn).join('')}</div></div>
        <p class="lp-none" hidden>${I('search', 16, 'currentColor', 2.4)}${T.none}</p></div>`);
      const box = document.querySelector('#sheet .lp'), inp = box && box.querySelector('input');
      inp && inp.addEventListener('input', () => { const q = nrm(inp.value.trim()); let n = 0; box.querySelectorAll('[data-q]').forEach(b => { const h = !!q && !b.dataset.q.includes(q); b.hidden = h; if (!h) n++; }); box.classList.toggle('q', !!q); box.querySelector('.lp-none').hidden = n > 0; });
      return;
    }
    case 'theme': S.theme = ds.v; try { localStorage.setItem('cplie-theme', ds.v); } catch (e) {} applyTheme(); return rerender();
    case 'reallang': { closeSheet(); if (!S.real || ds.l === S.real.lang) return; S.real.bench = null; S.real.lang = ds.l; S.stack = S.stack.filter(x => x !== 'reel'); S.screen = 'lecture'; render(0); return runReal(); }
    case 'paysheet': return sheet(`${shOb('aides')}<h3>Payer 45 € en 2 minutes</h3><p>Copie le numéro, ouvre le site officiel et colle-le. Reviens ici pour copier la clé.</p>${telepayBox(true)}${offBtn('payAmende', 'payopen')}<p class="small">Payer, c'est reconnaître l'infraction : tu ne pourras plus contester ensuite.</p><button class="btn ghost" data-act="close">Plus tard</button>`);
    case 'payopen': { try { navigator.clipboard && navigator.clipboard.writeText(TELEPAY.num); } catch (e) {} setTimeout(() => sheet(`${shOb('aides')}<h3>Tu as payé ?</h3><p>Le numéro est déjà copié : colle-le dans la 1<sup>re</sup> case. Pour la 2<sup>e</sup> case, reviens copier la clé ou tape-la, c'est juste 2 chiffres.</p>${telepayBox(true)}<button class="btn" data-act="paid">Oui, j'ai payé 45 €</button><button class="btn ghost" data-act="close">Pas encore</button>`), 400); return; }
    case 'attpick': {
      const n = needs().find(x => x.k === ds.k); if (!n) return;
      return sheet(`${shOb('dossier')}<h3>Ajouter : ${n.t.toLowerCase()}</h3><p>${n.h}</p>
        <div class="send-opts">
          <label class="send-opt"><span class="so-i v">${I('camera', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Prendre en photo</b><small>Un document papier</small></span><input type="file" accept="image/*" capture="environment" data-att="${n.k}" hidden></label>
          <label class="send-opt"><span class="so-i v">${I('file-up', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Choisir un fichier</b><small>PDF ou photo déjà sur ton téléphone</small></span><input type="file" accept="image/*,application/pdf" multiple data-att="${n.k}" hidden></label>
          <button class="send-opt sodemo" data-act="attdemo" data-k="${n.k}"><span class="so-i">${I('sparkles', 20, '#fff', 2)}</span><span class="rt"><b>Démo : ajouter un exemple</b><small>Pour tester sans vrai fichier</small></span></button>
        </div>
        `);
    }
    case 'attdemo': {
      const names = { rev: 'bulletins_salaire_juil-sept_2026.pdf', res: 'bulletin_salaire_nov_2026.pdf', chg: 'quittance_loyer_nov_2026.pdf', resil: 'confirmation_resiliation_lumio.pdf' };
      const key = S.doc + S.sol + ds.k; S.att[key] = (S.att[key] || []).concat([new File(['Document de démonstration'], names[ds.k] || 'document.pdf', { type: 'application/pdf' })]);
      closeSheet(); toast(`${names[ds.k] || 'Document'} ajouté`); return rerender();
    }
    case 'importpick': {
      return sheet(`${shOb('dossier')}<h3>Ajouter un courrier</h3><p>Plusieurs pages ? Choisis toutes les photos d'un coup, ou un PDF entier.</p>
        <div class="send-opts">
          <label class="send-opt"><span class="so-i v">${I('images', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Choisir des photos</b><small>Une ou plusieurs, dans ta galerie</small></span><input type="file" accept="image/*" multiple data-file hidden></label>
          <label class="send-opt"><span class="so-i v">${I('file-text', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Choisir un PDF</b><small>Dans tes fichiers ou téléchargements</small></span><input type="file" accept="application/pdf,.pdf" multiple data-file hidden></label>
          <button class="send-opt" data-go="lot" data-close="1"><span class="so-i v">${I('layers', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Plusieurs courriers d'un coup</b><small>Jusqu'à ${LOT_MAX} : chaque fichier = un courrier</small></span>${I('chevron-right', 16, '#A79FC4')}</button>
          ${SAMPLE_IMG ? `<button class="send-opt" data-go="banc" data-close="1"><span class="so-i v">${I('flask-conical', 20, '#6A3DFF', 2)}</span><span class="rt"><b>Banc d'essai</b><small>Tester plusieurs courriers fictifs d'un coup</small></span>${I('chevron-right', 16, '#A79FC4')}</button>` : ''}
        </div>`);
    }
    case 'share-gain': return shareGain(ds.v);
    case 'importdemo': {
      closeSheet(); return setTimeout(() => startDemoReal(), 250);
    }
    case 'paywall': S.after = ds.from === 'profil' ? 'stay' : S.doc === 'amende' ? null : 'solutions'; return (sheet(paywall()), pwQuick());
    case 'plan': { S.plan = ds.p; const c = document.querySelector('#sheet .sheet-card'); if (!c) return (sheet(paywall()), pwQuick()); c.innerHTML = paywall(); c.firstElementChild.classList.add('cv-still'); pwQuick(); return; }
    case 'paycancel': payDrop(); return closeSheet();
    case 'payconfirm': return payConfirm(b);
    case 'subscribe': { const how = pwHow(); if (!realPay()) return cvUnlocked(how);
      if (walOk(how)) { try { return WAL.pr[how].pr.show(); } catch (e) { pqLog('show:' + e.message); } } // 1 toucher : Google Pay / Apple Pay s'ouvre tout de suite
      if (window.isSecureContext && window.PaymentRequest && !(WAL.pr[how] && WAL.pr[how].ok === false)) { // réponse du téléphone pas encore arrivée : on l'attend (max ~4 s, le toucher reste valable 5 s) au lieu d'ouvrir le panneau carte
        const b = document.querySelector('#sheet .cv-pay'); if (b) b.classList.add('busy'); pqLog(how + ':attente');
        return void walWait(how, 3800).then(ok => { if (b) b.classList.remove('busy'); if (ok) { try { return WAL.pr[how].pr.show(); } catch (e) { pqLog('show2:' + e.message); } } payStart(how); }); }
      return payStart(how); }
    case 'paycard': return payStart(pwHow());
    case 'auth': return void authOpen();
    case 'me': return meSheet();
    case 'authout': authApi({ a: 'out' }).catch(() => {}); meSet(null); closeSheet(); toast('Tu es déconnecté'); return rerender();
    case 'authdel': if (S.premium && ls.get('cplie-cus')) return toast('Résilie d\'abord ton abonnement, juste en dessous de ton nom.', false);
      if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Touche encore pour tout supprimer'; return; }
      return void authApi({ a: 'del' }).then(() => { meSet(null); closeSheet(); toast('Compte supprimé'); rerender(); }).catch(() => toast('Ça n\'a pas marché. Réessaie.', false));
    case 'install': if (INSTALL) { const e = INSTALL; INSTALL = null; e.prompt(); e.userChoice.finally(() => { rerender(); instChip(); }); } return;
    case 'usefree': return cvUnlocked('free');
    case 'unsub': if (ls.get('cplie-cus')) { toast('Ouverture de ton abonnement…'); return void payApi('/pay/portal', { customer: ls.get('cplie-cus') }).then(r => { location.href = r.url; }).catch(() => toast('Impossible pour le moment. Réessaie.', false)); } S.premium = false; ls.set('cplie-premium', null); toast('Premium arrêté sur ce téléphone (mode test)'); return rerender();
    case 'attdel': { const key = S.doc + S.sol + ds.k; (S.att[key] || []).splice(+ds.i, 1); return rerender(); }
    case 'share': {
      const files = needs().flatMap(n => attOf(n.k));
      try { navigator.clipboard && navigator.clipboard.writeText(letterText().mail); } catch (e) {}
      if (navigator.canShare && navigator.canShare({ files })) navigator.share({ title: mailSubject(), text: mailBody(), files }).catch(() => {});
      else toast('Ton téléphone ne permet pas le partage ici : utilise ton appli mail et le trombone');
      return;
    }
    case 'copyk': {
      const v = ds.k === 'subj' ? mailSubject() : mailBody();
      try { navigator.clipboard && navigator.clipboard.writeText(v); } catch (e) {}
      const box = b.closest('.cp'); box && box.querySelectorAll('.tp-copy.done').forEach(x => { x.classList.remove('done'); x.innerHTML = I('copy', 15, 'currentColor', 2.2) + '<span>Copier</span>'; });
      b.classList.add('done'); b.innerHTML = I('check', 15, 'currentColor', 2.8) + '<span>Copié</span>';
      return toast(`${ds.what} copié : colle-le dans la case « ${ds.what} »`);
    }
    case 'copyv': {
      try { navigator.clipboard && navigator.clipboard.writeText(ds.v); } catch (e) {}
      const box = b.closest('.tp'); box && box.querySelectorAll('.tp-copy.done').forEach(x => { x.classList.remove('done'); x.innerHTML = I('copy', 15, 'currentColor', 2.2) + '<span>Copier</span>'; });
      b.classList.add('done'); b.innerHTML = I('check', 15, 'currentColor', 2.8) + '<span>Copié</span>';
      return toast(`${ds.what} copié${ds.what === 'Clé' ? 'e' : ''} : ${ds.v}`);
    }
    case 'paid': closeSheet(); S.sent.amende = 'Payée'; S.doc = 'amende'; return go('regle', 0);
    case 'contest': return sheet(`${shOb('justice')}<h3>Pourquoi tu n'es pas d'accord ?</h3><p>Chaque cas a sa démarche. Choisis le tien.</p><div class="who-list">${WHO.slice(1).map((w, j) => `<button class="who-row" data-who="${j + 1}"><span class="si" style="background:${w.bg}">${I(w.i, 20, w.fg, 2.2)}</span><span class="rt"><b>${w.t}</b><small>${w.s}</small></span>${I('chevron-right', 18, '#A79FC4')}</button>`).join('')}</div><button class="btn ghost" data-act="close">Plus tard</button>`);
    case 'close': payDrop(); return closeSheet();
    case 'remind': S.reminders = !S.reminders; toast(S.reminders ? 'Rappels activés : 7 jours avant et la veille' : 'Rappels désactivés', S.reminders); return rerender();
    case 'big': S.big = !S.big; ls.set('cplie-big', S.big ? '1' : null); return rerender();
    case 'restart': Object.assign(S, { stack: [], sent: {}, premium: false, freeUsed: null, gains: [], plan: 'm', sol: 0, months: 6, doc: 'caf', scanDoc: 'caf', selDay: null, calY: 2026, calM: 11 }); S.screen = 'bienvenue'; return render(0);
  }
});
document.getElementById('sheet').addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  if (b.dataset.act === 'close') closeSheet();

});
app.addEventListener('input', e => {
  if (e.target.matches('[data-mens]')) { const m = S.real.dossier.cur.mens, k = +e.target.value, [each, last] = mensTxt(m, k), sc = e.target.closest('.ds-q'); m.v = k;
    sc.querySelector('[data-mk]').textContent = k; sc.querySelector('[data-me]').textContent = eur(each); sc.querySelector('[data-ml]').textContent = last !== each ? `dernière : ${eur(last)}` : `total : ${eur(m.montant)}`;
    e.target.style.setProperty('--p', ((k - m.min) / Math.max(1, m.max - m.min) * 100).toFixed(1) + '%'); return; }
  if (e.target.matches('[data-fill]')) { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (!m) return; const F = fieldsOf(m), f = F[+e.target.dataset.fill]; if (!f) return;
    (m.fill = m.fill || {})[f.k] = e.target.value; const sc = e.target.closest('.screen'), bd = sc.querySelector('[data-dbody]'); if (bd) bd.innerHTML = bodyHTML(m);
    e.target.closest('.ds-f').classList.toggle('ok', !!e.target.value.trim()); const fn = sc.querySelector('[data-fn]'); if (fn) fn.textContent = `${F.filter(x => (m.fill[x.k] || '').trim()).length} / ${F.length}`; return; }
  if (e.target.matches('[data-dbody]')) { const m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (m) { if (isPaper(m)) { const ps = [...e.target.children].filter(c => c.classList.contains('lpar')); m.paper = ps.length ? ps.map(c => c.innerText.replace(/\n+$/, '')).join('\n\n') : e.target.innerText; } else m.corps = e.target.innerText; } return; }
  if (e.target.matches('[data-edit]')) {
    const k = e.target.dataset.edit, v = e.target.value;
    if (k === 'nom' || k === 'adr') S.prof[k] = v; else S.ov[S.doc + k] = v;
    const lt = app.querySelector('.screen:last-child .lt.screen'); if (lt) lt.outerHTML = letterHTML('screen');
    return;
  }
  if (!e.target.matches('[data-ref]')) return;
  S.refs.ref = e.target.value;
  const ok = refsOk(), sc = app.querySelector('.screen:last-child');
  sc.querySelectorAll('[data-needref]').forEach(b => b.disabled = !ok);
  const nh = sc.querySelector('[data-needhint]'); if (nh) nh.hidden = ok;
  const out = sc.querySelector('[data-refout]'); if (out) out.innerHTML = ok ? esc(S.refs.ref.trim()) : '<mark>à compléter</mark>';
  const p = sc.querySelector('[data-refpill]'); if (p) { p.textContent = ok ? '5/5 vérifiées' : '4/5 vérifiées'; p.className = 'pill ' + (ok ? 'green' : 'amber'); }
  e.target.closest('.ref-row').classList.toggle('filled', ok);
});
app.addEventListener('change', e => {
  if (e.target.matches('[data-att]')) {
    const key = S.doc + S.sol + e.target.dataset.att, fs = [...(e.target.files || [])];
    if (!fs.length) return;
    S.att[key] = (S.att[key] || []).concat(fs); closeSheet(); toast(fs.length > 1 ? `${fs.length} documents ajoutés` : `${fs[0].name} ajouté`); return rerender();
  }
  if (e.target.matches('[data-lot]')) { const fs = [...(e.target.files || [])]; e.target.value = ''; return fs.length && lotAdd(fs); }
  if (e.target.matches('[data-banc]')) { const fs = [...(e.target.files || [])]; e.target.value = ''; return fs.length && bancAdd(fs); }
  if (!e.target.matches('[data-file]')) return;
  const fs = [...(e.target.files || [])]; e.target.value = '';
  if (fs.length) addFiles(fs);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
/* ==========================================================================
   Zone « viral » : 1) carte de partage du gain (image 1080×1920, sans donnée perso)
                    2) mode pub (?pub=1 ou #pub) pour filmer des TikTok
   ========================================================================== */
const SITE_URL = 'https://matiuvu.github.io/c-plie-demo/';
/* Type de courrier en mots génériques : jamais l'organisme, le nom ou la référence */
function gainCat(d) {
  const t = ' ' + [d.type, d.titre].map(x => String(x || '')).join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '') + ' ';
  const C = [
    [/amende|contravention|radar|exces de vitesse|stationnement|\bfps\b/, 'Une amende'],
    [/impot|taxe d|taxe fonciere|fiscal|\bdgfip\b/, 'Un avis d\'impôt'],
    [/\bcaf\b|\bapl\b|\brsa\b|allocation|prime d.activite|trop.percu|\bmsa\b|france travail|pole emploi|chomage/, 'Un courrier d\'aides'],
    [/recouvrement|mise en demeure|relance|impaye|dette|creance|huissier|commissaire de justice/, 'Une relance pour une dette'],
    [/facture|abonnement|electricite|\bgaz\b|internet|telephone|\bbox\b|operateur|mobile/, 'Une facture'],
    [/loyer|\bbail\b|proprietaire|logement|syndic|charges locatives/, 'Un courrier de logement'],
    [/banque|bancaire|credit|\bpret\b|assurance|mutuelle/, 'Un courrier de banque ou d\'assurance'],
    [/sante|\bcpam\b|ameli|securite sociale|hopital/, 'Un courrier de santé']
  ];
  const m = C.find(([r]) => r.test(t)); return m ? m[1] : 'Un courrier administratif';
}
function shareGainBtn(d) {
  const { g, t } = gainOf(d || {}); if (!g && !t) return '';
  return `<div class="vg-row"><button class="vg-share" data-act="share-gain" aria-label="Partager mon gain en image">${I('share', 15, 'currentColor', 2.2)}<span>Partager mon gain</span></button></div>`;
}
const VG = { blob: null, url: null };
function vgLoadImg(src) { return new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; }); }
/* Dessine la carte. Uniquement : montant / temps, catégorie, marque, appel, adresse du site. */
async function shareCard(d, demo) {
  const { G, g, t } = gainOf(d || {}), W = 1080, H = 1920;
  try { await Promise.all(['800 64px Syne', '700 100px "Bricolage Grotesque"', '800 100px "Bricolage Grotesque"', '500 40px Onest', '600 40px Onest'].map(f => document.fonts.load(f))); } catch (e) {}
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
  const HEAD = '"Bricolage Grotesque", Onest, system-ui, sans-serif', BODY = 'Onest, system-ui, sans-serif';
  const sp = v => { if ('letterSpacing' in x) x.letterSpacing = v; };
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
  // Fond : encre violette profonde, deux lumières (marque + menthe), trame de points
  let gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#140C38'); gr.addColorStop(.55, '#0B0724'); gr.addColorStop(1, '#06041A'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
  const glow = (cx, cy, r, col) => { const q = x.createRadialGradient(cx, cy, 0, cx, cy, r); q.addColorStop(0, col); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(0, 0, W, H); };
  glow(180, 260, 980, 'rgba(106,61,255,.55)'); glow(1000, 1120, 760, 'rgba(62,240,176,.20)'); glow(540, 1960, 820, 'rgba(81,34,238,.35)');
  for (let yy = 30; yy < H; yy += 40) for (let xx = 30; xx < W; xx += 40) { const k = Math.max(0, 1 - Math.hypot(xx - 700, yy - 900) / 900); if (k > .02) { x.fillStyle = `rgba(255,255,255,${(.07 * k).toFixed(3)})`; x.fillRect(xx, yy, 2.4, 2.4); } }
  // Cadre fin
  x.strokeStyle = 'rgba(255,255,255,.10)'; x.lineWidth = 2; rr(40, 40, W - 80, H - 80, 64); x.stroke();
  // Marque : icône « Ruban lumière » + nom en Syne dégradé
  const L = 96;
  try { const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 100 100">${BRAND_SVG.replace(/@@/g, 'vg')}</svg>`; const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); const im = await vgLoadImg(u); x.drawImage(im, L, 150, 112, 112); URL.revokeObjectURL(u); } catch (e) {}
  x.font = '800 68px Syne, ' + HEAD; sp('-2px'); x.textBaseline = 'alphabetic';
  const wmW = x.measureText('C-Plié').width; gr = x.createLinearGradient(L + 140, 0, L + 140 + wmW, 0); gr.addColorStop(0, '#D9CCFF'); gr.addColorStop(.45, '#9C85FF'); gr.addColorStop(1, '#3EF0B0'); x.fillStyle = gr; x.fillText('C-Plié', L + 140, 230);
  sp('2px'); x.font = `800 22px ${BODY}`; const iaX = L + 140 + wmW + 14; gr = x.createLinearGradient(iaX, 180, iaX + 50, 214); gr.addColorStop(0, '#8F6BFF'); gr.addColorStop(1, '#5122EE'); x.fillStyle = gr; rr(iaX, 176, 52, 36, 10); x.fill(); x.fillStyle = '#fff'; x.fillText('IA', iaX + 11, 203);
  // Exemple fictif (démo) : bien visible, en haut à droite
  if (demo) { x.font = `700 27px ${BODY}`; sp('3px'); const tx = 'EXEMPLE FICTIF', tw = x.measureText(tx).width, bw = tw + 84, bx = W - L - bw; x.fillStyle = 'rgba(245,158,11,.14)'; rr(bx, 176, bw, 60, 30); x.fill(); x.strokeStyle = 'rgba(245,158,11,.45)'; x.lineWidth = 2; x.stroke(); x.fillStyle = '#F59E0B'; x.beginPath(); x.arc(bx + 34, 206, 7, 0, 7); x.fill(); x.fillStyle = '#FDE7B0'; x.fillText(tx, bx + 54, 216); }
  // Catégorie
  let y = 600; sp('0px'); x.font = `600 38px ${BODY}`; x.fillStyle = '#3EF0B0'; x.beginPath(); x.arc(L + 9, y - 13, 9, 0, 7); x.fill(); x.shadowColor = 'rgba(62,240,176,.8)'; x.shadowBlur = 18; x.fill(); x.shadowBlur = 0;
  x.fillStyle = '#B9F5DE'; x.fillText(gainCat(d || {}), L + 36, y);
  // Phrase + montant géant
  const verb = g ? (G.sens === 'recupere' ? ['Avec C-Plié, je peux', 'récupérer'] : G.sens === 'economise' ? ['Avec C-Plié, je peux', 'économiser'] : ['Avec C-Plié, je peux', 'éviter de payer']) : ['Avec C-Plié, je peux', 'gagner'];
  x.font = `600 92px ${HEAD}`; sp('-2.5px'); x.fillStyle = '#FFFFFF'; y += 140; x.fillText(verb[0], L - 4, y); y += 104; x.fillStyle = 'rgba(255,255,255,.62)'; x.fillText(verb[1], L - 4, y);
  const amt = g ? rlEur(g, g % 1 ? 2 : 0) : dur(t), unit = g ? '€' : '';
  let fs = 400; x.font = `800 ${fs}px ${HEAD}`; sp('-16px');
  while (x.measureText(amt).width + (unit ? fs * .5 : 0) > W - 2 * L && fs > 140) { fs -= 10; x.font = `800 ${fs}px ${HEAD}`; }
  y += fs * .86; const aw = x.measureText(amt).width;
  gr = x.createLinearGradient(0, y - fs * .75, 0, y); gr.addColorStop(0, '#F2FFF9'); gr.addColorStop(1, '#3EF0B0');
  x.save(); x.shadowColor = 'rgba(62,240,176,.45)'; x.shadowBlur = 80; x.fillStyle = gr; x.fillText(amt, L - fs * .05, y); x.restore();
  if (unit) { x.font = `700 ${Math.round(fs * .42)}px ${HEAD}`; sp('0px'); x.fillStyle = '#3EF0B0'; x.fillText(unit, L - fs * .05 + aw + fs * .06, y); }
  y += 90; x.font = `500 40px ${BODY}`; sp('0px'); x.fillStyle = 'rgba(255,255,255,.66)'; x.fillText(g ? (t ? `Et ≈ ${dur(t)} de paperasse en moins.` : 'Sans me prendre la tête.') : 'de paperasse en moins.', L, y);
  // Séparateur pointillé type ticket
  y = Math.min(y + 90, 1360); x.strokeStyle = 'rgba(255,255,255,.16)'; x.setLineDash([3, 14]); x.lineCap = 'round'; x.lineWidth = 4; x.beginPath(); x.moveTo(L, y); x.lineTo(W - L, y); x.stroke(); x.setLineDash([]);
  // Appel + adresse du site
  y = 1480; x.font = `700 66px ${HEAD}`; sp('-1.5px'); x.fillStyle = '#FFFFFF'; x.fillText('Un courrier qui t\'angoisse ?', L, y);
  y += 78; x.font = `500 44px ${BODY}`; sp('0px'); x.fillStyle = 'rgba(255,255,255,.7)'; x.fillText('Prends-le en photo. C\'est plié.', L, y);
  y += 70; const host = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''); x.font = `600 38px ${BODY}`; const hw = x.measureText(host).width, pw = hw + 150;
  gr = x.createLinearGradient(L, y, L + pw, y + 96); gr.addColorStop(0, '#7A55FF'); gr.addColorStop(1, '#5122EE'); x.fillStyle = gr; rr(L, y, pw, 96, 48); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.25)'; x.lineWidth = 2; rr(L + 1, y + 1, pw - 2, 94, 47); x.stroke();
  x.fillStyle = '#fff'; x.fillText(host, L + 44, y + 61);
  x.lineWidth = 5; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = '#fff'; const ax = L + 44 + hw + 30, ay = y + 48; x.beginPath(); x.moveTo(ax, ay); x.lineTo(ax + 40, ay); x.moveTo(ax + 24, ay - 16); x.lineTo(ax + 40, ay); x.lineTo(ax + 24, ay + 16); x.stroke();
  x.font = `500 26px ${BODY}`; x.fillStyle = 'rgba(255,255,255,.42)'; x.fillText(demo ? 'Exemple fictif · Analyse gratuite · C-Plié n\'est affilié à aucun organisme' : 'Analyse gratuite · C-Plié n\'est affilié à aucun organisme', L, H - 116);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
async function shareGain(v) {
  const R = S.real; if (!R || !R.data) return;
  const name = 'c-plie-gain.png';
  if (v === 'go' || v === 'dl') {
    if (!VG.blob) return;
    const f = new File([VG.blob], name, { type: 'image/png' });
    if (v === 'go' && navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], text: `C-Plié m'a aidé avec un courrier. Essaie : ${SITE_URL}` }); } catch (e) {}
      return;
    }
    const a = document.createElement('a'); a.href = VG.url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    return toast('Image enregistrée dans tes téléchargements');
  }
  const canFiles = (() => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(['x'], { type: 'image/png' })], name, { type: 'image/png' })] })); } catch (e) { return false; } })();
  sheet(`<div class="vg-sheet"><div class="vg-prev" data-vgprev><i class="vg-load"></i></div>
    <div class="vg-txt"><h3>Partage ton gain</h3><p>${I('shield-check', 15, 'currentColor', 2.4)}<span>Ni ton nom, ni ton adresse, ni ta référence. Juste le montant et le type de courrier.</span></p></div>
    <div class="vg-btns">${canFiles ? `<button class="btn" data-act="share-gain" data-v="go" disabled>${I('share', 18, '#fff', 2.2)}Partager l'image</button><button class="btn ghost" data-act="share-gain" data-v="dl" disabled>${I('download', 18, 'currentColor', 2.2)}Enregistrer</button>` : `<button class="btn" data-act="share-gain" data-v="dl" disabled>${I('download', 18, '#fff', 2.2)}Enregistrer l'image</button>`}</div></div>`);
  const blob = await shareCard(R.data, !!(R.demo || R.data.demo));
  if (VG.url) URL.revokeObjectURL(VG.url); VG.blob = blob; VG.url = URL.createObjectURL(blob);
  const box = document.querySelector('#sheet [data-vgprev]'); if (!box) return;
  box.innerHTML = `<img src="${VG.url}" alt="Aperçu de l'image à partager">`; box.classList.add('on');
  document.querySelectorAll('#sheet [data-act="share-gain"]').forEach(b => b.disabled = false);
}

/* ---------- Mode pub : ?pub=1 ou #pub ---------- */
const PUB = (() => { try { const q = new URLSearchParams(location.search); return q.get('pub') === '1' || /^#pub\b/.test(location.hash); } catch (e) { return false; } })();
const pubSleep = ms => new Promise(ok => setTimeout(ok, ms));
async function pubUntil(f, ms = 40000) { const t0 = Date.now(); while (!f()) { if (Date.now() - t0 > ms) throw new Error('pub: délai dépassé'); await pubSleep(80); } }
const pubQ = sel => app.querySelector('.screen:last-child ' + sel);
function pubFinger() {
  let f = document.getElementById('pubf');
  if (!f) { f = document.createElement('div'); f.id = 'pubf'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<i></i>'; app.appendChild(f); const r = app.getBoundingClientRect(); f.style.transform = `translate(${r.width * .78}px,${r.height + 60}px)`; }
  return f;
}
/* Le faux doigt glisse jusqu'à l'élément, appuie (onde), puis l'action se fait */
async function pubTap(sel, act) {
  const el = typeof sel === 'string' ? pubQ(sel) : sel; if (!el) return false;
  const f = pubFinger(), a = app.getBoundingClientRect(), r = el.getBoundingClientRect();
  const px = Math.min(r.width * .62, r.width - 28), py = r.height / 2;
  f.classList.add('on'); f.style.transform = `translate(${(r.left - a.left + px).toFixed(1)}px,${(r.top - a.top + py).toFixed(1)}px)`;
  await pubSleep(720);
  f.classList.remove('tap'); void f.offsetWidth; f.classList.add('tap'); el.classList.add('pub-press');
  await pubSleep(170);
  el.classList.remove('pub-press'); act ? act() : el.click();
  await pubSleep(380); f.classList.remove('on');
  return true;
}
function pubScroll(to, ms = 900) {
  const sc = pubQ('.scroll'); if (!sc) return pubSleep(0);
  const from = sc.scrollTop, end = typeof to === 'number' ? to : Math.max(0, to.getBoundingClientRect().top - sc.getBoundingClientRect().top + from - 16), t0 = performance.now();
  return new Promise(ok => { const s = now => { const k = Math.min(1, (now - t0) / ms), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; sc.scrollTop = from + (end - from) * e; k < 1 ? requestAnimationFrame(s) : ok(); }; requestAnimationFrame(s); });
}
async function pubRun() {
  const H = document.documentElement; H.classList.add('pub-run');
  try {
    if (S.screen !== 'bienvenue') { S.stack = []; S.screen = 'bienvenue'; render(0); }
    await pubSleep(900);
    await pubTap('.aw-cta', () => startDemoReal());                       // « Scanner mon premier courrier »
    await pubUntil(() => S.screen === 'reel', 20000);                       // scanner (~9 s) : feuille cadrée, redressée, 5 pièges surlignés
    await pubSleep(4300);                                                   // révélation « jusqu'à 1 248 € » : le gain se compte
    await pubTap('.dock .ds-go');                                           // « Débloquer ma solution »
    await pubUntil(() => S.screen === 'dossier');
    for (let i = 0; i < 4; i++) {                                           // réponses : un toucher chacune
      await pubUntil(() => pubQ('.ds-c') || (S.real && S.real.dossier && S.real.dossier.sol), 15000);
      if (S.real.dossier.sol) break;
      await pubSleep(650); const c = pubQ('.ds-c'); if (!c) break; await pubTap(c);
      await pubUntil(() => !pubQ('.ds-q.leaving'), 4000).catch(() => {});
    }
    await pubUntil(() => S.real && S.real.dossier && S.real.dossier.sol && pubQ('.ds-letter'), 15000);
    await pubSleep(2600);                                                   // « Ne paie pas : envoie ta lettre » : la solution est prête
    const l = pubQ('.ds-letter'); if (l) { await pubScroll(l, 1300); await pubSleep(1500); }
    pubEnd();
  } catch (e) { pubEnd(); }
  H.classList.remove('pub-run');
}
function pubEnd() {
  const o = document.createElement('div'); o.className = 'pub-end';
  o.innerHTML = `<div class="pe-in"><span class="pe-logo">${logo(40)}</span><h2>Ton courrier ?<br><em>C'est plié.</em></h2><p>Analyse gratuite. Solution prête en 1 minute.</p><span class="pe-url">${SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span><small>Exemple fictif · C-Plié n'est affilié à aucun organisme</small></div><button class="pe-again" aria-label="Rejouer">${I('play', 16, 'currentColor', 2.4)}Rejouer</button>`;
  o.querySelector('.pe-again').addEventListener('click', () => { o.remove(); S.real = null; S.stack = []; S.screen = 'bienvenue'; render(0); pubRun(); });
  app.appendChild(o);
}
function pubBoot() {
  if (!PUB) return;
  document.documentElement.classList.add('pub');
  const auto = /[?&]go=1\b/.test(location.search);
  if (auto) return void setTimeout(pubRun, 300);
  const o = document.createElement('div'); o.className = 'pub-go';
  o.innerHTML = `<div class="pg-in"><span class="pg-k">Mode pub</span><h2>Prêt à filmer</h2><ol><li>Lance l'enregistrement d'écran.</li><li>Reviens ici et touche l'écran.</li><li>La démo se joue seule (≈ 30 s).</li></ol><span class="pg-tap">${I('play', 18, 'currentColor', 2.4)}Toucher pour démarrer</span></div>`;
  o.addEventListener('click', () => {
    try { const d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen || (() => {})).call(d); } catch (e) {}
    o.classList.add('bye'); setTimeout(() => { o.remove(); pubRun(); }, 700);
  }, { once: true });
  app.appendChild(o);
}
/* ---------- Reçu par « Partager » (Android) : texte d'un e-mail ou d'un SMS, PDF, photos ----------
   Le texte est mis en page comme une feuille (image) : l'analyse le lit comme un courrier. */
function textPages(text, title) {
  const W = 1240, H = 1754, P = 110, FS = 30, LH = 46, maxW = W - 2 * P, out = [];
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  x.font = `${FS}px Onest, Arial, sans-serif`;
  const lines = [];
  (title ? title + '\n\n' : '').concat(text).replace(/\r/g, '').split('\n').forEach(par => {
    if (!par.trim()) return lines.push('');
    let cur = '';
    par.split(/\s+/).forEach(w => { const t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    lines.push(cur);
  });
  const per = Math.floor((H - 2 * P) / LH);
  for (let p = 0; p < lines.length && p < 6 * per; p += per) {
    x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.fillStyle = '#16131F'; x.font = `${FS}px Onest, Arial, sans-serif`;
    lines.slice(p, p + per).forEach((l, i) => x.fillText(l, P, P + FS + i * LH));
    out.push(new Promise(r => cv.toBlob(b => r(new File([b], 'texte-partage-' + (out.length + 1) + '.png', { type: 'image/png' })), 'image/png')));
  }
  return Promise.all(out);
}
async function shareIn() {
  if (!/[?&]partage=1\b/.test(location.search)) return;
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
  try {
    const c = await caches.open('cplie-share'), r = await c.match('/__partage/infos'); if (!r) return;
    const inf = await r.json(), files = [];
    for (let i = 0; i < inf.n; i++) { const f = await c.match('/__partage/f' + i); if (f) files.push(new File([await f.blob()], decodeURIComponent(f.headers.get('x-name') || 'fichier'), { type: f.headers.get('content-type') || '' })); }
    for (const k of await c.keys()) await c.delete(k);
    const txt = [inf.text, inf.url].filter(Boolean).join('\n').trim();
    if (txt.length > 15) files.push(...await textPages(txt, inf.title));
    if (!files.length) return toast('Rien à lire dans ce partage', false);
    if (S.screen === 'bienvenue') { S.stack = []; S.screen = 'accueil'; render(null); }
    toast('Reçu ! Je prépare la lecture…');
    addFiles(files);
  } catch (e) { console.warn('partage', e && e.message); }
}
/* ---------- Compte : Google en 1 toucher, sans mot de passe ----------
   Le serveur vérifie la connexion (worker, /auth). Sert à retrouver son Premium sur un autre téléphone. L'administrateur voit « Mon tableau ». */
const GID = '__GID__'; // identifiant public de l'appli chez Google (prototype/src/google-id.txt) ; vide = comptes masqués
let ME = (() => { try { return GID && ls.get('cplie-ses') ? JSON.parse(ls.get('cplie-me')) : null; } catch (e) { return null; } })();
const authApi = b => payApi('/auth', { ...b, ...(b.a === 'google' ? {} : { t: ls.get('cplie-ses') }) });
function meSet(u) { // u : compte renvoyé par le serveur, ou null
  ME = u ? { email: u.email, name: u.name, admin: !!u.admin } : null; ls.set('cplie-me', ME ? JSON.stringify(ME) : null);
  if (!u) return ls.set('cplie-ses', null);
  if (u.t) ls.set('cplie-ses', u.t); if (u.admin) ls.set('cplie-moi', '1');
  if (u.cus && u.cus !== ls.get('cplie-cus')) { ls.set('cplie-cus', u.cus); premSync(); }
}
const premSync = () => payApi('/pay/premium', { customer: ls.get('cplie-cus') }).then(r => { // l'abonnement est-il toujours actif ?
  if (!!r.active === !!S.premium) return; S.premium = !!r.active; ls.set('cplie-premium', r.active ? '1' : null); rerender();
}).catch(() => {});
const meLink = cus => { if (ME && cus) authApi({ a: 'link', cus }).catch(() => {}); };
let gsiJs = null;
const loadGsi = () => gsiJs || (gsiJs = new Promise((ok, ko) => { const t = document.createElement('script'); t.src = 'https://accounts.google.com/gsi/client'; t.onload = ok; t.onerror = () => { gsiJs = null; ko(); }; document.head.appendChild(t); }));
const inApp = /musical_ly|bytedance|tiktok|instagram|FBAN|FBAV|snapchat|; wv\)/i.test(navigator.userAgent); // Google refuse la connexion dans ces navigateurs
function authSheet() {
  return `<div class="au"><div class="au-top"><span class="au-mk">${brandIcon(30)}<b>C-Plié</b></span><button class="au-r" data-act="close" aria-label="Fermer">${I('x', 18, 'currentColor', 2.4)}</button></div>
    <h3>Ton compte<span>Retrouve ton Premium sur tous tes téléphones.</span></h3>
    ${inApp ? `<p class="au-sub">Google bloque la connexion ici. Ouvre C-Plié dans Chrome ou Safari, puis reviens dans Profil.</p>` : `<div class="au-g" aria-live="polite"><span class="au-ld">Chargement…</span></div>`}
    <p class="au-tr">${I('lock', 13, 'currentColor', 2.4)}Sans mot de passe · tes courriers n'y sont pas enregistrés</p>
    <p class="au-leg">On garde seulement ton prénom, ton e-mail et ton abonnement. Tu peux supprimer ton compte quand tu veux. <a href="confidentialite">Confidentialité</a> · <a href="conditions">Conditions</a></p>
  </div>`;
}
async function authOpen() {
  sheet(authSheet()); const c = document.querySelector('#sheet .sheet-card'); if (c) c.classList.add('au-sheet'); if (inApp) return;
  const box = c.querySelector('.au-g');
  try {
    await loadGsi(); if (!box.isConnected) return;
    google.accounts.id.initialize({ client_id: GID, callback: authIn, ux_mode: 'popup' });
    box.textContent = ''; google.accounts.id.renderButton(box, { theme: 'outline', size: 'large', shape: 'pill', text: 'continue_with', locale: 'fr', width: Math.min(400, Math.round(box.clientWidth)) });
  } catch (e) { box.innerHTML = '<span class="au-ld">Google ne répond pas. Vérifie ton réseau et réessaie.</span>'; }
}
async function authIn(r) {
  try { const u = await authApi({ a: 'google', cred: r.credential, cus: ls.get('cplie-cus') }); meSet(u); closeSheet(); hap([16, 40, 24]); toast(u.name ? `Bienvenue ${u.name}` : 'Tu es connecté'); rerender(); }
  catch (e) { toast('Connexion impossible. Réessaie.', false); }
}
function meSheet() {
  sheet(`<div class="au"><div class="au-top"><span class="au-mk">${brandIcon(30)}<b>C-Plié</b></span><button class="au-r" data-act="close" aria-label="Fermer">${I('x', 18, 'currentColor', 2.4)}</button></div>
    <h3>${esc(ME.name || 'Ton compte')}<span class="au-ml">${esc(ME.email)}</span></h3>
    <button class="au-btn g" data-act="authout">Se déconnecter</button>
    <button class="au-del" data-act="authdel">Supprimer mon compte</button></div>`);
  const c = document.querySelector('#sheet .sheet-card'); if (c) c.classList.add('au-sheet');
}
const meCard = () => ME ? `<button class="card me" data-act="me"><span class="avatar">${esc((ME.name || ME.email).slice(0, 1).toUpperCase())}</span><div><b>${esc(ME.name || 'Mon compte')}</b><small>${esc(ME.email)}</small></div>${I('chevron-right', 18, 'currentColor', 2.2)}</button>`
  : GID ? `<button class="card me" data-act="auth">${ob('perso', 64)}<div><b>Créer mon compte</b><small>Ou se connecter, avec Google</small></div>${I('chevron-right', 18, 'currentColor', 2.2)}</button>`
  : `<div class="card me"><span class="avatar">IM</span><div><b>Inès Moreau</b><small>Compte de démonstration (fictif)</small></div></div>`;
/* Installer C-Plié sur l'écran d'accueil (Chrome Android) : l'appli apparaît alors dans « Partager » */
let INSTALL = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); INSTALL = e; if (S.screen === 'profil') rerender(); instChip(); });
addEventListener('appinstalled', () => { INSTALL = null; toast('C-Plié est installé ✓'); if (S.screen === 'profil') rerender(); instChip(); });
function instChip() { // bouton « Installer » (si Chrome le propose) : flottant sur la bienvenue, dans l'en-tête sur l'accueil
  const c = app.querySelector('.inst-chip:not(.in)'), sc = app.querySelector('.screen:last-child'), h = sc && sc.querySelector('.inst-chip.in');
  if (!INSTALL || S.screen !== 'bienvenue') c && c.remove();
  if (!INSTALL) return h && h.remove();
  if (S.screen === 'accueil') { const b = sc && sc.querySelector('.dz-bell'); return !h && b && b.insertAdjacentHTML('beforebegin', instBtn()); }
  if (S.screen !== 'bienvenue' || c) return;
  const n = document.createElement('button'); n.className = 'inst-chip'; n.dataset.act = 'install'; n.innerHTML = `${I('download', 15, 'currentColor', 2.4)}<span>Installer l'appli</span>`; app.appendChild(n);
}
if (ls.get('cplie-premium') === '1') S.premium = true;
if (ls.get('cplie-big') === '1') S.big = true;
// Déjà venu : on ouvre directement l'appli (l'accueil). ?bienvenue pour revoir la page d'arrivée.
try { if (S.screen === 'bienvenue' && localStorage.getItem('cplie-entree') === '1' && !/[?&]bienvenue\b/.test(location.search)) S.screen = 'accueil'; } catch (e) {}
render(null);
shareIn();
pubBoot();
if (window.isSecureContext && window.PaymentRequest && !S.premium) setTimeout(() => (window.requestIdleCallback || (f => f()))(() => walPrep()), 1500); // Google Pay prêt avant même d'arriver au paiement
if (SID) payBackSid();
else if (ls.get('cplie-cus')) premSync();
if (ME) authApi({ a: 'me' }).then(meSet).catch(e => { if (e && e.code === 'session') { meSet(null); rerender(); } });

