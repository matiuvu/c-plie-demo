/* ---------- Courrier papier, e-mail ou SMS ? ----------
   On ne répond pas à un SMS comme à une lettre : l'IA et l'appli doivent savoir par où c'est arrivé (demande du fondateur, 25 déc. 2026).
   L'IA regarde les images et le dit (data.forme). Si elle ne le dit pas : la nature du message, puis ce qu'on sait de l'image (blob.src : photo, capture, pdf, texte).
   C'est écrit sous le titre du résultat, et la personne peut corriger d'un toucher, sans nouvel appel à l'IA. Les phrases de l'appli suivent ; la solution aussi, car data.forme part avec les questions. */
const FO = { __proto__: null, // icône, nom, ce…, ton…, le…, …
  courrier: ['file-text', 'Courrier', 'ce courrier', 'ton courrier', 'le courrier', 'courrier'],
  email: ['mail', 'E-mail', 'cet e-mail', 'ton e-mail', 'l\'e-mail', 'e-mail'],
  sms: ['message-square-text', 'SMS', 'ce SMS', 'ton SMS', 'le SMS', 'SMS'] };
const formeOf = x => { const k = x && (x.data ? x.data.forme : x.forme); return FO[k] ? k : 'courrier'; }; // x : un résultat (S.real) ou une fiche
const fo = (x, i) => FO[formeOf(x)][i];
const estLettre = x => formeOf(x) === 'courrier';
const srcDe = P => { const s = (P || []).map(p => p.blob && p.blob.src).filter(Boolean); return s.find(x => x === 'capture' || x === 'texte') || s[0] || ''; };
const estCap = R => /capture|texte/.test(srcDe(R && R.pages)); // pas encore lu : un e-mail ou un SMS, sans savoir lequel
const motJuste = t => estCap(S.real) ? t.replace('ton courrier', 'ton message') : t;
const ARN_T = /^(?:faux|fausse)s? (?:sms|e-?mail|mail|message|amende|colis|conseiller|site)\b|\barnaque probable\b|\bhameconnage\b|\bphishing\b/; // l'IA ne le dit pas encore à part : seulement si son titre le dit sans détour
function formePose(d, P) { // une seule fois, quand l'analyse arrive
  if (!d || d.courrier === false) return d;
  if (typeof d.arnaque !== 'boolean') d.arnaque = ARN_T.test(nrm(d.titre || ''));
  if (FO[d.forme]) return d;
  const t = nrm(d.type || ''), x = nrm([d.titre, ...(Array.isArray(d.extraits) ? d.extraits : [])].join('\n')), cap = /capture|texte/.test(srcDe(P));
  d.forme = /\b(sms|texto|whatsapp)\b/.test(t) ? 'sms' : /\b(e-?mail|courriel)\b/.test(t) ? 'email' : !cap ? 'courrier' : /\bsms\b|\btexto\b/.test(x) && !/\bobjet\b/.test(x) ? 'sms' : 'email';
  return d;
}
const formeMot = x => `<span class="fo">${I(fo(x, 0), 16, 'currentColor', 2)}${fo(x, 1)}</span>`;
/* Arnaque presque certaine (data.arnaque) : un écran à part, comme l'étape 2 du mode d'emploi. Tous les bons réflexes sont dans l'analyse, gratuite : on ne vend rien à quelqu'un qui n'a rien à faire.
   La solution payante sert à celui qui a déjà payé ou donné sa carte : quoi dire à sa banque, la lettre, où signaler. */
const estArn = x => !!x && (x.data ? x.data.arnaque === true : !!x.arn);
const autre = x => !estLettre(x) || estArn(x); // on ne répond pas à une lettre : les phrases « ta lettre », « sur le courrier » ne vont pas
const arnCarte = (d, X, R) => { const n = (Array.isArray(d.a_verifier) ? d.a_verifier : []).filter(Boolean).length, p = d.gain && d.gain.phrase; return `<div class="gn metal rge arn">${reflet}
    <div class="gn-t"><small>${X[0]}</small><p class="gn-n lg"><b>${X[1]}</b></p>${n && R.lang === 'fr' ? `<p class="gn-w">${n} piège${n > 1 ? 's' : ''} dans ${fo(R, 2)}</p>` : ''}</div>
    <i data-penche>${ob('alerte', 112)}</i>${p ? `<p class="gn-p" dir="auto">${esc(String(p))}</p>` : ''}</div>`; };
const arnListe = (d, X) => { const A = (Array.isArray(d.a_verifier) ? d.a_verifier : []).filter(Boolean); return A.length ? `<div class="libre"><div class="bl-h"><h2>${X[3]}</h2></div><ul class="pu pg">${A.map(x => `<li dir="auto">${esc(nbsp(String(x)))}</li>`).join('')}</ul></div>` : ''; };
const arnTexte = d => `Attention, une arnaque circule : « ${String(d.titre || 'faux message').replace(/\s*:\s*ne paie pas.*$/i, '')} ». Ne touche pas le lien et ne paie rien. Un message louche ? Vérifie-le ici, c'est gratuit :`;
/* L'étiquette du résultat. Elle s'ouvre tant que la solution n'est pas faite */
const formeTag = R => R.dossier && R.dossier.sol ? formeMot(R) : `<button class="fo" data-act="forme" aria-label="Reçu par ${fo(R, 5)}. Ce n'est pas ça ? Corriger">${I(fo(R, 0), 16, 'currentColor', 2)}${fo(R, 1)}${I('chevron-down', 14, 'currentColor', 2.4)}</button>`;
function formeSheet() {
  const k = formeOf(S.real), o = (v, t, p) => `<button class="so" role="radio" aria-checked="${k === v}" data-act="formeok" data-v="${v}"><span class="so-i">${I(FO[v][0], 22, 'currentColor', 1.8)}</span><span><b>${t}</b><small>${p}</small></span><i class="rdo ${k === v ? 'on' : ''}"></i></button>`;
  sheet(`<h3>Tu l'as reçu comment ?</h3><p>Ma réponse en dépend : on ne répond pas à un SMS comme à une lettre.</p><div class="sh-l" role="radiogroup" aria-label="Reçu comment ?">
    ${o('courrier', 'Un courrier papier', 'Ou un PDF envoyé par l\'organisme')}${o('email', 'Un e-mail', 'Dans ta boîte mail')}${o('sms', 'Un SMS', 'Ou un message WhatsApp')}</div>`);
}
function formeOk(v) {
  const R = S.real; closeSheet(); if (!R || !R.data || !FO[v] || v === formeOf(R)) return;
  R.data.forme = v; dosSave(R); rerender(); toast(`C'est noté : ${v === 'courrier' ? 'un courrier papier' : v === 'sms' ? 'un SMS' : 'un e-mail'}`);
}
