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
const okM = m => { if (!m || typeof m !== 'object') return null; const montant = parseFloat(String(m.montant).replace(/\s/g, '').replace(',', '.')), min = Math.max(2, Math.round(+m.min || 2)), max = Math.min(84, Math.round(+m.max || 0)); return montant > 0 && max >= min ? { montant, min, max, v: Math.min(max, Math.max(min, Math.round(+m.conseil || Math.min(6, max)))) } : null; };
const okQ = q => { if (!q || typeof q !== 'object' || !q.question) return null; const m = okM(q.mensualites), choix = Array.isArray(q.choix) ? q.choix.slice(0, 5).map(String) : []; return choix.length || m ? { question: String(q.question), pourquoi: String(q.pourquoi || ''), choix, mens: m } : null; };
const eur = n => n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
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
      if (S.screen === 'dossier') { S.stack = S.stack.filter(x => x !== 'reel'); S.screen = 'reel'; render(-1); S.after = 'dossier'; setTimeout(() => { if (S.screen === 'reel' && S.real === R) { sheet(paywall(), 'pw'); pwQuick(); } }, 500); }
      return toast('Débloque ce courrier pour avoir ta solution', false);
    }
    D.err = { rate_limited: duk('errRate'), network: duk('errNet'), not_granted: duk('errDenied') }[e && e.code] || duk('errGen');
  }
  D.busy = false; dosSave(R);
  if (S.screen === 'dossier') { rerender(); const sc = scr().querySelector('.scroll'); if (sc) sc.scrollTop = 0; }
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
  return `<div class="cd ds-fill"><div class="bl-h"><h2>${gui('fill')}</h2><small data-fn dir="ltr">${n} / ${F.length}</small></div><p>${gui('fillHint')}</p>
    ${F.map((f, i) => { const v = (m.fill || {})[f.k] || ''; return `<div class="ds-f ${v.trim() ? 'ok' : ''}"><label for="df${i}" dir="auto">${esc(nbsp(f.aide))}</label><div class="ch-w"><input class="ch" id="df${i}" data-fill="${i}" value="${esc(v)}" placeholder="${esc(f.ex ? f.ex : f.cle)}" dir="ltr" lang="fr" enterkeyhint="next"><button class="ib mic" data-act="dmic" data-i="${i}" aria-label="${gui('speak')}">${I('mic', 20, 'currentColor', 2)}</button></div>${R.lang !== 'fr' ? `<small dir="ltr">${esc(f.cle)}</small>` : ''}</div>`; }).join('')}</div>`;
}
function dActs(m) { // les boutons suivent la façon d'envoyer choisie
  if (isPaper(m)) return [['dpdf', 'file-down', 'PDF'], ['dprint', 'printer', duk('print')], ['dpdfshare', 'share', dui(13)], ['dcopy', 'copy', dui(11)]];
  return [['dmail', 'mail', dui(12)], ['dcopy', 'copy', dui(11)], ['dshare', 'share', dui(13)]];
}
const dMain = m => isPaper(m) ? ['dpdf', 'file-down', duk('dlPdf')] : m.conseil === 'en_ligne' && !m.email ? ['dcopy', 'copy', duk('copyMsg')] : ['dmail', 'mail', duk('sendMail')];
const STEPI = { envoyer: 'send', payer: 'euro', appeler: 'phone', en_ligne: 'external-link', documents: 'paperclip', attendre: 'hourglass', verifier: 'search' };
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
  sheet(`<h3>Envoyer avec La Poste</h3><p>La Poste imprime ta lettre et l'envoie en recommandé. Même valeur qu'au guichet.</p>
    <ol class="nu">
      <li><div><b>Télécharge ta lettre</b>${btn('data-act="lppdf"', 'file-down', 'Ma lettre en PDF', 'ghost')}</div></li>
      <li><div><b>Copie les adresses</b><small>La Poste te les demandera.</small>${box('to', 'Destinataire', to)}${box('me', 'Expéditeur (toi)', me)}</div></li>
      <li><div><b>Ouvre La Poste et importe le PDF</b><small>Choisis l'accusé de réception si tu veux une preuve. Le prix est affiché avant de payer.</small></div></li>
    </ol>
    <a class="btn" href="${LAPOSTE}" target="_blank" rel="noopener">Ouvrir La Poste${I('external-link', 18, 'currentColor', 2.2)}</a>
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
    <div class="ds-sheet paper"><div class="ds-body" dir="ltr" lang="fr">${x.text.split(/\n\s*\n/).map(p => { const f = (p.split('\n')[0] || '').trim(); return `<div class="lpar ${/^objet\s*:/i.test(f) ? 'lp-obj' : x.right.has(f) ? 'lp-r' : ''}">${esc(p)}</div>`; }).join('')}</div></div>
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
  D.asked = 1; setTimeout(() => sheet(`${shOb('avion')}<h3>Ta lettre est partie ?</h3><p>Si tu l'as envoyée, on range ce courrier : c'est plié.</p>${btn('data-act="dplie"', '', 'Oui, c\'est plié')}${btn('data-act="dnot"', '', 'Pas encore', 'ghost')}`), 450);
});
function checkHoles(go) { // avant d'envoyer : il reste des [cases] à remplir ?
  const m = S.real.dossier.sol.message, h = holes(curText(m)), u = [...new Set(h)];
  if (!h.length) return go();
  S.afterHoles = go;
  sheet(`${shOb('lettres')}<h3>${duk('holesT')(u.length)}</h3><p>${duk('holesP')}</p><div class="trous" dir="ltr" lang="fr">${u.slice(0, 5).map(x => `<mark class="ds-m">${esc(x)}</mark>`).join('')}</div>${btn('data-act="dfill"', '', duk('holesGo'))}${btn('data-act="dholesgo"', '', duk('holesAny'), 'ghost')}`);
}

/* Le gain de la solution : le montant en grand quand la phrase commence par lui */
const soGain = t => { const m = /^((?:jusqu.[àa]|up to|hasta)\s+)?(\d[\d\s\u00a0\u202f.,]*€)\s*(.*)$/i.exec(t); return `<div class="so-g">${m ? `<p dir="auto">${m[1] ? `<small>${esc(m[1].trim())}</small>` : ''}<b>${esc(m[2])}</b>${m[3] ? `<span>${esc(m[3])}</span>` : ''}</p>` : `<p dir="auto"><span class="s">${esc(t)}</span></p>`}${ob('aides', 84)}</div>`; };
V.dossier = () => {
  const R = S.real || {}, d = R.data || {}, D = R.dossier || { qa: [] }, L = langOf(R.lang), A = v => Array.isArray(v) ? v.filter(Boolean) : [], dir = L[3] ? 'rtl' : 'ltr';
  const n = D.qa.length, s = D.sol;
  // Les entrées animées ne se jouent qu'à la première apparition d'un état (pas quand on change de mode d'envoi)
  const st = D.busy ? null : D.err || D.cur || s || null, still = !!st && D._seen === st; if (R.dossier) D._seen = st;
  const undo = n && !(D.rel && !D.qa[n - 1].prev) ? `<button class="lk" data-act="dundo">${dui(17)}</button>` : '';
  const trail = n ? `<div class="bl"><div class="bl-h"><h2>${dui(19)}</h2>${undo}</div><div class="rf col">${D.qa.map(x => `<div><small dir="auto">${esc(x.q)}</small><b dir="auto">${esc(x.a)}</b></div>`).join('')}</div></div>` : '';
  let main = '';
  if (D.busy) main = `<div class="ds-think" role="status" aria-live="polite">
      <div class="ds-stage" aria-hidden="true"><div class="ds-fold"><div class="ds-pn p2"><b class="f"><i></i><i></i></b></div><div class="ds-pn p3"><b class="f"><i></i><i></i></b><b class="b"></b></div><div class="ds-pn p1"><b class="f"><i></i><i></i></b><b class="b"></b></div><span class="ds-seal">${I('check', 15, '#fff', 3.2)}</span></div><i class="ds-shadow"></i></div>
      <b class="ds-tt" data-think>${dui(18)}</b>
      <div class="ds-tp" aria-hidden="true">${duk('think').map((_, i) => `<i class="${i ? '' : 'cur'}"></i>`).join('')}</div>
    </div>`;
  else if (D.err) main = `${vide('sablier', duk('oops'), esc(D.err), btn('data-act="dretry"', 'rotate-cw', duk('retry')))}${trail}`;
  else if (D.cur) main = `
    <div class="ds-q">
      <small class="q-k">${duk('asks')}</small>
      <h1 dir="auto">${esc(nbsp(D.cur.question))}</h1>
      ${D.cur.pourquoi ? `<p class="q-w" dir="auto">${esc(D.cur.pourquoi)}</p>` : ''}
      ${D.cur.mens ? mensHTML(D.cur.mens) : ''}
      ${D.cur.mens && D.cur.choix.length ? `<div class="ou"><span>${dui(24)}</span></div>` : ''}
      <div class="ops">${D.cur.choix.map((c, i) => `<button class="op ds-c" data-act="dans" data-i="${i}" style="--d:${i}"><span dir="auto">${esc(c)}</span><i class="rdo"></i></button>`).join('')}</div>
      <div class="q-a"><button class="lk" data-act="dans" data-v="?">${dui(1)}</button><button class="lk" data-act="dfree">${dui(2)}</button><button class="ib plein" data-act="dvoice" aria-label="${gui('speak')}">${I('mic', 22, 'currentColor', 1.9)}</button></div>
    </div>${n ? `<div class="q-u">${undo}</div>` : ''}`;
  else if (s) {
    const m = s.message && typeof s.message === 'object' && s.message.corps ? normMsg(s.message) : null, showTr = m && D.tr && m.traduction, P = m && isPaper(m);
    const jour = x => esc(String(x).replace(/^(?:lun|mar|mer|jeu|ven|sam|dim)[a-z]*\.?\s+(?=\d)/i, '').replace(/(\d\S*\s\S+)\s20\d\d$/, '$1').replace(/\s/g, '\u00a0'));
    const F = [s.a_payer && [dui(4), esc(nbsp(String(s.a_payer))), s.a_payer_quand], s.date_limite && [dui(5), jour(s.date_limite), s.date_conseil]].filter(Boolean);
    main = `
    <div class="so-h"><span class="tg g">${I('check', 15, 'currentColor', 3)}${dui(20)}</span>
      <h1 dir="auto">${esc(nbsp(String(s.verdict)))}</h1>${s.pourquoi ? `<p dir="auto">${esc(nbsp(String(s.pourquoi)))}</p>` : ''}
      </div>
    ${s.gain ? soGain(nbsp(String(s.gain))) : ''}
    ${kvs(F)}
    ${A(s.etapes).length ? `<div class="bl"><div class="bl-h"><h2>${dui(6)}</h2></div><ol class="nu fl">${A(s.etapes).map((e, i) => { const u = safeUrl(e.lien); return `<li><div>${e.quand ? `<small class="e-v" dir="auto">${esc(String(e.quand))}</small>` : ''}<b dir="auto">${esc(nbsp(String(e.titre || '')))}</b><p dir="auto">${esc(nbsp(String(e.detail || '')))}</p>${e.lettre && e.lettre.corps ? `<button class="lk" data-act="dstl" data-i="${i}">Voir la lettre prête</button>` : ''}${u ? `<a class="lk" href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0])}</a>` : ''}</div></li>`; }).join('')}</ol></div>` : ''}
    ${A(s.documents).length ? `<div class="bl"><div class="bl-h"><h2>${dui(7)}</h2></div><div class="cks">${A(s.documents).map((x, i) => `<button role="checkbox" aria-checked="${!!D.done[i]}" class="ck ${D.done[i] ? 'on' : ''}" data-act="ddoc" data-i="${i}"><i>${I('check', 15, 'currentColor', 3)}</i><span><b dir="auto">${esc(String(x.nom || ''))}</b><small dir="auto">${esc(String(x.detail || ''))}${x.obligatoire === false ? ` (${duk('ifHave')})` : ''}</small></span></button>`).join('')}</div></div>` : ''}
    ${m ? `<div class="bl ds-letter"><div class="bl-h"><h2>${dui(8)}</h2></div>
      <div class="sg" role="tablist" style="--i:${P ? 1 : 0}"><i></i>${[['mail', m.conseil === 'en_ligne' ? duk('online') : dui(12)], ['paper', duk('reco')]].map(([k, t]) => `<button role="tab" aria-selected="${m.mode === k}" data-act="dmode" data-v="${k}">${t}</button>`).join('')}</div>
      ${m.canal_pourquoi ? `<p class="note">${I('lightbulb', 20, 'currentColor', 1.8)}<span dir="auto">${esc(String(m.canal_pourquoi))}</span></p>` : ''}
      ${showTr ? '' : fillHTML(m, R)}
      <div class="ds-to"><div><small>${dui(21)}</small><b dir="auto">${esc(String(m.destinataire || ''))}</b><span dir="auto">${esc(P ? m.postale || duk('noPost') : m.email || (m.conseil === 'en_ligne' ? duk('inbox') : duk('noMail')))}</span></div></div>
      ${!P && m.objet && !showTr ? `<div class="ds-to"><div><small>${dui(22)}</small><b lang="fr" dir="ltr">${esc(String(m.objet))}</b></div><button class="ib" data-act="dcopyobj" aria-label="${duk('copyObj')}">${I('copy', 20, 'currentColor', 1.8)}</button></div>` : ''}
      <div class="ds-sheet ${P ? 'paper' : 'mail'}"><div class="ds-body" ${showTr ? `dir="${dir}" lang="${L[0]}"` : 'contenteditable="true" spellcheck="false" data-dbody lang="fr" dir="ltr"'}>${showTr ? esc(String(m.traduction)) : bodyHTML(m)}</div></div>
      ${showTr ? '' : `<p class="small">${duk('tapEdit')}</p>`}
      <div class="acts">${dActs(m).filter(([a]) => a !== dMain(m)[0]).map(([a, ic, t]) => `<button data-act="${a}"><i>${I(ic, 22, 'currentColor', 1.8)}</i><span>${t}</span></button>`).join('')}</div>
      ${m.traduction && R.lang !== 'fr' ? btn('data-act="dtr"', 'languages', showTr ? dui(15) : dui(14), 'ghost') : ''}
      ${P ? `<div class="rgs"><button class="rg" data-act="dposte">${I('printer', 24, 'currentColor', 1.8)}<span><b>Pas d'imprimante ?</b><small>La Poste l'imprime et l'envoie pour toi</small></span>${I('chevron-right', 20, 'currentColor', 2)}</button></div>` : ''}
    </div>` : ''}
    ${s.apres ? `<div class="bl"><div class="bl-h"><h2>${dui(9)}</h2></div><p class="tx" dir="auto">${esc(nbsp(String(s.apres)))}</p></div>` : ''}
    ${s.prudence ? `<div class="al"><i>${I('shield-alert', 22, 'currentColor', 2)}</i><div><b>${dui(10)}</b><p dir="auto">${esc(nbsp(String(s.prudence)))}</p></div></div>` : ''}
    ${trail}`;
  }
  const steps = Math.max(3, n + 2), mn = s && s.message && s.message.corps && dMain(s.message);
  return `
<section class="screen ds ${D.busy ? 'is-busy' : D.cur ? 'is-q' : s ? 'is-sol' : ''} ${still ? 'still' : ''}">
  ${hdr(esc(orgCourt(d.organisme || '', 24)) || dui(0), D.cur || s ? sayBtnHTML(s ? 'sol' : 'q', 'ib') : '')}
  ${!s && !D.err ? `<div class="ds-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${steps}" aria-valuenow="${n}"><i style="--p:${((n + (D.busy ? 1 : .5)) / steps).toFixed(3)}"></i></div>` : ''}
  <div class="scroll pad"><div class="rl-body" dir="${dir}" lang="${L[0]}">${main}</div>${s ? `<p class="leg" dir="${dir}">${duk('legal')}</p>` : ''}</div>
  ${s ? `<div class="dock">${!mn ? btn('data-go="scan"', 'camera', ui(9)) : D.tried ? `${btn('data-act="dplie"', '', 'C\'est envoyé, c\'est plié', 'ds-plie')}<button class="lk" data-act="${mn[0]}">${mn[2]}</button>` : btn(`data-act="${mn[0]}"`, mn[1], mn[2], 'ds-send')}</div>` : ''}
</section>`;
};
/* Le gain du courrier : l'argent économisé (compteur animé), sinon le temps et la complexité évités */
const dur = n => { n = Math.round(+n || 0); return n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ' ' + String(n % 60).padStart(2, '0') : ''}`; };
function winAnim() { // le montant se compte sous les yeux, une seule fois
  const w = scr().querySelector('[data-win]'); if (!w || w.classList.contains('done')) return;
  const b = w.querySelector('[data-count]'); w.classList.add('go'); if (!b) return;
  const to = +b.dataset.count, dec = +b.dataset.dec, t0 = performance.now() + 300, T = 1400, out = v => { b.textContent = v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }); };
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
  if (sc.querySelector('.so-h') && !sc.classList.contains('still')) timers.push(setTimeout(() => hap([10, 70, 22]), 300));
}
async function dShare() {
  const m = S.real.dossier.sol.message, txt = msgText(m);
  if (navigator.share) { try { await navigator.share({ title: m.objet || duk('myLetter'), text: txt }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(txt); toast(duk('copiedAny')); } catch (e) { toast(duk('noCopy'), false); }
}
