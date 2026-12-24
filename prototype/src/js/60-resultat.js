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
  if (!hasVoice && speechSynthesis.getVoices().length) return 'Pas de voix pour cette langue sur ton téléphone. Paramètres → Gestion globale → Synthèse vocale → installe la langue.';
  return 'Pas de son ? Monte le volume média. Sinon : Paramètres → Gestion globale → Synthèse vocale → choisis « Google » ou « Samsung ».';
}
try { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => {}); } catch (e) {}
const sayBtnHTML = (k, cls = '') => `<button class="say ${cls}" data-act="say" data-k="${k}" aria-label="${gui('say')}">${I('volume-2', cls ? 24 : 18, 'currentColor', cls ? 1.8 : 2.2)}<i class="say-eq" aria-hidden="true"><u></u><u></u><u></u></i>${cls ? '' : `<span>${gui('say')}</span>`}</button>`;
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
const gainMot = G => gui(G.sens === 'recupere' ? 'recupere' : G.sens === 'economise' ? 'economise' : 'evite');
function gainCard(d, R) {
  const { G, g, t } = gainOf(d); if (!g && !t) return '';
  const done = R.won; R.won = true; const dec = g % 1 ? 2 : 0, n = g ? rlEur(g, dec) : dur(t);
  return `<div class="gn ${done ? 'done' : ''}" data-win>
    <div class="gn-t"><small>${g ? gui('upTo') : gui('tg')}</small><p class="gn-n ${n.length > 5 ? 'lg' : ''}" dir="ltr">${g ? `<b data-count="${g}" data-dec="${dec}">${done ? n : '0'}</b><span>€</span>` : `<b>${n}</b>`}</p><p class="gn-w">${g ? gainMot(G) : gui('time')}</p></div>
    ${ob(g ? 'aides' : 'sablier', 112)}
    ${G.phrase ? `<p class="gn-p" dir="auto">${esc(String(G.phrase))}</p>` : ''}
  </div>`;
}
/* Le « moment de révélation » : juste après le scanner, le gain plein écran, puis le rideau se lève (CSS seul ; toucher = passer) */
function revealHTML(d, L) {
  const { G, g, t } = gainOf(d); if (!g && !t) return '';
  const dec = g % 1 ? 2 : 0, n = Math.floor(g), cents = dec ? ',' + rlEur(g, 2).split(',')[1] : '';
  const big = g ? (g < 10000 ? `<b class="rv-c" style="--to:${n}" aria-hidden="true"></b>${cents ? `<b>${cents}</b>` : ''}<span>€</span>` : `<b>${rlEur(g, dec)}</b><span>€</span>`) : `<b class="rv-t">${dur(t)}</b>`;
  return `<label class="rv" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"><input type="checkbox" class="rv-x" aria-label="${rui('tap')}">
    <span class="rv-in">
      <span class="rv-o">${ob(g ? 'aides' : 'sablier', 176)}</span>
      <span class="rv-k">${g ? rui('rvK') : rui('rvT')}</span>
      <span class="rv-n ${String(n).length > 3 || cents ? 'lg' : ''}" dir="ltr" role="img" aria-label="${g ? rlEur(g, dec) + ' €' : dur(t)}">${big}</span>
      <span class="rv-w">${g ? `${gui('upTo')} ${rlEur(g, dec)}\u00a0€ ${gainMot(G)}` : gui('time')}</span>
    </span>
    <span class="rv-burst" aria-hidden="true">${Array.from({ length: 16 }, (_, k) => `<i style="--a:${k * 22.5}deg;--d:${120 + (k % 3) * 46}px"></i>`).join('')}</span>
    <span class="rv-tap">${rui('tap')}</span>
  </label>`;
}
function radarReal(d) { // vraie amende radar : compteur + lieu sur Maps
  const r = d.radar; if (!r || typeof r !== 'object') return '';
  const n = k => Math.round(parseFloat(String(r[k] ?? '').replace(',', '.')) || 0), R = { mesuree: n('mesuree'), retenue: n('retenue'), limite: n('limite'), quand: esc(String(r.quand || '')) };
  if (!(R.retenue > 0 && R.limite > 0 && R.retenue < 300)) return '';
  if (R.mesuree < R.retenue) R.mesuree = R.retenue; R.max = Math.max(160, Math.ceil((R.mesuree + 10) / 20) * 20);
  const lieu = String(r.lieu || '').trim().slice(0, 160), pts = n('points');
  return `<div class="bl"><div class="bl-h"><h2>Ton excès de vitesse</h2></div>${speedo(R)}
    ${pts > 0 ? `<p class="note">${I('triangle-alert', 20, 'currentColor', 1.8)}<span><b>−${pts} point${pts > 1 ? 's' : ''}</b> sur ton permis si tu paies.</span></p>` : ''}${lieu ? `<div class="rgs"><a class="rg" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}" target="_blank" rel="noopener">${I('map-pin', 24, 'currentColor', 1.8)}<span><b>Voir le lieu sur Maps</b><small>${esc(lieu)}</small></span>${I('external-link', 18, 'currentColor', 2)}</a></div>` : ''}</div>`;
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
  const R = S.real || {}, d = R.data || {}, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [], dir = L[3] ? 'rtl' : 'ltr';
  const org = String(d.organisme || '?'), urg = { haute: 'e-r', moyenne: 'e-a', basse: 'e-m' }[d.urgence], late = latePara(d);
  const sens = d.sens === 'payer' ? ui(5) : d.sens === 'recevoir' ? ui(6) : ui(7);
  const first = R.data && !R.seen; if (R.data) R.seen = true;
  const locked = !(R.dossier && R.dossier.sol), pg = (R.pages || []).length > 1 ? R.pages.length : 0, opts = A(d.options);
  const rv = first && d.courrier !== false ? revealHTML(d, L) : '';
  const langs = R.data && !(R.pages || []).length ? '' : `<button class="lang" data-act="langpick" aria-label="Changer de langue : ${esc(L[1])}"><span class="fl">${FLAG[L[0]]}</span>${I('chevron-down', 16, 'currentColor', 2.4)}</button>`;
  const [dt, ...dn] = String(d.date_limite || '').split(/,\s+/), F = [d.montant && [sens, esc(nbsp(String(d.montant))), '', d.sens === 'recevoir' ? 'ok' : ''], d.date_limite && [ui(8), esc(nbsp(dt)), dn.join(', '), urg === 'e-r' ? 'no' : '']].filter(Boolean);
  const plus = (t, n, h) => `<details class="dt"><summary><b>${t}</b><small>${n}</small>${I('chevron-down', 22, 'currentColor', 1.8)}</summary>${h}</details>`;
  const body = d.courrier === false ? `<p class="tx">${esc(String(d.en_clair || ''))}</p>` : `
    <div class="re-h"><div><small dir="auto">${esc(orgCourt(org))}</small><h1 dir="auto">${esc(nbsp(d.titre || ''))}</h1></div>${ob(catOf([org, d.type, d.titre].join(' '))[0], 92)}</div>
    <p class="re-s">${urg ? `<em class="${urg}">${esc(rui('urg')[d.urgence])}</em>` : ''}<span>${R.demo ? 'Exemple fictif' : rui('real')}${pg ? `, ${pg} ${rui('pages')}` : ''}</span>${R.data ? sayBtnHTML('reel') : ''}</p>
    ${suiteCard(R)}
    ${late ? `<div class="al"><i>${I('triangle-alert', 22, 'currentColor', 2)}</i><div><b>Date déjà passée</b><p dir="auto">${esc(late)}</p></div></div>` : ''}
    ${gainCard(d, R)}
    ${kvs(F)}
    <div class="bl"><div class="bl-h"><h2>${ui(0)}</h2></div><p class="tx" dir="auto">${esc(String(d.en_clair || ''))}</p></div>
    ${d.risque ? `<div class="al r"><i>${I('triangle-alert', 22, 'currentColor', 2)}</i><div><b>${ui(1)}</b><p dir="auto">${esc(String(d.risque))}</p></div></div>` : ''}
    ${radarReal(d)}
    ${opts.length ? `<div class="bl"><div class="bl-h"><h2>${ui(2)}</h2></div><ol class="nu">${opts.map(o => `<li><div><b dir="auto">${esc(String(o.titre || ''))}</b>${o.quand ? `<small dir="auto">${esc(String(o.quand))}</small>` : ''}</div></li>`).join('')}</ol></div>` : ''}
    ${R.data && locked ? `<button class="vr" data-act="regler">
      <span class="vr-l" aria-hidden="true"><span class="vr-p" dir="ltr" lang="fr"><small>À l'attention de</small><b>${esc(orgCourt(org))}</b><small>Objet :</small><b>${esc(lkObj(d))}</b><span>Madame, Monsieur,</span><i></i><i></i><i></i><i></i></span><span class="vr-c">${I('lock', 22, '#fff', 2.2)}</span></span>
      <span class="vr-t"><b>${rui('lockT')}</b>${rui('lk').map(x => `<span>${I('check', 18, 'currentColor', 2.6)}${x}</span>`).join('')}</span></button>` : ''}
    ${keepCard(R)}
    ${A(d.a_verifier).length || A(d.references).length ? `<div class="bl dts">${A(d.a_verifier).length ? plus(ui(3), A(d.a_verifier).length, `<ul class="pu">${A(d.a_verifier).map(x => `<li dir="auto">${esc(String(x))}</li>`).join('')}</ul>`) : ''}
      ${A(d.references).length ? plus(ui(4), A(d.references).length, `<div class="rf">${A(d.references).map(r => `<div><small dir="auto">${esc(String(r.nom || ''))}</small><b dir="ltr">${esc(String(r.valeur || ''))}</b></div>`).join('')}</div>`) : ''}</div>` : ''}
    ${d.confiance_note ? `<p class="note">${I('info', 20, 'currentColor', 1.8)}<span dir="auto">${esc(String(d.confiance_note))}</span></p>` : ''}
    ${shareGainBtn(d)}`;
  return `
<section class="screen re rl-screen ${rv ? 'rl-rv' : ''}">
  ${hdr(esc(rui('title')), langs)}
  <div class="scroll pad"><div class="rl-body" dir="${dir}" lang="${L[0]}">${body}</div>
    <p class="leg">Information générale produite par une IA, pas un conseil juridique. Vérifie les chiffres sur ton courrier. C-Plié ne garde pas ta photo sur ses serveurs.</p>
  </div>
  <div class="dock" dir="${dir}">${d.courrier === false || !R.data ? btn('data-go="scan"', 'camera', ui(9)) : !locked ? btn('data-act="regler"', '', dui(8), 'ds-go') : `<button class="btn mt ds-go rl-cta" data-act="regler"><span><b>${freeDemo(R) ? gui('ctaDemo') : gui('cta')}</b><small>${freeDemo(R) ? gui('demoFree') : gui('priceU')}</small></span></button>`}</div>
  ${rv}
</section>`;
};
