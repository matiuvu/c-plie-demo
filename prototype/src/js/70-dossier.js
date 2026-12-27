/* ---------- Régler ce courrier : questions sur la situation, puis la solution clé en main ---------- */
const DUI = { // petits textes fixes de cet écran, traduits ; le reste vient de l'IA
  fr: ['Régler ce courrier', 'Je ne sais pas', 'Répondre autrement', 'Ce que je te conseille', 'À payer maintenant', 'Date limite', 'Ton plan', 'Pièces à joindre', 'Ta lettre est prête', 'Ensuite', 'Attention', 'Copier', 'E-mail', 'Partager', 'Voir la traduction', 'Voir la lettre en français', 'Question', 'Changer ma réponse', 'Je réfléchis à ta situation…', 'Tes réponses', 'Dossier prêt', 'À', 'Objet', 'Conseillé', 'ou'],
  en: ['Sort out this letter', 'I don\'t know', 'Other answer', 'My advice', 'To pay now', 'Deadline', 'Your plan', 'Documents to attach', 'Your letter is ready', 'Next', 'Be careful', 'Copy', 'E-mail', 'Share', 'See the translation', 'See the French letter', 'Question', 'Change my answer', 'Thinking about your situation…', 'Your answers', 'Ready to go', 'To', 'Subject', 'Advised', 'or'],
  ar: ['حلّ هذه الرسالة', 'لا أعرف', 'إجابة أخرى', 'نصيحتي لك', 'للدفع الآن', 'آخر أجل', 'خطتك', 'الوثائق المرفقة', 'رسالتك جاهزة', 'بعد ذلك', 'انتبه', 'نسخ', 'بريد', 'مشاركة', 'عرض الترجمة', 'عرض الرسالة بالفرنسية', 'سؤال', 'تغيير إجابتي', 'أفكر في وضعك…', 'إجاباتك', 'الملف جاهز', 'إلى', 'الموضوع', 'مُستحسن', 'أو'],
  es: ['Resolver esta carta', 'No lo sé', 'Otra respuesta', 'Lo que te aconsejo', 'A pagar ahora', 'Fecha límite', 'Tu plan', 'Documentos a adjuntar', 'Tu carta está lista', 'Después', 'Cuidado', 'Copiar', 'E-mail', 'Compartir', 'Ver la traducción', 'Ver la carta en francés', 'Pregunta', 'Cambiar mi respuesta', 'Pienso en tu situación…', 'Tus respuestas', 'Expediente listo', 'Para', 'Asunto', 'Aconsejado', 'o']
};
const dui = i => { const R = S.real, l = (R && R.lang) || 'fr'; return l === 'fr' && autre(R) && (i === 0 ? `Régler ${fo(R, 2)}` : i === 8 && (estArn(R) ? 'Ta lettre à la banque est prête' : 'Ta réponse est prête')) || (DUI[l] || DUI.fr)[i]; };
const prete = R => { const s = R.dossier && R.dossier.sol, m = s && s.message; return m && m.corps ? dui(8) : (R.lang || 'fr') === 'fr' ? 'Ta solution est prête' : dui(20); }; // sans lettre à envoyer, on ne dit pas « ta lettre »
const THINK = ['Je relis ton courrier avec tes réponses…', 'Je vérifie les délais et les montants…', 'Je cherche l\'option qui te protège le mieux…', 'Je rédige ta lettre…', 'Je relis tout une dernière fois…'];
const DUK = { // autres textes fixes de cet écran (mensualités, réflexion, lettre, panneaux), traduits
  fr: { perMonth: 'par mois', months: 'mois', last: 'dernière :', total: 'total :', pick: 'Je choisis ce rythme', nb: 'Nombre de mensualités', oops: 'Oups', retry: 'Réessayer', online: 'Message en ligne', byMail: 'Par e-mail', reco: 'Par la Poste', noPost: 'Adresse postale non indiquée : regarde sur le courrier ou leur site', inbox: 'Dans la messagerie de ton espace en ligne : copie ce message', noMail: 'Pas d\'adresse e-mail sur le courrier : ton e-mail s\'ouvre déjà rempli, il te reste à ajouter l\'adresse (prends-la sur leur site officiel)', copyObj: 'Copier l\'objet', tapEdit: 'Touche le texte pour le modifier si besoin.', legal: 'Information générale et aide à la rédaction produites par une IA, pas un conseil juridique. Relis la lettre avant de l\'envoyer : c\'est toi qui décides.', ifHave: 'si tu l\'as', print: 'Imprimer', dlPdf: 'Télécharger ma lettre en PDF', copyMsg: 'Copier mon message', sendMail: 'Envoyer mon e-mail', holesT: n => `Il reste ${n} case${n > 1 ? 's' : ''} à remplir`, holesP: 'Sans elles, ta lettre partirait avec des [crochets].', holesGo: 'Je complète', holesAny: 'Continuer quand même', freeP: 'Écris ta réponse avec tes mots.', freePh: 'Ex. : j\'ai déjà payé le 3 mars, par virement', freeSend: 'Envoyer ma réponse', freeEmpty: 'Écris d\'abord ta réponse', think: THINK, how: 'Comment l\'envoyer ?', mailP: 'Il s\'ouvre déjà écrit, tu n\'as qu\'à l\'envoyer', sans: 'Sans imprimante', sansP: 'La Poste l\'imprime et l\'envoie en recommandé', moi: 'Je l\'imprime', moiP: 'Ta lettre en PDF, prête à poster', goP: 'Envoyer en recommandé', relis: 'Relire', trad: 'Traduction' },
  en: { perMonth: 'a month', months: 'months', last: 'last one:', total: 'total:', pick: 'I choose this pace', nb: 'Number of monthly payments', oops: 'Oops', retry: 'Try again', online: 'Online message', byMail: 'By e-mail', reco: 'By post', noPost: 'No postal address given: check the letter or their website', inbox: 'In the inbox of your online account: copy this message', noMail: 'No e-mail address on the letter: your e-mail opens already filled in, you just add the address (take it from their official website)', copyObj: 'Copy the subject', tapEdit: 'Tap the text to change it if needed.', legal: 'General information and writing help produced by an AI, not legal advice. Read the letter again before sending it: you decide.', ifHave: 'if you have it', print: 'Print', dlPdf: 'Download my letter (PDF)', copyMsg: 'Copy my message', sendMail: 'Send my e-mail', holesT: n => `${n} box${n > 1 ? 'es' : ''} left to fill in`, holesP: 'Without them, your letter would go out with [brackets].', holesGo: 'Fill them in', holesAny: 'Continue anyway', freeP: 'Write your answer in your own words.', freePh: 'E.g. I already paid on 3 March, by bank transfer', freeSend: 'Send my answer', freeEmpty: 'Write your answer first', think: ['Rereading your letter with your answers…', 'Checking the deadlines and amounts…', 'Finding the option that protects you best…', 'Writing your letter…', 'Checking everything one last time…'], how: 'How do you want to send it?', mailP: 'It opens already written, you just send it', sans: 'Without a printer', sansP: 'La Poste prints it and sends it by registered post', moi: 'I\'ll print it', moiP: 'Your letter as a PDF, ready to post', goP: 'Send by registered post', relis: 'Read it', trad: 'Translation' },
  ar: { perMonth: 'في الشهر', months: 'أشهر', last: 'الأخيرة:', total: 'المجموع:', pick: 'أختار هذا الإيقاع', nb: 'عدد الأقساط الشهرية', oops: 'عذرًا', retry: 'أعد المحاولة', online: 'رسالة عبر الإنترنت', byMail: 'بريد إلكتروني', reco: 'بالبريد', noPost: 'العنوان البريدي غير مذكور: انظر في الرسالة أو على موقعهم', inbox: 'في صندوق رسائل حسابك على الإنترنت: انسخ هذه الرسالة', noMail: 'لا يوجد بريد إلكتروني في الرسالة: يُفتح بريدك جاهزًا، ويبقى أن تضيف العنوان (خذه من موقعهم الرسمي)', copyObj: 'نسخ الموضوع', tapEdit: 'المس النص لتعديله إذا لزم الأمر.', legal: 'معلومات عامة ومساعدة في الكتابة من إنتاج ذكاء اصطناعي، وليست استشارة قانونية. أعد قراءة الرسالة قبل إرسالها: القرار لك.', ifHave: 'إن كانت لديك', print: 'طباعة', dlPdf: 'تحميل رسالتي (PDF)', copyMsg: 'نسخ رسالتي', sendMail: 'إرسال بريدي', holesT: n => `خانات باقية للملء: ${n}`, holesP: 'بدونها ستُرسَل رسالتك وفيها [أقواس].', holesGo: 'أُكمل الخانات', holesAny: 'المتابعة على أي حال', freeP: 'اكتب إجابتك بكلماتك.', freePh: 'مثال: دفعت يوم 3 مارس بتحويل بنكي', freeSend: 'إرسال إجابتي', freeEmpty: 'اكتب إجابتك أولًا', think: ['أعيد قراءة رسالتك مع إجاباتك…', 'أتحقق من المواعيد والمبالغ…', 'أبحث عن الخيار الذي يحميك أكثر…', 'أكتب رسالتك…', 'أراجع كل شيء مرة أخيرة…'], how: 'كيف تريد إرسالها؟', mailP: 'يُفتح مكتوبًا جاهزًا، ما عليك إلا إرساله', sans: 'بلا طابعة', sansP: 'La Poste تطبعها وترسلها بالبريد المضمون', moi: 'أطبعها', moiP: 'رسالتك بصيغة PDF جاهزة للإرسال', goP: 'إرسال بالبريد المضمون', relis: 'قراءة', trad: 'الترجمة' },
  es: { perMonth: 'al mes', months: 'meses', last: 'la última:', total: 'total:', pick: 'Elijo este ritmo', nb: 'Número de mensualidades', oops: 'Uy', retry: 'Reintentar', online: 'Mensaje en línea', byMail: 'Por e-mail', reco: 'Por correo', noPost: 'Dirección postal no indicada: mira en la carta o en su web', inbox: 'En la mensajería de tu espacio en línea: copia este mensaje', noMail: 'No hay e-mail en la carta: tu correo se abre ya escrito, solo falta añadir la dirección (búscala en su web oficial)', copyObj: 'Copiar el asunto', tapEdit: 'Toca el texto para cambiarlo si hace falta.', legal: 'Información general y ayuda para redactar generadas por una IA, no es asesoramiento jurídico. Relee la carta antes de enviarla: decides tú.', ifHave: 'si la tienes', print: 'Imprimir', dlPdf: 'Descargar mi carta (PDF)', copyMsg: 'Copiar mi mensaje', sendMail: 'Enviar mi e-mail', holesT: n => `Queda${n > 1 ? 'n' : ''} ${n} casilla${n > 1 ? 's' : ''} por rellenar`, holesP: 'Sin ellas, tu carta saldría con [corchetes].', holesGo: 'Las completo', holesAny: 'Seguir de todos modos', freeP: 'Escribe tu respuesta con tus palabras.', freePh: 'Ej.: ya pagué el 3 de marzo, por transferencia', freeSend: 'Enviar mi respuesta', freeEmpty: 'Escribe primero tu respuesta', think: ['Releo tu carta con tus respuestas…', 'Compruebo los plazos y los importes…', 'Busco la opción que mejor te protege…', 'Redacto tu carta…', 'Lo reviso todo una última vez…'], how: '¿Cómo enviarla?', mailP: 'Se abre ya escrito, solo tienes que enviarlo', sans: 'Sin impresora', sansP: 'La Poste la imprime y la envía certificada', moi: 'La imprimo', moiP: 'Tu carta en PDF, lista para enviar', goP: 'Enviar certificada', relis: 'Leerla', trad: 'Traducción' }
};
/* Les mêmes phrases quand ce n'est pas une lettre (en français) */
const DUK_F = { __proto__: null,
  think: R => THINK.map((x, i) => i === 0 ? `Je relis ${fo(R, 3)} avec tes réponses…` : i === 3 ? formeOf(R) === 'sms' || estArn(R) ? 'Je prépare tes étapes…' : 'Je rédige ta réponse…' : x),
  noPost: () => 'Adresse postale non indiquée : regarde sur leur site officiel',
  noMail: () => 'Je n\'ai pas leur adresse e-mail : prends-la sur leur site officiel. Ton e-mail s\'ouvre déjà rempli.',
  legal: () => 'Information générale et aide à la rédaction produites par une IA, pas un conseil juridique. Relis ta réponse avant de l\'envoyer : c\'est toi qui décides.',
  holesP: () => 'Sans elles, ta réponse partirait avec des [crochets].' };
const duk = k => { const R = S.real, t = DUK[R && R.lang] || DUK.fr, f = t === DUK.fr && autre(R) && DUK_F[k]; return f ? f(R) : t[k] ?? DUK.fr[k]; };
const okM = m => { if (!m || typeof m !== 'object') return null; const montant = parseFloat(String(m.montant).replace(/\s/g, '').replace(',', '.')), min = Math.max(2, Math.round(+m.min || 2)), max = Math.min(84, Math.round(+m.max || 0)); return montant > 0 && max >= min ? { montant, min, max, v: Math.min(max, Math.max(min, Math.round(+m.conseil || Math.min(6, max)))) } : null; };
const okQ = q => { if (!q || typeof q !== 'object' || !q.question) return null; const m = okM(q.mensualites), choix = Array.isArray(q.choix) ? q.choix.slice(0, 5).map(String) : []; return choix.length || m ? { question: String(q.question), pourquoi: String(q.pourquoi || ''), choix, mens: m } : null; };
const eur = n => nbFR(n, 2) + ' €';
const mensTxt = (m, k) => { const each = Math.ceil(m.montant / k * 100) / 100, last = Math.round((m.montant - each * (k - 1)) * 100) / 100; return [each, last]; };
function mensHTML(m) {
  const [each, last] = mensTxt(m, m.v), p = ((m.v - m.min) / Math.max(1, m.max - m.min) * 100).toFixed(1);
  return `<div class="ds-mens"><p class="me-n" dir="ltr"><b data-me>${eur(each)}</b><span>${duk('perMonth')}</span></p>
  <input type="range" class="ds-range" min="${m.min}" max="${m.max}" step="1" value="${m.v}" data-mens aria-label="${duk('nb')}" style="--p:${p}%">
  <div class="me-l"><span><b data-mk dir="ltr">${m.v}</b> ${duk('months')}</span><small data-ml>${last !== each ? `${duk('last')} ${eur(last)}` : `${duk('total')} ${eur(m.montant)}`}</small></div>
  ${btn('data-act="dmens"', '', duk('pick'), 'ds-mok')}</div>`;
}
async function stepJSON(R, signal) {
  if (R.demo) return demoWait(2600, signal, demoNext(R));
  const historique = affHist(R);
  const base = { ...R.data, historique }; delete base.premiere_question;
  let r;
  try { r = await fetch(ENGINE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pay: { t: ls.get('cplie-ses') || undefined, cus: ls.get('cplie-cus') || undefined, pid: R.pid || undefined, id: R.dosId || undefined }, lang: R.lang, step: { data: base, qa: R.dossier.qa.map(x => ({ q: x.q, a: x.a })) } }), signal }); }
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
      if (S.screen === 'dossier') { S.stack = S.stack.filter(x => x !== 'reel'); S.screen = 'reel'; render(-1); S.after = 'dossier'; setTimeout(() => { if (S.screen === 'reel' && S.real === R) { sheet(paywall(), 'pw'); pwQuick(); } }, 500); }
      return toast(`Débloque ${fo(R, 2)} pour avoir ta solution`, false);
    }
    if (e && e.code === 'quota') return moisPlein(R);
    D.err = { rate_limited: duk('errRate'), network: duk('errNet'), not_granted: duk('errDenied') }[e && e.code] || duk('errGen');
  }
  D.busy = false; dosSave(R);
  if (S.screen === 'dossier') { rerender(); const sc = scr().querySelector('.scroll'); if (sc) sc.scrollTop = 0; }
}
/* Abonné, mais toutes les réponses du mois sont prises : elles reviennent le 1er. Ce courrier seul peut toujours se débloquer */
function moisPlein(R) {
  R.dossier = null; const d = new Date(), m = new Date(d.getFullYear(), d.getMonth() + 1, 1).toLocaleDateString('fr-FR', { month: 'long' }), n = vend().n;
  if (S.screen === 'dossier') { S.stack = S.stack.filter(x => x !== 'reel'); S.screen = 'reel'; render(-1); }
  S.after = 'dossier'; setTimeout(() => { if (S.screen === 'reel' && S.real === R) sheet(`${shOb('sablier')}<h3>Tes ${n ? n + ' ' : ''}réponses du mois sont prises</h3><p>Les prochaines arrivent le 1er&nbsp;${m}. Ça ne peut pas attendre&nbsp;? Débloque juste ${fo(R, 2)}.</p>${btn('data-act="bvu"', '', `Débloquer pour ${ofEur(OF.u.prix)}`, 'mt')}${btn('data-act="close"', '', 'J\'attends', 'ghost')}`); }, 500);
}
function answer(a) {
  const D = S.real && S.real.dossier; if (!D || !D.cur || !String(a).trim()) return;
  D.qa.push({ q: D.cur.question, a: String(a).trim().slice(0, 400), prev: D.cur }); nextStep();
}
const EMAIL_RE = /[^\s<>"'(),;]+@[^\s<>"'(),;]+\.[a-z]{2,}/i;
const colle = t => String(t).replace(/([«]) /g, '$1\u00a0').replace(/ ([»:;?!])/g, '\u00a0$1'); // jamais un guillemet ou un « : » seul en bout de ligne
function normMsg(m) { // e-mail ET recommandé toujours possibles ; l'IA dit lequel est conseillé
  if (!m || m._n) return m; m._n = 1;
  const old = String(m.adresse || ''), em = old.match(EMAIL_RE);
  m.email = (String(m.email || '').match(EMAIL_RE) || [])[0] || (em && em[0]) || '';
  m.postale = String(m.adresse_postale || (!em && old) || '').trim();
  m.conseil = m.canal_conseille || (m.canal === 'courrier' ? 'recommande' : m.canal) || (m.email ? 'email' : 'recommande');
  m.mode = m.conseil === 'recommande' ? 'poste' : 'mail';
  m.corps = colle(fillDate(m.corps)); if (m.objet) m.objet = colle(m.objet);
  return m;
}
const isPaper = m => m.mode === 'paper' || m.mode === 'poste'; // une vraie lettre : envoyée par La Poste sans imprimante, ou imprimée chez soi
/* Bloc d'adresse : une info par ligne (nom, rue, code postal + ville), comme sur une vraie enveloppe */
const blk = t => String(t || '').split('\n').flatMap(l => l.includes(',') ? l.split(/\s*,\s+/) : [l]).flatMap(l => l.split(/\s+(?=\d{5}\s+\S)/)).map(l => l.trim()).filter(Boolean).join('\n');
function paperText(m) { // version papier : en-têtes ajoutés par l'appli autour du même texte
  if (m.paper != null) return m.paper;
  const c = fillDate(m.corps);
  if (/^\s*objet\s*:/im.test(c.split('______')[0])) return m.paper = c; // ancienne réponse, déjà complète
  return m.paper = [blk(m.expediteur || '[Ton prénom et nom]\n[Ton adresse]'), blk([m.destinataire, m.postale || '[Adresse postale]'].filter(Boolean).join('\n')),
    `À ${m.ville || '[ta ville]'}, le ${DATE_FR()}`, m.conseil === 'recommande' || isPaper(m) ? 'Lettre recommandée avec avis de réception' : '', m.objet ? 'Objet : ' + m.objet : '', c].filter(Boolean).join('\n\n');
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
    return `<div class="lpar ${cls}">${/^\s*À .+, le /.test(first) ? markHTML(m, p).replace(/\d{1,2}(?:er)? \p{L}+ 20\d\d/u, '<span class="nb">$&</span>') : markHTML(m, p)}</div>`; // la date ne se coupe pas en deux lignes
  }).join('');
};
function fillHTML(m, R) {
  const F = fieldsOf(m); if (!F.length) return '';
  const n = F.filter(f => ((m.fill || {})[f.k] || '').trim()).length;
  return `<div class="se"><h2>${gui('fill')}</h2><small data-fn dir="ltr">${n} / ${F.length}</small></div><div class="ds-fill"><p>${gui('fillHint')}</p>
    ${F.map((f, i) => { const v = (m.fill || {})[f.k] || ''; return `<div class="ds-f ${v.trim() ? 'ok' : ''}"><label for="df${i}" dir="auto">${esc(nbsp(f.aide))}</label><div class="ch-w"><input class="ch" id="df${i}" data-fill="${i}" value="${esc(v)}" placeholder="${esc(f.ex ? f.ex : f.cle)}" dir="ltr" lang="fr" enterkeyhint="next"><button class="ib mic" data-act="dmic" data-i="${i}" aria-label="${gui('speak')}">${I('mic', 20, 'currentColor', 2)}</button></div>${R.lang !== 'fr' ? `<small dir="ltr">${esc(f.cle)}</small>` : ''}</div>`; }).join('')}</div>`;
}
function dActs(m) { // les boutons suivent la façon d'envoyer choisie
  if (isPaper(m)) return [['dpdf', 'file-down', 'PDF'], ['dprint', 'printer', duk('print')], ['dpdfshare', 'share', dui(13)], ['dcopy', 'copy', dui(11)]];
  return [['dmail', 'mail', dui(12)], ['dcopy', 'copy', dui(11)], ['dshare', 'share', dui(13)]];
}
const dMain = m => m.mode === 'poste' ? ['dposte', 'send', duk('goP')] : isPaper(m) ? ['dpdf', 'file-down', duk('dlPdf')] : m.conseil === 'en_ligne' && !m.email ? ['dcopy', 'copy', duk('copyMsg')] : ['dmail', 'mail', duk('sendMail')];
const safeUrl = u => /^https:\/\/[^\s"'<>]+$/i.test(String(u || '')) ? String(u) : '';
function msgText(m) { return isPaper(m) ? curText(m) : [m.objet ? 'Objet : ' + m.objet : '', curText(m)].filter(Boolean).join('\n\n'); }
/* Lettre en PDF (A4, sans bibliothèque) : pour un envoi en recommandé ou par courrier */
const DATE_FR = () => new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const fillDate = t => String(t || '').replace(/\[\s*(?:la\s+)?date(?:\s+du\s+jour)?\s*\]/gi, DATE_FR());
const holes = t => (String(t || '').match(/\[[^\]\n]{1,90}\]/g) || []);
const W1252 = { 0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C, 0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B, 0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F, 0x202F: 0xA0, 0x2009: 0xA0, 0x2011: 0x2D, 0x2010: 0x2D };
const pdfStr = s => { let o = ''; for (const ch of s) { const c = ch.codePointAt(0), b = c < 128 ? c : c >= 0xA0 && c <= 0xFF ? c : W1252[c] || 63; o += b === 40 || b === 41 || b === 92 ? '\\' + String.fromCharCode(b) : b < 32 || b > 126 ? '\\' + b.toString(8).padStart(3, '0') : String.fromCharCode(b); } return o; };
/* Un texte coupé en lignes d'une largeur donnée, mesuré avec la police du PDF */
const PDF_C = () => PDF_C.c || (PDF_C.c = document.createElement('canvas').getContext('2d'));
function pdfLignes(t, max, fs, gras) {
  const c = PDF_C(), L = []; let cur = ''; c.font = `${gras ? 'bold ' : ''}${fs}px Helvetica, Arial, sans-serif`;
  for (let w of String(t).split(/ +/)) {
    while (c.measureText(w).width > max) { let k = w.length; while (k > 1 && c.measureText(w.slice(0, k)).width > max) k--; if (cur) { L.push(cur); cur = ''; } L.push(w.slice(0, k)); w = w.slice(k); }
    const l = cur ? cur + ' ' + w : w;
    if (c.measureText(l).width > max && cur) { L.push(cur); cur = w; } else cur = l;
  }
  if (cur) L.push(cur); return L;
}
function letterPages(text, right) { // la lettre mise en pages : [texte, gras, gauche] par ligne. right : lignes à placer dans la colonne de droite (destinataire, lieu et date, signature), comme une vraie lettre française
  const FS = 11, X = 66, XR = 318, RS = right || new Set(), lines = [], P = [], per = Math.floor((780 - 70) / 15.5) + 1; let haut = /^\s*À .+, le /m.test(text); // en haut, le nom de l'expéditeur reste à gauche avec son adresse (il est identique à la signature)
  for (const para of String(text).replace(/\r/g, '').split('\n')) {
    if (/^_{20,}$/.test(para.trim())) { while (lines.length % per) lines.push(['', 0]); continue; } // copie d'une ancienne lettre : nouvelle page
    if (/^\s*À .+, le /.test(para)) haut = false;
    if (!para.trim() && lines.length && !(lines.length % per) && !lines[lines.length - 1][0]) continue;
    if (!para.trim()) { lines.push(['', 0]); continue; }
    const bold = /^\s*(objet\s*:|lettre recommandée)/i.test(para), sg = RS.sig && para.trim() === RS.sig; if (sg && !haut) lines.push(['', 0], ['', 0], ['', 0]); // place pour la signature à la main
    const rx = RS.has(para.trim()) && !(sg && haut) ? XR : X;
    pdfLignes(para, rx === XR ? 595 - XR - 50 : 595 - 2 * X, FS, bold).forEach(l => lines.push([l, bold, rx]));
  }
  for (let i = 0; i < lines.length; i += per) P.push(lines.slice(i, i + per));
  return P;
}
const pdfMot = (x, y, t, fs, b) => `/F${b ? 2 : 1} ${fs} Tf 1 0 0 1 ${x} ${y} Tm (${pdfStr(t)}) Tj\n`;
const letterTrace = (pg, n = 1, N = 1) => 'BT\n' + pg.map(([t, b, x], i) => t ? pdfMot(x || 66, (780 - i * 15.5).toFixed(1), t, 11, b) : '').join('') + (N > 1 ? pdfMot(505, 40, `${n}/${N}`, 9) : '') + 'ET';
/* Un PDF A4 écrit sur le téléphone. Une page : { st: ce qui est tracé, im: [largeur, hauteur, octets d'une image JPEG], liens: [[x, y, l, h, page visée]] }.
   plan (dossier de preuves) : { titre, table: [[nom, page]] }, pour le sommaire des lecteurs de PDF. */
function pdfFait(P, plan) {
  const O = [], add = (...s) => O.push(s), out = [], offs = []; let n = 0;
  add('<< /Type /Catalog /Pages 2 0 R >>'); add('');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const K = P.map(({ st, im }) => {
    const i = im && add(`<< /Type /XObject /Subtype /Image /Width ${im[0]} /Height ${im[1]} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im[2].length} >>\nstream\n`, im[2], '\nendstream');
    const c = add(`<< /Length ${st.length} >>\nstream\n${st}\nendstream`);
    return add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${i ? ` /XObject << /I ${i} 0 R >>` : ''} >> /Contents ${c} 0 R >>`);
  });
  O[1] = [`<< /Type /Pages /Kids [${K.map(k => k + ' 0 R').join(' ')}] /Count ${K.length} >>`];
  const vers = p => `/Dest [${K[p]} 0 R /XYZ null null null]`; let info = '';
  P.forEach((p, i) => { if (p.liens) O[K[i] - 1][0] = O[K[i] - 1][0].replace(/>>$/, `/Annots [${p.liens.map(([x, y, l, h, q]) => `<< /Type /Annot /Subtype /Link /Rect [${x} ${y} ${x + l} ${y + h}] /Border [0 0 0] ${vers(q)} >>`).join(' ')}] >>`); });
  if (plan) { const T = plan.table, a = O.length + 1; add(`<< /Type /Outlines /First ${a + 1} 0 R /Last ${a + T.length} 0 R /Count ${T.length} >>`);
    T.forEach(([t, p], i) => add(`<< /Title (${pdfStr(t)}) /Parent ${a} 0 R${i ? ` /Prev ${a + i} 0 R` : ''}${i < T.length - 1 ? ` /Next ${a + i + 2} 0 R` : ''} ${vers(p)} >>`));
    O[0] = [`<< /Type /Catalog /Pages 2 0 R /Outlines ${a} 0 R /Lang (fr-FR) /ViewerPreferences << /DisplayDocTitle true >> >>`]; info = ` /Info ${add(`<< /Title (${pdfStr(plan.titre)}) /Creator (C-Pli\\351) >>`)} 0 R`; }
  const put = s => { out.push(s); n += s.length; }; // du texte simple ou des octets : dans les deux cas, une case = un octet
  put('%PDF-1.4\n'); if (P.some(p => p.im)) put(new Uint8Array([37, 226, 227, 207, 211, 10]));
  O.forEach((o, i) => { offs.push(n); put(`${i + 1} 0 obj\n`); o.forEach(put); put('\nendobj\n'); });
  const x = n;
  put(`xref\n0 ${O.length + 1}\n0000000000 65535 f \n${offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${O.length + 1} /Root 1 0 R${info} >>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out, { type: 'application/pdf' });
}
const letterPDF = (text, right) => { const P = letterPages(text, right); return pdfFait(P.map((pg, i) => ({ st: letterTrace(pg, i + 1, P.length) }))); };
const letterFull = m => applyFill(m, paperText(m));
function letterRight(m) { // destinataire, « À …, le … » et signature à droite (norme courante des lettres françaises, fenêtre d'enveloppe à droite)
  const R = new Set(), full = letterFull(m), paras = full.split('\n');
  [m.destinataire, m.postale || m.adresse_postale].filter(Boolean).forEach(b => [String(b), blk(b)].forEach(x => x.split('\n').forEach(l => l.trim() && R.add(applyFill(m, l).trim()))));
  paras.forEach(l => { if (/^\s*À .+, le /.test(l)) R.add(l.trim()); });
  const i = paras.map(l => /salutations|agréer|sentiments/i.test(l)).lastIndexOf(true);
  if (i >= 0) paras.slice(i + 1).forEach(l => { if (!l.trim()) return; if (!R.sig) R.sig = l.trim(); R.add(l.trim()); });
  return R;
}
const pdfNom = t => String(t || 'c-plie').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '.pdf', pdfName = m => 'lettre-' + pdfNom(m.objet);
function dMail() { const m = S.real.dossier.sol.message; location.href = `mailto:${m.email}?subject=${encodeURIComponent(m.objet || '')}&body=${encodeURIComponent(applyFill(m, fillDate(m.corps)))}`; }
async function dPdf(mode) {
  const m = S.real.dossier.sol.message, blob = letterPDF(letterFull(m), letterRight(m)), name = pdfName(m);
  if (mode === 'share') { const f = new File([blob], name, { type: 'application/pdf' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: m.objet || duk('myLetter') }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast(duk('pdfReady'));
}
/* Recommandé en ligne de La Poste : La Poste imprime et poste la lettre. Son formulaire ne peut pas être pré-rempli
   depuis une autre appli : on prépare tout (PDF + adresses à coller) et on ouvre la bonne page. */
const LAPOSTE = 'https://www.laposte.fr/lettre-recommandee-en-ligne';
const lpAddr = (m, who) => applyFill(m, who === 'me' ? String(m.expediteur || '[Ton prénom et nom]\n[Ton adresse]').trim() : [m.destinataire, m.postale || m.adresse_postale || '[Adresse postale]'].filter(Boolean).join('\n')).trim();
function dPoste() {
  const m = S.real.dossier.sol.message, to = lpAddr(m, 'to'), me = lpAddr(m, 'me');
  const box = (k, t, a) => `<div class="adr"><div><small>${t}</small><p>${esc(a).replace(/\n/g, '<br>')}</p></div><button class="lk" data-act="lpcopy" data-k="${k}">Copier</button></div>`;
  sheet(`<h3>Envoyer avec La Poste</h3><p>Pas besoin d'imprimante, d'enveloppe ni de timbre : La Poste imprime ta lettre et l'envoie en recommandé. Même valeur qu'au guichet.</p>
    <ol class="nu">
      <li><div><b>Télécharge ta lettre</b>${btn('data-act="lppdf"', 'file-down', 'Ma lettre en PDF', 'ghost')}</div></li>
      <li><div><b>Copie les adresses</b><small>La Poste te les demandera.</small>${box('to', 'Destinataire', to)}${box('me', 'Expéditeur (toi)', me)}</div></li>
      <li><div><b>Ouvre La Poste et importe le PDF</b><small>Choisis l'accusé de réception si tu veux une preuve. Le prix est affiché avant de payer.</small></div></li>
    </ol>
    <a class="btn" href="${LAPOSTE}" target="_blank" rel="noopener" data-act="lpgo">Ouvrir La Poste${I('external-link', 18, 'currentColor', 2.2)}</a>
    <p class="small">C-Plié n'est pas affilié à La Poste.</p>`);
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
  const h = holes(x.text).length;
  sheet(`<h3>Lettre prête</h3><p dir="auto">Pour ${esc(String(x.l.destinataire || 'ce service'))}.${h ? ' Remplace les passages entre [crochets] avant d\'envoyer.' : ''}</p>
    <div class="ds-sheet paper"><div class="ds-body" dir="ltr" lang="fr">${x.text.split(/\n\s*\n/).map(p => { const f = (p.split('\n')[0] || '').trim(); return `<div class="lpar ${/^objet\s*:/i.test(f) ? 'lp-obj' : x.right.has(f) ? 'lp-r' : ''}">${esc(p).replace(/, le (\d{1,2}(?:er)? \p{L}+ 20\d\d)$/u, ', le <span class="nb">$1</span>')}</div>`; }).join('')}</div></div>
    ${x.l.email ? btn(`data-act="dstlm" data-i="${i}"`, 'mail', 'Envoyer par e-mail') : btn(`data-act="dstlp" data-i="${i}"`, 'file-down', 'Télécharger en PDF')}
    <div class="b2">${btn(`data-act="dstlc" data-i="${i}"`, 'copy', 'Copier', 'ghost')}${x.l.email ? btn(`data-act="dstlp" data-i="${i}"`, 'file-down', 'PDF', 'ghost') : ''}</div>`, 'hi');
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
  const ecrit = !!(s && s.message && s.message.corps); // rien à envoyer (un faux SMS, par exemple) : tout est fait, c'est plié
  if (x) { repSave(R); if (ecrit) affParti(x, s, R.dossier && R.dossier.rel); else { x.st = 'done'; x.fin = 1; (x.plan || []).forEach(q => { q.ok = 1; }); dosUpd(x); } }
  const g = s && +s.gain_euros > 0 ? +s.gain_euros : gainOf(d).g, sens = (s && s.gain_sens) || (d.gain && d.gain.sens);
  if (R && R.dossier) R.dossier.plie = 1;
  plieFX({ gain: g, org: String(d.organisme || '').replace(/\s*\(.*?\)\s*/g, ' ').trim(), lbl: sens === 'recupere' ? 'À récupérer' : sens === 'economise' ? 'Économisé' : 'Évité', sent: ecrit ? 1 : 0, f: formeOf(R), arn: estArn(R) }, () => go('accueil', -1));
}
document.addEventListener('visibilitychange', () => {
  const D = S.real && S.real.dossier; if (document.hidden || S.screen !== 'dossier' || !D || !D.tried || D.asked || D.plie || Date.now() - D.tried > 3600e3) return;
  D.asked = 1; setTimeout(() => sheet(`${shOb('envoi')}<h3>${autre(S.real) && !estArn(S.real) ? 'Ta réponse' : 'Ta lettre'} est partie ?</h3><p>Si tu l'as envoyée, on range ${fo(S.real, 2)} : c'est plié.</p>${btn('data-act="dplie"', '', 'Oui, c\'est plié')}${btn('data-act="dnot"', '', 'Pas encore', 'ghost')}`), 450);
});
function checkHoles(go) { // avant d'envoyer : il reste des [cases] à remplir ?
  const m = S.real.dossier.sol.message, h = holes(curText(m)), u = [...new Set(h)];
  if (!h.length) return go();
  S.afterHoles = go;
  sheet(`${shOb('lettres')}<h3>${duk('holesT')(u.length)}</h3><p>${duk('holesP')}</p><div class="trous" dir="ltr" lang="fr">${u.slice(0, 5).map(x => `<mark class="ds-m">${esc(x)}</mark>`).join('')}</div>${btn('data-act="dfill"', '', duk('holesGo'))}${btn('data-act="dholesgo"', '', duk('holesAny'), 'ghost')}`);
}

/* ---------- Le haut de la page : ta lettre, telle qu'elle partira ----------
   Posée de biais comme leur courrier, et la phrase où elle demande quelque chose surlignée en menthe : la première qui commence par « Je conteste », « Je vous demande »… Rien trouvé : pas de trait. */
const CLE_X = /^(?:(?:donc|ainsi|aussi|en conséquence|par conséquent|c['’]est pourquoi),?\s)?(?:je|nous)\s(?:vous\s)?(?:(?:ne\s|n['’])?(?:demand|contest|refus|sollicit|souhait|accept|résili)|m['’]oppos|mets? en demeure|mettons en demeure)/i;
function phraseCle(t) {
  const L = String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
  for (let i = 0; i < L.length; i++) {
    const k = phrases(L[i]).find(x => CLE_X.test(x)); if (!k) continue;
    const q = /:$/.test(k) && L[i + 1] ? L[i + 1].replace(/^[-–•*\d.)\s]+/, '') : k, c = q.search(/[,;:(\[]/), v = (c > 20 ? q.slice(0, c) : q).trim().replace(/\s(?:ou|et|de|que|à)$/i, ''); // une liste suit : son premier point ; une longue phrase : jusqu'à la virgule
    return v.length > 8 && v.length < 130 && !/[[\]]/.test(v) ? v : '';
  }
  return '';
}
const lettreA = m => `<div class="ds-to"><div><small>${dui(21)}</small><b dir="auto">${esc(String(m.destinataire || ''))}</b><span dir="auto">${esc(m.email || (m.conseil === 'en_ligne' ? duk('inbox') : duk('noMail')))}</span></div></div>`;
function repPose(sc, quiet) {
  const h = sc.querySelector('.hero'), el = h && h.firstElementChild, m = S.real && S.real.dossier && S.real.dossier.sol && S.real.dossier.sol.message; if (!h || !m) return;
  const P = isPaper(m), K = esc(phraseCle(applyFill(m, fillDate(m.corps)))), N = t => t.replace(/[\u00a0\u202f]/g, ' ');
  let H = P ? bodyHTML(m) : `<div class="lpar lp-a">${esc(blk(m.destinataire || '').split('\n')[0])}</div>${m.objet ? `<div class="lpar lp-obj">${esc(String(m.objet))}</div>` : ''}${rawText(m).split(/\n\s*\n/).map(p => `<div class="lpar">${markHTML(m, p)}</div>`).join('')}`;
  const i = K ? N(H).lastIndexOf(N(K)) : -1; if (i >= 0) H = `${H.slice(0, i)}<span class="cle">${H.slice(i, i + K.length)}</span>${H.slice(i + K.length)}`;
  el.innerHTML = H; const c = el.querySelector('.cle'); if (c) parLignes(c, 'm');
  h.classList.toggle('calme', !!quiet); heroCale(h, el, (c && c.querySelector('.sur')) || el.querySelector('.lp-obj') || el.firstElementChild, 34); h.classList.add('la');
}
/* La lettre en entier : on la relit, on la corrige au doigt, on la copie, on l'imprime */
function maReponse() {
  const R = S.real, D = R && R.dossier, m = D && D.sol && D.sol.message; if (!m || !m.corps) return; normMsg(m);
  const P = isPaper(m), L = langOf(R.lang), tr = D.tr && m.traduction;
  sheet(`<h3>${dui(8)}</h3><p>${tr ? '' : duk('tapEdit')}</p>
    <div class="ds-sheet ${P ? 'paper' : 'mail'}">${P ? '' : lettreA(m)}${!P && m.objet && !tr ? `<div class="ds-to"><div><small>${dui(22)}</small><b lang="fr" dir="ltr">${esc(String(m.objet))}</b></div><button class="ib" data-act="dcopyobj" aria-label="${duk('copyObj')}">${I('copy', 20, 'currentColor', 1.8)}</button></div>` : ''}<div class="ds-body" ${tr ? `dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"` : 'contenteditable="true" spellcheck="false" data-dbody lang="fr" dir="ltr"'}>${tr ? esc(String(m.traduction)) : bodyHTML(m)}</div></div>
    <div class="gss">${dActs(m).map(([a, ic, t]) => geste(`data-act="${a}"`, I(ic, 21, 'currentColor', 1.9), t)).join('')}</div>
    ${m.traduction && R.lang !== 'fr' ? btn('data-act="dtr"', 'languages', tr ? dui(15) : dui(14), 'ghost') : ''}`, 'hi');
}
/* Les trois façons de l'envoyer : celle que je conseille est déjà choisie */
function envois(m) {
  const li = (v, t, p, c) => `<button class="ev" role="radio" aria-checked="${m.mode === v}" data-act="dmode" data-v="${v}"><span><b>${t}${c ? ` <em class="tg g">${dui(23)}</em>` : ''}</b><small dir="auto">${p}</small></span><i class="rdo ${m.mode === v ? 'on' : ''}"></i></button>`, r = m.conseil === 'recommande', l = m.conseil === 'en_ligne';
  const M = li('mail', l ? duk('online') : (DUK[S.real.lang] || {}).byMail || dui(12), l ? duk('inbox') : m.email ? esc(m.email) : duk('noMail'), !r), P = li('poste', duk('sans'), duk('sansP'), r);
  return `<div class="se"><h2>${duk('how')}</h2></div><div class="evs" role="radiogroup" aria-label="${duk('how')}">${r ? P + M : M + P}${li('paper', duk('moi'), duk('moiP'))}</div>${m.canal_pourquoi ? `<p class="qd-n" dir="auto">${esc(nbsp(m.canal_pourquoi))}</p>` : ''}`;
}
/* Avant quand, et combien : les mêmes feuilles de calendrier que sur la page du courrier */
function quandSol(s, l) {
  const due = s.date_limite && dueOf({ date_limite: s.date_limite }), n = due ? Math.round((new Date(due + 'T12:00:00') - new Date().setHours(12, 0, 0, 0)) / 864e5) : 0, c = s.date_conseil ? esc(maj(nbsp(s.date_conseil))) : '', p = s.a_payer ? esc(sous(s.a_payer)) : '';
  const P = p && (l === 'fr' ? p + ' à payer' : `${dui(4)}: ${p}`), J = due && maj(dansJ(n, l)), q = s.a_payer_quand ? esc(maj(nbsp(s.a_payer_quand))) : '';
  const li = [due ? `<li class="${n < 0 ? 'pa' : ''}">${feuilleCal(new Date(due + 'T12:00:00'), n < 0 ? 'pa' : n <= 7 ? 'r' : '')}<div><b class="${n >= 0 && n <= 7 ? 'e-r' : ''}" dir="auto">${P || J}</b><small dir="auto">${P ? J + (c ? '. ' + c : '') : c || dui(5)}</small></div></li>` : P && `<li><span class="fc-o">${ob('credit', 48)}</span><div><b dir="auto">${P}</b>${q ? `<small dir="auto">${q}</small>` : ''}</div></li>`,
    !due && c && `<li><span class="fc-o">${ob('calendrier', 48)}</span><div><b dir="auto">${c}</b></div></li>`].filter(Boolean); // la somme et sa date sur une seule ligne
  return li.length ? `<div class="se"><h2>${due || c ? l === 'fr' ? 'Avant quand ?' : dui(5) : dui(4)}</h2></div><ol class="qd">${li.join('')}</ol>` : '';
}
/* Le plan : une étape par ligne, son objet, quand la faire. Le détail s'ouvre en touchant ; la première est déjà ouverte */
const PLAN_O = { envoyer: 'envoi', payer: 'credit', appeler: 'telecom', en_ligne: 'loupe', documents: 'dossier', attendre: 'sablier', verifier: 'loupe' };
function planHTML(E) {
  const vu = [], O = E.map(e => { const q = String(e.titre || ''), k = [/\b(?:sms|33700)\b/i.test(q) ? 'sms' : '', PLAN_O[e.type], (OPT_O.find(([r, n]) => r.test(q) && !vu.includes(n)) || [])[1], 'autre', 'lettres', 'bouclier'].find(x => x && !vu.includes(x)) || 'autre'; vu.push(k); return ob(k, 48); });
  return `<div class="se"><h2>${dui(6)}</h2></div><ul class="nu-o">${E.map((e, i) => { const u = safeUrl(e.lien), q = [e.detail ? `<p dir="auto">${clair(String(e.detail).replace(/\s+ci-(?:dessous|dessus)\b/g, ''))}</p>` : '', e.lettre && e.lettre.corps ? `<button class="lk" data-act="dstl" data-i="${i}">Voir la lettre prête</button>` : '', u ? `<a class="lk" href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>` : ''].join(''), b = `${O[i]}<b dir="auto">${esc(nbsp(String(e.titre || '')))}${e.quand ? `<small dir="auto">${esc(maj(nbsp(String(e.quand))))}</small>` : ''}</b>`;
    return `<li>${q ? `<details ${i ? '' : 'open'}><summary>${b}${I('chevron-down', 20, 'currentColor', 1.9)}</summary><div class="et-d">${q}</div></details>` : `<div>${b}</div>`}</li>`; }).join('')}</ul>`;
}
const SAIS_PAS = /sais (?:pas|plus)|don.?t know|not sure|no (?:lo )?s[ée]|لا أعرف/i; // déjà proposé dans les choix : on ne l'écrit pas deux fois
V.dossier = () => {
  const R = S.real || {}, d = R.data || {}, D = R.dossier || { qa: [] }, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [], dir = L[3] ? 'rtl' : 'ltr';
  const n = D.qa.length, s = D.sol;
  // Les entrées animées ne se jouent qu'à la première apparition d'un état (pas quand on change de mode d'envoi)
  const st = D.busy ? null : D.err || D.cur || s || null, still = !!st && D._seen === st; if (R.dossier) D._seen = st;
  const undo = n && !(D.rel && !D.qa[n - 1].prev) ? `<button class="lk" data-act="dundo">${dui(17)}</button>` : '';
  const rep = n ? `<div class="rf">${D.qa.map(x => `<div><small dir="auto">${esc(x.q)}</small><b dir="auto">${esc(x.a)}</b></div>`).join('')}${undo}</div>` : '', trail = n ? `<div class="bl dts">${pli(dui(19), n, rep)}</div>` : '';
  let main = '';
  if (D.busy) main = `<div class="ds-think" role="status" aria-live="polite">
      <div class="ds-stage" aria-hidden="true"><div class="ds-fold"><div class="ds-pn p2"><b class="f"><i></i><i></i></b></div><div class="ds-pn p3"><b class="f"><i></i><i></i></b><b class="b"></b></div><div class="ds-pn p1"><b class="f"><i></i><i></i></b><b class="b"></b></div><span class="ds-seal">${I('check', 15, '#fff', 3.2)}</span></div><i class="ds-shadow"></i></div>
      <b class="ds-tt" data-think>${dui(18)}</b>
      <div class="ds-tp" aria-hidden="true">${duk('think').map((_, i) => `<i class="${i ? '' : 'cur'}"></i>`).join('')}</div>
    </div>`;
  else if (D.err) main = `${vide('sablier', duk('oops'), esc(D.err), btn('data-act="dretry"', 'rotate-cw', duk('retry')))}${trail}`;
  else if (D.cur) main = `
    <div class="ds-q">
      <h1 dir="auto">${mots(D.cur.question)}</h1>
      ${D.cur.pourquoi ? `<p class="q-w" dir="auto">${esc(D.cur.pourquoi)}</p>` : ''}
      ${D.cur.mens ? mensHTML(D.cur.mens) : ''}
      ${D.cur.mens && D.cur.choix.length ? `<div class="ou"><span>${dui(24)}</span></div>` : ''}
      <div class="ops">${D.cur.choix.map((c, i) => `<button class="op ds-c" data-act="dans" data-i="${i}" style="--d:${i}"><span dir="auto">${esc(c)}</span><i class="rdo"></i></button>`).join('')}${D.cur.choix.some(c => SAIS_PAS.test(c)) ? '' : `<button class="op" data-act="dans" data-v="?" style="--d:${D.cur.choix.length}"><span dir="auto">${dui(1)}</span><i class="rdo"></i></button>`}</div>
      <div class="q-a"><button data-act="dfree">${dui(2)}</button><button class="ib" data-act="dvoice" aria-label="${gui('speak')}">${I('mic', 22, 'currentColor', 1.9)}</button></div>
    </div>${n ? `<div class="q-u">${undo}</div>` : ''}`;
  else if (s) {
    const m = s.message && typeof s.message === 'object' && s.message.corps ? normMsg(s.message) : null, l = L[0], docs = A(s.documents).map(x => typeof x === 'string' ? { nom: x } : x);
    const g = sous(s.gain || '').trim(), gc = !!g && g.length < 40 && !!eurDe(g), E = phrases(s.pourquoi), k = E.join(' ').length < 190 ? E.length : (E[0] || '').length < 90 ? 2 : 1;
    main = `
    <span class="tg g so-k">${I('check', 15, 'currentColor', 3)}${prete(R)}</span>
    <h1 class="ph ${still ? '' : 'trace'}" dir="auto">${traits(finP(String(s.verdict).trim()), 'm')}${gc ? ` ${traits(finP(g), 'm')}` : ''}</h1>
    ${E.map((x, i) => `<p class="tx cl ${i < k ? '' : 'sup'}" dir="auto">${clair(x)}${i === k - 1 && k < E.length ? ` <button class="lk pls" data-act="suite">${l === 'fr' ? 'Lire la suite' : '…'}</button>` : ''}</p>`).join('')}
    ${g && !gc ? `<p class="so-v" dir="auto">${I('circle-check', 22, 'currentColor', 2)}<span>${clair(g)}</span></p>` : ''}
    ${m ? `<div class="gss">${geste('data-act="dlire"', I('file-text', 21, 'currentColor', 1.9), duk('relis'))}${geste('data-act="say" data-k="sol"', I('volume-2', 21, 'currentColor', 1.9), gui('say'), '<u class="say-eq" aria-hidden="true"><u></u><u></u><u></u></u>')}${m.traduction && l !== 'fr' ? geste('data-act="dtr"', I('languages', 21, 'currentColor', 1.9), duk('trad')) : geste('data-act="dcopy"', I('copy', 21, 'currentColor', 1.9), dui(11))}${geste(`data-act="${isPaper(m) ? 'dpdfshare' : 'dshare'}"`, I('share-2', 21, 'currentColor', 1.9), dui(13))}</div>
    ${envois(m)}${fillHTML(m, R)}` : ''}
    ${quandSol(s, l)}
    ${A(s.etapes).length ? planHTML(A(s.etapes)) : ''}
    ${docs.length ? `<div class="se"><h2>${dui(7)}</h2></div><div class="cks">${docs.map((x, i) => `<button role="checkbox" aria-checked="${!!D.done[i]}" class="ck ${D.done[i] ? 'on' : ''}" data-act="ddoc" data-i="${i}"><i>${I('check', 15, 'currentColor', 3)}</i><span><b dir="auto">${esc(nbsp(x.nom || ''))}</b><small dir="auto">${esc(nbsp(x.detail || ''))}${x.obligatoire === false ? ` (${duk('ifHave')})` : ''}</small></span></button>`).join('')}</div>` : ''}
    ${s.prudence ? `<div class="al"><b class="si">${dui(10)}</b><p dir="auto">${esc(nbsp(String(s.prudence)))}</p></div>` : ''}
    ${s.apres || n ? `<div class="bl dts">${s.apres ? pli(dui(9), 0, `<p class="tx" dir="auto">${esc(nbsp(String(s.apres)))}</p>`) : ''}${n ? pli(dui(19), n, rep) : ''}</div>` : ''}`;
  }
  const steps = Math.max(3, n + 2), M = s && s.message && s.message.corps, mn = M && dMain(s.message), hero = M ? `<button class="hero" data-act="dlire" aria-label="${duk('relis')}"><span class="hero-p hero-l ${isPaper(s.message) ? '' : 'mel'}"></span></button>` : '';
  return `
<section class="screen ds ${s ? `let is-sol ${hero ? '' : 'nue'}` : D.busy ? 'is-busy' : D.cur ? 'is-q' : ''} ${still ? 'still' : ''}">
  ${hdrC(orgCourt(d.organisme || '', 24) || dui(0), s && R.demo ? `<span class="exf">${rui('ex')}</span>` : D.cur || (s && !M) ? sayBtnHTML(s ? 'sol' : 'q', 'ib') : '', hero)}
  ${!s && !D.err ? `<div class="ds-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${steps}" aria-valuenow="${n}"><i style="--p:${((n + (D.busy ? 1 : .5)) / steps).toFixed(3)}"></i></div>` : ''}
  <div class="scroll ${s ? '' : 'pad'}">${hero}${s ? '<div class="pad">' : ''}<div class="rl-body" dir="${dir}" lang="${L[0]}">${main}</div>${s ? `<p class="leg" dir="${dir}">${duk('legal')}</p></div>` : ''}</div>
  ${s ? `<div class="dock">${!mn ? `${btn('data-act="dplie"', '', 'C\'est fait, c\'est plié', 'ds-plie')}<button class="lk" data-go="scan">${ui(9)}</button>` : D.tried ? `${btn('data-act="dplie"', '', 'C\'est envoyé, c\'est plié', 'ds-plie')}<button class="lk" data-act="${mn[0]}">${mn[2]}</button>` : btn(`data-act="${mn[0]}"`, mn[1], mn[2], 'ds-send')}</div>` : ''}
</section>`;
};
/* Le gain du courrier : l'argent économisé (compteur animé), sinon le temps et la complexité évités */
const dur = n => { n = Math.round(+n || 0); return n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ' ' + String(n % 60).padStart(2, '0') : ''}`; };
function winAnim() { // le montant se compte sous les yeux, une seule fois
  const w = scr().querySelector('[data-win]'); if (!w || w.classList.contains('done')) return;
  const b = w.querySelector('[data-count]'); w.classList.add('go'); if (!b) return;
  const to = +b.dataset.count, dec = +b.dataset.dec, t0 = performance.now() + 300, T = 1400, out = v => { b.textContent = nbFR(v, dec); };
  if (RM()) return out(to);
  const f = now => { if (!b.isConnected) return; const k = Math.max(0, Math.min(1, (now - t0) / T)); out(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
}
function dossierAnim() {
  winAnim(); const sc = scr();
  // Une réponse choisie se coche, la question s'en va… puis on l'envoie
  sc.addEventListener('click', e => {
    const b = e.target.closest('[data-act=dans],[data-act=dmens]'); if (!b || b.dataset.sent) return;
    const q = sc.querySelector('.ds-q'); if (!q) return;
    e.stopPropagation(); e.preventDefault(); if (q.classList.contains('leaving')) return;
    q.classList.add('leaving'); b.classList.add('picked'); hap(12);
    timers.push(setTimeout(() => { b.dataset.sent = '1'; b.click(); }, RM() ? 0 : 420));
  }, true);
  const rg = sc.querySelector('[data-mens]'); // curseur des mensualités
  if (rg) rg.addEventListener('input', () => requestAnimationFrame(() => {
    const m = S.real && S.real.dossier && S.real.dossier.cur && S.real.dossier.cur.mens; if (!m) return;
    const [each, last] = mensTxt(m, m.v), ml = sc.querySelector('[data-ml]'); hap(4);
    if (ml) ml.textContent = last !== each ? `${duk('last')} ${eur(last)}` : `${duk('total')} ${eur(m.montant)}`;
  }));
  const el = sc.querySelector('[data-think]'); // la réflexion : une phrase à la fois, un point par étape
  if (el) {
    const th = duk('think'), dots = sc.querySelectorAll('.ds-tp i'); let i = 0;
    const t = () => { if (!el.isConnected) return; const k = Math.min(i, th.length - 1); el.classList.remove('sw'); void el.offsetWidth; el.textContent = th[k]; el.classList.add('sw'); dots.forEach((x, j) => { x.className = j < k ? 'on' : j === k ? 'cur' : ''; }); if (++i < th.length) timers.push(setTimeout(t, 2800)); };
    timers.push(setTimeout(t, 1600));
  }
  if (sc.classList.contains('is-sol') && !sc.classList.contains('still')) timers.push(setTimeout(() => hap([10, 70, 22]), 300));
}
async function dShare() {
  const m = S.real.dossier.sol.message, txt = msgText(m);
  if (navigator.share) { try { await navigator.share({ title: m.objet || duk('myLetter'), text: txt }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(txt); toast(duk('copiedAny')); } catch (e) { toast(duk('noCopy'), false); }
}
