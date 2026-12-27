/* C-Plié IA — l'appli. Les courriers d'exemple sont fictifs.
   Fichiers de js/ assemblés dans l'ordre par build.py : un seul script classique, sans framework. */
const ICONS = __ICONS__;
const I = (n, s = 20, c = 'currentColor', w = 2) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ''}</svg>`;
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Dates et montants ---------- */
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_L = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
const JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
/* « 1 248,50 » écrit directement. L'outil de langues du téléphone (toLocaleString) bloquait la page 70 ms à sa première utilisation, et un compteur animé le relançait à chaque image. */
const nbFR = (n, dec = n % 1 ? 2 : 0, en) => { const p = 10 ** dec, [e, d] = (Math.round(Math.abs(n) * p + 1e-6) / p).toFixed(dec).split('.'); return (n < 0 ? '-' : '') + e.replace(/\B(?=(\d{3})+$)/g, en ? ',' : '\u202f') + (d ? (en ? '.' : ',') + d : ''); };
const jISO = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; // le jour d'ici, « 2026-12-27 »
const fmtE = n => nbFR(n) + '\u00a0€';
const nrm = x => String(x).toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''); // sans majuscule ni accent, pour comparer
const fmtS = d => `${d.getDate() === 1 ? '1er' : d.getDate()}\u00a0${MOIS[d.getMonth()]}`; // « 2 janv. »
const NOW0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const nbsp = t => String(t).replace(/(\d)\s(?=\d{3}(?!\d))/g, '$1\u00a0').replace(/(\d)\s€/g, '$1\u00a0€') // un montant ne se coupe jamais en deux lignes, « semble-t-elle » et « e-mail » non plus
  .replace(/(\d{1,2}(?:er)?)\s(?=(?:janv|févr|mars\b|avr|mai\b|juin\b|juil|août|sept|oct|nov|déc)[\p{L}.]*)/giu, '$1\u00a0') // « 2 janvier » non plus
  .replace(/(\d)\s(?=(?:points?|jours?|mois|ans?|semaines?|heures?|minutes?|min|h|km|fois|%|days?|días?|mes(?:es)?)(?![\p{L}]))/giu, '$1\u00a0').replace(/(\d\u00a0h)\s(?=\d\d)/g, '$1\u00a0') // « 1 point », « 45 jours », « 10 h 00 » non plus
  .replace(/(\p{L})-(?=(?:t-)?(?:tu|ils?|elles?|on|nous|vous|les?|la|lui|leur|moi|toi|y|en|ce|ci|là|mails?)(?!\p{L}))/giu, '$1\u2011');
const sous = t => nbsp(t).replace(/(\d)[,.]00(?=\s*€)/g, '$1'); // « 289,00 € » se lit « 289 € »
const maj = t => String(t || '').trim().replace(/^./, c => c.toUpperCase());

/* ---------- Mémoire du téléphone ---------- */
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} } };
// Mémoire de l'onglet, oubliée quand on le ferme : « 1 » = la personne est déjà dans l'appli, « 2 » = partie payer, elle va revenir (voir DIRECTE dans shell.html)
const onglet = v => { try { return v ? sessionStorage.setItem('cplie-onglet', v) : sessionStorage.getItem('cplie-onglet'); } catch (e) { return null; } };

/* ---------- État de l'appli ---------- */
const S = { screen: 'bienvenue', stack: [], reminders: ls.get('cplie-rappels') !== '0', selDay: null, big: false, pages: [] };
const V = {}; // les écrans : V.accueil(), V.fiche()…

/* ---------- Morceaux d'écran communs ---------- */
const hdr = (title, right = '') => `<header class="tb"><button class="ib" data-act="back" aria-label="Retour">${I('chevron-left', 24, 'currentColor', 2)}</button><h2>${title}</h2>${right || '<span></span>'}</header>`;
/* l'en-tête de toutes les pages d'un courrier : qui écrit, tapé à la machine sur une étiquette. C'est leur voix ; la nôtre est l'affiche, juste dessous */
const eti = t => `<span class="eti" dir="auto" style="--n:${String(t).length}">${esc(t)}</span>`; // --n : le nombre de lettres, pour qu'un long nom tienne en entier
const hdrC = (org, right = '') => `<header class="tb tc"><button class="ib" data-act="back" aria-label="Retour">${I('chevron-left', 24, 'currentColor', 2)}</button><h2>${eti(org)}</h2><span class="tc-d">${right}</span></header>`;
const btn = (at, ic, t, cls = '') => `<button class="btn ${cls}" ${at}>${ic ? I(ic, 20, 'currentColor', 2) : ''}${t}</button>`;
/* une question, une valeur : [libellé, valeur déjà échappée, précision, couleur] */
const kvs = F => F.length ? `<div class="kvs">${F.map(([k, v, q, c]) => `<div class="kv ${v.length > 17 ? 'col' : ''} ${c || ''}"><span><b>${k}</b>${q ? `<small dir="auto">${esc(String(q))}</small>` : ''}</span><strong dir="auto">${v}</strong></div>`).join('')}</div>` : '';
const sw = (on, at, label) => `<button role="switch" aria-checked="${!!on}" aria-label="${label}" class="itr ${on ? 'on' : ''}" ${at}><i>${I('check', 14, 'currentColor', 3)}</i></button>`;
const pli = (t, n, h) => `<details class="dt"><summary><b>${t}</b>${n ? `<small>${n}</small>` : ''}${I('chevron-down', 22, 'currentColor', 1.8)}</summary>${h}</details>`; // un détail replié, à mettre dans .bl.dts
const vide = (o, t, p, b = '') => `<div class="vide">${ob(o, 148)}<b>${t}</b><p>${p}</p>${b}</div>`;

/* ---------- Barre du bas ---------- */
const TABS = [['accueil', 'house', 'Accueil'], ['calendrier', 'list-todo', 'À faire'], null, ['historique', 'folder', 'Papiers'], ['profil', 'user-round', 'Profil']];
const isTab = s => TABS.some(t => t && t[0] === s);
let TAB0 = null; // l'onglet d'avant : la pastille part de là
const tabbar = active => {
  const i = TABS.findIndex(t => t && t[0] === active), d = TAB0 == null ? 0 : TAB0 - i; TAB0 = i;
  return `<nav class="tabbar" aria-label="Navigation principale">${TABS.map((t, k) => t ? `<button class="tab ${k === i ? 'on' : ''}" data-tab="${t[0]}" ${k === i ? 'aria-current="page"' : ''}>${k === i ? `<i class="tab-p" style="--d:${d}"></i>` : ''}${I(t[1], 25, 'currentColor', k === i ? 2.1 : 1.8)}<span>${t[2]}</span></button>`
    : `<button class="fab" data-go="scan" aria-label="Scanner un courrier"><i data-ouv>${I('camera', 25, '#fff', 2)}</i></button>`).join('')}</nav>`;
};
