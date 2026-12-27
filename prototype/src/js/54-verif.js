/* ---------- Vérifier un message ----------
   Un SMS, un e-mail ou un lien collé : les pièges sont montrés tout de suite, dans le message lui-même.
   Gratuit, sans compte, sans IA. Le texte ne quitte JAMAIS le téléphone : aucun envoi, rien n'est gardé.
   On ne dit jamais « c'est vrai » : au mieux « pas de piège connu », et toujours passer par le vrai site.
   Chaque phrase sur un organisme vient d'une page officielle : notes/FAITS-JURIDIQUES.md, « Vérifier un message ». Essai : node tests/verif.js */

/* Qui le message prétend être. k clé ; o objet ; n son nom ; f le nom de l'arnaque ; t le message en parle ; d ses vraies adresses ; i une adresse qui y ressemble ;
   b son nom propre, qu'un autre site n'a aucune raison de porter ;
   s le vrai site à ouvrir ; v ce qu'il ne fait jamais ; c : ses adresses ont été relues sur une page officielle, on peut donc dire « ce n'est pas lui » */
const VF_O = [
  { k: 'amende', c: 1, o: 'voiture', n: 'l\'Antai', f: 'La fausse amende', t: /\b(antai|amendes?|contraventions?|pv de stationnement|proces[- ]verba(?:l|ux)|forfait post)\b/, d: ['gouv.fr', 'paybyphone.fr', 'easypark.fr', 'flowbird.fr'], i: /antai|amende|contravention/, b: /antai/, s: 'www.amendes.gouv.fr', v: 'L\'Antai, qui gère les amendes, n\'envoie jamais de SMS.' },
  { k: 'vitale', c: 1, o: 'sante', n: 'l\'Assurance maladie', f: 'La fausse carte Vitale', t: /\b(ameli|assurance[- ]maladie|carte vitale|cpam)\b/, d: ['ameli.fr', 'assurance-maladie.fr', 'monespacesante.fr', 'sesam-vitale.fr', 'gouv.fr'], i: /ameli(?![eo])|vitale|cpam|assurance-?maladie/, b: /ameli(?![eo])|cpam|carte-?vitale/, s: 'www.ameli.fr', v: 'La carte Vitale est gratuite, envoi compris. Et les vrais SMS de l\'Assurance maladie viennent du 38 663.' },
  { k: 'colis', o: 'colis', n: 'le transporteur', f: 'Le faux colis', t: /\b(colis|livreur|(?:votre|ta|la) livraison|la poste|laposte|colissimo|chronopost|mondial ?relay|relais ?colis|dpd|dhl|ups|gls|fedex|point relais|affranchissement)\b/, i: /colis|livraison|livreur|laposte|la-poste|chronopost|mondial-?relay|point-?relais/, b: /la-?poste|chronopost|colissimo|mondial-?relay/, v: 'Un transporteur ne te fait jamais payer par SMS ou par e-mail pour recevoir un colis.',
    d: ['laposte.fr', 'notif-colissimo-laposte.info', 'notif-laposte.info', 'laposte.info', 'laposte.net', 'lapostemobile.fr', 'pickup.fr', 'colissimo.fr', 'chronopost.fr', 'mondialrelay.fr', 'mondialrelay.com', 'relaiscolis.com', 'colisprive.com', 'colisprive.fr', 'dpd.fr', 'dpd.com', 'dhl.fr', 'dhl.com', 'ups.com', 'fedex.com', 'geodis.com', 'gls-group.eu', 'gls-group.com', 'inpost.fr', 'amazon.fr', 'amazon.com', 'amzn.eu', 'amzn.to', 'vinted.fr', 'vinted.com', 'leboncoin.fr', 'gouv.fr'] },
  { k: 'caf', c: 1, o: 'aides', n: 'la Caf', f: 'La fausse Caf', t: /\b(caf|allocations familiales|allocataire)\b/, d: ['caf.fr', 'cnafmail.fr', 'monenfant.fr', 'msa.fr', 'gouv.fr'], i: /(^|[-.])caf(?=[-.])|allocations?-?familiales|allocataire/, s: 'www.caf.fr', v: 'La Caf ne demande jamais ta carte bancaire par message.' },
  { k: 'cpf', c: 1, o: 'ecole', n: 'Mon compte formation', f: 'Le piège du CPF', t: /\b(cpf|compte (?:personnel de )?formation|mon ?compte ?formation)\b/, d: ['gouv.fr', 'caissedesdepots.fr'], i: /(^|[-.])(mon-?)?cpf|compte-?formation/, s: 'www.moncompteformation.gouv.fr', v: 'Démarcher les gens pour leur CPF est interdit par la loi.' },
  { k: 'air', c: 1, o: 'voiture', n: 'la vignette Crit\'Air', f: 'La fausse vignette Crit\'Air', t: /\b(crit'? ?-?air|vignette|zfe)\b/, d: ['gouv.fr'], i: /crit-?air|vignette|certificat-?air/, s: 'www.certificat-air.gouv.fr', v: 'L\'État n\'envoie pas de SMS pour la vignette. Le seul vrai site est certificat-air.gouv.fr.' },
  { k: 'impots', c: 1, o: 'impots', n: 'les impôts', f: 'Le faux message des impôts', t: /\b(impots?|dgfip|finances publiques|tresor public|taxe (?:fonciere|d'habitation))\b/, d: ['gouv.fr'], i: /impots?|dgfip|finances-?publiques|tresor-?public/, b: /dgfip|impots-?gouv/, s: 'www.impots.gouv.fr', v: 'Les impôts ne demandent jamais ta carte bancaire par e-mail ou par SMS.' },
  { k: 'emploi', c: 1, o: 'travail', n: 'France Travail', f: 'Le faux France Travail', t: /\b(france ?travail|pole[- ]emploi|actualisation mensuelle)\b/, d: ['francetravail.fr', 'francetravail.org', 'francetravail.io', 'pole-emploi.fr', 'pole-emploi.org', 'emploi-store.fr', 'gouv.fr'], i: /france-?travail|pole-?emploi/, b: /france-?travail/, s: 'www.francetravail.fr', v: 'France Travail ne demande jamais ton mot de passe par message.' },
  { k: 'urssaf', c: 1, o: 'urssaf', n: 'l\'Urssaf', f: 'La fausse Urssaf', t: /\burssaf\b/, d: ['urssaf.fr', 'urssaf.org', 'acoss.fr', 'votre-urssaf.fr', 'net-entreprises.fr', 'gouv.fr'], i: /urssaf/, b: /urssaf/, s: 'www.urssaf.fr', v: 'L\'Urssaf ne demande jamais tes coordonnées bancaires ou ton mot de passe par e-mail ou au téléphone.' },
  { k: 'titres', c: 1, o: 'identite', n: 'l\'État', f: 'Le faux site de l\'État', t: /\b(ants|carte grise|carte d'identite|passeport|permis (?:de conduire|a points)|certificat d'immatriculation|service[- ]public)\b/, d: ['gouv.fr', 'service-public.fr'], i: /(^|[-.])ants(?=[-.])|service-?public|passeport/, s: 'www.service-public.gouv.fr', v: 'Pour ces démarches, passe toujours par service-public.gouv.fr.' },
  { k: 'banque', o: 'banque', n: 'ta banque', f: 'Le faux conseiller', t: /\b(banque|bancaire|conseiller|service (?:anti-?)?(?:fraudes?|opposition)|virement|credit agricole|bnp|societe generale|caisse d'epargne|la banque postale|lcl|credit mutuel|cic|boursobank|boursorama|revolut|n26|carte bleue)\b/, i: /banque|(^|[-.])(bnp|lcl)(?=[-.])|credit-?(agricole|mutuel)|boursobank|revolut/, b: /credit-?(agricole|mutuel)|boursobank|revolut|banque-?(populaire|postale)|caisse-?epargne|bnp-?paribas/, v: 'Ta vraie banque ne te demande jamais un code ou un mot de passe par message.',
    d: ['credit-agricole.fr', 'credit-agricole.com', 'bnpparibas.net', 'bnpparibas', 'societegenerale.fr', 'sg.fr', 'caisse-epargne.fr', 'banquepopulaire.fr', 'labanquepostale.fr', 'lcl.fr', 'creditmutuel.fr', 'cic.fr', 'boursobank.com', 'boursorama.com', 'revolut.com', 'n26.com', 'hellobank.fr', 'fortuneo.fr', 'monabanq.com', 'palatine.fr', 'bred.fr', 'ccf.fr', 'cmb.fr', 'cmso.com', 'bforbank.com', 'axabanque.fr', 'orangebank.fr', 'carrefour-banque.fr', 'nickel.eu', 'cofidis.fr', 'cetelem.fr', 'sofinco.fr', 'oney.fr', 'floabank.fr', 'qonto.com', 'lydia-app.com', 'wise.com', 'americanexpress.com', 'banque-france.fr', 'lesclesdelabanque.com', 'gouv.fr'] },
  { k: 'abo', o: 'telecom', n: 'ce service', f: 'Le faux service client', t: /\b(netflix|spotify|disney ?(?:\+|plus)|canal ?(?:\+|plus)|orange|sfr|bouygues|free(?: mobile)?|edf|engie|paypal|apple|icloud|microsoft|google|whatsapp|instagram|facebook|leboncoin|vinted|sncf)\b/, i: /netflix|spotify|disney|bouygues|paypal|icloud|whatsapp|leboncoin|vinted/, b: /netflix|spotify|paypal|icloud|whatsapp|leboncoin|vinted/, v: 'Ouvre l\'appli ou le site toi-même : si le message est vrai, tu le retrouveras dans ton compte.',
    d: ['netflix.com', 'spotify.com', 'disneyplus.com', 'canalplus.com', 'canal-plus.com', 'orange.fr', 'sfr.fr', 'bouyguestelecom.fr', 'bouygtel.fr', 'free.fr', 'edf.fr', 'engie.fr', 'paypal.com', 'paypal.fr', 'paypal.me', 'apple.com', 'icloud.com', 'microsoft.com', 'live.com', 'google.com', 'google.fr', 'whatsapp.com', 'wa.me', 'instagram.com', 'facebook.com', 'leboncoin.fr', 'vinted.fr', 'vinted.com', 'vintedgo.com', 'sncf.com', 'sncf-connect.com'] }];
const VF_OK = ['c-plie.workers.dev', 'matiuvu.github.io', 'youtu.be', 'youtube.com', 'tiktok.com', 'photos.app.goo.gl', 'maps.app.goo.gl', 'doctolib.fr']; // adresses de tous les jours : aucun piège à signaler

/* Une adresse : où elle mène vraiment. Seule la fin compte (amendes.gouv.fr.dossier-paiement.com mène chez dossier-paiement.com) */
const VF_FIN = 'fr|com|net|org|info|eu|be|ch|lu|mc|re|io|app|dev|co|me|cc|tv|biz|pro|name|xyz|top|shop|store|online|site|website|web|space|club|live|life|link|click|help|support|services?|delivery|express|vip|win|bid|loan|today|world|fun|icu|buzz|rest|bar|cfd|sbs|bond|lol|cyou|quest|monster|pics|digital|agency|center|solutions|systems|email|news|press|page|run|cloud|host|tech|finance|money|cash|care|one|ink|pw|su|ru|cn|in|us|uk|de|es|it|nl|pl|pt|cz|ro|tk|ml|ga|cf|gq|gl|gd|gg|ly|to|is|st|sh|la|nu|ws|ai|id|ph|vn|br|ca|ma|tn|dz|sn|ci|cm|gp|mq|gf|yt|pm|wf|pf|nc|paris|bzh|example';
const VF_H = '(?:[a-z0-9\\u00a1-\\uffff_-]{1,63}\\.){1,9}', VF_IP = '\\d{1,3}(?:\\.\\d{1,3}){3}(?![\\d.])', VF_U = '(?:([^\\s\\/<>"\'()@:«»,;]{1,64})@)?';
const VF_LIEN = new RegExp(`(?:(https?:\\/\\/|www\\.)${VF_U}(${VF_IP}|${VF_H}[a-z][a-z0-9-]{1,23})|${VF_U}(${VF_IP}|${VF_H}(?:${VF_FIN})(?![a-z0-9@_-])))(?::\\d+)?((?:[\\/?#][^\\s<>"»]*)?)`, 'g'); // avec https:// ou www. toute fin compte ; sans, seulement les fins connues
const VF_GRATIS = 'workers\\.dev|pages\\.dev|web\\.app|firebaseapp\\.com|github\\.io|netlify\\.app|vercel\\.app|herokuapp\\.com|onrender\\.com|blogspot\\.com|weebly\\.com|wixsite\\.com|wordpress\\.com|000webhostapp\\.com|duckdns\\.org|ddns\\.net|r2\\.dev|webflow\\.io|glitch\\.me|square\\.site|godaddysites\\.com|carrd\\.co|framer\\.(?:app|website)|notion\\.site|plesk\\.page|azurewebsites\\.net|windows\\.net|amazonaws\\.com|ngrok(?:-free)?\\.(?:io|app)|trycloudflare\\.com|surge\\.sh|fly\\.dev|edgeone\\.app';
const VF_DEUX = new RegExp(`(?:^|\\.)([^.]+\\.(?:(?:gouv|com|asso|nom)\\.fr|(?:co|org|gov)\\.uk|com\\.(?:br|au|tr|mx)|c-plie\\.workers\\.dev|${VF_GRATIS}))$`), VF_HEB = new RegExp(`\\.(?:${VF_GRATIS})$`);
const VF_COURT = /^(bit\.ly|bitly\.\w+|tinyurl\.com|t\.ly|cutt\.ly|is\.gd|v\.gd|urlz\.fr|urlr\.me|rb\.gy|shorturl\.\w+|t\.co|ow\.ly|goo\.gl|tiny\.cc|s\.id|lc\.cx|vu\.fr|x\.gd|surl\.li|clck\.ru|did\.li|qrco\.de|rebrand\.ly|1url\.\w+|shorter\.me|l1nq\.com|cli\.re)$/;
const VF_RARE = /\.(top|xyz|icu|cfd|sbs|click|vip|buzz|rest|monster|quest|lol|bond|cyou|tk|ml|ga|cf|gq|su|ru|cn|pw|win|bid|loan)$/;
const VF_SUITE = /(livraison|suivi|colis|compte|securi|conne[cx]|paiement|client|verif|support|service|factur|rembours|renouvel|espace|douane|frais|regl|dossier|abonnement|confirm|activ|relais|info)/; // le nom d'une marque + un de ces mots : la recette des faux sites
const VF_BOITE = /^(gmail|googlemail|outlook|hotmail|yahoo|live|msn|icloud|proton|protonmail|gmx|aol|mail|yandex)\./;
const vfDans = (h, L) => L.some(d => h === d || h.endsWith('.' + d));
const vfDom = h => { if (/^[\d.]+$/.test(h)) return h; const m = h.match(VF_DEUX); return m ? m[1] : h.split('.').slice(-2).join('.'); };
const vfDe = n => /^les /.test(n) ? 'd' + n.slice(1) : /^le /.test(n) ? 'du' + n.slice(2) : 'de ' + n; // des impôts, du transporteur, de la Caf
/* Sans majuscule ni accent, lettre pour lettre : la place d'un mot reste la même dans le vrai texte */
const vfPlat = t => t.replace(/[^\x00-\x7f]/g, c => { if (/[’‘ʼ´]/.test(c)) return '\''; if (/\s/.test(c)) return ' '; const n = c.normalize('NFD').replace(/\p{M}/gu, ''); return n.length === 1 ? n : c; }).toLowerCase();
/* On demande bien de donner quelque chose ? « Ne donnez jamais ce code » est un bon conseil, pas un piège */
const VF_VERBE = /(ne |n'|sans )?(?:le |la |les |lui |nous |me |m')?(communiqu|envoy|envoie|donne|transmet|confirm|saisi|renseign|fourni|met(?:tre|tez|s) a jour|verifi|actualis|complet|valide[rz]|repond|indiqu|entre[rz]|dict)[a-z]*( (?:jamais|pas|a personne|a quiconque|a aucun))?/g;
const vfOrdre = q => [...q.matchAll(VF_VERBE)].some(m => !m[1] && !m[3]);

/* Lire un message : v le verdict (r arnaque probable, o méfie-toi, c un code secret, n rien de connu), P les pièges dans l'ordre du texte, org l'organisme, L les liens */
function vfLit(brut) {
  const T = String(brut || '').normalize('NFC').replace(/\r\n?/g, '\n').replace(/\[\.\]/g, '.').replace(/hxxp/gi, 'http').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 9000), t = vfPlat(T);
  let P = []; const piege = (k, s, a, b, ti, p, l) => { if (!l) { while (/[a-z0-9]/.test(t[b] || '')) b++; if (b - a > 50) b = a + t.slice(a, a + 50).replace(/\s+\S*$/, '').length; while (/[\s,]/.test(t[b - 1])) b--; } const d = P.find(x => x.k === k); if (d) return void (s > d.s && Object.assign(d, { s, a, b, t: ti, p, l })); P.push({ k, s, a, b, t: ti, p, l }); };
  const cherche = (re, f) => { const m = re.exec(mots); if (!m) return; const g = m[1] || m[0], a = m.index + m[0].indexOf(g); f(m, a, a + g.length); }; // dans les mots, jamais dans une adresse ; la parenthèse (s'il y en a une) dit ce qu'on surligne
  const autour = (a, b, n = 90) => t.slice(Math.max(0, a - n), a) + ' … ' + t.slice(b, b + n); // les mots autour, sans le mot lui-même

  /* les liens et les adresses e-mail */
  const L = [], M = []; let m; VF_LIEN.lastIndex = 0;
  while ((m = VF_LIEN.exec(t))) {
    const [tout, tete, u1, h1, u2, h2, suite] = m, av = u1 || u2, h0 = h1 || h2, i = m.index, fin = tout.replace(/[.,;:!?)\]'*]+$/, ''), h = h0.replace(/^www\./, '');
    if (!tete && !av && !suite) { const q = T.slice(i, i + h0.length).split('.'), z = q.pop(), y = q.pop(); if (/^[\d.]+$/.test(h) || /^\p{Lu}/u.test(z) && z !== z.toUpperCase() || /^\p{Lu}/u.test(z) && y !== y.toUpperCase()) continue; } // « bloqué.Info », « 12.30.Il » : deux phrases collées, pas une adresse
    if (av && !/^http/.test(tete || '')) { M.push({ a: i, b: i + fin.length, h, d: vfDom(h), av }); continue; }
    L.push({ a: i, b: i + fin.length, h, d: vfDom(h), av: av || '', v: T.slice(i, i + fin.length).replace(/^https?:\/\//i, '') });
  }
  const mots = L.concat(M).reduce((x, l) => x.slice(0, l.a) + '\n'.repeat(l.b - l.a) + x.slice(l.b), t); // le message sans ses adresses
  /* l'organisme : il signe (« ANTAI : … », « votre carte Vitale »), ou on en parle seulement */
  const nomme = o => { const X = [...mots.matchAll(new RegExp(o.t.source, 'g'))]; if (!X.length) return null; return { o, p: X[0].index, s: X.some(x => { const av = mots.slice(Math.max(0, x.index - 40), x.index), ap = mots.slice(x.index + x[0].length, x.index + x[0].length + 26);
    return x.index < 40 && /^\W*(?:(?:infos?|service|alerte|rappel|message|avis|bonjour|de|from|expediteur|objet|la|le|les|l)\b[\s:,'-]*)*$/.test(av) && (/^(?:\.gouv(?:\.fr)?)?[^.!?\n]{0,24}?(?:\s?[:\-–]|\n|vous informe)/.test(ap) || /(de|from|expediteur) ?: ?$/.test(av)) || /(?:^|[^a-z])(?:votre|ton|ta|c'est le|c'est la)\s(?:[a-z'-]+\s){0,3}$/.test(av) || /^(?:votre|ton|ta) /.test(x[0]); }) }; };
  const N = VF_O.map(nomme).filter(Boolean).sort((a, b) => b.s - a.s || a.p - b.p), orgs = N.map(x => x.o);
  const imite = VF_O.filter(o => L.concat(M).some(l => !vfDans(l.h, o.d) && !vfDans(l.h, VF_OK) && o.i.test(l.h)));
  const org = imite.find(o => orgs.includes(o)) || imite[0] || orgs[0] || null, signe = !!org && N.some(x => x.o === org && x.s);
  const connu = l => vfDans(l.h, VF_OK) || VF_O.some(o => vfDans(l.h, o.d)), faux = L.filter(l => l.av || !connu(l)), sur = L.length > 0 && !faux.length;
  const agir = /\b(regl\w+|pay\w+|regularis\w+|met\w+ a jour|rempli\w+|confirm\w+|re?activ\w+|renouvel\w+|command\w+|complet\w+|reprogramm\w+|cliqu\w+|connect\w+|consult\w+|telecharg\w+|verifi\w+|choisi\w+|profit\w+|recuper\w+|dossier)\b/.test(mots);

  /* 1. le lien : un seul piège par lien, le plus parlant */
  faux.forEach((l, n) => {
    const dit = (s, ti, p, voir = 1) => piege('lien' + n, s, l.a, l.b, ti, p, voir ? l : 0), im = imite.filter(o => o.i.test(l.h)), o = im.find(x => orgs.includes(x)) || im[0], N_IMP = 'N\'importe qui peut acheter un nom qui fait sérieux.';
    if (l.av) return dit(3, 'Une adresse trafiquée', 'Ce qui est avant le « @ » ne compte pas.');
    if (/^[\d.]+$/.test(l.h)) return dit(3, 'Une adresse en chiffres', 'Un vrai organisme a un nom, pas une suite de chiffres.', 0);
    if (/(^|\.)xn--/.test(l.h) || /[^\x00-\x7f]/.test(l.h)) return dit(3, 'Une lettre trafiquée', 'Une lettre étrangère en remplace une autre : l\'adresse a l\'air vraie, mais elle ne l\'est pas.', 0);
    if (/gouv/.test(l.h) && !/(^|\.)gouv\.(?!fr\b|org\b|com\b|net\b|info\b|eu\b)[a-z]{2}$|(^|\.)gouv\.qc\.ca$/.test(l.h)) return dit(3, 'Un faux « .gouv.fr »', 'Un vrai site de l\'État finit par .gouv.fr. Celui-ci finit autrement.');
    if (VF_O.some(x => x.d.some(d => d !== 'gouv.fr' && [d, d.replace('.', '-')].some(z => ('.' + l.h).includes('.' + z + '.') || ('.' + l.h).includes('.' + z + '-'))))) return dit(3, 'Une adresse déguisée', 'Le début fait vrai, mais c\'est la fin qui compte.');
    if (o && o.c) return dit(orgs.includes(o) || o.b && o.b.test(l.h) ? 3 : 2, 'Pas le vrai site', `Ce n'est pas le site ${vfDe(o.n)}. ${N_IMP}`);
    if (VF_COURT.test(l.d)) return dit(org && org.c && signe ? 3 : 2, 'Un lien caché', `Un lien raccourci par <b dir="ltr">${esc(l.d)}</b> : impossible de savoir où tu arrives.`, 0);
    if (VF_HEB.test('.' + l.d)) return dit(org && signe ? 3 : 2, 'Un site bricolé', `N'importe qui peut créer une page sur <b dir="ltr">${esc(l.d.split('.').slice(1).join('.'))}</b>. Un vrai organisme a sa propre adresse.`);
    if (o) return dit(o.b && o.b.test(l.h) && VF_SUITE.test(l.h.replace(o.b, ' ')) ? 3 : 2, 'Un site inconnu', `Je ne connais pas cette adresse. ${N_IMP}`);
    if (org && org.c && signe) return dit(agir ? 3 : 2, 'Pas le vrai site', `Ce lien ne mène pas au site ${vfDe(org.n)}.`);
    if (VF_RARE.test(l.d)) return dit(2, 'Une adresse louche', `Une adresse en « .${esc(l.d.split('.').pop())} », c'est rare pour un vrai service français.`);
    if (org && signe) dit(1, 'Un site inconnu', `Je ne connais pas cette adresse. ${org.k === 'colis' ? 'Ouvre plutôt le suivi depuis le site où tu as acheté.' : 'Passe par ton appli, jamais par un lien.'}`);
  });

  /* 2. l'expéditeur d'un e-mail */
  M.forEach((e, n) => {
    const av = t.slice(t.lastIndexOf('\n', e.a - 1) + 1, e.a), a = /(^|\s)(a|to|cc|pour)\s*:/.test(av), exp = /(^|\s)(de|from|expediteur|envoye par|repondre a|reply-to)\s*:/.test(av) || /<$/.test(av) && !a, dom = `<b dir="ltr">${esc(e.d)}</b>`; if (a && !exp || connu(e)) return;
    const im = imite.find(o => o.i.test(e.h)), dit = (s, p) => piege('exp' + n, s, e.a, e.b, 'Un faux expéditeur', p), vers = exp || /(ecri|envoy|repond|contact|transmet|renvoy)[^\n]{0,70}$/.test(av);
    if (/gouv/.test(e.h) && !/(^|\.)gouv\.fr$/.test(e.h)) return dit(3, `Une vraie adresse de l'État finit par .gouv.fr. Celle-ci finit par ${dom}.`);
    if (im && im.c) return dit(3, `Cette adresse finit par ${dom} : ce n'est pas celle ${vfDe(im.n)}.`);
    if (org && signe && VF_BOITE.test(e.d) && vers) return dit(3, `Un organisme n'écrit pas depuis une boîte personnelle (${dom}).`);
    if (org && org.c && signe && exp) return dit(3, `Cette adresse finit par ${dom} : ce n'est pas celle ${vfDe(org.n)}.`);
    if (im && vers) dit(2, `Je ne connais pas ${dom}. N'importe qui peut acheter un nom qui fait sérieux.`);
  });

  /* 3. les coups connus */
  const louche = faux.length > 0, num = /(?:\+33 ?(?:\(0\) ?)?|\b0)[1-9](?:[ .-]?\d{2}){4}\b/.test(t), proche = /\b(maman|papa|mamie|papy|mam|mum|dad)\b/.test(t);
  if (proche) { const p = 'Un téléphone cassé, un nouveau numéro, puis une demande d\'argent. Appelle-le sur son numéro habituel.';
    cherche(/(?:nouveau|autre|provisoire|temporaire)s? (?:numero|num|tel\w*|portable)|numero (?:provisoire|temporaire)|ancien numero|change de (?:numero|tel\w*)/, (x, a, b) => piege('enfant', 3, a, b, 'Le faux enfant', p));
    cherche(/(?:casse|perdu|vole|hs|en panne)[^.\n]{0,30}(?:tel\w*|portable|ecran)|(?:tel\w*|portable|ecran)[^.\n]{0,30}(?:casse|perdu|tombe|abime|dans l'eau|en panne|hs|vole)/, (x, a, b) => piege('enfant', /whatsapp|ecris[- ]moi|virement|payer|argent/.test(t) ? 3 : 2, a, b, 'Le faux enfant', p)); }
  if (t.length < 90) cherche(/^\W*(?:bonjour|bonsoir|salut|coucou|hello|bjr)?[\s,.!]*(?:vous etes|etes[- ]vous|tu es|es[- ]tu) (?:bien )?(?:chez (?:vous|toi)|a (?:la|votre|ton) (?:maison|domicile)|disponible)\b/, (x, a, b) => piege('livreur', 2, a, b, 'Une question pour te faire répondre', 'C\'est souvent le début de l\'arnaque au faux livreur. Ne réponds pas à un numéro inconnu.'));
  if (louche) { if (/colis|boite|creneau|livr/.test(mots)) cherche(/(?:c'est|ici|je suis) (?:le |votre |ton )?livreur/, (x, a, b) => piege('colis', 3, a, b, 'Le faux livreur', 'La phrase préférée des escrocs. Vérifie ton suivi sur le site où tu as acheté.'));
    cherche(/(?:votre |ton |le |un )?(?:colis|livraison)[^.\n]{0,80}?(?:boite (?:aux|a) lettres|creneau|bloque|en attente|suspendu|retenu|non livre|n'a pas pu|a echoue|frais|re?programm\w*|instructions?)/, (x, a, b) => piege('colis', 2, a, b, 'Le coup du colis', 'Tout le monde attend un colis : c\'est l\'arnaque la plus courante. Vérifie ton suivi toi-même.')); }
  if (louche || num) { cherche(/(?:paiement|operation|transaction|achat|virement|debit|prelevement|connexion)[^.\n]{0,70}(?:en cours|en attente|suspecte?|inhabituel\w*|detecte\w*|valide|\d ?(?:€|eur)|non autoris\w+)/, (x, a, b) => { if (/(si ce n'est pas vous|si vous n'etes pas|pas a l'origine|annuler|contester|faire opposition|securiser|conseiller|service (?:anti-?)?(?:fraude|securite|opposition))/.test(t)) piege('conseil', 3, a, b, 'La fausse alerte', 'Un paiement qui fait peur, pour que tu appelles ou que tu cliques. Regarde plutôt ton compte dans l\'appli de ta banque.'); });
    cherche(/(?:votre |ton |ta )?(?:compte|acces|carte(?! de fidelite| cadeau| vitale)|espace|ligne|profil)[^.\n]{0,50}(?:bloque|suspendu|limite|desactive|cloture|expire|restreint|verrouille|resilie|supprime|gele)\w*|(?:votre |ton )?abonnement[^.\n]{0,50}(?:bloque|suspendu|desactive|resilie|supprime)\w*/, (x, a, b) => piege('bloque', louche && org && org.k === 'banque' ? 3 : 2, a, b, 'Un compte « bloqué »', 'La peur fait cliquer. Ouvre ton compte toi-même, sans passer par ce message.')); }
  if (/(whatsapp|telegram|wa\.me|\bt\.me\/)/.test(t)) cherche(/(?:teletravail|travail(?:ler)? (?:a domicile|a distance|depuis chez)|emploi|poste|recrut\w+|mission|job)[^\n]{0,160}?((?:\d+ ?(?:€|eur\w*)|gagn\w+)[^.,\n]{0,34})/, (x, a, b) => piege('job', 3, a, b, 'Le faux travail', 'De l\'argent facile, par messagerie. À la fin, c\'est toi qui paies pour « débloquer » tes gains.'));
  if (/(pay|bitcoin|btc|crypto|rancon|virement|contacts)/.test(t)) cherche(/(?:j'ai|nous avons|on a)[^.\n]{0,30}?(?:pirate|infecte|pris le controle|filme|enregistre)\w*(?: (?:de )?(?:votre|ton|vos|tes) [\w-]+)?|(?:webcam|camera|video)[^.\n]{0,120}?(?:intime\w*|compromettan\w+|vos contacts|tes contacts|pornographi\w+|site pour adultes?)/, (x, a, b) => piege('chantage', 3, a, b, 'Le chantage', 'Le même message part à des milliers de gens. Ne réponds pas, ne paie pas : en général, il ne se passe rien.'));
  cherche(/votre (?:telephone|appareil|ordinateur|smartphone|mobile)[^.\n]{0,40}(?:virus|infecte|pirate|menace)/, (x, a, b) => { if (louche || num) piege('virus', 2, a, b, 'La fausse alerte virus', 'Un message ne peut pas savoir si ton téléphone a un virus.'); });
  if (/(police|gendarmerie|europol|interpol|procureur|brigade|justice|tribunal|judiciaire)/.test(t)) cherche(/pedo\w+|site\w* pornographiques?|exhibition\w*|attentat a la pudeur|mandat d'arret/, (x, a, b) => piege('police', 3, a, b, 'La fausse convocation', 'La police et la justice n\'accusent jamais quelqu\'un par e-mail. Ne réponds pas.'));
  if (orgs.some(o => o.k === 'cpf') && !sur) cherche(/\b(?:cpf|compte (?:personnel de )?formation)\b/, (x, a, b) => piege('cpf', /(expir|solde|droits|euros|€|profit|dernier|gratuit|beneficie|eligible)/.test(t) ? 3 : 1, a, b, 'Un démarchage interdit', 'La loi interdit de te démarcher pour ton CPF, par SMS, par e-mail ou au téléphone.'));

  /* 4. ce qu'on te demande. Un code écrit DANS le message n'est pas demandé : il est donné (« saisissez le code 482913 ») */
  const donne = /\bcode\b[^\n]{0,60}?\b(?:\d{3}[ -]\d{3}|\d{4,8})\b|\b(?:\d{3}[ -]\d{3}|\d{4,8})\b[^\n]{0,40}\bcode\b/.test(mots);
  if (!sur) {
    cherche(/numeros? (?:de |complet de )?(?:votre |ta |la )?(?:carte|cb)\b|coordonnees bancaires|donnees bancaires|cryptogramme|codes? (?:de |d')?(?:securite|confidentiel|secret|sms|validation|verification|activation|recu)|mots? de passe|vos identifiants|tes identifiants/, (x, a, b) => {
      const code = /^code/.test(x[0]); if (code && donne) return void (/(?:communiqu|donne|transmet|envoy|envoie|dict)[a-z-]*[^.\n]{0,40}(?:conseiller|agent|livreur|operateur|au telephone)/.test(t) && !/(?:jamais|ne (?:le |la )?(?:communiqu|donn|transmett|envoy|dict))/.test(t) && piege('secret', 3, a, b, 'On veut ton code', 'Ce code ouvre ton compte. Ne le donne à personne, même à ta « banque ».'));
      if (vfOrdre(autour(a, b))) piege('secret', 3, a, b, code || /mot|identif/.test(x[0]) ? 'On veut tes codes' : 'On veut ta carte', 'Aucun vrai service ne te demande ça par message, par e-mail ou au téléphone.'); });
    if (louche) cherche(/(?:met\w+ a jour|renseign\w+|confirm\w+|verifi\w+|saisi\w+|actualis\w+) (?:de )?(?:votre|ta|vos|tes) (?:carte|cb|moyens? de paiement|informations? (?:de paiement|bancaires?))\b/, (x, a, b) => piege('secret', 3, a, b, 'On veut ta carte', 'Ne donne jamais ta carte après un lien reçu par message.'));
    cherche(/\b(?:rib|iban)\b|copie de (?:votre |ta |la )?(?:piece|carte) d'identite|piece d'identite/, (x, a, b) => { if (vfOrdre(autour(a, b))) piege('papiers', org && (louche || M.length) ? 2 : 1, a, b, /ident/.test(x[0]) ? 'On veut tes papiers' : 'On veut ton RIB', 'Avant d\'envoyer ça, vérifie qui le demande, par un autre moyen que ce message.'); });
    const arg = /(\d{1,4}(?:[ .]\d{3})*(?:[.,]\d{1,2})?) ?(?:€|eur\b|euros?\b)|€ ?(\d{1,4}(?:[.,]\d{1,2})?)/.exec(mots); // le montant
    if (arg) { const v = parseFloat(String(arg[1] || arg[2]).replace(/[ .](?=\d{3})/g, '').replace(',', '.')), a = arg.index, b = a + arg[0].length, paie = /\b(regl\w+|pay\w+|frais|expedition|affranchissement|douane|taxe|envoi)\b/.test(mots);
      if (v > 0 && v <= 5 && paie && (louche || org && org.c)) piege('appat', org && ['colis', 'vitale', 'air'].includes(org.k) ? 3 : 2, a, b, 'L\'appât', org && org.k === 'vitale' ? 'La carte Vitale est gratuite, envoi compris. La petite somme sert à voler ton numéro de carte.' : 'Une toute petite somme, pour que tu donnes ta carte sans réfléchir.');
      else if (louche && org && org.k === 'colis' && /(frais|douane|taxe|affranchissement)/.test(mots)) piege('appat', 3, a, b, 'Un colis ne se paie pas par message', 'Des droits de douane ? Vérifie ton numéro de suivi sur le site du transporteur, ouvert à la main.'); } }
  cherche(/transcash|neosurf|paysafecard|\bpcs\b|coupons? (?:de )?recharge|mandat cash|western union/, (x, a, b) => { if (/(pay|regl|achet|envo|code|recharg|montant)/.test(t)) piege('coupon', 3, a, b, 'Un paiement bizarre', 'Recharges, coupons, mandats : un vrai organisme ne se fait jamais payer comme ça.'); });
  if (/(codes?|photos?|gratt\w+|scann\w+)/.test(t)) cherche(/cartes?[- ](?:cadeaux?|google play|itunes|apple|steam|amazon)/, (x, a, b) => piege('coupon', 3, a, b, 'Un paiement bizarre', 'Celui qui a le code a l\'argent. Appelle la personne de vive voix avant d\'acheter quoi que ce soit.'));
  cherche(/(?:bitcoin|\bbtc\b|crypto\w*|trading|placement|investi\w+|rendement)[^.\n]{0,120}?((?:garanti\w*|sans risque|\d+ ?%|doubl\w+)[^.,\n]{0,28})|(?:garanti\w*|sans risque)[^.\n]{0,60}?(?:crypto\w*|trading|placement|rendement|gains?)/, (x, a, b) => piege('crypto', 2, a, b, 'L\'argent facile', 'Un gain garanti, ça n\'existe pas. Plus c\'est beau, plus c\'est faux.'));
  if (louche || M.length) { const p = 'Un cadeau ou un remboursement que tu n\'attendais pas : c\'est l\'appât.';
    cherche(/(?:vous avez|tu as) (?:ete )?(?:tire\w* au sort|selectionne\w*|gagne|remporte|choisi\w*)|gagnante?s?\b|(?:felicitations|bravo)[^\n]{0,80}?(?:gagn\w+|selectionn\w+|tirage|lot|cadeau|iphone|recompense)|(?:reclam|recuper)\w+ (?:votre |ton |le )?(?:cadeau|gain|lot|prix|recompense)|(?:prime|aide) exceptionnelle|cheque energie/, (x, a, b) => piege('gain', /\b(iphone|samsung|galaxy|smartphone|playstation|ps5|console|dyson|voiture|macbook|ipad|carte cadeau|gros lot)\b/.test(mots) && faux.length ? 4 : 2, a, b, 'Trop beau', p));
    if (org && org.c) cherche(/remboursement|trop[- ]percu|indemni\w+/, (x, a, b) => piege('gain', 2, a, b, 'Trop beau', p)); }
  const apk = t.search(/\.apk\b/); if (apk >= 0) { const l = L.find(z => z.a <= apk && z.b > apk); piege('appli', 3, l ? l.a : t.slice(0, apk).search(/\S*$/), l ? l.b : apk + 4, 'Une appli à installer', 'Un lien en « .apk » installe une appli en dehors du Play Store. Ne l\'ouvre pas.'); }
  if (louche) cherche(/(?:telecharg|install)\w+ (?:notre |l'|cette |la )?(?:nouvelle )?(?:version de l'|version )?appli\w*/, (x, a, b) => piege('appli', 2, a, b, 'Une appli à installer', 'N\'installe rien depuis un message : seulement depuis le Play Store ou l\'App Store.'));

  /* 5. un numéro à rappeler */
  const tel = /(?:\+33 ?(?:\(0\) ?)?|\b0)[1-9](?:[ .-]?\d{2}){4}\b/g; let n;
  while ((n = tel.exec(t))) {
    const a = n.index, b = a + n[0].length, no = n[0].replace(/\D/g, '').replace(/^33/, '0'); if (!/(appel|contact|joign|joindre|compos|telephon|ecri|whatsapp|numero|\bau\s*:?\s*$)/.test(t.slice(Math.max(0, a - 90), a))) continue;
    if (P.some(x => x.k === 'enfant')) { piege('tel', 1, a, b, 'Le numéro de l\'escroc', 'Ne l\'enregistre pas et ne lui écris pas.'); break; }
    if (/^08[29]/.test(no)) { piege('tel', 2, a, b, 'Un numéro qui peut coûter cher', 'Cherche le vrai numéro toi-même, sur le site officiel.'); break; }
    if (org && P.some(x => x.s > 1 && !/^lien/.test(x.k))) { piege('tel', 2, a, b, 'Un numéro à rappeler', org.k === 'banque' || P.some(x => x.k === 'conseil') ? 'N\'appelle pas celui-là. Prends le numéro écrit au dos de ta carte.' : 'N\'appelle pas celui-là. Cherche le vrai numéro toi-même.'); break; }
  }

  /* 6. la pression ne prouve rien toute seule, elle s'ajoute au reste */
  if (!sur) cherche(/(?:avant|d'ici) (?:ce soir|minuit|demain|aujourd'hui)|(?:sous|dans les|d'ici) (?:12|24|48|72) ?h(?:eures?)?\b|des (?:aujourd'hui|maintenant|reception)|immediatement|au plus vite|sans delai|\burgent\w*|\burgence\b|derni(?:er|ere) (?:rappel|avis|chance|relance|jour|delai|avertissement)|expire\w* (?:aujourd'hui|ce soir|demain|bientot|dans)|sinon (?:majoration|poursuite|votre|vous)|(?:sera|seront|est|a ete) (?:suspendue?s?|bloquee?s?|cloturee?s?|supprimee?s?|desactivee?s?|majoree?s?|retournee?s?|detruite?s?)|sous peine de|avant majoration|poursuites|\bvite\b/, (x, a, b) => piege('presse', 1, a, b, 'La pression', 'On te presse pour que tu ne réfléchisses pas. Prends ton temps.'));
  const w = /[a-z][\u0370-\u03ff\u0400-\u04ff]|[\u0370-\u03ff\u0400-\u04ff][a-z]|[a-z][\u200b\u200c\u2060\ufeff\u00ad][a-z]|\ud835[\udc00-\udfff]/.exec(t); if (w) { const a = t.slice(0, w.index + 1).search(/\S+$/), z = t.slice(w.index).search(/\s|$/); piege('lettres', 2, a < 0 ? w.index : a, w.index + z, 'Des lettres cachées', 'Des caractères bizarres sont glissés dans les mots, pour tromper les filtres anti-arnaque.'); }

  /* deux pièges au même endroit : le plus fort reste. Cinq au plus, dans l'ordre du message */
  const G = []; P.sort((x, y) => y.s - x.s || x.a - y.a).forEach(x => { if (!G.some(y => x.a < y.b && y.a < x.b)) G.push(x); });
  const tot = G.reduce((s, x) => s + x.s, 0), max = G.length ? G[0].s : 0, code = donne && !louche && t.length < 320, v = max > 2 || tot > 3 ? 'r' : code ? 'c' : tot > 1 ? 'o' : 'n';
  if (v === 'r' || v === 'o') faux.forEach((l, n) => { if (!G.some(y => l.a < y.b && y.a < l.b)) G.push({ k: 'lien' + n, s: 1, a: l.a, b: l.b, t: 'Un site inconnu', p: 'Je ne connais pas cette adresse. Ne l\'ouvre pas.' }); }); // le reste du message est louche : son lien aussi
  P = v === 'r' || v === 'o' ? G.slice(0, 5).sort((x, y) => x.a - y.a) : [];
  const a = k => P.some(x => x.k === k), mail = M.length > 0 || /^\s*(objet|de|from|subject)\s*:/m.test(t) || t.length > 700;
  const f = a('enfant') ? 'Le faux enfant' : a('police') ? 'La fausse convocation' : a('chantage') ? 'Le chantage à la webcam' : a('job') ? 'Le faux travail' : a('livreur') ? 'Le faux livreur' : a('virus') ? 'La fausse alerte virus' : a('conseil') ? 'Le faux conseiller' : a('coupon') ? 'Le piège des coupons' : a('crypto') ? 'L\'argent facile' : org && (signe || imite.includes(org)) ? org.f : a('gain') ? 'Le faux cadeau' : '';
  return { T, v, P, org: org && (signe || imite.includes(org)) ? org : null, L, faux, mail, f, lien: louche, tel: a('tel') };
}

/* ---------- L'écran : on colle, le message se fait démonter ----------
   S.vf = { t: le texte, R: ce que vfLit a trouvé, ex: 1 si c'est un exemple, main: tapé à la main }. Rien n'est écrit dans la mémoire du téléphone. */
/* Des faux messages inventés : adresses en .example, numéros réservés à la fiction (06 39 98…, 01 99 00…) */
const VF_X = [
  ['voiture', 'Fausse amende', 'ANTAI : vous avez une contravention impayée de 35 €. Réglez avant ce soir, sinon majoration à 135 €. https://amendes.gouv.fr.regler-dossier.example/pv'],
  ['colis', 'Faux livreur', 'Bonjour, c\'est le livreur. Votre colis ne rentrait pas dans la boîte aux lettres. Choisissez un nouveau créneau (frais : 1,95 €) : https://suivi-colis-relais.example'],
  ['sante', 'Carte Vitale', 'Assurance Maladie : votre carte Vitale expire bientôt. Commandez la nouvelle, frais d\'envoi 0,99 € : https://ameli-renouvellement.example'],
  ['telecom', '« Coucou maman »', 'Coucou maman, j\'ai cassé mon téléphone. Voici mon nouveau numéro, écris-moi vite sur WhatsApp : 06 39 98 12 34'],
  ['banque', 'Faux conseiller', 'Service fraude : un paiement de 799,00 € est en cours. Si ce n\'est pas vous, appelez vite votre conseiller au 01 99 00 12 34']];
const VF_CL = { r: 'vf-ar', o: 'vf-or', n: 'vf-ok', c: 'vf-ok' }; // le ton de l'écran : arnaque, méfiance, rien trouvé
const vfPorte = (go, o, t, p) => `<button class="vf-b" data-go="${go}">${ob(o, 56)}<span><b>${t}</b><small>${p}</small></span>${I('chevron-right', 22, 'currentColor', 1.8)}</button>`; // une grande ligne qui mène à un outil (accueil, bas du verdict)
const vfCarte = (h, note = '') => `<div class="aq vu calme vf-c metal nuit">${reflet}<p class="aq-h"><i>${I('user-round', 16, '#fff', 2.2)}</i><b>Message reçu</b>${note ? `<small>${note}</small>` : ''}</p>${h}</div>`;
const vfBtn = t => t.trim() ? btn('data-act="vfva"', 'shield-check', 'Vérifier', 'mt') : btn('data-act="vfcolle"', 'clipboard-paste', 'Coller mon message', 'mt');
V.verif = () => { const t = S.vf && S.vf.main ? S.vf.t : ''; return `
<section class="screen vf">${hdr('')}
  <div class="scroll"><div class="pad">
    <h1 class="hl">Un message louche ?</h1><p class="hl-s">Colle-le ici. Je te montre les pièges.</p>
    ${vfCarte(`<label class="aq-m vf-m"><textarea id="vfT" rows="4" maxlength="9000" placeholder="Ton SMS, ton e-mail ou un lien…" aria-label="Le message à vérifier" autocomplete="off" autocapitalize="off" spellcheck="false">${esc(t)}</textarea></label><div id="vfB">${vfBtn(t)}</div>`)}
    <p class="note vf-nt">${I('lock', 18, 'currentColor', 2)}Gratuit. Il reste sur ton téléphone.</p>
    <div class="se"><h2>Essaie avec un faux</h2></div>
    <div class="car">${VF_X.map(([o, t], i) => `<button class="vf-x" data-act="vfex" data-i="${i}">${ob(o, 64)}<b>${t}</b></button>`).join('')}</div>
    <p class="leg">Messages inventés. C-Plié est indépendant : il n'est affilié à aucun organisme.</p>
  </div></div>
</section>`; };

/* Le message, avec ses pièges surlignés et numérotés. Trop long : seulement les mots autour de chaque piège */
const vfMots = (t, n) => { const M = t.trim().split(/\s+/).map(m => m.length > 20 ? m.match(/(?:https?:\/\/)?[^\/.?=&_-]*[\/.?=&_-]+|[^\/.?=&_-]+$/gi) || [m] : [m]), z = M.length - 1; return M.map((w, i) => w.map((x, k) => `<span${k ? ' class="vf-s"' : ''}>${esc(x)}${i === z && k === w.length - 1 ? `<i>${n}</i>` : ''}</span>`).join('')).join(' '); }; // une longue adresse se coupe après un point, un tiret ou une barre
function vfTexte({ T, P }) {
  const br = t => esc(t).replace(/\n+/g, '<br>'), long = T.length > 330, k = 26, gauche = t => t.length > k + 14 ? '… ' + t.slice(-k).replace(/^\S*\s/, '') : t, droite = t => t.length > k + 14 ? t.slice(0, k).replace(/\s\S*$/, '') + ' …' : t;
  if (!P.length) return br(T.length > 330 ? T.slice(0, 300).replace(/\s\S*$/, '') + ' …' : T);
  let h = '', at = 0; P.forEach((p, i) => { const t = T.slice(at, p.a); h += br(!long ? t : !i ? gauche(t) : t.length > 2 * k + 14 ? droite(t) + gauche(t).slice(1) : t) + `<mark>${vfMots(T.slice(p.a, p.b), i + 1)}</mark>`; at = p.b; });
  return h + br(long ? droite(T.slice(at)) : T.slice(at));
}
/* Une adresse démontée : le décor en gris, le vrai nom en rouge */
const vfAdr = l => { const v = l.v.replace(/^www\./i, ''), i = v.toLowerCase().lastIndexOf(l.d, v.search(/[\/?#]|$/)), c = t => esc(t).replace(/([\/.@-])(?=.)/g, '$1<wbr>'); if (i < 0) return ''; const a = v.slice(0, i), z = v.slice(i + l.d.length); return `<div class="vf-a"><p dir="ltr">${a ? `<s>${c(a)}</s>` : ''}<b>${c(v.slice(i, i + l.d.length))}</b>${z.length > 1 ? `<s>${c(z.length > 16 ? z.slice(0, 15) + '…' : z)}</s>` : ''}</p>${a ? '<small><i></i>Du décor</small>' : ''}<small class="r"><i></i>Tu arrives ici</small></div>`; };
/* Le bon réflexe : le vrai site quand on le connaît, sinon le geste qui protège */
const VF_G = { enfant: ['telecom', 'Appelle-le toi-même', 'Sur son numéro habituel, pas sur celui du message. Et ne paie rien avant de lui avoir parlé.'], police: ['justice', 'N\'aie pas peur', 'Ce message part à des milliers de gens. Ne réponds pas, et n\'envoie ni papiers ni argent.'], chantage: ['cadenas', 'Garde ton calme', 'Presque toujours du bluff. S\'il cite un vrai mot de passe à toi, change-le partout où tu l\'utilises.'], job: ['travail', 'On ne paie pas pour travailler', 'Un vrai employeur te paie. Il ne te demande jamais d\'avancer de l\'argent.'], coupon: ['perso', 'Parle-lui de vive voix', 'Appelle la personne sur son numéro habituel avant d\'acheter quoi que ce soit.'] };
function vfBon(R) {
  const { v, P, org } = R;
  const g = VF_G[(P.find(p => VF_G[p.k]) || {}).k], s = !g && org && org.s, [o, t, x] = v === 'c' ? ['alerte', 'Ce n\'était pas toi ?', 'Quelqu\'un essaie peut-être d\'entrer sur ton compte. Garde ce code pour toi, et change ton mot de passe.'] : g || (org ? [org.o, 'Vérifie au bon endroit', org.v] : v === 'n' ? ['bouclier', 'Le réflexe qui protège', R.lien ? 'Ouvre toi-même l\'appli ou le site du service, sans toucher au lien.' : 'Un doute ? Appelle un numéro que tu connais déjà, pas celui du message.'] : []);
  return t ? `<div class="bl vf-g"><div class="nw">${ob(o, 84)}<div><h2>${t}</h2><p>${x}</p></div></div>${s ? `<a class="btn ghost" href="https://${s}" target="_blank" rel="noopener">Ouvrir ${s.replace(/^www\./, '')}${I('external-link', 18, 'currentColor', 2)}</a>` : ''}</div>` : '';
}
const vfDit = R => { const n = R.P.length, p = n > 1 ? `${n} pièges trouvés.` : 'Un piège trouvé.'; return R.v === 'r' ? ['alerte', 'Arnaque probable', p, R.lien ? 'Ne clique pas, ne réponds pas.' : R.tel ? 'N\'appelle pas, ne réponds pas.' : 'Ne réponds pas, ne paie pas.'] : R.v === 'o' ? ['alerte', 'Méfie-toi', p, R.lien ? 'Ne clique pas avant d\'avoir vérifié.' : 'Ne réponds pas avant d\'avoir vérifié.'] : R.v === 'c' ? ['cadenas', 'Un code secret', 'Il ouvre ton compte.', 'Ne le donne à personne, même à ta « banque ».'] : ['loupe', 'Pas de piège connu', 'Mais ça ne prouve pas qu\'il est vrai.', '']; };
const rgs = (at, ic, b, s, tag = 'button') => `<${tag} class="rg" ${at}>${I(ic, 22, 'currentColor', 1.8)}<span><b>${b}</b><small>${s}</small></span>${I('chevron-right', 20, 'currentColor', 1.8)}</${tag}>`;
V.verdict = () => {
  if (!S.vf || !S.vf.R) return V.verif();
  const { R, ex } = S.vf, { v, P } = R, [o, t, x, y] = vfDit(R), mal = v === 'r' || v === 'o';
  return `
<section class="screen vf ${VF_CL[v]}">${hdr(mal && R.f || 'Ton message')}
  <div class="scroll"><div class="pad">
    ${vfCarte(`<div class="aq-m vf-m ${R.T.length > 220 ? 'vf-lg' : ''}"><p dir="auto">${vfTexte(R)}</p><i aria-hidden="true"></i></div>
      <div class="aq-f"><i aria-hidden="true">Je cherche les pièges…</i><div class="aq-v metal ${v === 'r' ? 'rge' : v === 'o' ? 'ora' : ''}" role="status">${reflet}${ob(o, 106)}<p><b>${t}</b>${x}${y ? `<strong>${y}</strong>` : ''}</p></div></div>`, ex ? 'Exemple inventé' : '')}
    ${P.length ? `<div class="libre"><div class="bl-h"><h2>${P.length > 1 ? 'Les pièges' : 'Le piège'}</h2></div><ol class="vf-l">${P.map((p, i) => `<li><i>${i + 1}</i><div><b>${p.t}</b><p>${p.p}</p>${p.l ? vfAdr(p.l) : ''}</div></li>`).join('')}</ol></div>` : ''}
    ${vfBon(R)}
    <div class="rgs vf-rs">${mal ? (R.mail ? rgs('href="https://www.signal-spam.fr" target="_blank" rel="noopener"', 'flag', 'Signaler l\'e-mail', 'Sur signal-spam.fr', 'a') : rgs(`href="sms:33700${/iPhone|iPad/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(R.T.slice(0, 900))}"`, 'flag', 'Transférer au 33700', 'Pour signaler ce SMS', 'a')) + rgs('data-act="vfmal"', 'triangle-alert', 'J\'ai payé ou donné un code', 'Voici quoi faire') : ''}
      ${v === 'n' || v === 'o' ? rgs('data-act="vflire"', 'file-text', 'Me l\'expliquer en entier', 'Je le lis et je prépare ta réponse') : ''}${mal ? rgs('data-act="vfautre"', 'rotate-ccw', 'Vérifier un autre message', 'Colle-le, c\'est gratuit') : ''}</div>
    ${vfPorte('scan', 'pile', 'Un courrier te stresse ?', 'Une photo, et je te l\'explique.')}
    <p class="leg">Vérification automatique, faite sur ton téléphone. Elle peut se tromper : dans le doute, ne clique pas.</p>
  </div></div>
  <div class="dock">${mal ? btn('data-act="vfshare"', 'share', 'Prévenir mes proches', 'mt') : btn('data-act="vfautre"', 'clipboard-paste', 'Vérifier un autre message', 'mt')}</div>
</section>`;
};

/* Le message se fait lire : la ligne descend, chaque piège s'allume quand elle passe dessus, puis le verdict tombe */
function vfJoue(sc, quiet) {
  const c = sc.querySelector('.vf-c'), m = c && c.querySelector('.aq-m'), R = S.vf && S.vf.R; if (!m || !R || quiet || RM()) return;
  const B = m.getBoundingClientRect(), D = Math.min(1700, 850 + B.height * 2.4), quand = e => { const b = e.getBoundingClientRect(); return Math.round(120 + (D + 120) * (b.top + b.height * .55 - B.top) / B.height + (b.left - B.left) * .35); }; // la ligne descend à vitesse constante
  m.querySelectorAll('mark span').forEach(e => e.style.setProperty('--d', quand(e) + 'ms')); sc.style.setProperty('--D', D + 'ms'); sc.classList.add('joue');
  const plus = (t, p) => timers.push(setTimeout(() => hap(p), t)); m.querySelectorAll('mark i').forEach(e => plus(quand(e.parentNode) + 90, 7)); plus(D + 420, R.v === 'r' ? [24, 44, 24, 44, 46] : R.v === 'o' ? [20, 40, 20] : 14);
}
/* La case où on colle : elle grandit avec le texte, le bouton suit, et un texte collé se vérifie tout seul */
function vfSaisie(sc) {
  const T = sc.querySelector('#vfT'), B = sc.querySelector('#vfB'); if (!T) return; let plein = !!T.value.trim();
  const taille = () => { T.style.height = 'auto'; T.style.height = Math.min(232, T.scrollHeight) + 'px'; }; if (plein) taille();
  T.addEventListener('input', () => { taille(); const p = !!T.value.trim(); if (p !== plein) { plein = p; B.innerHTML = vfBtn(T.value); } });
  T.addEventListener('paste', () => { const vide = !T.value.trim(); if (vide) setTimeout(() => vfVa(), 30); });
}
function vfVa(t, ex) { // sans texte : celui qui est écrit dans la case (« main » : tapé à la main, il y reste si on revient)
  const T = (scr() || app).querySelector('#vfT'), main = t == null; t = String(t == null ? T ? T.value : '' : t).trim(); if (t.length < 3) return toast('Colle d\'abord ton message.', false);
  if (T) T.blur(); S.vf = { t, ex, main, R: vfLit(t) }; cnt('verif'); go('verdict');
}
async function vfColle() {
  const T = scr().querySelector('#vfT');
  try { const t = await navigator.clipboard.readText(); if (!T.isConnected) return; if (t.trim()) return vfVa(t); toast('Rien à coller : copie d\'abord ton message.', false); } catch (e) { toast('Appuie longtemps dans la case, puis « Coller ».', false); }
  T.focus();
}
function vfAutre() { S.vf = null; if (S.stack[S.stack.length - 1] === 'verif') return back(); S.screen = 'verif'; render(-1); }
const vfLien = () => location.origin + location.pathname.replace(/[^/]*$/, '') + 'verif'; // l'adresse courte de l'outil
/* Prévenir quelqu'un : le message, sans son lien, et l'adresse de l'outil */
function vfPartage() {
  const { R, ex } = S.vf, t = R.L.reduceRight((x, l) => x.slice(0, l.a) + '[lien]' + x.slice(l.b), R.T).replace(/\s+/g, ' ').trim();
  shareText(ex ? 'Un SMS ou un e-mail louche ? Colle-le ici, les pièges s\'affichent. C\'est gratuit.' : `Attention, ce message est un piège : « ${t.length > 170 ? t.slice(0, 160).replace(/\s\S*$/, '') + '…' : t} » Ne clique pas. Pour vérifier les tiens, c'est gratuit :`, vfLien());
}
const vfMal = () => sheet(`${shOb('banque')}<h3>Appelle ta banque tout de suite</h3><p>Le numéro est au dos de ta carte, ou dans ton appli.</p>
  <ol class="nu vf-q">${[['Fais opposition', 'Ta banque ne répond pas ? <a href="tel:0892705705">0 892 705 705</a>, jour et nuit (0,35 € la minute, plus l\'appel).'], ['Change tes mots de passe', 'Celui de ta banque et celui de ta boîte mail d\'abord.'], ['Garde les preuves', 'Une capture du message, du site et des paiements.'], ['Fais-toi aider', 'Info Escroqueries : <a href="tel:0805805817">0 805 805 817</a>, gratuit, du lundi au vendredi.']].map(([a, b]) => `<li><div><b>${a}</b><small>${b}</small></div></li>`).join('')}</ol>
  ${btn('data-act="vflire"', 'file-text', 'Préparer ma lettre à la banque', 'ghost')}`);
