/* ---------- L'offre, le paiement, « C'est plié » ----------
   Contexte : S.after === 'dossier' → un courrier à débloquer (V.reel) ; sinon Premium, depuis le profil. */
const PW = { // ti… : la grande phrase (i : eux, à la machine ; b, s : toi ; j, p : moi, en métal, plié ou non) ; ph… : la ligne sous la carte ; ec… : des échanges (i : eux, q : toi, puis moi) ; do… : le dos de la carte ; i… : l'enjeu en grand ; bv… : le prix de bienvenue
  fr: { va: ['Continuer la démo', 'Rien à payer', 'Ces prix sont pour tes vrais courriers.'], sec: 'Paiement sécurisé par Stripe, en mode test', secW: 'Stripe, en mode test', m: 'Premium', u: 'Ce courrier', tu: 'Courrier', f: 'Famille', a: 'Assistant', month: '/mois', moT: 'Au mois', anT: 'À l\'année', anU: 'Premium, 1 an', libre: 'sans engagement', une: 'une seule fois', tps: ['j', 'h', 'min', 's', 'jours'],
    tiU: [['b', 'Un café.'], ['p', 'C\'est plié.']], tiM: [['i', 'Ils écrivent.'], ['j', 'Je réponds.']], tiF: [['s', 'Tu gères tout le monde.'], ['j', 'Moi aussi.']], tiA: [['b', 'Tu vis.'], ['j', 'Je gère.']],
    phU: 'Je vérifie, j\'écris, <b>tu signes.</b>', phM: 'Arnaques, erreurs, oublis : <b>je veille.</b>', phF: 'Parents, enfants : <b>je veille sur tous.</b>', phA: 'Courriers, dates, questions : <b>je prends tout.</b>',
    ecU: [['q', 'Je leur réponds quoi ?', 'Je m\'en charge.'], ['q', 'Et s\'ils se taisent ?', 'Je relance.']],
    ecM: [['i', 'Votre colis est bloqué', 'Arnaque. Ne clique pas.'], ['i', 'Vous nous devez 487 €', 'Faux calcul. Je conteste.'], ['i', 'Demande refusée', 'Je riposte.']],
    ecF: [['q', 'Maman allait payer…', 'C\'était une arnaque.'], ['q', 'Papa n\'y comprend rien…', 'Je lui explique.'], ['q', 'Et la bourse de Léa ?', 'Je prépare la demande.']],
    ecA: [['q', 'Il est 3 h du matin…', 'Je suis là.'], ['q', 'Mon loyer augmente. Normal ?', 'Je vérifie le calcul.'], ['q', 'J\'ai oublié un truc ?', 'Rien. Profite.']],
    doU: ['Leurs calculs vérifiés', 'Ta réponse écrite, à signer', 'Les papiers à joindre', 'La relance s\'ils se taisent'], doM: ['Arnaques repérées à temps', 'Leurs erreurs et calculs vérifiés', 'Tes réponses écrites, à signer', 'Les relances s\'ils se taisent', 'Tes dates dans ton agenda'], doF: ['Tout Premium, toi et 6 proches', 'Un dossier pour chacun', 'L\'anti-arnaque pour tes parents', 'Expliqué en 40 langues'], doA: ['Tout Premium', 'Tes questions, jour et nuit', 'Tes démarches, pas à pas', 'Tes dates surveillées', 'Tes dossiers suivis jusqu\'au bout'],
    iA: 'Aujourd\'hui', iS: 'Si tu attends', iR: 'C\'est à toi', iRu: 'C\'est à toi, jusqu\'à', iE: 'Tu peux éviter', iEu: 'Tu peux éviter jusqu\'à', iC: 'Tu peux garder', iCu: 'Tu peux garder jusqu\'à', iM: 'Ils te réclament', iT: 'Il te reste', upto: 'jusqu\'à', pR: 'à récupérer', pE: 'à éviter', pC: 'à garder', pA: 'C\'est à toi\u00a0:', rest: 'encore', pT: 'Il reste', pN: 'De ton côté, pas du leur.',
    payM: 'Activer ma carte', payF: 'Activer Famille', payA: 'Activer Assistant', payU: 'Débloquer ce courrier', foot: 'Sans engagement, tu arrêtes quand tu veux.', quo: 'Jusqu\'à {n} réponses par mois', quL: 'sans engagement', quA: 'sans renouvellement', footU: 'Payé une fois, aucun abonnement.', autre: 'Payer autrement', dosT: 'Voir tout ce que fait cette carte', bt: 'Bientôt', btN: 'Préviens-moi', btO: 'C\'est noté', btP: 'Pas encore en vente. Rien à payer.', btD: '{f} arrive bientôt.', btT: 'C\'est noté. Je te le dirai ici, dès l\'ouverture.', btX: 'D\'accord. Je ne te dirai rien.', btR: '{f} est là, comme promis. Va voir dans Profil.',
    bvT: [['b', 'Allez.'], ['p', 'Je plie le prix.']], bvS: 'Pour toi, une seule fois, pendant 24 heures.', bvN: 'Premium, 1 an', bvA: 'Soit {x} par mois, sans renouvellement.', bvR: 'Il disparaît dans', bvB: 'Prendre à', bvU: 'Juste ce courrier', bvZ: 'Non merci', bvL: 'Jusqu\'à {h}' },
  en: { va: ['Continue the demo', 'Nothing to pay', 'These prices are for your real letters.'], sec: 'Secure payment by Stripe, test mode', secW: 'Stripe, test mode', m: 'Premium', u: 'This letter', tu: 'Letter', f: 'Family', a: 'Assistant', month: '/month', moT: 'Monthly', anT: 'Yearly', anU: 'Premium, 1 year', libre: 'no commitment', une: 'just once', tps: ['d', 'h', 'min', 's', 'days'],
    tiU: [['b', 'A coffee.'], ['p', 'Sorted.']], tiM: [['i', 'They write.'], ['j', 'I reply.']], tiF: [['s', 'You look after everyone.'], ['j', 'So do I.']], tiA: [['b', 'You live.'], ['j', 'I handle it.']],
    phU: 'I check, I write, <b>you sign.</b>', phM: 'Scams, errors, deadlines: <b>I keep watch.</b>', phF: 'Parents, kids: <b>I watch over everyone.</b>', phA: 'Letters, dates, questions: <b>I take it all.</b>',
    ecU: [['q', 'What do I tell them?', 'I\'ll handle it.'], ['q', 'And if they go quiet?', 'I follow up.']],
    ecM: [['i', 'Your parcel is on hold', 'Scam. Don\'t click.'], ['i', 'You owe us €487', 'Wrong sum. I dispute it.'], ['i', 'Request denied', 'I fight back.']],
    ecF: [['q', 'Mum was about to pay…', 'It was a scam.'], ['q', 'Dad can\'t make sense of it…', 'I explain it to him.'], ['q', 'What about Léa\'s grant?', 'I prepare the form.']],
    ecA: [['q', 'It\'s 3 am…', 'I\'m here.'], ['q', 'My rent is going up. Normal?', 'I check the maths.'], ['q', 'Did I forget anything?', 'Nope. Enjoy.']],
    doU: ['Their sums, checked', 'Your reply written, to sign', 'The papers to attach', 'A reminder if they go quiet'], doM: ['Scams spotted in time', 'Their errors and sums, checked', 'Your replies written, to sign', 'Reminders if they go quiet', 'Your dates in your calendar'], doF: ['Premium for you and 6 relatives', 'A folder for each of them', 'Anti-scam for your parents', 'Explained in 40 languages'], doA: ['All of Premium', 'Your questions, day and night', 'Your paperwork, step by step', 'Your dates, watched', 'Your cases followed to the end'],
    iA: 'Today', iS: 'If you wait', iR: 'It\'s yours', iRu: 'Yours, up to', iE: 'You can avoid', iEu: 'You can avoid up to', iC: 'You can keep', iCu: 'You can keep up to', iM: 'They want', iT: 'You have', upto: 'up to', pR: 'to get back', pE: 'to avoid', pC: 'to keep', pA: 'It\'s yours:', rest: 'left:', pT: 'Time left:', pN: 'On your side, not theirs.',
    payM: 'Activate my card', payF: 'Activate Family', payA: 'Activate Assistant', payU: 'Unlock this letter', foot: 'No commitment, stop anytime.', quo: 'Up to {n} replies a month', quL: 'no commitment', quA: 'never renews', footU: 'Paid once, no subscription.', autre: 'Pay another way', dosT: 'See everything this card does', bt: 'Soon', btN: 'Tell me when', btO: 'Noted', btP: 'Not on sale yet. Nothing to pay.', btD: '{f} is coming soon.', btT: 'Noted. I\'ll tell you here, as soon as it opens.', btX: 'OK. I won\'t tell you.',
    bvT: [['b', 'Alright.'], ['p', 'Price folded.']], bvS: 'For you, only once, for 24 hours.', bvN: 'Premium, 1 year', bvA: 'That\'s {x} a month, never renews.', bvR: 'Gone in', bvB: 'Get it for', bvU: 'Just this letter', bvZ: 'No thanks', bvL: 'Until {h}' },
  ar: { va: ['متابعة العرض التجريبي', 'لا شيء للدفع', 'هذه الأسعار لرسائلك الحقيقية.'], sec: 'دفع آمن عبر Stripe، وضع تجريبي', secW: 'Stripe، وضع تجريبي', m: 'Premium', u: 'هذه الرسالة', tu: 'رسالة', f: 'العائلة', a: 'المساعد', month: ' شهريًا', moT: 'لكل شهر', anT: 'لسنة كاملة', anU: 'Premium لسنة', libre: 'بلا التزام', une: 'مرة واحدة فقط', tps: ['ي', 'س', 'د', 'ث', 'يومًا'],
    tiU: [['b', 'ثمن قهوة.'], ['p', 'وانتهى الأمر.']], tiM: [['i', 'هم يكتبون.'], ['j', 'وأنا أرد.']], tiF: [['s', 'أنت تهتم بالجميع.'], ['j', 'وأنا أيضًا.']], tiA: [['b', 'عش حياتك.'], ['j', 'وأنا أتكفّل.']],
    phU: 'أدقّق، أكتب، <b>وأنت توقّع.</b>', phM: 'احتيال، أخطاء، نسيان: <b>أنا أسهر.</b>', phF: 'والداك وأولادك: <b>أسهر على الجميع.</b>', phA: 'رسائلك، مواعيدك، أسئلتك: <b>كلها عليّ.</b>',
    ecU: [['q', 'بماذا أرد عليهم؟', 'دع الأمر لي.'], ['q', 'وإن لم يردوا؟', 'أذكّرهم.']],
    ecM: [['i', 'طردك محجوز', 'احتيال. لا تضغط.'], ['i', 'أنت مدين لنا بـ 487 €', 'حساب خاطئ. أعترض.'], ['i', 'طلبك مرفوض', 'أرد عليهم.']],
    ecF: [['q', 'أمي كانت ستدفع…', 'كان احتيالًا.'], ['q', 'أبي لا يفهم شيئًا…', 'أشرح له.'], ['q', 'ومنحة ليا؟', 'أجهّز الطلب.']],
    ecA: [['q', 'الساعة 3 صباحًا…', 'أنا هنا.'], ['q', 'إيجاري ارتفع. طبيعي؟', 'أراجع الحساب.'], ['q', 'هل نسيت شيئًا؟', 'لا شيء. استمتع.']],
    doU: ['حساباتهم مدقّقة', 'ردك مكتوب، للتوقيع', 'الأوراق المطلوب إرفاقها', 'تذكير إن لم يردوا'], doM: ['كشف الاحتيال قبل أن تدفع', 'أخطاؤهم وحساباتهم مدقّقة', 'ردودك مكتوبة، للتوقيع', 'تذكير إن لم يردوا', 'مواعيدك في تقويمك'], doF: ['كل Premium، لك ولـ6 أقارب', 'ملف لكل واحد', 'حماية والديك من الاحتيال', 'شرح بـ40 لغة'], doA: ['كل Premium', 'أسئلتك، ليلًا ونهارًا', 'معاملاتك، خطوة بخطوة', 'مواعيدك تحت المراقبة', 'ملفاتك متابعة حتى النهاية'],
    iA: 'اليوم', iS: 'إن انتظرت', iR: 'هذا حقك', iRu: 'حقك، حتى', iE: 'يمكنك تجنّب', iEu: 'يمكنك تجنّب حتى', iC: 'يمكنك توفير', iCu: 'يمكنك توفير حتى', iM: 'يطالبونك بـ', iT: 'يتبقى لك', upto: 'حتى', pR: 'تسترجعها', pE: 'تتجنّبها', pC: 'توفّرها', pA: 'هذا حقك:', rest: 'يتبقى', pT: 'يتبقى', pN: 'في صفك، لا في صفهم.',
    payM: 'فعّل بطاقتي', payF: 'فعّل العائلة', payA: 'فعّل المساعد', payU: 'افتح هذه الرسالة', foot: 'بلا التزام. توقّف متى شئت.', quo: 'حتى {n} ردود شهريًا', quL: 'بلا التزام', quA: 'بلا تجديد', footU: 'تُدفع مرة واحدة، بلا اشتراك.', autre: 'طريقة دفع أخرى', dosT: 'كل ما تقدّمه هذه البطاقة', bt: 'قريبًا', btN: 'أخبرني', btO: 'تم التسجيل', btP: 'ليس للبيع بعد. لا شيء للدفع.', btD: '{f}: قريبًا.', btT: 'تم. سأخبرك هنا عند الافتتاح.', btX: 'حسنًا. لن أخبرك.',
    bvT: [['b', 'حسنًا.'], ['p', 'أخفّض السعر.']], bvS: 'لك وحدك، مرة واحدة، لمدة 24 ساعة.', bvN: 'Premium لسنة', bvA: 'أي {x} شهريًا، بلا تجديد.', bvR: 'يختفي بعد', bvB: 'خذها بسعر', bvU: 'هذه الرسالة فقط', bvZ: 'لا شكرًا', bvL: 'حتى {h}' },
  es: { va: ['Seguir con la demo', 'Nada que pagar', 'Estos precios son para tus cartas reales.'], sec: 'Pago seguro con Stripe, modo prueba', secW: 'Stripe, modo prueba', m: 'Premium', u: 'Esta carta', tu: 'Carta', f: 'Familia', a: 'Asistente', month: '/mes', moT: 'Al mes', anT: 'Al año', anU: 'Premium, 1 año', libre: 'sin compromiso', une: 'una sola vez', tps: ['d', 'h', 'min', 's', 'días'],
    tiU: [['b', 'Un café.'], ['p', 'Resuelto.']], tiM: [['i', 'Ellos escriben.'], ['j', 'Yo respondo.']], tiF: [['s', 'Tú cuidas de todos.'], ['j', 'Yo también.']], tiA: [['b', 'Tú, vive.'], ['j', 'Yo me ocupo.']],
    phU: 'Yo reviso, yo escribo, <b>tú firmas.</b>', phM: 'Estafas, errores, olvidos: <b>yo vigilo.</b>', phF: 'Padres, hijos: <b>velo por todos.</b>', phA: 'Cartas, fechas, preguntas: <b>yo con todo.</b>',
    ecU: [['q', '¿Qué les respondo?', 'Yo me encargo.'], ['q', '¿Y si no contestan?', 'Yo insisto.']],
    ecM: [['i', 'Su paquete está retenido', 'Estafa. No hagas clic.'], ['i', 'Nos debe 487 €', 'Mal calculado. Reclamo.'], ['i', 'Solicitud denegada', 'Contraataco.']],
    ecF: [['q', 'Mamá iba a pagar…', 'Era una estafa.'], ['q', 'Papá no entiende nada…', 'Yo se lo explico.'], ['q', '¿Y la beca de Léa?', 'Preparo la solicitud.']],
    ecA: [['q', 'Son las 3 de la mañana…', 'Aquí estoy.'], ['q', 'Me suben el alquiler. ¿Normal?', 'Reviso el cálculo.'], ['q', '¿Se me olvida algo?', 'Nada. Disfruta.']],
    doU: ['Sus cálculos, revisados', 'Tu respuesta escrita, para firmar', 'Los papeles que adjuntar', 'Aviso si no contestan'], doM: ['Estafas detectadas a tiempo', 'Sus errores y cálculos, revisados', 'Tus respuestas, para firmar', 'Avisos si no contestan', 'Tus fechas en tu agenda'], doF: ['Premium para ti y 6 familiares', 'Una carpeta para cada uno', 'Antiestafas para tus padres', 'Explicado en 40 idiomas'], doA: ['Todo Premium', 'Tus preguntas, día y noche', 'Tus trámites, paso a paso', 'Tus fechas, vigiladas', 'Tus casos seguidos hasta el final'],
    iA: 'Hoy', iS: 'Si esperas', iR: 'Es tuyo', iRu: 'Tuyo, hasta', iE: 'Puedes evitar', iEu: 'Puedes evitar hasta', iC: 'Puedes ahorrar', iCu: 'Puedes ahorrar hasta', iM: 'Te reclaman', iT: 'Te quedan', upto: 'hasta', pR: 'por recuperar', pE: 'por evitar', pC: 'por ahorrar', pA: 'Es tuyo:', rest: 'quedan', pT: 'Quedan', pN: 'De tu lado, no del suyo.',
    payM: 'Activar mi tarjeta', payF: 'Activar Familia', payA: 'Activar Asistente', payU: 'Desbloquear esta carta', foot: 'Sin compromiso, paras cuando quieras.', quo: 'Hasta {n} respuestas al mes', quL: 'sin compromiso', quA: 'sin renovación', footU: 'Un solo pago, sin suscripción.', autre: 'Pagar de otra forma', dosT: 'Ver todo lo que hace esta tarjeta', bt: 'Pronto', btN: 'Avísame', btO: 'Anotado', btP: 'Aún no está a la venta. Nada que pagar.', btD: '{f} llega pronto.', btT: 'Anotado. Te lo diré aquí, en cuanto abra.', btX: 'Vale. No te avisaré.',
    bvT: [['b', 'Venga.'], ['p', 'Precio doblado.']], bvS: 'Para ti, una sola vez, durante 24 horas.', bvN: 'Premium, 1 año', bvA: 'O sea {x} al mes, sin renovación.', bvR: 'Desaparece en', bvB: 'Llevármelo por', bvU: 'Solo esta carta', bvZ: 'No, gracias', bvL: 'Hasta las {h}' }
};
const pwCtx = () => S.after === 'dossier' && S.real && S.real.data ? 'real' : 'profil';
const pwLang = () => { const c = pwCtx() === 'real' ? S.real.lang : 'fr'; return PW[c] ? c : 'fr'; };
const PW_F = { __proto__: null, // la même offre, quand c'est un e-mail ou un SMS (en français)
  email: { u: 'Cet e-mail', tu: 'E-mail', payU: 'Débloquer cet e-mail', bvU: 'Juste cet e-mail', phU: 'Je vérifie, j\'écris, <b>tu envoies.</b>' },
  arn: { tiU: [['b', 'Respire.'], ['j', 'On riposte.']], phU: 'Je t\'aide à écrire <b>à ta banque.</b>', ecU: [['q', 'Je dis quoi à ma banque ?', 'Je t\'écris tout.'], ['q', 'Et après ?', 'Étape par étape.']], doU: ['Ta lettre à ta banque, écrite', 'Les papiers à joindre', 'Où le signaler', 'La suite, étape par étape'] }, // déjà payé ou carte donnée : c'est la banque qu'il faut prévenir
  sms: { u: 'Ce SMS', tu: 'SMS', payU: 'Débloquer ce SMS', bvU: 'Juste ce SMS', phU: 'Je vérifie, je t\'explique, <b>je te guide.</b>', ecU: [['q', 'C\'est vraiment eux ?', 'Je te dis où vérifier.'], ['q', 'Et je fais quoi ?', 'Étape par étape.']], doU: ['Où vérifier que c\'est vrai', 'Quoi faire, étape par étape', 'Ta réponse, s\'il en faut une'] } };
const pwT = k => (pwCtx() === 'real' && pwLang() === 'fr' && { ...PW_F[formeOf(S.real)], ...(estArn(S.real) ? PW_F.arn : {}) } || {})[k] ?? phT(k) ?? PW[pwLang()][k] ?? PW.fr[k]; // d'abord les mots de l'e-mail, du SMS ou de l'arnaque, puis ceux qui collent à CE courrier (21-phrases.js), puis les mots de tous les jours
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
/* La page de l'offre s'ouvre aussi quand il n'y a rien à payer : son bouton continue alors, sans paiement et sans charger Stripe.
   Un exemple (demande du fondateur, 26 déc. 2026 : avec un exemple, la glissière menait droit aux questions, il ne voyait jamais cette page) ;
   et, sur son téléphone seulement (« cplie-moi »), un vrai courrier alors que Premium est resté actif après ses essais. Un vrai abonné ne la revoit pas. */
const abonne = () => S.premium && ls.get('cplie-moi') !== '1';
const ofVa = () => pwCtx() !== 'real' ? null : freeDemo(S.real) ? (S.essai ? [null, 'Essai : rien à payer'] : pwT('va')) : S.premium && !S.justPaid ? ['Continuer', 'Premium déjà actif', 'Seulement sur ton téléphone, pour voir cette page.'] : null;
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
  const p = payApi('/pay', { how, prix: PAYE[how]()[0], v: 'e', ref: 'cp' + Date.now().toString(36) }); PSESS[how] = { t: Date.now(), p }; p.catch(() => { delete PSESS[how]; }); return p; };
function payWarm() { // écran du courrier, solution pas encore débloquée : les lettres de l'offre, et Stripe en douce s'il y a quelque chose à payer
  const R = S.real; if (!R || !R.data || R.dossier || R.paid || R.data.courrier === false) return;
  ofPolices(); if (!window.isSecureContext || S.premium || freeDemo(R)) return; walPrep(); pkVa().then(() => { paySess(vend().an ? 'y' : 'm'); paySess('u'); }).catch(() => {}); }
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
/* Ce qu'on paie : u, ce courrier ; m, Premium au mois ; y, Premium un an, payé une seule fois (un paiement, pas un abonnement : il ne peut pas se renouveler) */
const pwHow = () => S.plan === 'u' && pwCtx() === 'real' ? 'u' : ofAn('m') ? 'y' : 'm';
const PAYE = { u: () => [OF.u.prix, `C-Plié · solution de ${fo(S.real, 2)}`, `Solution de ${fo(S.real, 2)}`, 'paiement unique'], m: () => [OF.m.prix, 'C-Plié Premium · par mois', 'C-Plié Premium', 'par mois, sans engagement', ' par mois'], y: () => [OF.m.an, 'C-Plié Premium · 1 an', 'C-Plié Premium, 1 an', 'une seule fois, sans renouvellement'] }; // le montant, l'étiquette dans Google Pay, le titre, les conditions, la fin du bouton
const payHows = () => vend().an ? ['y', 'u', 'm'] : ['m', 'u'];
const walOk = how => !!(WAL.pr[how] && WAL.pr[how].ok);
// Le téléphone avait déjà dit « Google Pay OK » : on affiche le bouton tout de suite, sans attendre sa réponse (repli si finalement non)
const walLikely = how => walOk(how) || (!!window.PaymentRequest && window.isSecureContext && !!ls.get('cplie-wal') && !(WAL.pr[how] && WAL.pr[how].ok === false));
if (ls.get('cplie-wal') === 'applePay') WAL.kind = 'applePay';
/* L'outil de paiement est lourd (4,5 Mo, une demi-seconde de calcul sur un petit téléphone) : jamais à l'ouverture de l'appli.
   On le prépare quand un paiement devient possible (scan, courrier à traiter), bien avant l'écran de l'offre. */
const walSoon = () => { if (S.premium || WAL.soon) return; WAL.soon = 1; setTimeout(() => (window.requestIdleCallback || (f => f()))(() => { ofPolices(); walPrep(); }), 1200); };
/* Ce que le moteur vend, et la clé publique de Stripe : une petite question, sans charger Stripe. Une fois par jour depuis le profil (vendFrais), et avant chaque paiement */
const payNon = (e, m = 'Paiement indisponible pour le moment. Rien n\'a été débité.') => toast(e && e.code === 'prix' ? 'Le prix vient de changer. Rien n\'a été débité : rouvre l\'appli pour voir le nouveau.' : (e && e.msg) || m, false); // le moteur n'encaisse jamais un autre prix que celui affiché
const pkVa = () => WAL.pk ? Promise.resolve() : WAL.pq || (WAL.pq = payApi('/pay/pk').then(k => { WAL.pk = k.pk; const a = vend(), n = { an: k.an || 0, n: k.n || 0, t: Date.now() }; ls.set('cplie-vend', JSON.stringify(n)); if (a.an !== n.an || a.n !== n.n) ofVendu(); }).catch(e => { WAL.pq = null; throw e; }));
const vendFrais = () => { if (!S.premium && !(vend().t > Date.now() - 864e5)) pkVa().catch(() => {}); };
async function walPrep() {
  if (!window.isSecureContext || !window.PaymentRequest) return pqLog('wallet:non');
  try {
    await Promise.all([pkVa(), loadStripe()]); // clé publique et stripe.js en même temps
    payHows().forEach(h => { if (!WAL.pr[h]) walMake(h); });
  } catch (e) { pqLog('wallet:' + (e && (e.message || e.code))); }
}
function walMake(how) {
  const pr = Stripe(WAL.pk).paymentRequest({ country: 'FR', currency: 'eur', total: { label: PAYE[how]()[1], amount: PAYE[how]()[0] }, requestPayerEmail: true, disableWallets: ['link', 'browserCard'] });
  const w = WAL.pr[how] = { pr, ok: null };
  pr.on('paymentmethod', ev => walPaid(how, ev));
  pr.on('cancel', () => { if (WAL.pr[how] === w) { delete WAL.pr[how]; walMake(how); } });
  w.p = pr.canMakePayment(); w.p.then(r => { w.ok = !!(r && (r.googlePay || r.applePay)); if (r && r.applePay) WAL.kind = 'applePay'; ls.set('cplie-wal', w.ok ? WAL.kind : null); pqLog(how + ':' + (w.ok ? (r.applePay ? 'apple' : 'google') : 'non')); pwWal(); }).catch(e => { w.ok = false; pqLog(how + ':erreur'); });
}
const walName = () => WAL.kind === 'applePay' ? 'Apple Pay' : 'Google Pay';
const walSub = () => `<small class="cv-wsub">avec ${walName()}</small>`;
const walHint = () => `<button class="lk cv-wal" data-act="paycard">${pwT('autre')}</button>`;
function pwWal() { // met à jour le panneau ouvert quand le portefeuille répond
  const pay = document.querySelector('#sheet .cv-pw .cv-pay[data-act="subscribe"]'); if (!pay) return;
  const pw = pay.closest('.cv-pw'), h = pw.querySelector('.cv-wal'), on = ofPret(S.plan) && walLikely(pwHow()), sub = pay.querySelector('.cv-wsub'), ps = pw.querySelector('.pw-s'); pw.classList.toggle('wal', on);
  if (on && !h && ps) ps.insertAdjacentHTML('beforeend', walHint()); else if (!on && h) h.remove(); const sl = pw.querySelector('.pw-sl'); if (sl) sl.textContent = pwT(on ? 'secW' : 'sec');
  if (on && !sub) pay.firstElementChild.insertAdjacentHTML('beforeend', walSub()); else if (!on && sub) sub.remove();
}
async function walWait(how, ms) { // le téléphone n'a pas encore répondu : on attend un peu (le toucher reste valable ~5 s)
  const t0 = Date.now(); if (!WAL.pr[how]) walPrep();
  while (Date.now() - t0 < ms) { const w = WAL.pr[how]; if (w && w.ok !== null) return w.ok; await new Promise(z => setTimeout(z, 80)); }
  return walOk(how);
}
function pwQuick() { if (ofVa()) return; if (realPay()) cnt('pay'); // panneau ouvert : si le téléphone avait répondu « non » (souvent : trop tôt après le chargement), on redemande
  payHows().forEach(h => { const w = WAL.pr[h]; if (w && w.ok === false) { delete WAL.pr[h]; pqLog(h + ':redemande'); } });
  walPrep(); pwWal(); pqLog(''); }
async function walPaid(how, ev) {
  const fail = e => { try { ev.complete('fail'); } catch (x) {} payNon(e, 'Paiement refusé. Rien n\'a été débité.'); };
  try {
    await paySave(how);
    const r = await payApi('/pay/wallet', { how, prix: PAYE[how]()[0], pm: ev.paymentMethod.id, email: ev.payerEmail || '', ref: 'cp' + Date.now().toString(36) });
    if (r.paid) { ev.complete('success'); closeSheet(); return payFinish(r); }
    if (!r.action) return fail();
    ev.complete('success'); // la banque demande une vérification (3D Secure) : fenêtre Stripe
    const x = await Stripe(WAL.pk).confirmCardPayment(r.action, { payment_method: r.pm || ev.paymentMethod.id });
    if (x.error) return toast(x.error.message || 'Vérification non aboutie. Rien n\'a été débité.', false);
    let c; for (let i = 0; i < 5; i++) { try { c = await payApi('/pay/check', { sid: r.id }); } catch (e) {} if (c && c.paid) break; await new Promise(z => setTimeout(z, 1200)); }
    closeSheet(); payFinish(c);
  } catch (e) { console.warn('google pay', e && (e.msg || e.message || e.code)); fail(e); }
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
    const [px, , titre, cond, fin = ''] = PAYE[how](), price = ofEur(px);
    card.classList.add('pay-sheet'); applyTheme();
    card.innerHTML = `<div class="pay-hd">${brandIcon(44)}<div><b>${titre}</b><small>${price}${how === 'm' ? ' ' : ', '}${cond}</small></div><button class="ib plein" data-act="paycancel" aria-label="Fermer">${I('x', 20, 'currentColor', 2.2)}</button></div>
      <div class="pay-co"><span class="spin" aria-hidden="true"></span><div class="pay-in">
        <div id="pay-ex" class="pay-ex"></div><p class="pay-or ou" hidden><span>ou par carte</span></p>
        <div id="pay-ce"></div><div id="pay-pe"></div>
        <p class="pay-err" role="alert" hidden></p>
        <button class="btn mt pay-go" data-act="payconfirm" disabled><span><b>Payer ${price}${fin}</b></span></button>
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
    payDrop(); payApi('/pay', { how, prix: PAYE[how]()[0], page: 1, ref: 'cp' + Date.now().toString(36) }).then(h => { onglet('2'); location.href = h.url; }).catch(x => { closeSheet(); payNon(x); });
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
/* Premium, au mois ou pour un an : fin, le dernier jour de l'année payée (donné par le moteur) */
function premPose(r) { S.premium = true; ls.set('cplie-premium', '1'); ls.set('cplie-fin', r.fin ? String(r.fin) : null); if (r.customer) { ls.set('cplie-cus', r.customer); meLink(r.customer); } }
function payFinish(r) {
  payDrop(); if (r && r.paid) Object.keys(PSESS).forEach(k => delete PSESS[k]); // session utilisée : la prochaine sera neuve
  if (!r || !r.paid) { closeSheet(); return toast('Paiement non confirmé. Rien n\'a été débité.', false); }
  if (r.how !== 'u') premPose(r);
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
  if (r.how !== 'u') premPose(r); else addCredit(r.id);
  PAIDX = r.how; return payBack();
}
let PAIDX = null;
async function payBack() {
  const PAID = PAIDX;
  const sv = await payDB('readwrite', st => st.get('k')); payDB('readwrite', st => st.delete('k'));
  const fresh = sv && Date.now() - sv.t < 3 * 3600e3 && sv.how === PAID;
  if (fresh && sv.ctx === 'real' && sv.real && sv.real.data) {
    const r = sv.real;
    S.real = { data: r.data, lang: r.lang, demo: r.demo || undefined, dosId: r.dosId, dosH: r.dosH, pages: r.pages.map(p => ({ blob: p.blob, quad: p.quad, url: URL.createObjectURL(p.blob) })) };
    if (PAID === 'u') { S.real.pid = useCredit(); S.real.paid = true; repSave(S.real); }
    S.stack = ['accueil']; S.screen = 'reel'; render(null); S.after = 'dossier'; S.justPaid = PAID;
    return cvUnlocked(PAID);
  }
  S.after = 'stay'; S.stack = []; S.screen = 'accueil'; render(null);
  cvCelebrate({ prem: PAID !== 'u', test: true, cta: CEL.fr.next, sub: PAID !== 'u' ? 'Bienvenue dans Premium.' : 'Ton prochain courrier est déjà payé.', pay: PAID !== 'u' ? '' : `${ofEur(OF.u.prix)} · confirmé` });
}
/* Le gain de CE courrier : uniquement ce que l'analyse a trouvé (jamais inventé) */
function pwGain() {
  const c = pwCtx();
  if (c === 'real') { const { G, g, t } = gainOf(S.real.data); return { g, t, sens: G.sens }; }
  return { g: 0, t: 0 };
}
const pwEur = g => g.toLocaleString('fr-FR', { minimumFractionDigits: g % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
/* Ce qui est en jeu, lu par l'analyse dans CE courrier : le gain, sinon la somme qui grossit (« Si tu attends, 180 € », « Aujourd'hui, 45 € », si le risque le dit), sinon le montant.
   Et le temps qui reste vraiment. Rien n'est inventé : sans montant ni date, on ne montre ni l'un ni l'autre.
   Une somme qu'on lui rend n'est jamais « réclamée » : c'est le sens lu dans le courrier qui décide des mots (« C'est à toi : 214 € »).
   v : g gain, n neutre ; n : la somme ; k : ses mots dans la pastille ; sc : les scènes de l'ouverture [bande de papier, en grand, couleur] */
function pwEnjeu() {
  const T = pwT; if (pwCtx() !== 'real' || estArn(S.real)) return { sc: [] };
  const d = S.real.data, { G, g } = gainOf(d), m = eurDe(d.montant), due = dueOf(d), D = due && new Date(...due.split('-').map((v, i) => i === 1 ? v - 1 : +v), 23, 59, 59, 999), fin = D && D.getTime() > Date.now() ? D.getTime() : 0, j = Math.floor((fin - Date.now()) / 864e5), eur = n => ofEur(Math.round(n * 100));
  if (g) { const k = G.sens === 'recupere' ? 'R' : G.sens === 'economise' ? 'C' : 'E'; return { fin, v: 'g', n: eur(g), u: !G.sur, k: 'p' + k, sc: [[T(`i${k}${G.sur ? '' : 'u'}`), eur(g), 'g']] }; }
  const M = hausseOf(d), k = d.sens === 'recevoir' ? 'pA' : d.sens === 'payer' ? 'iM' : '';
  if (M) return { fin, v: 'n', n: eur(m), k, sc: [[T('iS'), eur(M), 'x'], [T('iA'), eur(m), 'n']] }; // le danger, puis la sortie. Jamais « après telle date » : entre les deux, il peut y avoir une étape (68 €)
  return m && k ? { fin, v: 'n', n: eur(m), k, sc: k === 'pA' ? [] : [[T('iM'), eur(m), 'n']] } : { fin, v: 'n', ...(m ? { n: eur(m), k } : {}), sc: fin ? [[T('iT'), j > 1 ? `${j}\u00a0${T('tps')[4]}` : ofReste(fin - Date.now(), 1), 'n']] : [] };
}
/* La pastille du haut : la somme et le temps, sous les yeux jusqu'au paiement */
function ofPast(E) {
  const T = pwT, b = x => `<b dir="ltr">${x}</b>`, r = E.fin - Date.now(), co = E.v === 'g' || (E.n && r > 3 * 864e5), h = E.fin ? `<b dir="${langOf(pwLang())[3] ? 'rtl' : 'ltr'}" class="${r < 3 * 864e5 ? 'r' : r < 15 * 864e5 ? 'o' : ''}" data-fin="${E.fin}" ${co ? 'data-co="1"' : ''}>${ofReste(r, co)}</b>` : '';
  return `<p class="of-u ${E.v === 'g' || E.k === 'pA' ? 'v-g' : ''}" ${h ? 'role="timer"' : ''}>${E.v === 'g' ? `${E.u ? T('upto') + ' ' : ''}${b(E.n)} ${T(E.k)}${h ? ` · ${h}` : ''}` : E.n && (h || E.k) ? (h ? `${b(E.n)} · ${T('rest')} ${h}` : `${T(E.k)} ${b(E.n)}`) : h ? `${T('pT')} ${h}` : T('pN')}</p>`;
}
/* L'ouverture, une seule fois par courrier : l'enjeu en grand (« Si tu attends, 180 € », puis « Aujourd'hui, 45 € »), puis la somme va se ranger dans la pastille. Un toucher passe */
const ofJeu = E => `<div class="of-e ${E.sc[1] ? 'deux' : ''}" data-act="jeu" aria-hidden="true"><i class="${OFW[E.sc[0][2]]}"></i>${E.sc[1] ? `<i class="${OFW[E.sc[1][2]]}"></i>` : ''}${E.sc.map(([t, n, v], i) => `<span class="of-es ${i ? 'of-e2' : 'of-e1'} ${OFW[v]}"><span class="of-l">${afI(t)}</span><span class="of-en" dir="ltr">${v === 'n' ? n : afM(n)}</span></span>`).join('')}</div>`;
let OFE = [];
function ofJeuJoue(w) {
  const e = w.querySelector('.of-e'); if (!e) return ofLa(w); e.classList.add('go'); ofTeinte('x'); const n = e.classList.contains('deux') ? 2 : 1; OFE = [setTimeout(() => hap(n > 1 ? [0, 26] : 6), 480), n > 1 && setTimeout(() => hap(8), 1440), setTimeout(() => ofJeuFin(w), n > 1 ? 2500 : 1700)];
}
function ofJeuFin(w, vite) {
  OFE.forEach(clearTimeout); const e = w.querySelector('.of-e'); if (!e || e.classList.contains('fini')) return; e.classList.add('fini'); if (vite) e.classList.add('vite'); const n = [...e.querySelectorAll('.of-en')].pop(), p = w.querySelector('.of-u b'), z = w.getBoundingClientRect().width / w.offsetWidth, a = n.getBoundingClientRect(), c = p && p.getBoundingClientRect(); // z : selon le navigateur, ces mesures comptent ou non l'agrandissement de la page
  w.style.setProperty('--t0', '.05s'); if (!vite && c && a.height) n.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .86 }, { transform: `translate3d(${((c.left + c.width / 2 - a.left - a.width / 2) / z).toFixed(1)}px,${((c.top + c.height / 2 - a.top - a.height / 2) / z).toFixed(1)}px,0) scale(${(c.height / a.height).toFixed(3)})`, opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' }).onfinish = () => { hap(12); p.parentElement.animate([{ transform: 'scale(1.16)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,1.6,.4,1)' }); };
  setTimeout(() => e.remove(), 460); setTimeout(() => ofLa(w), vite ? 0 : 130);
}
/* La page entre en scène : la phrase, les cartes, le prix qui se barre, puis la conversation commence */
function ofLa(w) { if (!w.isConnected) return; w.classList.add('la'); ofTeinte(S.plan); setTimeout(ofJoue, 950); ofParle(w, 1150); }

function paywall() {
  OFV = 0; const lg = pwLang(), L = langOf(lg), T = pwT, P = ofListe(), neuf = !SH.classList.contains('open'); if (S.an === undefined || (ofBv() && neuf)) { S.an = true; S.plan = 'm'; } // l'année d'abord ; et tant que son prix de bienvenue court, c'est lui qu'on lui remet sous les yeux
  if (!P.includes(S.plan)) S.plan = 'm'; if (P.includes('u') && estArn(S.real)) S.plan = 'u'; // elle vient de se faire avoir : on ne lui pousse pas un abonnement
  const k = S.plan, at = P.indexOf(k), D = ofDeux(k), jeu = !!D[1]?.r && !RM() && neuf, va = ofVa(), R = pwCtx() === 'real' ? S.real : null, E = pwEnjeu(), sc = R && !R.vuJeu && neuf && !RM() && E.sc.length; if (sc) R.vuJeu = 1; OFX = at;
  ofPolices().then(() => { const w = SH.querySelector('.po'); if (w) ofAjuste(w); }); setTimeout(() => { ofHeure(); const w = SH.querySelector('.po'); if (!w) return; ofAjuste(w); if (sc) ofJeuJoue(w); else { ofTeinte(S.plan); ofParle(w, neuf ? 1300 : 0); if (jeu) setTimeout(ofJoue, 1100); } setTimeout(pqImages, 1600); });
  return `<div class="cv-pw of po ${OFW[k]} ${ofPret(k) ? '' : 'bientot'} ${ofAn(k) ? 'an' : ''} ${jeu ? '' : 'dit'} ${sc ? '' : 'la'}" dir="${L[3] ? 'rtl' : 'ltr'}" lang="${lg}" style="zoom:${ofTaille()}">
    <div class="of-fd" aria-hidden="true">${P.map((p, i) => `<i class="${OFW[p]}" style="opacity:${+(i === at)};visibility:${i === at ? 'visible' : 'hidden'}"></i>`).join('')}</div>
    <div class="of-hd">${ofPast(E)}</div>
    <div class="of-ts">${P.map(p => ofTi(p, p === k)).join('')}</div>
    ${ofScene(P, at)}
    <button class="of-ph" data-act="dos" aria-expanded="false" aria-label="${esc(ofDosL(k))}"><span data-h="${esc(T('ph' + k.toUpperCase()))}">${T('ph' + k.toUpperCase())}</span>${I('info', 16, 'currentColor', 2)}</button>
    <div class="of-o" style="--n:${P.length}" role="radiogroup" aria-label="Formule"><i class="of-i" style="transform:${ofPoint(at)}"></i>${P.map(p => `<button role="radio" aria-checked="${p === k}" data-act="plan" data-p="${p}">${T(p === 'u' ? 'tu' : p)}</button>`).join('')}</div>
    <div class="of-c ${D[1] ? '' : 'of-1'}" role="radiogroup" aria-label="${T('anT')}">${[D[0], D[1] || D[0]].map((t, i) => ofTuile(t, i, jeu && i ? t.b : t.n)).join('')}</div>
    <div class="pw-f"><button class="btn mt cv-pay" data-act="${va ? 'ofva' : 'subscribe'}"><span><b>${ofBouton(k)}</b>${va ? `<small class="cv-wsub">${va[1]}</small>` : ''}</span></button>
      <p class="cv-after small">${ofPied(k)}</p>
      ${va ? '' : `<p class="small pw-s">${I('lock', 13, 'currentColor', 2.2)}<span class="pw-sl">${T('sec')}</span></p>`}</div>
    ${sc ? ofJeu(E) : ''}
  </div>`;
}
/* À l'ouverture, la remise se fait sous ses yeux : le prix de base se barre, le nouveau prix roule, le pourcentage se pose */
function ofJoue() {
  const w = SH.querySelector('.cv-pw.of:not(.dit)'); if (!w) return; w.classList.add('dit'); const t = ofDeux(S.plan)[1], b = w.querySelector('.of-pa .of-px'); if (t && b) roule(b, ofEur(t.n), 900); setTimeout(() => SH.contains(w) && hap(14), 520);
}

/* La deuxième offre : elle ferme sans payer, une seule fois. Le prix de l'année se plie (39,99 € devient 29,99 €) pendant 24 heures, pour de vrai :
   passé l'heure, il ne revient jamais. Seulement dans l'essai : le moteur ne la vend pas encore, et il devra tenir les 24 heures par compte. Rend vrai si la fenêtre reste ouverte */
function ofRetient() {
  const w = SH.querySelector('.cv-pw.of:not(.bv)'); if (!w || !S.essai || S.bv || (ofVa() && !S.essai) || !ofListe().includes('m') || (pwCtx() === 'real' && estArn(S.real))) return false;
  OFE.forEach(clearTimeout); clearTimeout(OFB); S.bv = Date.now(); S.plan = 'm'; S.an = true; const c = w.closest('.sheet-card'); c.scrollTop = 0; c.classList.remove('fx'); c.insertAdjacentHTML('beforeend', ofBvH()); const n = c.lastElementChild; w.remove(); finTxt(n); ofAjuste(n); ofTeinte('m'); ofHeure(); hap(12);
  if (RM()) n.classList.add('plie'); else setTimeout(() => { if (n.isConnected) { n.classList.add('plie'); setTimeout(() => hap([10, 40, 18]), 300); } }, 900); return true;
}
function ofBvH() {
  const lg = pwLang(), T = pwT, a = ofEur(OF.m.an), n = ofEur(OF.m.bv), f = (c, x) => `<span class="${c}"><span class="bv-m"><small>${T('bvN')}</small><b dir="ltr">${x}</b></span></span>`;
  return `<div class="cv-pw of po bv dit an la w-m" dir="${langOf(lg)[3] ? 'rtl' : 'ltr'}" lang="${lg}" style="zoom:${ofTaille()}">
    <div class="of-fd" aria-hidden="true"><i class="w-m"></i></div>
    <div class="of-hd"></div>
    <div class="of-ts">${ofTi('m', 1, T('bvT'))}</div>
    <p class="bv-s">${T('bvS')}</p>
    <div class="bv-p" role="img" aria-label="${n}, ${a}"><i class="bv-o"></i><span class="bv-x">${f('bv-1', n)}${f('bv-2', a)}${f('bv-3', a)}${f('bv-4', n)}</span><s dir="ltr">${a}</s></div>
    <p class="bv-a">${T('bvA').replace('{x}', ofEur(Math.round(OF.m.bv / 12)))}</p>
    <p class="bv-t" role="timer"><span>${T('bvR')}</span> <b dir="ltr" data-fin="${S.bv + BV}">${ofReste(BV - 1)}</b></p>
    <div class="pw-f"><button class="btn mt cv-pay" data-act="subscribe"><span><b>${T('bvB')} ${n}</b></span></button>
      <div class="b2">${pwCtx() === 'real' ? `<button class="btn ghost" data-act="bvu">${T('bvU')} · ${ofEur(OF.u.prix)}</button>` : ''}<button class="btn ghost" data-act="close">${T('bvZ')}</button></div></div>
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
  const real = pwCtx() === 'real', { g, sens } = pwGain(), prem = how !== 'u', lg = pwLang(), C = CEL[lg] || CEL.fr;
  const gl = { fr: { recupere: 'à récupérer', evite: 'en moins' }, en: { recupere: 'to get back', evite: 'less to pay' }, es: { recupere: 'por recuperar', evite: 'menos' }, ar: { recupere: 'تسترجعها', evite: 'أقل' } }[lg] || {};
  const paid = realPay() || !!S.justPaid; S.justPaid = null;
  if (real) S.real.paid = true; if (prem) S.premium = true;
  closeSheet();
  cvCelebrate({ prem, g: real ? g : 0, gl: gl[sens === 'recupere' ? sens : 'evite'], pay: paid && !prem ? `${ofEur(OF.u.prix)} ${lg === 'fr' ? '· confirmé' : '✓'}` : '', test: paid, cta: real ? C.go : C.next }, () => real ? openDossier() : rerender());
}
