/* ---------- Le dos des cartes ----------
   Touchée, la carte se retourne et grandit : une plaque de métal, avec des creux usinés dedans. Dans chaque creux, une petite scène montre ce que fait la formule
   au lieu de l'écrire (refusé avant : cinq lignes de texte avec des coches). Un courrier seul n'est pas une plaque : son enveloppe s'ouvre et tout en sort.
   Les scènes se jouent une fois, l'une après l'autre, avec la somme et l'organisme de SON courrier ; ensuite plus rien ne bouge. Le reste de la page
   (les formules, les prix, le bouton) ne change pas de place, et on glisse d'un dos à l'autre. Style : css/36-plaque.css.
   Rien n'est promis ici que la formule ne fasse : une formule pas encore vendue porte « Bientôt » (ofPret). */
const PQ_T = { __proto__: null, // t : la grande phrase ; n : les noms des creux ; r : le chemin d'un courrier ; ia, moi : qui va jusqu'où
  fr: { m: { t: 'Je vais jusqu\'au bout.', n: ['J\'écris.<br>Tu signes.', 'Anti-arnaque', 'Calculs vérifiés'], x: 'Arnaque', q: 'Colis bloqué', ia: 'Une IA gratuite', r: ['Réponse', 'Envoi', 'Relance', 'C\'est plié'] },
    u: { t: 'Tout est dedans.', n: ['Ta lettre', 'À joindre', 'La relance'], j: '30&nbsp;j' },
    f: { t: 'Toi et 6 proches.', n: ['Un dossier pour chacun', 'Dans leur langue', 'Anti-arnaque'], v: 'Toi' },
    a: { t: 'Toujours là.', s: '7j/7', n: ['', 'Pas à pas', 'Dossiers suivis'], q: 'Je peux payer en 3 fois ?', p: 'On le demande. Je t\'écris la lettre.', e: ['Lire', 'Écrire', 'Envoyer'] } },
  en: { m: { t: 'I see it through.', n: ['I write.<br>You sign.', 'Anti-scam', 'Sums checked'], x: 'Scam', q: 'Parcel on hold', ia: 'A free AI', r: ['Reply', 'Sent', 'Reminder', 'Sorted'] },
    u: { t: 'It\'s all inside.', n: ['Your letter', 'To attach', 'Reminder'], j: '30&nbsp;d' },
    f: { t: 'You and 6 relatives.', n: ['A folder for each', 'In their language', 'Anti-scam'], v: 'You' },
    a: { t: 'Always there.', s: '24/7', n: ['', 'Step by step', 'Cases followed'], q: 'Can I pay in 3 parts?', p: 'Let\'s ask. I\'ll write the letter.', e: ['Read', 'Write', 'Send'] } },
  es: { m: { t: 'Llego hasta el final.', n: ['Yo escribo.<br>Tú firmas.', 'Antiestafas', 'Antierrores'], x: 'Estafa', q: 'Paquete retenido', ia: 'Una IA gratis', r: ['Respuesta', 'Envío', 'Aviso', 'Resuelto'] },
    u: { t: 'Todo está dentro.', n: ['Tu carta', 'Adjuntar', 'El aviso'], j: '30&nbsp;d' },
    f: { t: 'Tú y 6 familiares.', n: ['Una carpeta para cada uno', 'En su idioma', 'Antiestafas'], v: 'Tú' },
    a: { t: 'Siempre aquí.', s: '24/7', n: ['', 'Paso a paso', 'Seguimiento'], q: '¿Puedo pagar en 3 veces?', p: 'Lo pedimos. Te escribo la carta.', e: ['Leer', 'Escribir', 'Enviar'] } },
  ar: { m: { t: 'أكمل حتى النهاية.', n: ['أنا أكتب.<br>وأنت توقّع.', 'ضد الاحتيال', 'تدقيق الحسابات'], x: 'احتيال', q: 'طردك محجوز', ia: 'ذكاء اصطناعي مجاني', r: ['الرد', 'الإرسال', 'التذكير', 'انتهى'] },
    u: { t: 'كل شيء بالداخل.', n: ['رسالتك', 'للإرفاق', 'التذكير'], j: '30&nbsp;ي' },
    f: { t: 'أنت و6 أقارب.', n: ['ملف لكل واحد', 'بلغتهم', 'ضد الاحتيال'], v: 'أنت' },
    a: { t: 'دائمًا هنا.', s: '24/7', n: ['', 'خطوة بخطوة', 'متابعة الملفات'], q: 'هل أدفع على 3 مرات؟', p: 'نطلب ذلك. سأكتب لك الرسالة.', e: ['قراءة', 'كتابة', 'إرسال'] } }
};
/* Les mêmes, quand le courrier est un e-mail, un SMS, ou une arnaque déjà payée (la lettre part alors à la banque) */
const PQ_F = { __proto__: null, email: { n: ['Ta réponse', 'À joindre', 'La relance'] }, sms: { n: ['Quoi faire', 'Où vérifier', 'La suite'] }, arn: { n: ['À ta banque', 'À joindre', 'La suite'] } };
const pqT = k => { const T = PQ_T[pwLang()] || PQ_T.fr, x = T[k]; return k === 'u' && pwLang() === 'fr' && pwCtx() === 'real' ? { ...x, ...(estArn(S.real) ? PQ_F.arn : PQ_F[formeOf(S.real)]) } : x; };

const pqCoche = (s = 13) => `<svg width="${s}" height="${s}" viewBox="0 0 13 13"><path d="M2 7.1 5.1 10 11 3.200" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const pqLignes = (L, d) => L.map((w, i) => `<i class="pq-w" style="width:${w}%;--i:${i}"><i></i></i>`).join('');
/* une signature à la main ; la fenêtre qui glisse la découvre de gauche à droite, comme si on l'écrivait */
const pqSigne = c => `<span class="pq-sg"><span><svg width="74" height="30" viewBox="0 0 74 30" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21C9 9 15 3 17 6c2 4-9 15-7 18 2 2 9-10 13-11 3 0-2 8 1 8 4 0 6-9 10-9 3 0-2 8 1 8 4 1 7-10 10-9 2 1-2 7 1 8 5 1 11-6 24-8"/><path d="M12 27c16-3 34-4 50-3" stroke-width="1.4" opacity=".55"/></svg></span></span>`;
const pqTete = (k, x = '') => `<b class="pq-t"><span dir="auto">${pqT(k).t}</span></b>${ofPret(k) ? '' : `<b class="pq-bt">${pwT('bt')}</b>`}${x}`;
const pqCreux = (c, n, h) => `<span class="pq-p ${c}">${n ? `<b class="pq-n" dir="auto">${n}</b>` : ''}${h}</span>`;

/* Premium : la lettre s'écrit et se signe, le faux message reçoit son tampon, leur somme est relue ; puis le chemin d'un courrier, là où une IA gratuite s'arrête et là où je vais */
function pqM() {
  const T = pqT('m'), R = pwCtx() === 'real' && !estArn(S.real) ? S.real.data : null, m = R && eurDe(R.montant);
  return pqTete('m') + pqCreux('pq-h', T.n[0], `<span class="pq-l"><i class="pq-a"></i><i class="pq-a"></i><i class="pq-b"></i>${pqLignes([100, 92, 97, 88, 62])}${pqSigne('#3B1BC4')}</span>${ob('stylo', 74, 'pq-st')}`)
    + pqCreux('pq-s', T.n[1], `<span class="pq-q" dir="auto">${T.q}</span><b class="pq-x"><span>${T.x}</span></b>`)
    + pqCreux('pq-c', T.n[2], `${m ? `<span class="pq-m" dir="ltr"><i></i><b>${ofEur(Math.round(m * 100))}</b></span>` : ob('calcul', 62, 'pq-ca')}<i class="pq-ok">${pqCoche(12)}</i>${ob('loupe', 46, 'pq-lo')}`)
    + pqCreux('pq-r', '', `<span class="pq-qui"><b dir="auto">${T.ia}</b><b class="ca-w">C-Plié</b></span><span class="pq-ra"><i class="pq-rt"></i><i class="pq-rp"></i>${T.r.map((t, i) => `<i class="pq-pt" style="--i:${i}">${i === 3 ? pqCoche(11) : ''}</i>`).join('')}<span class="pq-bo"><span class="ca-m">${logoC()}</span></span></span><span class="pq-et">${T.r.map(t => `<b dir="auto">${t}</b>`).join('')}</span>`);
}
/* Un seul courrier : l'enveloppe s'ouvre, la lettre, les papiers à joindre et la relance en sortent */
function pqU() {
  const T = pqT('u'), org = pwCtx() === 'real' ? esc(net(orgCourt(S.real.data.organisme || ''), 20)) : '', id = 'v' + Math.random().toString(36).slice(2, 7);
  return `<b class="pq-t"><span dir="auto">${T.t}</span></b><svg class="pq-ev pq-e0" viewBox="0 0 304 160"><defs><linearGradient id="${id}i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4B27C8"/><stop offset="1" stop-color="#2B1578"/></linearGradient></defs><path d="M0 8h304v136a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#2B1578"/></svg><span class="pq-ra0"><svg viewBox="0 0 304 118"><path d="M0 118 136 7q16-13 32 0l136 111z" fill="url(#${id}i)"/><path d="M0 118 136 7q16-13 32 0l136 111" fill="none" stroke="#C9B7FF" stroke-opacity=".7" stroke-width="1.6"/></svg></span>
    <span class="pq-f1 pq-do"><b dir="auto">${T.n[1]}</b><i class="pq-a"></i>${pqLignes([100, 84, 94])}${ob('autre', 64)}</span><span class="pq-f2 pq-do"><b dir="auto">${T.n[2]}</b><span class="pq-j">${T.j}</span>${ob('cloche', 58)}</span>
    <span class="pq-f0 pq-do"><b dir="auto">${T.n[0]}</b><i class="pq-de" dir="auto">${org}</i>${pqLignes([100, 92, 97, 88, 95, 60])}${pqSigne('#3B1BC4')}</span>
    <svg class="pq-ev pq-e1" viewBox="0 0 304 160"><defs><linearGradient id="${id}a" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#F4F0FC"/><stop offset="1" stop-color="#D9D1EE"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#EDE8F8"/><stop offset="1" stop-color="#FBFAFF"/></linearGradient><filter id="${id}s" x="-10%" y="-20%" width="120%" height="140%"><feDropShadow dx="0" dy="-2" stdDeviation="4" flood-color="#1B0A5C" flood-opacity=".34"/></filter></defs>
      <clipPath id="${id}c"><path d="M0-30h304v174a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z"/></clipPath><g clip-path="url(#${id}c)"><path d="M0 10Q0 0 8 5L156 100 0 164z" fill="url(#${id}b)"/><path d="M304 10q0-10-8-5L148 100l156 64z" fill="url(#${id}b)"/><path d="M-6 164 134 78q18-11 36 0l140 86z" fill="url(#${id}a)" filter="url(#${id}s)"/><path d="M-6 164 134 78q18-11 36 0l140 86" fill="none" stroke="#fff" stroke-width="1.6"/></g></svg><span class="pq-ci"><span class="ca-m">${logoC()}</span></span>`;
}
/* Famille : sept cartes s'ouvrent en éventail, une par personne ; le même mot dans leur langue ; le bouclier pour tous */
function pqF() {
  const T = pqT('f'), moi = ME && ME.name ? esc(prenom()) : T.v, L = [['ماذا يريدون؟', 'ar'], ['¿Qué quieren?', 'es'], ['What do they want?', 'en'], ['Ils veulent quoi ?', 'fr']];
  return pqTete('f') + pqCreux('pq-h', T.n[0], `<span class="pq-ev7">${[0, 1, 2, 3, 4, 5, 6].map(i => `<span class="pq-k7" style="--i:${i}">${i === 3 ? `<span class="ca-m">${logoC()}</span><b dir="auto">${moi}</b>` : '<i></i>'}</span>`).join('')}</span>`)
    + pqCreux('pq-s', T.n[1], `<span class="pq-la">${L.map(([t, l], i) => `<b lang="${l}" dir="auto" style="--i:${i}">${t}</b>`).join('')}</span>`)
    + pqCreux('pq-c', T.n[2], `${ob('bouclier', 66, 'pq-bc')}<b class="pq-x"><span>${pqT('m').x}</span></b>`);
}
/* Assistant : l'heure qu'il est, une question, la réponse, et le travail qui suit */
function pqA() {
  const T = pqT('a'), d = new Date(), h = `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  return pqTete('a') + pqCreux('pq-h', '', `<b class="pq-hr" dir="ltr">${h}</b><b class="pq-7j" dir="ltr">${T.s}</b><span class="pq-dq" dir="auto">${T.q}</span><span class="pq-av"><span class="ca-m">${logoC()}</span></span><span class="pq-dr" dir="auto"><i class="pq-3"><i></i><i></i><i></i></i><span>${T.p}</span></span>`)
    + pqCreux('pq-s', T.n[1], `<span class="pq-li">${T.e.map((t, i) => `<span style="--i:${i}"><i>${pqCoche(11)}</i><b dir="auto">${t}</b></span>`).join('')}</span>`)
    + pqCreux('pq-c', T.n[2], `<span class="pq-ba">${['voiture', 'aides', 'logement'].map((o, i) => `<span style="--i:${i}">${ob(o, 26)}<i><i></i></i></span>`).join('')}</span>`);
}
const PQ_S = { m: pqM, u: pqU, f: pqF, a: pqA };
const pqPlaque = (k, d) => `<span class="pq ${OF[k].cl || 'k-u'}"><i class="ca-o"></i>${k === 'u' ? `<span class="pq-g">${PQ_S[k]()}</span>` : `<i class="pq-e"></i><span class="pq-f"><i class="ca-r" data-d="${d}" style="${ofRai(d, 0)}"></i><span class="pq-g">${PQ_S[k]()}</span><i class="ca-b"></i></span><svg class="pq-co" viewBox="0 0 25 25"><defs><linearGradient id="pqc${k}" x1="1" y1="0" x2="0" y2="1"><stop offset=".48" stop-color="var(--pl3)"/><stop offset=".62" stop-color="var(--pl2)"/><stop offset=".86" stop-color="var(--pl1)"/></linearGradient></defs><path d="M0 0 L25 25 L6.5 25 Q0 25 0 18.5 Z" fill="url(#pqc${k})"/><path d="M0 0 L25 25" stroke="#fff" stroke-opacity=".75" stroke-width=".9"/></svg>`}</span>`;
/* Les objets des scènes, demandés en douce une fois la page posée : une carte se retourne finie */
const pqImages = () => ['stylo', 'loupe', 'autre', 'cloche', 'bouclier'].forEach(n => { new Image().src = `assets/o/${n}.webp?v=__OBJV__`; });

/* La place de la plaque : du haut de la grande phrase au bas de la ligne sous les cartes (z : selon le navigateur, ces mesures comptent ou non l'agrandissement de la page) */
function pqMesure(w) {
  const z = w.getBoundingClientRect().width / w.offsetWidth, r = q => w.querySelector(q).getBoundingClientRect(), a = r('.of-ts'), b = r('.of-ph'), c = r('.of-z'), H = Math.min(400, (b.bottom - a.top) / z - 1), W = c.width / z - 32;
  w.style.setProperty('--ph', H.toFixed(1) + 'px'); w.style.setProperty('--pw', W.toFixed(1) + 'px'); w.style.setProperty('--py', ((a.top + b.bottom - c.top - c.bottom) / 2 / z).toFixed(1) + 'px'); return W + 16;
}
let PQH = [];
function pqJoue(w, dl = 0) { // la scène du milieu se joue (une fois par retournement), avec un petit coup sous le doigt quand le tampon tombe et quand c'est plié
  PQH.forEach(clearTimeout); const p = w.querySelector('.of-k.on .pq'); if (!p) return; if (p.classList.contains('joue')) return; const k = p.closest('.of-k').dataset.p, h = (t, v) => PQH.push(setTimeout(() => OFV && p.isConnected && hap(v), dl + t));
  PQH.push(setTimeout(() => p.classList.add('joue'), RM() ? 0 : dl)); if (RM()) return; if (k === 'm') { h(1330, [22]); h(2300, 8); h(3850, [10, 40, 18]); } else if (k === 'u') h(360, 12); else if (k === 'f') h(1500, [22]); else h(700, 8);
}
/* La carte touchée se retourne et devient sa plaque ; touchée encore, elle redevient une carte */
function ofDosOn() {
  const w = SH.querySelector('.cv-pw.of'), K = w ? [...w.querySelectorAll('.of-k')] : [], n = K.findIndex(e => e.classList.contains('on')), e = K[n]; if (!e || w.classList.contains('vire')) return;
  const on = !OFV, rm = RM(), ca = e.querySelector('.ca'), b = w.querySelector('.of-ph'); hap(8); clearTimeout(OFB); PQH.forEach(clearTimeout); w.closest('.sheet-card').classList.remove('fx');
  if (on && !e.querySelector('.pq')) { K.forEach((x, i) => x.insertAdjacentHTML('beforeend', pqPlaque(x.dataset.p, i - n))); finTxt(w.querySelector('.of-z')); pencheOn(w); }
  if (on) K.forEach(x => x.querySelector('.pq').classList.remove('joue')); const pas = pqMesure(w), p = e.querySelector('.pq'), V = x => { OFV = x; ofBouge(n, 1); w.classList.remove('pose'); };
  w.classList.toggle('verso', on); if (b) b.setAttribute('aria-expanded', on);
  if (rm) { V(on ? pas : 0); if (on) pqJoue(w); else ofParle(w); return; }
  w.classList.add('vire'); const cote = K.filter(x => x !== e), fond = (de, a, t) => cote.forEach(x => x.animate([{ opacity: de }, { opacity: a }], { duration: t }));
  if (on) { fond(+getComputedStyle(cote[0] || e).opacity, 0, 150); ca.classList.add('pq-va'); p.classList.add('pq-vient'); setTimeout(() => { if (w.isConnected) V(pas); }, 150); setTimeout(() => hap(10), 250); pqJoue(w, 640); }
  else { p.classList.add('pq-part'); ca.classList.add('pq-rev'); V(0); fond(0, .58, 420); setTimeout(() => hap(8), 220); ofParle(w, 620); }
  setTimeout(() => { w.classList.remove('vire'); [ca, p].forEach(x => x.classList.remove('pq-va', 'pq-vient', 'pq-part', 'pq-rev')); }, 800);
}
