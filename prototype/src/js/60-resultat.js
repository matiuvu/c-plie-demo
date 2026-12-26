/* Voix : lire à voix haute (dans la langue choisie) et dicter une réponse */
const BCP = { fr: 'fr-FR', ar: 'ar-SA', en: 'en-GB', es: 'es-ES', pt: 'pt-PT', tr: 'tr-TR', it: 'it-IT', de: 'de-DE', pl: 'pl-PL', ro: 'ro-RO', uk: 'uk-UA', ru: 'ru-RU', bg: 'bg-BG', sr: 'sr-RS', sq: 'sq-AL', ka: 'ka-GE', hy: 'hy-AM', kab: 'kab-DZ', ku: 'ku-TR', fa: 'fa-IR', prs: 'fa-AF', ps: 'ps-AF', ur: 'ur-PK', hi: 'hi-IN', pa: 'pa-IN', bn: 'bn-BD', ta: 'ta-IN', si: 'si-LK', zh: 'zh-CN', vi: 'vi-VN', tl: 'fil-PH', wo: 'wo-SN', ff: 'ff-SN', bm: 'bm-ML', snk: 'fr-FR', ln: 'ln-CD', sw: 'sw-KE', so: 'so-SO', ti: 'ti-ER', am: 'am-ET', ht: 'ht-HT' };
let sayBtn = null;
function sayStop() { try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} if (sayBtn) { sayBtn.classList.remove('on'); sayBtn = null; } }
function say(text, lang, btn) {
  const ss = window.speechSynthesis; if (!ss || !window.SpeechSynthesisUtterance) return toast(gui('noVoice'), false);
  const again = btn && btn === sayBtn; sayStop(); if (again) return;
  // Android : on lit phrase par phrase (une à la fois), avec une petite pause après cancel(), sinon Chrome avale la lecture
  const parts = (String(text).replace(/\s+/g, ' ').match(/(?:[^.!?؟。]|\.(?=\d))+[.!?؟。]*/g) || [String(text)]).map(p => p.trim()).filter(Boolean), code = BCP[lang] || 'fr-FR';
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
  fr: { title: 'Ton courrier', pages: 'pages', urg: { haute: 'Urgent', moyenne: 'À traiter bientôt', basse: 'Pas urgent' }, lockT: 'Je prépare ta réponse', lk: ['Lettre à ton nom', 'E-mail prêt à envoyer', 'Les étapes, dans l\'ordre'], arn: ['Arnaque probable', 'Ne paie pas', 'À ne pas payer', 'Les pièges repérés', 'Les bons réflexes', 'Déjà payé, ou carte donnée ?', 'C\'est noté, c\'est plié', 'J\'ai déjà payé ou donné ma carte', 'Le danger', 'Appelle d\'abord ta banque', 'Maintenant, pour bloquer ta carte (« faire opposition »). Le numéro est dans ton appli bancaire.', 'C\'est fait, et après ?'], rvK: 'Bonne nouvelle', rvT: 'J\'ai trouvé un raccourci', tap: 'Touche pour voir', langT: 'Dans quelle langue ?', langP: 'Je t\'explique ton courrier dans ta langue. La lettre à l\'administration reste en français.', find: 'Chercher une langue', none: 'Aucune langue trouvée', phone: 'Ton téléphone' },
  en: { title: 'Your letter', pages: 'pages', urg: { haute: 'Urgent', moyenne: 'Deal with it soon', basse: 'Not urgent' }, lockT: 'I\'ll write your reply', lk: ['Letter in your name', 'E-mail ready to send', 'The steps, in order'], arn: ['Probably a scam', 'Don\'t pay', 'Not to be paid', 'Traps found', 'What to do', 'Already paid or gave your card?', 'Got it', 'I already paid or gave my card', 'The danger', 'Call your bank first', 'Right now, to block your card (« faire opposition »). The number is in your bank app.', 'Done, what next?'], rvK: 'Good news', rvT: 'I found a shortcut', tap: 'Tap to see' },
  ar: { title: 'رسالتك', pages: 'صفحات', urg: { haute: 'عاجل', moyenne: 'يُعالج قريبًا', basse: 'غير عاجل' }, lockT: 'سأجهّز ردّك', lk: ['رسالة مملوءة باسمك', 'بريد إلكتروني جاهز للإرسال', 'الخطوات بالترتيب'], arn: ['احتيال محتمل', 'لا تدفع', 'لا تدفعه', 'الفخاخ المكتشفة', 'ما يجب فعله', 'هل دفعت أو أعطيت بطاقتك؟', 'فهمت', 'دفعتُ أو أعطيتُ بطاقتي', 'الخطر', 'اتصل ببنكك أولًا', 'الآن، لإيقاف بطاقتك (« faire opposition »). الرقم موجود في تطبيق بنكك.', 'تمّ، وماذا بعد؟'], rvK: 'خبر سار', rvT: 'وجدت طريقًا أقصر', tap: 'المس للعرض' },
  es: { title: 'Tu carta', pages: 'páginas', urg: { haute: 'Urgente', moyenne: 'A tratar pronto', basse: 'No urgente' }, lockT: 'Preparo tu respuesta', lk: ['Carta a tu nombre', 'E-mail listo para enviar', 'Los pasos, en orden'], arn: ['Probable estafa', 'No pagues', 'No lo pagues', 'Trampas detectadas', 'Qué hacer', '¿Ya has pagado o dado tu tarjeta?', 'Entendido', 'Ya he pagado o dado mi tarjeta', 'El peligro', 'Llama primero a tu banco', 'Ahora mismo, para bloquear tu tarjeta (« faire opposition »). El número está en la app de tu banco.', 'Hecho, ¿y ahora?'], rvK: 'Buenas noticias', rvT: 'Encontré un atajo', tap: 'Toca para ver' }
};
const RUI_F = { __proto__: null, // les mêmes, quand c'est un e-mail ou un SMS (en français ; ailleurs, le texte général convient)
  email: { title: 'Ton e-mail', lk: ['Ton e-mail de réponse', 'À qui l\'envoyer', 'Les étapes, dans l\'ordre'] },
  sms: { title: 'Ton SMS', lockT: 'Je prépare ta solution', lk: ['Quoi faire, dans l\'ordre', 'Où vérifier, où signaler', 'Ta réponse, s\'il faut écrire'] }
};
const rui = k => { const R = S.real, l = (R && R.lang) || 'fr'; return (l === 'fr' && RUI_F[formeOf(R)] || {})[k] ?? (RUI[l] || RUI.fr)[k] ?? RUI.fr[k]; };
const gainOf = d => { const G = d.gain && typeof d.gain === 'object' ? d.gain : {}; return { G, g: +G.euros > 0 && !d.arnaque ? Math.round(+G.euros * 100) / 100 : 0, t: +G.temps > 0 && !d.arnaque ? Math.min(+G.temps, 600) : 0 }; }; // une arnaque n'est jamais comptée comme un gain
const rlEur = (g, dec) => g.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const gainTop = G => G.sur ? rui('rvK') : maj(gui('upTo')); // montant certain : pas de « jusqu'à »
const gainMot = G => gui(G.sens === 'recupere' ? 'recupere' : G.sens === 'economise' ? 'economise' : 'evite');
// la phrase de l'IA redit parfois le montant écrit en grand juste au-dessus : dans ce cas on ne l'affiche pas
const redit = (p, g) => g > 0 && (String(p).replace(/\s/g, '').match(/€?\d[\d.,]*€?/g) || []).some(x => x.includes('€') && +x.replace(/€|[.,]+$/g, '').replace(/[.,](?=\d{3}(?!\d))/g, '').replace(',', '.') === g);
function gainCard(d, R) {
  const { G, g, t } = gainOf(d); if (!g && !t) return '';
  const done = R.won; R.won = true; const dec = g % 1 ? 2 : 0, n = g ? rlEur(g, dec) : dur(t);
  return `<div class="gn ${done ? 'done' : ''}" data-win>${reflet}
    <div class="gn-t"><small>${g ? gainTop(G) : gui('tg')}</small><p class="gn-n ${n.length > 5 ? 'lg' : ''}" dir="ltr">${g ? `<b data-count="${g}" data-dec="${dec}">${done ? n : '0'}</b><span>€</span>` : `<b>${n}</b>`}</p><p class="gn-w">${g ? gainMot(G) : gui('time')}</p></div>
    <i data-penche>${ob(g ? 'aides' : 'sablier', 112)}</i>
    ${G.phrase && !redit(G.phrase, g) ? `<p class="gn-p" dir="auto">${esc(String(G.phrase))}</p>` : ''}
  </div>`;
}
/* Le « moment de révélation » : juste après le scanner, le gain plein écran, puis le rideau se lève (CSS seul ; toucher = passer) */
function revealHTML(d, L) {
  if (d.arnaque === true) { const X = rui('arn'); return `<label class="rv arn" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"><input type="checkbox" class="rv-x" aria-label="${rui('tap')}">
    <span class="rv-in"><span class="rv-o">${ob('alerte', 176)}</span><span class="rv-k">${X[0]}</span><span class="rv-n"><b class="rv-t">${X[1]}</b></span>${d.gain && d.gain.phrase ? `<span class="rv-w" dir="auto">${esc(String(d.gain.phrase))}</span>` : ''}</span>
    <span class="rv-burst" aria-hidden="true"><u></u><u></u><u></u></span><span class="rv-tap">${rui('tap')}</span></label>`; }
  const { G, g, t } = gainOf(d); if (!g && !t) return '';
  const dec = g % 1 ? 2 : 0, n = Math.floor(g), cents = dec ? ',' + rlEur(g, 2).split(',')[1] : '';
  const big = g ? (g < 10000 ? `<b class="rv-c ${n > 999 ? 'rv-m' : ''}" style="--to:${n}" aria-hidden="true"></b>${cents ? `<b>${cents}</b>` : ''}<span>€</span>` : `<b>${rlEur(g, dec)}</b><span>€</span>`) : `<b class="rv-t">${dur(t)}</b>`;
  return `<label class="rv" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"><input type="checkbox" class="rv-x" aria-label="${rui('tap')}">
    <span class="rv-in">
      <span class="rv-o">${ob(g ? 'aides' : 'sablier', 176)}</span>
      <span class="rv-k">${g ? rui('rvK') + (G.sur ? '' : (L[0] === 'fr' ? '\u00a0: ' : ': ') + gui('upTo')) : rui('rvT')}</span>
      <span class="rv-n ${String(n).length > 3 || cents ? 'lg' : ''}" dir="ltr" role="img" aria-label="${g ? rlEur(g, dec) + ' €' : dur(t)}">${big}</span>
      <span class="rv-w">${g ? gainMot(G) : gui('time')}</span>
    </span>
    <span class="rv-burst" aria-hidden="true"><u></u><u></u><u></u>${Array.from({ length: 22 }, (_, k) => `<i style="--a:${Math.round(k * 16.4)}deg;--d:${130 + (k * 37 % 5) * 30}px;--t:${(k * 53 % 9) * 22}ms"></i>`).join('')}</span>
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
  const t = String(d.type || '').trim(); return t ? 'Votre ' + t.charAt(0).toLowerCase() + t.slice(1, 40) : 'Votre ' + (FO[d.forme] || FO.courrier)[5];
}
/* La réponse, encore fermée : ce que l'analyse a lu, puis un cadenas. Une lettre, un e-mail, ou les étapes pour un SMS */
const lettreV = d => { const k = d.arnaque ? 'arn' : formeOf({ data: d }), [a, b, c] = { arn: ['À l\'attention de', 'Objet :', 'Madame, Monsieur,'], courrier: ['À l\'attention de', 'Objet :', 'Madame, Monsieur,'], email: ['À :', 'Objet :', 'Bonjour,'], sms: ['Ta solution pour', 'Reçu par SMS :', 'À faire, dans l\'ordre :'] }[k]; return `<span class="vr-l" aria-hidden="true"><span class="vr-p" dir="ltr" lang="fr"><small>${a}</small><b>${k === 'arn' ? 'Ta banque' : esc(orgCourt(d.organisme || ''))}</b><small>${b}</small><b>${esc(k === 'arn' ? 'Paiement frauduleux' : k === 'sms' ? net(d.titre || d.type, 34) : lkObj(d))}</b><span>${c}</span><i></i><i></i><i></i><i></i></span><span class="vr-c">${I('lock', 22, '#fff', 2.2)}</span></span>`; };
const sansSi = t => String(t || '').replace(/^\s*si (?:tu|vous) ne fai(?:s|tes) rien\s*[,:]?\s*/i, '').replace(/^./, c => c.toUpperCase()); // le titre le dit déjà
const latePara = d => { // une date du courrier est passée : l'IA le dit, sinon le code le calcule
  if (d.date_passee) return String(d.date_passee);
  const p = pastDates(d); if (!p.length) return '';
  const fd = x => new Date(x + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  return p.map(x => `${String(x.quoi || 'La date').replace(/^./, c => c.toUpperCase())} : ${fd(x.date)}`).join(' · ') + '. Ce qui est proposé doit partir d\'aujourd\'hui : la solution en tient compte.';
};
/* La glissière « déverrouille ta solution » (demande du fondateur, 25 déc. 2026) : le geste d'un téléphone qu'on déverrouille.
   Un simple toucher suffit, même sans aller au bout : elle finit seule, puis l'offre s'ouvre (05-gestes.js). C'est l'offre, pas le paiement : rien n'est débité sans un autre bouton.
   Une pièce de métal : une rainure anodisée, un médaillon au logo de C-Plié cerclé d'aluminium (40-marque.js), un logement gravé au bout. */
const deverrou = R => { const dm = freeDemo(R), [, b, s] = (dm ? gui('ctaDemo') : gui('cta')).match(/^(.*?)( clé en main)?$/), prix = (gui('priceU').match(/€\s?[\d.,]+|[\d.,]+\s?€/) || [''])[0].trim();
  const p = dm ? gui('demoFree') : [(s || '').trim().replace(/^./, c => c.toUpperCase()), prix].filter(Boolean).join(' · ');
  return `<button class="ds-go gl" data-act="regler" dir="ltr"><span class="gl-s" aria-hidden="true">${reflet}<i class="gl-q">${I('chevron-right', 19, 'currentColor', 2.05)}</i><i class="gl-e"></i><i class="gl-l"></i></span><span class="gl-t" dir="auto"><b>${b}</b><small>${p}</small></span><i class="gl-o" aria-hidden="true"></i><i class="gl-k" aria-hidden="true"><i class="gl-g"><i></i></i><span class="gl-0">${medaillon()}</span><span class="gl-1">${I('lock-open', 23, 'currentColor', 2.15)}</span></i></button>`; };
const ARN_LK = ['Quoi dire à ta banque', 'Ta lettre, prête à envoyer', 'Où le signaler']; // ce que contient la solution quand la carte a déjà été donnée à un escroc
V.reel = () => {
  const R = S.real || {}, d = R.data || {}, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [], dir = L[3] ? 'rtl' : 'ltr';
  const org = String(d.organisme || '?'), urg = { haute: 'e-r', moyenne: 'e-a', basse: 'e-m' }[d.urgence], arn = estArn(R), X = arn && rui('arn'), late = arn ? '' : latePara(d);
  const sens = d.sens === 'payer' ? ui(['fr', 'en', 'ar', 'es'].includes(L[0]) || !gainOf(d).g ? 5 : 7) : d.sens === 'recevoir' ? ui(6) : ui(7); // « tu dois payer » serait faux quand une partie n'est pas due
  const first = R.data && !R.seen; if (R.data) R.seen = true;
  const locked = !(R.dossier && R.dossier.sol), pg = (R.pages || []).length > 1 ? R.pages.length : 0, opts = A(d.options);
  const rv = first && d.courrier !== false ? revealHTML(d, L) : '';
  const langs = R.data && !(R.pages || []).length ? '' : `<button class="lang" data-act="langpick" aria-label="Changer de langue : ${esc(L[1])}"><span class="fl">${FLAG[L[0]]}</span>${I('chevron-down', 16, 'currentColor', 2.4)}</button>`;
  const [dt, ...dn] = String(d.date_limite || '').split(/,\s+/), F = [d.montant && [arn ? X[2] : sens, esc(sous(d.montant)), '', d.sens === 'recevoir' && !arn ? 'ok' : ''], d.date_limite && !arn && [ui(8), esc(jourC(dt).replace(/\s/g, '\u00a0')), maj(dn.join(', ')), urg === 'e-r' ? 'no' : '']].filter(Boolean);
  const body = d.courrier === false ? `<p class="tx">${esc(String(d.en_clair || ''))}</p>` : `
    <div class="re-h"><div><small dir="auto">${esc(orgCourt(org))}</small><h1 dir="auto">${esc(nbsp(d.titre || ''))}</h1></div>${ob(catOf([org, d.type, d.titre].join(' '))[0], 92)}</div>
    <p class="re-s">${R.demo || !R.data ? '' : L[0] === 'fr' || !estLettre(R) ? formeTag(R) : pg ? `<span>${pg} ${rui('pages')}</span>` : ''}${urg && !arn ? `<em class="${urg}">${esc(rui('urg')[d.urgence])}</em>` : ''}${R.demo ? '<span>Exemple fictif</span>' : ''}${R.data ? sayBtnHTML('reel') : ''}</p>
    ${suiteCard(R)}
    ${late ? `<div class="al"><i>${I('triangle-alert', 22, 'currentColor', 2)}</i><div><b>Date déjà passée</b><p dir="auto">${esc(late)}</p></div></div>` : ''}
    ${arn ? arnCarte(d, X, R) : gainCard(d, R)}
    ${kvs(F)}
    ${arn ? arnListe(d, X) : ''}
    <div class="bl"><div class="bl-h"><h2>${ui(0)}</h2></div><p class="tx" dir="auto">${esc(String(d.en_clair || ''))}</p></div>
    ${d.risque ? `<div class="al r"><i>${I('triangle-alert', 22, 'currentColor', 2)}</i><div><b>${arn ? X[8] : ui(1)}</b><p dir="auto">${esc(sansSi(d.risque))}</p></div></div>` : ''}
    ${radarReal(d)}
    ${opts.length ? `<div class="bl"><div class="bl-h"><h2>${arn ? X[4] : ui(2)}</h2></div><ol class="nu">${opts.map(o => `<li><div><b dir="auto">${esc(String(o.titre || ''))}</b>${o.quand ? `<small dir="auto">${esc(String(o.quand))}</small>` : ''}</div></li>`).join('')}</ol></div>` : ''}
    ${R.data && locked ? `<button class="vr" data-act="${arn ? 'arnpaye' : 'regler'}" data-vu>
      ${lettreV(d)}
      <span class="vr-t"><b>${arn ? X[5] : rui('lockT')}</b>${(arn && L[0] === 'fr' ? ARN_LK : rui('lk')).map(x => `<span>${I('check', 18, 'currentColor', 2.6)}${x}</span>`).join('')}</span></button>` : ''}
    ${arn ? '' : keepCard(R)}
    ${(A(d.a_verifier).length && !arn) || A(d.references).length ? `<div class="bl dts">${A(d.a_verifier).length && !arn ? pli(ui(3), A(d.a_verifier).length, `<ul class="pu">${A(d.a_verifier).map(x => `<li dir="auto">${esc(String(x))}</li>`).join('')}</ul>`) : ''}
      ${A(d.references).length ? pli(ui(4), A(d.references).length, `<div class="rf">${A(d.references).map(r => `<div><small dir="auto">${esc(String(r.nom || ''))}</small><b dir="ltr">${esc(String(r.valeur || ''))}</b></div>`).join('')}</div>`) : ''}</div>` : ''}
    ${d.confiance_note ? `<p class="note">${I('info', 20, 'currentColor', 1.8)}<span dir="auto">${esc(String(d.confiance_note))}</span></p>` : ''}
    ${arn ? `<div class="lks mid"><button class="lk" data-act="arnshare">${I('share', 17, 'currentColor', 2.2)}Prévenir mes proches</button></div>` : shareGainBtn(d)}`;
  return `
<section class="screen re rl-screen ${rv ? 'rl-rv' : ''}">
  ${hdr(esc(rui('title')), langs)}
  <div class="scroll pad"><div class="rl-body" dir="${dir}" lang="${L[0]}">${body}</div>
    <p class="leg">${arn ? 'Avis d\'une IA, pas une certitude. Un doute ? Vérifie sur le site officiel, ouvert à la main.' : `Information générale produite par une IA, pas un conseil juridique. Vérifie les chiffres sur ${fo(R, 3)}.`} C-Plié ne garde pas ta photo sur ses serveurs.</p>
  </div>
  <div class="dock" dir="${dir}">${d.courrier === false || !R.data ? btn('data-go="scan"', 'camera', ui(9)) : !locked ? btn('data-act="regler"', '', dui(8), 'ds-go') : arn ? `${(dosGet(R.dosId) || {}).st === 'done' ? btn('data-go="scan"', 'camera', ui(9)) : btn('data-act="dplie"', '', X[6], 'mt ds-go')}<button class="lk" data-act="arnpaye">${X[7]}</button>` : deverrou(R)}</div>
  ${rv}
</section>`;
};
