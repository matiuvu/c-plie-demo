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
  fr: { title: 'Ton courrier', ex: 'Exemple fictif', pages: 'pages', pas: 'Passée', part: 'Partager mon gain en image', vit: ['Ton excès de vitesse', 'km/h retenus', 'Mesurée', 'Marge', 'Limite', 'Excès', 'En km/h. Un radar a une petite marge d\'erreur, toujours retirée : seule la vitesse retenue compte.', 'Voir le lieu sur Maps', n => `<b>−${n} point${n > 1 ? 's' : ''}</b> sur ton permis si tu paies.`], urg: { haute: 'Urgent', moyenne: 'À traiter bientôt', basse: 'Pas urgent' }, lockT: 'Je prépare ta réponse', lk: ['Lettre à ton nom', 'E-mail prêt à envoyer', 'Les étapes, dans l\'ordre'], arn: ['Arnaque probable', 'Ne paie pas', 'À ne pas payer', 'Les pièges repérés', 'Les bons réflexes', 'Déjà payé, ou carte donnée ?', 'C\'est noté, c\'est plié', 'J\'ai déjà payé ou donné ma carte', 'Le danger', 'Appelle d\'abord ta banque', 'Maintenant, pour bloquer ta carte (« faire opposition »). Le numéro est dans ton appli bancaire.', 'C\'est fait, et après ?'], rvK: 'Bonne nouvelle', rvT: 'J\'ai trouvé un raccourci', tap: 'Touche pour voir', langT: 'Dans quelle langue ?', langP: 'Je t\'explique ton courrier dans ta langue. La lettre à l\'administration reste en français.', find: 'Chercher une langue', none: 'Aucune langue trouvée', phone: 'Ton téléphone' },
  en: { title: 'Your letter', ex: 'Made-up example', pages: 'pages', pas: 'Passed', part: 'Share my win as a picture', vit: ['Your speeding offence', 'km/h counted', 'Measured', 'Margin', 'Limit', 'Over', 'In km/h. A speed camera has a small margin of error, always taken off: only the counted speed matters.', 'See the place on Maps', n => `<b>−${n} point${n > 1 ? 's' : ''}</b> on your licence if you pay.`], leg: ['An AI\'s opinion, not a certainty. Any doubt? Check on the official website, opened by yourself.', 'General information written by an AI, not legal advice. Check the figures on your letter.', 'C-Plié does not keep your photo on its servers.'], urg: { haute: 'Urgent', moyenne: 'Deal with it soon', basse: 'Not urgent' }, lockT: 'I\'ll write your reply', lk: ['Letter in your name', 'E-mail ready to send', 'The steps, in order'], arn: ['Probably a scam', 'Don\'t pay', 'Not to be paid', 'Traps found', 'What to do', 'Already paid or gave your card?', 'Got it', 'I already paid or gave my card', 'The danger', 'Call your bank first', 'Right now, to block your card (« faire opposition »). The number is in your bank app.', 'Done, what next?'], rvK: 'Good news', rvT: 'I found a shortcut', tap: 'Tap to see' },
  ar: { title: 'رسالتك', ex: 'مثال وهمي', pages: 'صفحات', pas: 'انتهى', part: 'شارك ما وفّرته في صورة', vit: ['تجاوزك للسرعة', 'كم/س محتسبة', 'المقاسة', 'الهامش', 'الحد', 'التجاوز', 'بالكيلومتر في الساعة. للرادار هامش خطأ صغير يُخصم دائمًا: السرعة المحتسبة وحدها هي المهمة.', 'شاهد المكان على الخريطة', n => `نقاط تُسحب من رخصتك إذا دفعت: <b dir="ltr">−${n}</b>`], leg: ['رأي ذكاء اصطناعي وليس يقينًا. لديك شك؟ تحقّق من الموقع الرسمي وافتحه بنفسك.', 'معلومات عامة كتبها ذكاء اصطناعي، وليست استشارة قانونية. تحقّق من الأرقام في رسالتك.', 'لا يحتفظ C-Plié بصورتك على خوادمه.'], urg: { haute: 'عاجل', moyenne: 'يُعالج قريبًا', basse: 'غير عاجل' }, lockT: 'سأجهّز ردّك', lk: ['رسالة مملوءة باسمك', 'بريد إلكتروني جاهز للإرسال', 'الخطوات بالترتيب'], arn: ['احتيال محتمل', 'لا تدفع', 'لا تدفعه', 'الفخاخ المكتشفة', 'ما يجب فعله', 'هل دفعت أو أعطيت بطاقتك؟', 'فهمت', 'دفعتُ أو أعطيتُ بطاقتي', 'الخطر', 'اتصل ببنكك أولًا', 'الآن، لإيقاف بطاقتك (« faire opposition »). الرقم موجود في تطبيق بنكك.', 'تمّ، وماذا بعد؟'], rvK: 'خبر سار', rvT: 'وجدت طريقًا أقصر', tap: 'المس للعرض' },
  es: { title: 'Tu carta', ex: 'Ejemplo ficticio', pages: 'páginas', pas: 'Pasada', part: 'Compartir mi ahorro en imagen', vit: ['Tu exceso de velocidad', 'km/h que cuentan', 'Medida', 'Margen', 'Límite', 'Exceso', 'En km/h. El radar tiene un pequeño margen de error que siempre se descuenta: solo cuenta la velocidad final.', 'Ver el lugar en Maps', n => `<b>−${n} punto${n > 1 ? 's' : ''}</b> en tu carné si pagas.`], leg: ['Opinión de una IA, no una certeza. ¿Alguna duda? Compruébalo en el sitio oficial, abierto por ti.', 'Información general escrita por una IA, no es asesoramiento jurídico. Comprueba las cifras en tu carta.', 'C-Plié no guarda tu foto en sus servidores.'], urg: { haute: 'Urgente', moyenne: 'A tratar pronto', basse: 'No urgente' }, lockT: 'Preparo tu respuesta', lk: ['Carta a tu nombre', 'E-mail listo para enviar', 'Los pasos, en orden'], arn: ['Probable estafa', 'No pagues', 'No lo pagues', 'Trampas detectadas', 'Qué hacer', '¿Ya has pagado o dado tu tarjeta?', 'Entendido', 'Ya he pagado o dado mi tarjeta', 'El peligro', 'Llama primero a tu banco', 'Ahora mismo, para bloquear tu tarjeta (« faire opposition »). El número está en la app de tu banco.', 'Hecho, ¿y ahora?'], rvK: 'Buenas noticias', rvT: 'Encontré un atajo', tap: 'Toca para ver' }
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
  const done = R.won; R.won = true; const dec = g % 1 ? 2 : 0, n = g ? rlEur(g, dec) : dur(t), p = G.phrase && !redit(G.phrase, g) ? `<p class="gn-p" dir="auto">${esc(nbsp(G.phrase))}</p>` : '';
  if (!g && recu(d) && t < 20) return '';
  if (!g) return `<div class="gn metal gn-s ${done ? 'done' : ''}" data-win>${reflet}<div class="gn-t"><p class="gn-n lg"><b dir="ltr">${n.replace(/ /g, '\u00a0')}</b></p><p class="gn-w">${gui('time')}</p></div><i data-penche>${ob('sablier', 92)}</i>${p}</div>`; // pas d'argent à gagner : le temps, après l'enjeu
  return `<div class="gn metal ${done ? 'done' : ''}" data-win>${reflet}
    <div class="gn-t"><small>${gainTop(G)}</small><p class="gn-n ${n.length > 5 ? 'lg' : ''}" dir="ltr"><b data-count="${g}" data-dec="${dec}">${done ? n : '0'}</b><span>€</span></p><p class="gn-w">${gainMot(G)}</p></div>
    <i data-penche>${ob('aides', 112)}</i>
    ${p}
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
const recu = d => d.sens === 'recevoir' && !!d.montant && !d.date_limite;
/* L'enjeu, d'un coup d'œil : la somme, la date, une graduation par jour qui reste (menthe, puis orange, puis rouge), la marche si la somme grossit, et les dates qui comptent.
   Rien n'est inventé : la hausse est lue dans le risque de l'analyse (hausseOf), les dates sont celles du courrier, les jours sont comptés pour de vrai.
   La marche dit « Si tu ne fais rien », jamais « après telle date » : entre les deux, il peut y avoir une étape (45 €, puis 68 €, puis 180 €).
   Une date déjà passée (late) se dit ici et nulle part ailleurs : barrée au-dessus des dates à venir ou, s'il n'y en a plus, expliquée sous la somme. */
const eurDe = t => { const m = /(\d[\d\s.]*(?:,\d{1,2})?)\s*€/.exec(String(t || '')), e = !m && /€\s?(\d{1,3}(?:,\d{3})*(?:\.\d{1,2})?)/.exec(String(t || '')); return m ? +m[1].replace(/[\s.]/g, '').replace(',', '.') : e ? +e[1].replace(/,/g, '') : 0; };
const hausseOf = d => { const m = eurDe(d.montant), ph = phrases(d.risque).find(x => /major|devien|passe(?:ra)? à|augment|doubl|goes? up|ris(?:es?|ing) to|increase|becomes|sube|pasa a|aumenta/i.test(x)), M = ph ? eurDe(ph) : 0; return m && M > m && d.sens !== 'recevoir' ? M : 0; };
const dansJ = (n, l) => { try { return new Intl.RelativeTimeFormat(l === 'ar' ? 'ar-u-nu-latn' : l, { numeric: 'auto' }).format(n, 'day').replace(/(\d)\s/, '$1\u00a0'); } catch (e) { return n > 1 ? `dans ${n} jours` : n ? 'demain' : 'aujourd\'hui'; } };
const jourL = (D, l) => { if (l === 'fr') return fmtS(D); try { return D.toLocaleDateString({ ar: 'ar-u-nu-latn', en: 'en-GB' }[l] || l, { day: 'numeric', month: 'short' }).replace(/\s/g, '\u00a0'); } catch (e) { return fmtS(D); } };
function enjeu(d, L, sens, urg, late) {
  if (!d.montant && !d.date_limite) return '';
  if (recu(d)) { const e = eurDe(d.montant), v = e && /^[\d\s.,]+€$/.test(sous(d.montant).trim()) ? rlEur(e, e % 1 ? 2 : 0) : ''; return `<div class="gn metal vrt">${reflet}<div class="gn-t"><small>${sens}</small><p class="gn-n ${v && v.length < 6 ? '' : 'lg'}" dir="ltr">${v ? `<b>${v}</b><span>€</span>` : `<b dir="auto">${esc(sous(d.montant))}</b>`}</p></div><i data-penche>${ob('aides', 100)}</i></div>${d.risque ? `<div class="al r">${siTitre(d.risque)}<p dir="auto">${clair(sansSi(d.risque))}</p></div>` : ''}`; }
  const m = sous(d.montant || ''), due = dueOf(d), J = x => Math.round((new Date(x + 'T12:00:00') - new Date().setHours(12, 0, 0, 0)) / 864e5), n = due ? J(due) : null, M = hausseOf(d), [dt, ...dn] = String(d.date_limite || '').split(/[,،]\s+/), jour = esc(due && L[0] !== 'fr' ? jourL(new Date(due + 'T12:00:00'), L[0]) : jourC(dt).replace(/\s/g, '\u00a0')), ok = d.sens === 'recevoir';
  const u = n > 217 ? 30.4 : n > 31 ? 7 : 1, k = n > 0 ? Math.min(31, Math.ceil(n / u)) : 0, c = j => j <= 7 ? 'r' : j <= 14 ? 'a' : 'm', lg = Math.max(m.length, M ? 0 : jour.length) > 11;
  // les autres dates à venir du courrier ; s'il n'y en a pas, ce que l'IA dit de cette date (« fixée par la société, pas par la loi »)
  const D = (Array.isArray(d.dates_cles) ? d.dates_cles : []).filter(x => x && x.quoi && /^\d{4}-\d{2}-\d{2}$/.test(String(x.date))).sort((a, b) => a.date < b.date ? -1 : 1), P = late && n >= 0 && n != null ? D.filter(x => J(x.date) < 0).slice(-1) : [], K = P.concat(D.filter(x => J(x.date) >= 0).slice(0, 3)), plus = K.some(x => x.date !== due), dit = phrases(String(d.date_note || '').replace(/\s*\((?:art|article)s?\b[^)]*\)/gi, ''))[0] || '', note = late && !P.length ? ditPasse(d) ? '' : late : plus ? '' : maj(dn.join(', ')) || (dit.length < 150 ? dit : '');
  return `<div class="ej ${M ? 'x' : ''} ${lg ? 'lg' : ''}"><div class="ej-m" data-vu>
      ${m ? `<p class="ej-1 ${ok ? 'ok' : ''}"><small>${sens}</small><b dir="auto">${esc(m)}</b></p>` : ''}
      ${M ? `<p class="ej-2 metal rge">${reflet}<em dir="ltr">+${fmtE(M - eurDe(d.montant))}</em><small dir="auto">${ui(1)}</small><b dir="ltr">${fmtE(M)}</b></p>` : d.date_limite ? `<p class="ej-3 ${urg === 'e-r' ? 'no' : ''}"><small>${ui(8)}</small><b dir="auto">${jour}</b></p>` : late ? `<p class="ej-3 pa"><small>${ui(8)}</small><b dir="auto">${rui('pas')}</b></p>` : ''}
      ${n != null ? `<p class="ej-j">${k ? `<i aria-hidden="true">${Array.from({ length: k }, (_, i) => `<u class="${c(Math.round((k - i) * u))}" style="--i:${i}"></u>`).join('')}</i>` : ''}<span class="${n <= 7 ? 'r' : ''}">${M ? `${jour} · ` : ''}${M ? dansJ(n, L[0]) : maj(dansJ(n, L[0]))}</span></p>` : ''}
    </div>${note ? `<p class="ej-c" dir="auto">${esc(nbsp(note))}</p>` : ''}
    ${plus ? `<ol class="ej-k">${K.map(x => { const p = J(x.date) < 0; return `<li class="${p ? 'pa' : c(J(x.date))}"><b dir="auto">${jourL(new Date(x.date + 'T12:00:00'), L[0])}</b><span dir="auto">${clair(String(x.quoi).replace(/\s*[:,(–-]*\s*(?:déjà\s+)?pass[ée]e?s?\s*\)?\s*\.?$/i, ''))}${p ? ` <em>${rui('pas')}</em>` : ''}</span></li>`; }).join('')}</ol>` : ''}
    ${d.risque ? M || !siTitre(d.risque) ? `<div class="ej-r q"><i>${I('triangle-alert', 20, 'currentColor', 2)}</i><p dir="auto">${clair(sansSi(d.risque))}</p></div>` : `<div class="ej-r">${siTitre(d.risque)}<p dir="auto">${clair(sansSi(d.risque))}</p></div>` : ''}</div>`;
}
/* Un texte de l'IA, les sommes et les dates en évidence : on trouve l'essentiel sans tout lire */
const clair = t => esc(nbsp(t)).replace(/€\s?\d[\d,.]*\d|\d[\d\s\u00a0.]*(?:,\d{1,2})?\u00a0?€|\b\d{1,2}(?:er)?\s(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)(?:\s20\d\d)?/g, x => `<b>${x.replace(/\s(?!20\d\d)/g, '\u00a0')}</b>`);
function radarReal(d) { // vraie amende radar : compteur + lieu sur Maps
  const r = d.radar; if (!r || typeof r !== 'object') return '';
  const n = k => Math.round(parseFloat(String(r[k] ?? '').replace(',', '.')) || 0), R = { mesuree: n('mesuree'), retenue: n('retenue'), limite: n('limite'), quand: esc(String(r.quand || '')) };
  if (!(R.retenue > 0 && R.limite > 0 && R.retenue < 300)) return '';
  if (R.mesuree < R.retenue) R.mesuree = R.retenue; R.max = Math.max(160, Math.ceil((R.mesuree + 10) / 20) * 20);
  const lieu = String(r.lieu || '').trim().slice(0, 160), pts = n('points');
  return `<div class="bl"><div class="bl-h col"><h2>${rui('vit')[0]}</h2>${R.quand ? `<small><bdi dir="ltr">${R.quand.replace(/(\d)\s*h\s*(\d)/, '$1\u00a0h\u00a0$2')}</bdi></small>` : ''}</div>${speedo(R)}
    ${pts > 0 && !/\bpoints?\b/i.test(`${d.risque} ${d.en_clair}`) ? `<p class="note">${I('triangle-alert', 20, 'currentColor', 1.8)}<span>${rui('vit')[8](pts)}</span></p>` : ''}${lieu ? `<div class="rgs"><a class="rg" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lieu)}" target="_blank" rel="noopener">${I('map-pin', 24, 'currentColor', 1.8)}<span><b>${rui('vit')[7]}</b><small>${esc(lieu).replace(/(\p{L})-(?=\p{L})/gu, '$1\u2011')}</small></span>${I('external-link', 18, 'currentColor', 2)}</a></div>` : ''}</div>`;
}
function lkObj(d) { // objet de la lettre (aperçu verrouillé) : uniquement ce que l'analyse a lu, rien d'inventé
  const r = (Array.isArray(d.references) ? d.references : []).find(x => x && x.valeur && /r[ée]f|dossier|n°|num[ée]ro|contrat|avis/i.test(String(x.nom || '')));
  if (r) return 'Dossier ' + String(r.valeur).slice(0, 28);
  const t = String(d.type || '').trim(); return t ? 'Votre ' + t.charAt(0).toLowerCase() + t.slice(1, 40) : 'Votre ' + (FO[d.forme] || FO.courrier)[5];
}
/* La réponse, encore fermée : ce que l'analyse a lu, puis un cadenas. Une lettre, un e-mail, ou les étapes pour un SMS */
const lettreV = d => { const k = d.arnaque ? 'arn' : formeOf({ data: d }), [a, b, c] = { arn: ['À l\'attention de', 'Objet :', 'Madame, Monsieur,'], courrier: ['À l\'attention de', 'Objet :', 'Madame, Monsieur,'], email: ['À :', 'Objet :', 'Bonjour,'], sms: ['Ta solution pour', 'Reçu par SMS :', 'À faire, dans l\'ordre :'] }[k]; return `<span class="vr-l" aria-hidden="true"><span class="vr-p" dir="ltr" lang="fr"><small>${a}</small><b>${k === 'arn' ? 'Ta banque' : esc(orgCourt(d.organisme || ''))}</b><small>${b}</small><b>${esc(k === 'arn' ? 'Paiement frauduleux' : k === 'sms' ? net(d.titre || d.type, 34) : lkObj(d))}</b><span>${c}</span><i></i><i></i><i></i><i></i></span><span class="vr-c">${I('lock', 22, '#fff', 2.2)}</span></span>`; };
/* « Si tu ne fais rien, … » : le titre le dit déjà, on enlève ce début. Mais « Si tu ne fais rien dans les 45 jours, … » reste entier, sans titre : coupé, il dirait le contraire */
const SI = 'si (?:tu|vous) ne fai(?:s|tes) rien|if you (?:do nothing|don.t do anything)|si no haces nada', sansSi = t => String(t || '').replace(new RegExp(`^\\s*(?:${SI})\\s*[,:]\\s*`, 'i'), '').replace(/^\s*./, c => c.trim().toUpperCase());
const siTitre = t => new RegExp(`^(?:${SI})`, 'i').test(sansSi(t)) ? '' : `<b class="si">${ui(1)}</b>`;
/* Un texte en phrases, une idée par ligne : on parcourt, on ne lit pas un pavé. Sans « (?<= » : les iPhone d'avant 2023 ne le comprennent pas et la page resterait vide */
const phrases = t => String(t || '').replace(/(^|[\s('’])(art|n|MM?|Mme|env|tél|ex|av|bd|Ste?)\.\s+/g, '$1$2.\u00a0').replace(/([.!?؟।۔])[ \t\n]+(?=[\p{Lu}\p{Lo}«¿¡])/gu, '$1\n').replace(/([。！？])(?=\S)/g, '$1\n').split('\n').map(x => x.trim()).filter(Boolean);
const ditPasse = d => /(?:délai|date|échéance|rendez-vous)[^.!?]*(?:pass[ée]|dépass)/i.test(phrases(d.en_clair).slice(0, 2).join(' ')); // l'explication dit déjà que la date est passée : on ne l'écrit pas deux fois
const latePara = d => { // une date du courrier est passée : l'IA le dit, sinon le code le calcule
  if (d.date_passee) return String(d.date_passee);
  const p = pastDates(d); if (!p.length) return '';
  const fd = x => new Date(x + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  return p.map(x => `${String(x.quoi || 'La date').replace(/^./, c => c.toUpperCase())} : ${fd(x.date)}`).join(' · ') + '. Ce qui est proposé doit partir d\'aujourd\'hui : la solution en tient compte.';
};
/* La glissière « déverrouille ta solution » (demande du fondateur, 25 déc. 2026) : le geste d'un téléphone qu'on déverrouille.
   Un simple toucher suffit, même sans aller au bout : elle finit seule, puis l'offre s'ouvre (05-gestes.js). C'est l'offre, pas le paiement : rien n'est débité sans un autre bouton.
   Une pièce de métal : une rainure anodisée, un médaillon au logo de C-Plié cerclé d'aluminium (40-marque.js), un logement gravé au bout. */
const deverrou = R => { const [, b, s] = gui('cta').match(/^(.*?)( clé en main)?$/), prix = ofEur(OF.u.prix, R.lang), X = GUI[R.lang || 'fr'] || {};
  const p = freeDemo(R) ? gui('demoFree') : R.paid ? X.paye || `${prix} ✓` : abonne() ? X.incl || 'Premium' : [(s || '').trim().replace(/^./, c => c.toUpperCase()), prix].filter(Boolean).join(' · '); // jamais un prix à quelqu'un qui n'a rien à payer
  return `<button class="ds-go gl" data-act="regler" dir="ltr"><span class="gl-s" aria-hidden="true">${reflet}<i class="gl-q">${I('chevron-right', 19, 'currentColor', 2.05)}</i><i class="gl-e"></i><i class="gl-l"></i></span><span class="gl-t" dir="auto"><b>${b}</b><small>${p}</small></span><i class="gl-o" aria-hidden="true"></i><i class="gl-k" aria-hidden="true"><i class="gl-g"><i></i></i><span class="gl-0">${medaillon()}</span><span class="gl-1">${I('lock-open', 23, 'currentColor', 2.15)}</span></i></button>`; };
/* Leurs mots, puis les nôtres : une ligne recopiée du courrier, tapée à la machine et surlignée, au-dessus du titre en clair. C'est tout C-Plié en deux lignes.
   Choisie parmi les lignes que l'analyse a recopiées mot pour mot (`extraits`) : l'objet, ou le titre qui fait peur. Jamais une adresse, un nom, une somme seule ; jamais coupée. Rien de bon : rien d'affiché. */
const CIT_F = /dernier avis|avis avant|mise en demeure|\bsaisie|convo[cq]u?|dettes?\b|trop.per[çc]u|impay|relance|rappel|contravention|major|commandement|refus|rejet|r[ée]sili|suspen|rembours|augment|[ée]volue|bloqu|expuls|jugement|radiation|coupure|\bavis\b|notification|[ée]ch[ée]ance/i,
  CIT_N = /https?:|www\.|@|\b\d{5}\b|\b(?:mme|mlle|monsieur|madame)\b|\brue\b|avenue|\bt[ée]l\b|iban|siret|\brcs\b|num[ée]ro|r[ée]f[ée]rence|n°|^\s*(?:le|date)\b.*\d{4}/i;
function citation(d) {
  const org = nrm(d.organisme || '').split(/[^a-z]+/).filter(w => w.length > 3), titre = nrm(d.titre || '');
  const L = (Array.isArray(d.extraits) ? d.extraits : []).slice(0, 26).flatMap((x, i) => {
    const obj = /^\s*(?:objet|sujet)\s*:\s*/i.test(x), t0 = String(x).replace(/^\s*(?:objet|sujet)\s*:\s*/i, '').trim(), t = t0.length > 48 ? phrases(t0)[0] || '' : t0, u = t.replace(/[^\p{L}]/gu, ''), cap = u.length > 7 && u === u.toUpperCase();
    if (t.length < 8 || t.length > 48 || t.split(/\s+/).length < 2 || (!obj && CIT_N.test(t)) || (cap && !CIT_F.test(t)) || (org.length && org.every(w => nrm(t).includes(w)))) return [];
    const f = CIT_F.test(t); return f || obj ? [[(obj ? 3 : 0) + (cap ? 3 : 0) + (f ? 2 : 0) - i * .04, t]] : [];
  }).sort((a, b) => b[0] - a[0])[0];
  if (!L || nrm(L[1]) === titre) return ''; const t = nbsp(L[1].replace(/\s*[:,;]\s*$/, '')), k = t.length < 29 ? 0 : [...t.matchAll(/ /g)].map(m => m.index).sort((a, b) => Math.abs(a - t.length / 2) - Math.abs(b - t.length / 2))[0], l = k ? [t.slice(0, k), t.slice(k + 1)] : [t], c = /* une ligne longue se coupe en deux, au milieu */ d.sens === 'recevoir' ? 'm' : d.sens === 'payer' || d.arnaque ? 'r' : 'j';
  return `<p class="cit ${c}" lang="fr" dir="ltr"><span style="--n:${Math.max(...l.map(x => x.length))}"><mark>${l.map(esc).join('<br>')}</mark></span></p>`;
}
/* L'objet de chaque solution : il dit de quoi il s'agit avant qu'on lise. Jamais deux fois le même dans la liste. Une autre langue : un numéro, plutôt qu'un objet au hasard */
const OPT_O = [[/plusieurs fois|mensualit|[ée]ch[ée]ancier|[ée]chelonn|instal+ment|plazos/i, 'calendrier'], [/v[ée]rifi|pourquoi|compar|\bcheck|comprueb/i, 'loupe'], [/remise|r[ée]du(?:c|ir)|effac|waive|rebaja/i, 'aides'], [/d[ée]lai|sursis|report|more time|aplaz/i, 'sablier'], [/conducteur|d[ée]sign|\bdriver|conductor/i, 'identite'], [/rendez-vous|appointment|\bcita\b/i, 'calendrier'], [/preuve|justif|pi[èe]ces?\b|copie|\bproof|prueba/i, 'dossier'], [/contest|refus|[ée]cri|recours|r[ée]clam|oppos|appeal|dispute|\bwrite|recurr|escrib/i, 'stylo'], [/contest|recours|juge|tribunal|appeal|recurr/i, 'justice'], [/r[ée]sili|cancel/i, 'corbeille'], [/\baide|gratuit|association|conseil|\bhelp|ayuda/i, 'perso'], [/pay|paie|r[èe]gl|virement|pag[au]r?/i, 'credit'], [/contact|appel|t[ée]l[ée]phon|joindre|\bcall|llama/i, 'telecom'], [/banc|banque|\brib\b|iban|\bbank/i, 'banque'], [/messag/i, 'sms'], [/envo[iy]|transmet|e-mail|\bsend|env[ií]a/i, 'envoi'], [/gard|conserv|rang|\bkeep|guard/i, 'dossier'], [/./, 'lettres'], [/./, 'autre'], [/./, 'stylo'], [/./, 'envoi']];
const optObjets = (L, l) => { const vu = []; return L.map(o => { if (!/^(fr|en|es)$/.test(l)) return '<u></u>'; const k = (OPT_O.find(([r, n]) => r.test(String(o.titre || '')) && !vu.includes(n)) || [])[1] || 'autre'; vu.push(k); return ob(k, 48); }); };
const ARN_LK = ['Quoi dire à ta banque', 'Ta lettre, prête à envoyer', 'Où le signaler']; // ce que contient la solution quand la carte a déjà été donnée à un escroc
V.reel = () => {
  const R = S.real || {}, d = R.data || {}, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [], dir = L[3] ? 'rtl' : 'ltr';
  const org = String(d.organisme || '?'), urg = { haute: 'e-r', moyenne: 'e-a', basse: 'e-m' }[d.urgence], arn = estArn(R), X = arn && rui('arn'), late = arn ? '' : latePara(d);
  const sens = d.sens === 'payer' ? ui(['fr', 'en', 'ar', 'es'].includes(L[0]) || !gainOf(d).g ? 5 : 7) : d.sens === 'recevoir' ? ui(6) : ui(7); // « tu dois payer » serait faux quand une partie n'est pas due
  const first = R.data && !R.seen; if (R.data) R.seen = true;
  const locked = !(R.dossier && R.dossier.sol), pg = (R.pages || []).length > 1 ? R.pages.length : 0, opts = A(d.options), OB = optObjets(opts, L[0]);
  const rv = first && d.courrier !== false ? revealHTML(d, L) : '';
  const langs = R.data && !(R.pages || []).length ? '' : `<button class="lang" data-act="langpick" aria-label="Changer de langue : ${esc(L[1])}"><span class="fl">${FLAG[L[0]]}</span>${I('chevron-down', 16, 'currentColor', 2.4)}</button>`;
  const dang = d.risque ? `<div class="al r">${arn ? `<b class="si">${X[8]}</b>` : siTitre(d.risque)}<p dir="auto">${esc(nbsp(sansSi(d.risque)))}</p></div>` : '';
  const F = arn && d.montant ? [[X[2], esc(sous(d.montant)), '', '']] : [];
  const body = d.courrier === false ? `<p class="tx">${esc(String(d.en_clair || ''))}</p>` : `
    ${citation(d)}<div class="re-h"><div><h1 dir="auto">${esc(nbsp(d.titre || ''))}</h1></div>${ob(catDe(d, L[0])[0], 92)}</div>
    <p class="re-s">${R.demo || !R.data ? '' : L[0] === 'fr' || !estLettre(R) ? formeTag(R) : pg ? `<span>${pg} ${rui('pages')}</span>` : ''}${urg && !arn ? `<em class="${urg}">${esc(rui('urg')[d.urgence])}</em>` : ''}${R.demo ? `<span>${rui('ex')}</span>` : ''}</p>
    ${suiteCard(R)}
    ${late && !d.montant && !d.date_limite && !ditPasse(d) ? `<div class="al"><b class="si">${L[0] === 'fr' ? 'Date déjà passée' : rui('pas')}</b><p dir="auto">${esc(nbsp(late))}</p></div>` : ''}
    ${arn || d.montant || d.date_limite ? '' : dang}
    ${arn ? arnCarte(d, X, R) + kvs(F) + arnListe(d, X) : gainOf(d).g ? gainCard(d, R) + enjeu(d, L, sens, urg, late) : enjeu(d, L, sens, urg, late) + gainCard(d, R)}
    <div class="libre"><div class="bl-h"><h2>${ui(0)}</h2></div>${phrases(d.en_clair).map(x => `<p class="tx cl" dir="auto">${clair(x)}</p>`).join('')}</div>
    ${arn ? dang : ''}
    ${radarReal(d)}
    ${opts.length ? `<div class="bl"><div class="bl-h"><h2>${arn ? X[4] : ui(2)}</h2></div><ul class="nu-o">${opts.map((o, i) => { const b = `${OB[i]}<b dir="auto">${esc(nbsp(o.titre || ''))}</b>`, q = o.quand ? `<small dir="auto">${esc(nbsp(o.quand))}</small>` : ''; return `<li>${arn || !q ? `<div>${b}</div>${q}` : `<details><summary>${b}${I('chevron-down', 20, 'currentColor', 1.9)}</summary>${q}</details>`}</li>`; }).join('')}</ul></div>` : ''}
    ${R.data && locked ? `<button class="vr" data-act="${arn ? 'arnpaye' : 'regler'}" data-vu>
      ${lettreV(d)}
      <span class="vr-t"><b>${arn ? X[5] : rui('lockT')}</b>${(arn && L[0] === 'fr' ? ARN_LK : rui('lk')).map(x => `<span>${I('check', 18, 'currentColor', 2.6)}${x}</span>`).join('')}</span></button>` : ''}
    ${arn ? '' : keepCard(R)}
    ${(A(d.a_verifier).length && !arn) || A(d.references).length ? `<div class="bl dts">${A(d.a_verifier).length && !arn ? pli(ui(3), A(d.a_verifier).length, `<ul class="pu">${A(d.a_verifier).map(x => `<li dir="auto">${esc(nbsp(x))}</li>`).join('')}</ul>`) : ''}
      ${A(d.references).length ? pli(ui(4), A(d.references).length, `<div class="rf">${A(d.references).map(r => `<div><small dir="auto">${esc(String(r.nom || ''))}</small><b dir="ltr">${esc(String(r.valeur || ''))}</b></div>`).join('')}</div>`) : ''}</div>` : ''}
    ${d.confiance_note ? `<p class="note">${I('info', 20, 'currentColor', 1.8)}<span dir="auto">${esc(nbsp(d.confiance_note))}</span></p>` : ''}
    ${arn ? `<div class="lks mid"><button class="linkbtn" data-act="arnshare">${I('share', 17, 'currentColor', 2.2)}Prévenir mes proches</button></div>` : shareGainBtn(d)}`;
  return `
<section class="screen re rl-screen ${rv ? 'rl-rv' : ''}">
  ${hdrC(orgCourt(org, 24), (R.data ? sayBtnHTML('reel', 'ib') : '') + langs)}
  <div class="scroll pad"><div class="rl-body" dir="${dir}" lang="${L[0]}">${body}</div>
    <p class="leg" dir="auto">${rui('leg') ? `${rui('leg')[arn ? 0 : 1]} ${rui('leg')[2]}` : `${arn ? 'Avis d\'une IA, pas une certitude. Un doute ? Vérifie sur le site officiel, ouvert à la main.' : `Information générale produite par une IA, pas un conseil juridique. Vérifie les chiffres sur ${fo(R, 3)}.`} C-Plié ne garde pas ta photo sur ses serveurs.`}</p>
  </div>
  <div class="dock" dir="${dir}">${d.courrier === false || !R.data ? btn('data-go="scan"', 'camera', ui(9)) : !locked ? btn('data-act="regler"', '', dui(8), 'ds-go') : arn ? `${(dosGet(R.dosId) || {}).st === 'done' ? btn('data-go="scan"', 'camera', ui(9)) : btn('data-act="dplie"', '', X[6], 'mt ds-go')}<button class="lk" data-act="arnpaye">${X[7]}</button>` : deverrou(R)}</div>
  ${rv}
</section>`;
};
