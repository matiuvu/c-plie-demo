/* ---------- L'offre, le paiement, « C'est plié » ----------
   Contexte : S.after === 'dossier' → un courrier à débloquer (V.reel) ; sinon Premium, depuis le profil. */
const PW = {
  fr: { demo: 'Démo : aucun paiement réel', ready: 'Je prépare ta solution', time: 'de paperasse en moins', m: 'Premium', u: 'Ce courrier', month: '/mois', incM: ['Toutes tes solutions et tes lettres', 'La suite, s\'ils refusent', 'Les relances, s\'ils ne répondent pas'], incMq: ['<b>10 courriers</b> par mois', 'La suite, s\'ils refusent', 'Les relances, s\'ils ne répondent pas'], f: 'Famille', incF: ['<b>20 courriers</b> par mois', 'Jusqu\'à 6 proches, chacun son dossier', 'Des lettres écrites à leur nom'], a: 'Assistant', incA: ['<b>20 courriers</b> par mois', 'Tes questions, quand tu veux', 'Un plan pas à pas, suivi avec toi'], une: 'une fois', parM: 'par mois', parA: 'par an', anT: 'À l\'année', anS: '12 mois au prix de 10', tip: '<b>Dès 3 courriers</b>, prends Premium', incU: ['Ta lettre et ton e-mail, prêts à envoyer', 'Les étapes, dans l\'ordre', 'La relance, s\'ils ne répondent pas'], payM: 'Passer à Premium', payF: 'Choisir Famille', payA: 'Choisir Assistant', payU: 'Débloquer ce courrier · 1,99 €', foot: 'Sans engagement, tu arrêtes quand tu veux.', footA: 'Payé une fois. Rien ne se renouvelle tout seul.', footU: 'Paiement unique, aucun abonnement.', premT: 'Fini la paperasse', premS: 'Tous tes courriers réglés, sans stress.', premF: 'Pour toi, ou pour toute ta famille.' },
  en: { demo: 'Demo: no real payment', ready: 'I\'ll write your solution', time: 'of paperwork saved', m: 'Premium', u: 'This letter', month: '/month', incM: ['Solutions and letters for all your mail', 'The next step, if they refuse', 'Follow-ups, if they don\'t reply'], incU: ['Your letter and e-mail, ready to send', 'The steps, in order', 'The follow-up, if they don\'t reply'], incMq: ['<b>10 letters</b> a month', 'The next step, if they refuse', 'Follow-ups, if they don\'t reply'], f: 'Family', incF: ['<b>20 letters</b> a month', 'Up to 6 relatives, each with their own file', 'Letters written in their name'], a: 'Assistant', incA: ['<b>20 letters</b> a month', 'Your questions, anytime', 'A step-by-step plan, with you'], une: 'one-off', parM: 'per month', parA: 'per year', anT: 'Yearly', anS: '12 months, pay for 10', tip: '<b>From 3 letters</b>, go Premium', payF: 'Choose Family', payA: 'Choose Assistant', footA: 'Paid once. Nothing renews by itself.', premF: 'For you, or for your whole family.', payM: 'Go Premium', payU: 'Unlock this letter · €1.99', foot: 'No commitment, stop anytime.', footU: 'One-off payment, no subscription.', premT: 'No more paperwork', premS: 'All your mail sorted, stress-free.' },
  ar: { demo: 'نسخة تجريبية: لا دفع حقيقي', ready: 'سأجهّز حلّك', time: 'من الأوراق أقل', m: 'Premium', u: 'هذه الرسالة', month: ' شهريًا', incM: ['حلول ورسائل لكل بريدك', 'الخطوة التالية إذا رفضوا', 'رسائل تذكير إذا لم يردوا'], incU: ['رسالتك وبريدك جاهزان للإرسال', 'الخطوات بالترتيب', 'رسالة تذكير إذا لم يردوا'], incMq: ['<b>10 رسائل</b> في الشهر', 'الخطوة التالية إذا رفضوا', 'رسائل تذكير إذا لم يردوا'], f: 'العائلة', incF: ['<b>20 رسالة</b> في الشهر', 'حتى 6 أقارب، لكل واحد ملفه', 'رسائل مكتوبة باسمهم'], a: 'المساعد', incA: ['<b>20 رسالة</b> في الشهر', 'أسئلتك في أي وقت', 'خطة خطوة بخطوة معك'], une: 'مرة واحدة', parM: 'شهريًا', parA: 'سنويًا', anT: 'لسنة كاملة', anS: '12 شهرًا بسعر 10', tip: '<b>من 3 رسائل</b>، اختر Premium', payF: 'اختر العائلة', payA: 'اختر المساعد', footA: 'تُدفع مرة واحدة. لا شيء يتجدد تلقائيًا.', premF: 'لك، أو لكل عائلتك.', payM: 'اشترك في Premium', payU: 'افتح هذه الرسالة · ‎1,99 €', foot: 'بلا التزام. توقّف متى شئت من ملفك.', footU: 'دفعة واحدة، بلا اشتراك.', premT: 'وداعًا للأوراق', premS: 'كل بريدك مُنجَز، بلا توتر.' },
  es: { demo: 'Demo: ningún pago real', ready: 'Preparo tu solución', time: 'de papeleo menos', m: 'Premium', u: 'Esta carta', month: '/mes', incM: ['Soluciones y cartas para todo tu correo', 'El siguiente paso, si se niegan', 'Los recordatorios, si no responden'], incU: ['Tu carta y tu e-mail, listos para enviar', 'Los pasos, en orden', 'El recordatorio, si no responden'], incMq: ['<b>10 cartas</b> al mes', 'El siguiente paso, si se niegan', 'Los recordatorios, si no responden'], f: 'Familia', incF: ['<b>20 cartas</b> al mes', 'Hasta 6 familiares, cada uno aparte', 'Cartas escritas a su nombre'], a: 'Asistente', incA: ['<b>20 cartas</b> al mes', 'Tus preguntas, cuando quieras', 'Un plan paso a paso, contigo'], une: 'una vez', parM: 'al mes', parA: 'al año', anT: 'Al año', anS: '12 meses al precio de 10', tip: '<b>Desde 3 cartas</b>, elige Premium', payF: 'Elegir Familia', payA: 'Elegir Asistente', footA: 'Pago único. Nada se renueva solo.', premF: 'Para ti, o para toda tu familia.', payM: 'Pasar a Premium', payU: 'Desbloquear esta carta · 1,99 €', foot: 'Sin compromiso, paras cuando quieras.', footU: 'Pago único, sin suscripción.', premT: 'Se acabó el papeleo', premS: 'Todo tu correo resuelto, sin estrés.' }
};
const pwCtx = () => S.after === 'dossier' && S.real && S.real.data ? 'real' : 'profil';
const pwLang = () => { const c = pwCtx() === 'real' ? S.real.lang : 'fr'; return PW[c] ? c : 'fr'; };
const ARN_LK = ['Quoi dire à ta banque', 'Ta lettre, prête à envoyer', 'Où le signaler']; // ce que contient la solution quand la carte a déjà été donnée à un escroc
const PW_F = { __proto__: null, // la même offre, quand c'est un e-mail ou un SMS (en français)
  email: { u: 'Cet e-mail', payU: 'Débloquer cet e-mail · 1,99 €', incU: ['Ta réponse, prête à envoyer', 'Les étapes, dans l\'ordre', 'La relance, s\'ils ne répondent pas'] },
  arn: { incU: ARN_LK }, // déjà payé ou carte donnée : c'est la banque qu'il faut prévenir
  sms: { u: 'Ce SMS', payU: 'Débloquer ce SMS · 1,99 €', incU: ['Quoi faire, dans l\'ordre', 'Où vérifier, où signaler', 'Ta réponse, s\'il faut écrire'] } };
const pwT = k => (pwCtx() === 'real' && pwLang() === 'fr' && { ...PW_F[formeOf(S.real)], ...(estArn(S.real) ? PW_F.arn : {}) } || {})[k] ?? PW[pwLang()][k] ?? PW.fr[k];
/* ---------- Paiement Stripe (liens de paiement, MODE TEST : aucune vraie carte débitée) ----------
   Le paiement s'ouvre dans un nouvel onglet : l'onglet C-Plié garde le courrier analysé.
   Le serveur revérifie chaque paiement chez Stripe avant de préparer une solution (voir entitled dans moteur/worker.src.js) : modifier le téléphone ne sert à rien. */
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
  const R = S.real; if (!window.isSecureContext || S.premium || !R || !R.data || freeDemo(R) || R.dossier || R.paid || R.data.courrier === false) return;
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
/* L'outil de paiement est lourd (4,5 Mo, une demi-seconde de calcul sur un petit téléphone) : jamais à l'ouverture de l'appli.
   On le prépare quand un paiement devient possible (scan, courrier à traiter), bien avant l'écran de l'offre. */
const walSoon = () => { if (S.premium || WAL.soon) return; WAL.soon = 1; setTimeout(() => (window.requestIdleCallback || (f => f()))(() => walPrep()), 1200); };
async function walPrep() {
  if (!window.isSecureContext || !window.PaymentRequest) return pqLog('wallet:non');
  try {
    const [k] = await Promise.all([WAL.pk ? null : payApi('/pay/pk'), loadStripe()]); // clé publique et stripe.js en même temps
    if (!WAL.pk) WAL.pk = k.pk;
    ['m', 'u'].forEach(h => { if (!WAL.pr[h]) walMake(h); });
  } catch (e) { pqLog('wallet:' + (e && (e.message || e.code))); }
}
function walMake(how) {
  const pr = Stripe(WAL.pk).paymentRequest({ country: 'FR', currency: 'eur', total: { label: how === 'm' ? 'C-Plié Premium · par mois' : `C-Plié · solution de ${fo(S.real, 2)}`, amount: how === 'm' ? 499 : 199 }, requestPayerEmail: true, disableWallets: ['link', 'browserCard'] });
  const w = WAL.pr[how] = { pr, ok: null };
  pr.on('paymentmethod', ev => walPaid(how, ev));
  pr.on('cancel', () => { if (WAL.pr[how] === w) { delete WAL.pr[how]; walMake(how); } });
  w.p = pr.canMakePayment(); w.p.then(r => { w.ok = !!(r && (r.googlePay || r.applePay)); if (r && r.applePay) WAL.kind = 'applePay'; ls.set('cplie-wal', w.ok ? WAL.kind : null); pqLog(how + ':' + (w.ok ? (r.applePay ? 'apple' : 'google') : 'non')); pwWal(); }).catch(e => { w.ok = false; pqLog(how + ':erreur'); });
}
const walName = () => WAL.kind === 'applePay' ? 'Apple Pay' : 'Google Pay';
const walSub = () => `<small class="cv-wsub">avec ${walName()}</small>`;
const walHint = () => `<p class="cv-wal small">${ofAn(S.plan) ? 'Payé une fois' : S.plan === 'u' && pwCtx() === 'real' ? 'Paiement unique' : 'Sans engagement'}. <button class="lk" data-act="paycard">Payer autrement</button></p>`;
function pwWal() { // met à jour le panneau ouvert quand le portefeuille répond
  const pay = document.querySelector('#sheet .cv-pw .cv-pay[data-act="subscribe"]'); if (!pay) return;
  const h = pay.parentElement.querySelector('.cv-wal'), on = walLikely(pwHow()), sub = pay.querySelector('.cv-wsub'), ft = pay.parentElement.querySelector('.cv-after');
  if (on && !h) pay.insertAdjacentHTML('afterend', walHint()); else if (!on && h) h.remove();
  if (on && !sub) pay.firstElementChild.insertAdjacentHTML('beforeend', walSub()); else if (!on && sub) sub.remove();
  if (ft) ft.hidden = on;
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
const PAY_LOOK = { theme: 'stripe', variables: { colorPrimary: '#5B2EF5', colorText: '#15112B', colorTextSecondary: '#6A6485', colorDanger: '#D6342B', borderRadius: '12px', fontFamily: 'Figtree, system-ui, sans-serif', spacingUnit: '4px' }, rules: { '.Input': { boxShadow: 'none', borderColor: 'rgba(21,17,43,.14)' }, '.Input:focus': { borderColor: '#5B2EF5', boxShadow: '0 0 0 3px rgba(91,46,245,.15)' } } };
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
    card.innerHTML = `<div class="pay-hd">${brandIcon(44)}<div><b>${how === 'm' ? 'C-Plié Premium' : `Solution de ${fo(S.real, 2)}`}</b><small>${how === 'm' ? '4,99 € par mois, sans engagement' : '1,99 €, paiement unique'}</small></div><button class="ib plein" data-act="paycancel" aria-label="Fermer">${I('x', 20, 'currentColor', 2.2)}</button></div>
      <div class="pay-co"><span class="spin" aria-hidden="true"></span><div class="pay-in">
        <div id="pay-ex" class="pay-ex"></div><p class="pay-or ou" hidden><span>ou par carte</span></p>
        <div id="pay-ce"></div><div id="pay-pe"></div>
        <p class="pay-err" role="alert" hidden></p>
        <button class="btn mt pay-go" data-act="payconfirm" disabled><span><b>Payer ${price}${how === 'm' ? ' par mois' : ''}</b></span></button>
      </div></div><p class="small pw-s">${I('lock', 14, 'currentColor', 2.2)}Paiement sécurisé par Stripe, en mode test</p>`;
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
    payDrop(); payApi('/pay', { how, page: 1, ref: 'cp' + Date.now().toString(36) }).then(h => { onglet('2'); location.href = h.url; }).catch(() => { closeSheet(); toast('Paiement indisponible pour le moment. Rien n\'a été débité.', false); });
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
  return payDB('readwrite', st => st.put({ t: Date.now(), how, ctx: c,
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
/* Le gain de CE courrier : uniquement ce que l'analyse a trouvé (jamais inventé) */
function pwGain() {
  const c = pwCtx();
  if (c === 'real') { const { G, g, t } = gainOf(S.real.data); return { g, t, sens: G.sens }; }
  return { g: 0, t: 0 };
}
const pwEur = g => g.toLocaleString('fr-FR', { minimumFractionDigits: g % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
function paywall() {
  const c = pwCtx(), lg = pwLang(), L = langOf(lg), T = pwT, P = ofListe(); if (!P.includes(S.plan)) S.plan = 'm';
  const k = S.plan, at = P.indexOf(k), { g, t, sens } = pwGain(), w = realPay() && walLikely(pwHow()); OFX = at;
  const mot = (GUI[lg] || GUI.fr)[sens === 'recupere' || sens === 'economise' ? sens : 'evite']; // les mêmes mots que sur le résultat
  const tete = c === 'profil' ? `<h3>${T('premT')}</h3><p>${T(P.includes('f') ? 'premF' : 'premS')}</p>` : g ? `<p class="pw-g" dir="ltr">${pwEur(g).replace(/\s/g, '\u00a0')}</p><p>${mot}</p>` : `<h3>${T('ready')}</h3><p>${t ? `≈ ${dur(t)} ${T('time')}` : T('incU')[0]}</p>`;
  const val = (a, b) => `<span class="of-v"><i>${a}</i>${b ? `<i>${b}</i>` : ''}</span>`;
  const col = p => `<button role="radio" aria-checked="${p === k}" data-act="plan" data-p="${p}"><span>${T(p)}</span><b dir="ltr">${val(ofEur(OF[p].prix), OF[p].an && ofEur(OF[p].an))}</b><small>${val(T(p === 'u' ? 'une' : 'parM'), OF[p].an && T('parA'))}</small></button>`;
  const liste = p => `<ul class="pw-l ${p === k ? 'on' : ''}" data-of="${p}">${T({ u: 'incU', m: S.essai ? 'incMq' : 'incM', f: 'incF', a: 'incA' }[p]).map((x, i) => `<li style="--i:${i}">${I('check', 20, 'currentColor', 2.4)}<span>${x}</span></li>`).join('')}</ul>`;
  return `<div class="cv-pw of ${S.an ? 'an' : ''}" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${lg}">
    <div class="of-h">${tete}</div>
    ${ofScene(P, at)}
    ${P.length < 2 ? '' : `<div class="of-c"><div class="of-g" style="--n:${P.length}${P.length > 3 ? ';--pf:clamp(14px,4.4vw,16px)' : ''}" role="radiogroup" aria-label="Formule"><i class="of-t" style="transform:translate3d(${at * 100}%,0,0)"></i>${P.map(col).join('')}</div>
      ${ofAnOk() ? `<div class="of-r"><button class="of-an ${k === 'u' ? '' : 'on'}" data-of="m f a" role="switch" aria-checked="${!!S.an}" data-act="annee"><span><b>${T('anT')}</b> ${T('anS')}</span><i class="itr ${S.an ? 'on' : ''}"><i>${I('check', 14, 'currentColor', 3)}</i></i></button>${P.includes('u') ? `<button class="of-tip ${k === 'u' ? 'on' : ''}" data-of="u" data-act="plan" data-p="m"><span>${T('tip')}</span>${I('chevron-right', 18, 'currentColor', 2.2)}</button>` : ''}</div>` : ''}</div>`}
    <div class="of-l">${P.map(liste).join('')}</div>
    <div class="pw-f"><button class="btn mt cv-pay" data-act="subscribe"><span><b>${ofBouton(k)}</b>${w ? walSub() : ''}</span></button>${w ? walHint() : ''}
      <p class="cv-after small" ${w ? 'hidden' : ''}>${ofPied(k)}</p>
      <p class="small pw-s">${realPay() ? `${I('lock', 14, 'currentColor', 2.2)}Paiement sécurisé par Stripe, en mode test` : T('demo')}</p></div>
  </div>`;
}
/* Moment de célébration : le courrier se plie en trois et reçoit le sceau C-Plié (« c'est plié »).
   o = { prem, g, gl, pay, sub, cta } ; then() = suite (après le bouton). */
const CEL = {
  fr: { t: 'C-Plié', s: 'Je prépare ta solution.', sP: 'Bienvenue dans Premium.', on: 'Sur ce courrier', offer: 'Ton offre', premOn: 'Premium · actif', pay: 'Paiement', go: 'Voir ma solution', next: 'Continuer', test: 'Mode test : aucune vraie carte débitée.' },
  en: { t: 'C-Plié', s: 'I\'ll write your solution.', sP: 'Welcome to Premium.', on: 'On this letter', offer: 'Your plan', premOn: 'Premium · active', pay: 'Payment', go: 'See my solution', next: 'Continue', test: 'Test mode: no real card charged.' },
  ar: { t: 'C-Plié', s: 'سأجهّز حلّك.', sP: 'مرحبًا بك في Premium.', on: 'في هذه الرسالة', offer: 'اشتراكك', premOn: 'Premium · مفعّل', pay: 'الدفع', go: 'اعرض الحل', next: 'متابعة', test: 'وضع تجريبي: لم تُخصم أي بطاقة.' },
  es: { t: 'C-Plié', s: 'Preparo tu solución.', sP: 'Bienvenido a Premium.', on: 'En esta carta', offer: 'Tu plan', premOn: 'Premium · activo', pay: 'Pago', go: 'Ver mi solución', next: 'Continuar', test: 'Modo prueba: no se cobró ninguna tarjeta.' }
};
function cvCelebrate(o, then) {
  const lg = pwLang(), C = CEL[lg] || CEL.fr; let done = false;
  const el = document.createElement('div');
  el.className = 'cv-cel'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', C.t); el.dir = langOf(lg)[3] ? 'rtl' : 'ltr';
  const face = `<i class="cl-l w1"></i><i class="cl-l"></i><i class="cl-l w2"></i>`;
  const rows = o.rowsHTML || [
    o.g ? `<div class="cl-row"><span>${lg === 'fr' && S.real ? `Sur ${fo(S.real, 2)}` : C.on}</span><b class="cl-g" dir="ltr">${pwEur(o.g)}<small>${o.gl || ''}</small></b></div>` : '',
    o.prem ? `<div class="cl-row"><span>${C.offer}</span><b class="cl-p">${I('crown', 14, 'currentColor', 2.2)}${C.premOn}</b></div>` : '',
    o.pay ? `<div class="cl-row"><span>${C.pay}</span><b>${I('check', 14, 'currentColor', 2.8)}${o.pay}</b></div>` : ''
  ].join('');
  el.innerHTML = `<div class="cl-in">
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
      <button class="btn mt cl-go"><span><b>${o.cta || C.go}</b></span></button>
      ${o.share ? `<button class="btn ghost cl-sh">${I('share', 18, 'currentColor', 2.2)}Partager mon gain</button>` : ''}
      ${o.test ? `<small>${C.test}</small>` : ''}
    </div>`;
  const end = () => { if (done) return; done = true; el.classList.add('bye'); then && then(); setTimeout(() => el.remove(), 420); };
  el.querySelector('.cl-go').addEventListener('click', end);
  const sh = el.querySelector('.cl-sh'); if (sh) sh.addEventListener('click', () => shareText(o.share));
  app.parentElement.appendChild(el);
  if (o.hap) setTimeout(() => hap([16, 40, 24]), 1100);
}
/* Après le paiement : la fête, puis la solution */
function cvUnlocked(how) {
  const real = pwCtx() === 'real', { g, sens } = pwGain(), prem = how === 'm', lg = pwLang(), C = CEL[lg] || CEL.fr;
  const gl = { fr: { recupere: 'à récupérer', evite: 'en moins' }, en: { recupere: 'to get back', evite: 'less to pay' }, es: { recupere: 'por recuperar', evite: 'menos' }, ar: { recupere: 'تسترجعها', evite: 'أقل' } }[lg] || {};
  const paid = realPay() || !!S.justPaid; S.justPaid = null;
  if (real) S.real.paid = true; if (prem) S.premium = true;
  closeSheet();
  cvCelebrate({ prem, g: real ? g : 0, gl: gl[sens === 'recupere' ? sens : 'evite'], pay: paid && !prem ? (lg === 'fr' ? '1,99 € · confirmé' : '€1.99 ✓') : '', test: paid, cta: real ? C.go : C.next }, () => real ? openDossier() : rerender());
}
