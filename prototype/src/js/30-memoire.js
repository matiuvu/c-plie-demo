/* ---------- Mes vrais courriers : mémoire locale (zone accueil) ----------
   Un RÉSUMÉ par vraie analyse, gardé seulement sur ce téléphone (localStorage 'cplie-dossiers').
   L'image n'y est pas (voir docDB, seulement si la personne le veut). Les exemples vont à part (EX_K).
   Statut : todo (à traiter) → ready (réponse prête) → done (réglé, mis par la personne). */
const DOS_K = 'cplie-dossiers';
function dosAll() { try { const a = JSON.parse(localStorage.getItem(DOS_K) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id) : []; } catch (e) { return []; } }
function dosPut(a) { try { localStorage.setItem(DOS_K, JSON.stringify(a.slice(0, 200))); } catch (e) {} }
/* La réponse complète (analyse, questions, solution, lettre modifiée) : rangée à part, sur ce téléphone */
const REP_K = 'cplie-rep';
function repAll() { try { const o = JSON.parse(localStorage.getItem(REP_K) || '{}'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } }
const repGet = id => repAll()[id] || null;
function repPut(o) { // 60 courriers au plus ; si le téléphone manque de place, les plus vieux partent d'abord
  let k = Object.keys(o).sort((a, b) => (o[b].t || 0) - (o[a].t || 0)); k.slice(60).forEach(i => delete o[i]); k = k.slice(0, 60);
  for (;;) { try { localStorage.setItem(REP_K, JSON.stringify(o)); return; } catch (e) { if (k.length < 2) return; delete o[k.pop()]; } }
}
function repSave(R) {
  if (!R || !R.dosId || !R.data || !dosGet(R.dosId)) return;
  const o = repAll(), old = o[R.dosId] || {}, D = R.dossier, keep = D && (D.sol || D.cur || D.qa.length);
  o[R.dosId] = { t: Date.now(), lang: R.lang, demo: R.demo || undefined, data: R.data, paid: R.paid || old.paid ? 1 : 0, pid: R.pid || old.pid || undefined, dossier: keep && !D.rel ? { qa: D.qa, cur: D.cur, sol: D.sol, done: D.done || {}, tr: false } : old.dossier || null, envoi: old.envoi, rl: old.rl, rel: D && D.rel ? { qa: D.qa, cur: D.cur, sol: D.sol, done: D.done || {}, tr: false, rel: 1, k: D.k, a: D.a } : old.rel };
  repPut(o);
}
function ansState(x) { // que peut-on rouvrir pour ce courrier ? 'sol' (réponse prête), 'data' (analyse seule), '' (rien de gardé)
  const R = S.real, r = repGet(x.id), D = R && R.dosId === x.id && R.data ? R.dossier : null;
  return D && D.sol || r && r.dossier && r.dossier.sol ? 'sol' : r || R && R.dosId === x.id && R.data ? 'data' : '';
}
function openAnswer(x) { // depuis la fiche : la réponse toute prête, en un toucher
  const r = repGet(x.id), live = S.real && S.real.dosId === x.id && S.real.data && !(S.real.dossier && S.real.dossier.rel);
  if (!live && r) { realFree(); S.real = { data: r.data, lang: r.lang || 'fr', demo: r.demo || undefined, dosId: x.id, dosH: x.h || '', pages: [], seen: true, paid: !!r.paid, pid: r.pid, solSaved: r.dossier && r.dossier.sol, dossier: r.dossier && (r.dossier.sol || r.dossier.cur) ? { ...r.dossier, err: null, busy: false } : null }; }
  else if (live && r && r.dossier && r.dossier.sol && !S.real.dossier) S.real.dossier = { ...r.dossier, err: null, busy: false };
  else if (!live) return sheet(`${shOb('autre')}<h3>Tu as encore ${fo(x, 2)} ?</h3><p>${estLettre(x) ? 'Sa photo' : 'Son image'} n'a pas été gardée. Avec elle, ta réponse sera plus précise.</p>${btn('data-act="close" data-go="scan"', 'camera', 'Oui, je le rescanne')}${btn('data-dosact="nodoc"', '', 'Non, je continue sans', 'ghost')}<p class="small">Sans ${fo(x, 4)}, je te pose juste plus de questions.</p>`);
  const R0 = S.real; if (!R0.pages.length && (x.doc || x.demo)) docPages(x).then(P => { if (S.real !== R0 || !P.length) return; R0.pages = P.map(p => ({ blob: p.blob, quad: p.quad || undefined, url: URL.createObjectURL(p.blob) })); if (S.screen === 'reel') rerender(); });
  const R = S.real; if (R.dossier && (R.dossier.sol || R.dossier.cur || R.dossier.busy)) return go('dossier', 1);
  return (S.premium || R.paid) && !estArn(R) ? openDossier() : go('reel', 1);
}
/* ---------- Relance : la réponse est partie, rien ne revient ----------
   x.wait = conseil de l'IA { j: jours d'attente, a: relancer | recours | rien, c: phrase } ; x.rel = { n: relances envoyées, at } ; x.relAt = date repoussée à la main.
   1re relance : lettre faite sur le téléphone à partir de la lettre envoyée (instantanée, aucune règle de droit ajoutée). Ensuite, ou si l'IA l'a dit : l'IA prépare l'étape d'après. */
const midi = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const dLong = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
function relInfo(x) {
  if (!affWait(x)) return null;
  const w = x.wait || {}, n = (x.rel && x.rel.n) || 0, from = midi((x.rel && x.rel.at) || x.sentAt), j = n ? 15 : Math.max(7, Math.min(60, +w.j || 30));
  const date = x.relAt ? midi(x.relAt) : new Date(from.getFullYear(), from.getMonth(), from.getDate() + j);
  return { n, from, date, left: Math.round((date - NOW0()) / 864e5), all: Math.max(1, Math.round((date - from) / 864e5)), c: w.c || '', a: w.a === 'rien' ? 'rien' : (n || w.a === 'recours') && !x.demo ? 'recours' : 'relancer' };
}
const relWait = () => dosHeads().map(x => [x, relInfo(x)]).filter(([, i]) => i && i.a !== 'rien').sort((p, q) => p[1].date - q[1].date);
const relDue = () => relWait().filter(([, i]) => i.left <= 0).map(([x]) => x);
const orgTxt = x => String(x.org || 'l\'organisme').replace(/\s*\([^)]*\)?\s*/g, ' ').trim();
const ADMIN = /\b(caf|cpam|ameli|urssaf|impots?|imp[ôo]ts|tresor|tr[ée]sor public|pr[ée]fecture|mairie|minist[èe]re|france travail|antai|carsat|msa|mdph|d[ée]partement|administration|finances publiques)\b/i;
function relSol(x, r) {
  const m0 = normMsg({ ...r.dossier.sol.message }), F = t => applyFill(m0, fillDate(t)), L = F(m0.corps).split('\n').map(l => l.trim()), day = dLong(x.sentAt);
  const i = L.map(l => /salutations|agréer|sentiments/i.test(l)).lastIndexOf(true), appel = (L.find(Boolean) || '').length < 80 && /,$/.test(L.find(Boolean) || '') ? L.find(Boolean) : 'Madame, Monsieur,';
  const sig = (i >= 0 && L.slice(i + 1).find(Boolean)) || F(blk(m0.expediteur)).split('\n')[0] || '[Ton prénom et nom]', refs = (x.refs || []).filter(Boolean).slice(0, 3).join(', ');
  const copie = (r.envoi && r.envoi.t) || [m0.objet ? 'Objet : ' + m0.objet : '', F(m0.corps)].filter(Boolean).join('\n\n'), obj = String(m0.objet || x.titre || 'mon dossier').trim(), fort = !!m0.postale && m0.mode !== 'paper' && estLettre(x), mot = estLettre(x) ? 'courrier' : 'message';
  const corps = [appel, `Je vous ai écrit le ${day} au sujet suivant : « ${obj} ».${refs && !obj.includes(refs.split(', ')[0]) ? ` Références : ${refs}.` : ''}`, 'Sauf erreur de ma part, je n\'ai reçu aucune réponse à ce jour.',
    `Je vous remercie de bien vouloir traiter ma demande et de me répondre par écrit dans un délai de 15 jours à compter de la réception de ce ${mot}. Si votre réponse est déjà partie, merci de m'en envoyer une copie.`, `Vous trouverez ci-après la copie de mon premier ${mot}.`,
    `Je vous prie d'agréer, ${appel.replace(/,\s*$/, '')}, l'expression de mes salutations distinguées.`, sig, '_______________________________', `COPIE DE MON ${mot.toUpperCase()} DU ${day.toUpperCase()}`, copie].join('\n\n');
  return { etape: 'solution', verdict: 'Ta relance est prête', pourquoi: `${estLettre(x) ? 'Ta lettre' : 'Ton message'} du ${day} est resté${estLettre(x) ? 'e' : ''} sans réponse. Celle-ci la rappelle, leur donne 15 jours, et contient déjà la copie de la première.`,
    documents: (r.dossier.sol.documents || []).filter(Boolean).length ? [{ nom: 'Les mêmes pièces que la première fois', detail: 'Joins-les à nouveau : ils n\'auront plus d\'excuse', obligatoire: false }] : [],
    message: { destinataire: m0.destinataire, email: m0.email, adresse_postale: m0.postale, expediteur: m0.expediteur, ville: m0.ville, champs: m0.champs, fill: { ...(m0.fill || {}) }, objet: /^relance/i.test(obj) ? obj : 'Relance : ' + obj, corps, canal_conseille: fort ? 'recommande' : m0.conseil, canal_pourquoi: fort ? 'Ton message est resté sans réponse. Le recommandé te donne une preuve de sa réception. Il est payant à La Poste.' : m0.canal_pourquoi || null },
    apres: 'Toujours rien 15 jours après ? Reviens ici : l\'étape suivante t\'attendra.',
    prudence: (x.wait && x.wait.c) || (ADMIN.test(x.org) ? 'Avec une administration, 2 mois sans réponse peuvent valoir un refus, et un délai court alors pour aller plus loin. Ta relance ne l\'arrête pas forcément. Le 3039 (gratuit) te dit quoi faire dans ton cas.' : null) };
}
function openRelance(x) {
  const r = repGet(x.id), i = relInfo(x); if (!i) return;
  if (!r || !r.dossier || !r.dossier.sol || !(r.dossier.sol.message || {}).corps) return openAnswer(x);
  const n = i.n, a = i.a === 'recours' ? 'recours' : 'relancer';
  realFree(); S.real = { data: r.data, lang: r.lang || 'fr', demo: r.demo || undefined, dosId: x.id, dosH: x.h || '', pages: [], seen: true, paid: !!r.paid, pid: r.pid, dossier: null };
  const R = S.real;
  if (r.rel && r.rel.k === n && r.rel.a === a && r.rel.sol) R.dossier = { ...r.rel, err: null, busy: false };
  else {
    R.dossier = { qa: [], cur: null, sol: null, err: null, busy: false, done: {}, tr: false, rel: 1, k: n, a };
    if (a === 'relancer') { R.dossier.sol = relSol(x, r); normMsg(R.dossier.sol.message); repSave(R); }
    else { R.dossier.qa = [...(r.dossier.qa || []).slice(-6).map(q => ({ q: q.q, a: q.a })), { q: 'Où en est cette affaire ?', a: `Lettre « ${String(r.dossier.sol.message.objet || '').slice(0, 90)} » envoyée le ${dLong(x.sentAt)}${n ? `, relance envoyée le ${dLong(x.rel.at)}` : ''}. Aucune réponse au ${dLong(Date.now())}. Prépare l'étape d'après, sans refaire la même lettre.` }]; nextStep(); }
  }
  go('dossier', 1);
}
/* Un vrai rappel sur le téléphone, par son agenda (Google Agenda, ou fichier .ics ailleurs). Le texte reste général : ni organisme, ni montant. */
const jourPlus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
function rapJour(x) { // le jour du rappel : la relance, ou 3 jours avant la date limite (demain si c'est plus proche) ; rien si c'est trop tard
  const i = affWait(x) && relInfo(x), n = dosLeft(x);
  if (i) return i.a === 'rien' || i.left <= 0 ? null : i.date;
  return x.st === 'done' || n == null || n < 2 ? null : n > 3 ? jourPlus(dosDate(x), -3) : jourPlus(NOW0(), 1);
}
function relAgenda(x) {
  const d = rapJour(x); if (!d) return; const p = v => String(v).padStart(2, '0'), k = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`;
  const t = affWait(x) ? 'Pas de réponse ? Ma relance est prête sur C-Plié' : `C-Plié : courrier à régler avant le ${fmtS(dosDate(x))}`, u = location.origin + location.pathname + '?app';
  if (/android/i.test(navigator.userAgent)) return void window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t)}&dates=${k}T100000/${k}T101500&ctz=Europe/Paris&details=${encodeURIComponent(u)}`, '_blank', 'noopener');
  const f = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//C-Plie//FR', 'BEGIN:VEVENT', `UID:${x.id}-${k}@c-plie`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART:${k}T100000`, `DTEND:${k}T101500`, `SUMMARY:${t}`, `URL:${u}`, 'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const A = document.createElement('a'); A.href = URL.createObjectURL(new Blob([f], { type: 'text/calendar' })); A.download = 'rappel-c-plie.ics'; document.body.appendChild(A); A.click(); A.remove(); setTimeout(() => URL.revokeObjectURL(A.href), 60000);
}
function openNoDoc(x) { // le papier est perdu : on repart de ce que dit la fiche, l'IA demande le reste
  realFree(); S.real = { lang: x.lang || 'fr', dosId: x.id, dosH: x.h || '', pages: [], seen: true, dossier: null, data: {
    organisme: x.org || '', type: x.type || '', titre: x.titre || '', montant: x.montant || null, date_limite: x.dl || (x.due ? dayFR(x.due) : null), urgence: x.urg || null, forme: x.forme, arnaque: !!x.arn, references: (x.refs || []).map(v => ({ nom: 'Référence', valeur: v })), a_verifier: x.pts || [], options: [],
    en_clair: `Je n'ai plus la photo de ton courrier. Je repars de ta fiche, et je te demande ce qui manque, sans rien supposer.` } }; // lu par la personne ET par l'IA
  closeSheet(); return S.premium ? openDossier() : go('reel', 1);
}
let repT = 0; const repSoon = () => { if (S.screen !== 'dossier') return; clearTimeout(repT); const R = S.real; repT = setTimeout(() => repSave(R), 700); }; // lettre modifiée : gardée aussi
document.addEventListener('input', repSoon); document.addEventListener('click', repSoon);
/* Exemples fictifs essayés : une fiche chacun, rangée à part. Jamais comptés dans « Trouvé pour toi », jamais envoyés à l'IA. */
const EX_K = 'cplie-ex';
function exAll() { try { const a = JSON.parse(localStorage.getItem(EX_K) || '[]'); return Array.isArray(a) ? a.filter(x => x && x.id) : []; } catch (e) { return []; } }
const exPut = a => { try { localStorage.setItem(EX_K, JSON.stringify(a)); } catch (e) {} };
const dosGet = id => dosAll().find(x => x.id === id) || exAll().find(x => x.id === id);
const dosUpd = x => x.demo ? exPut(exAll().map(y => y.id === x.id ? x : y)) : dosPut(dosAll().map(y => y.id === x.id ? x : y));
/* Photos gardées, seulement si la personne le veut (réglage 'cplie-garde'), dans la mémoire du téléphone (IndexedDB) */
const docDB = (mode, fn) => new Promise(res => { try { const o = indexedDB.open('cplie-docs', 1); o.onupgradeneeded = () => o.result.createObjectStore('s'); o.onerror = () => res(null); o.onsuccess = () => { try { const t = o.result.transaction('s', mode), q = fn(t.objectStore('s')); t.oncomplete = () => { res(q && q.result !== undefined ? q.result : true); o.result.close(); }; t.onerror = t.onabort = () => { res(null); o.result.close(); }; } catch (e) { res(null); } }; } catch (e) { res(null); } });
const docPref = () => ls.get('cplie-garde'); // '1' oui, '0' non, rien = pas encore demandé
async function docKeep(R) {
  if (!R || R.demo || !R.dosId || !(R.pages || []).length) return false;
  const id = R.dosId, pages = R.pages.map(p => ({ blob: p.blob, quad: p.quad || null })), ok = await docDB('readwrite', st => st.put({ t: Date.now(), pages }, id));
  if (!ok) { toast('Plus assez de place sur ce téléphone : la photo n\'est pas gardée', false); return false; }
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} // demande au téléphone de ne pas faire le ménage tout seul
  const x = dosGet(id); if (!x) { docDel([id]); return false; } x.doc = pages.length; dosUpd(x); return true;
}
const docDel = ids => docDB('readwrite', st => { ids.forEach(i => st.delete(i)); });
async function docPages(x) { // les pages d'un courrier : photo gardée, ou image de l'exemple
  if (x.demo) { try { return [{ blob: await xPhoto(x.demo, x.d0), quad: GEO[x.demo].q }]; } catch (e) { return []; } }
  const v = x.doc ? await docDB('readonly', st => st.get(x.id)) : null; return v && Array.isArray(v.pages) ? v.pages : [];
}
const PHOTO = new Map(); // vignettes des photos gardées : une adresse par courrier, gardée en mémoire
async function photoIn(root) { // remplit les <img data-ph="…"> de l'écran affiché
  for (const im of root.querySelectorAll('img[data-ph]')) { const id = im.dataset.ph, x = dosGet(id); if (!x || im.src) continue;
    if (!PHOTO.has(id)) { const P = await docPages(x); PHOTO.set(id, P.length ? URL.createObjectURL(P[0].blob) : ''); }
    if (PHOTO.get(id)) im.src = PHOTO.get(id); else im.remove(); }
}
async function docSheet(x) {
  const P = await docPages(x); if (!P.length) return toast('Photo introuvable sur ce téléphone', false);
  const U = P.map(p => URL.createObjectURL(p.blob));
  sheet(`<h3>${x.demo ? 'Le courrier d\'exemple' : maj(fo(x, 3))}</h3><p>Touche la page pour zoomer.</p><div class="dv">${U.map((u, i) => `<button class="dv-p" data-dosact="zoom" aria-label="Zoomer sur la page ${i + 1}"><img src="${u}" alt="Page ${i + 1}"></button>`).join('')}</div>${x.demo ? '' : btn('data-dosact="docdel"', '', 'Effacer cette photo', 'ghost')}`);
}
function keepCard(R) { // proposé une seule fois, puis la réponse est retenue (modifiable dans Profil)
  if (!R || R.demo || !R.data || !(R.pages || []).length || !dosGet(R.dosId)) return '';
  const p = docPref(); if (p === '1') return `<p class="note">${I('check', 18, 'currentColor', 2.4)}<span>${fo(R, 1)} gardé sur ton téléphone.</span></p>`; if (p === '0') return '';
  return `<div class="cd"><div class="nw">${ob('dossier', 64)}<div><h2>Garder tes courriers ici ?</h2><p>Tu pourras les revoir sans les rescanner. Les photos restent sur ton téléphone.</p></div></div><div class="b2">${btn('data-dosact="keepno"', '', 'Non merci', 'ghost')}${btn('data-dosact="keepyes"', '', 'Oui, les garder')}</div></div>`;
}
const dosDate = x => { if (!x || !x.due) return null; const [y, m, d] = x.due.split('-').map(Number); return new Date(y, m - 1, d); };
const dosLeft = x => { const d = dosDate(x); return d ? Math.round((d - NOW0()) / 86400000) : null; };
const MOIS_RE = { janv: 0, jan: 0, fevr: 1, fev: 1, feb: 1, mars: 2, mar: 2, avr: 3, apr: 3, mai: 4, may: 4, juin: 5, jun: 5, juil: 6, jul: 6, aout: 7, aug: 7, sept: 8, sep: 8, oct: 9, nov: 10, dec: 11 };
/* « ven. 2 janvier 2027 » → « 2 janv. » ; l'année ne reste que si elle n'est pas évidente (date passée ou lointaine) */
const jourC = t => { const s = String(t || '').trim(), m = /^(?:\p{L}+\.?,?\s+)?(\d{1,2}(?:er)?)(\s+(?:de\s+)?)(\p{L}+\.?)(?:\s+(?:de\s+)?(20\d\d))?$/u.exec(s); if (!m) return s;
  const w = nrm(m[3]), k = moisOf(w) ?? { ene: 0, abr: 3, ago: 7, dic: 11 }[w.slice(0, 3)], f = MOIS_L.findIndex(x => nrm(x) === w); if (k == null && !m[4]) return s; // « dans 45 jours » reste tel quel
  const n = new Date(), e = k == null ? 99 : m[4] ? (+m[4] - n.getFullYear()) * 12 + k - n.getMonth() : 0;
  return m[1] + m[2] + (f >= 0 ? fmtS(new Date(2026, f, 2)).replace(/^\S+\s/, '') : m[3]) + (e >= -1 && e <= 9 ? '' : ' ' + m[4]); };
const moisOf = w => MOIS_RE[w.slice(0, 4)] ?? MOIS_RE[w.slice(0, 3)] ?? null;
function parseDue(s) { // « 18 décembre 2026, délai… », « 18/12/2026 », « 2026-12-18 », « December 18, 2026 » → 'AAAA-MM-JJ'
  const t = String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); let y, m, d, r;
  if ((r = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, m, d] = [+r[1], +r[2] - 1, +r[3]];
  else if ((r = t.match(/(\d{1,2})[\/.](\d{1,2})[\/.](\d{2,4})/))) [d, m, y] = [+r[1], +r[2] - 1, +r[3] < 100 ? 2000 + +r[3] : +r[3]];
  else if ((r = t.match(/(\d{1,2})(?:er|st|nd|rd|th)?\s+([a-z]{3,})\.?\s+(\d{4})/)) && moisOf(r[2]) != null) [d, m, y] = [+r[1], moisOf(r[2]), +r[3]];
  else if ((r = t.match(/([a-z]{3,})\.?\s+(\d{1,2}),?\s+(\d{4})/)) && moisOf(r[1]) != null) [d, m, y] = [+r[2], moisOf(r[1]), +r[3]];
  else return null;
  const D = new Date(y, m, d); if (isNaN(D) || D.getDate() !== d || y < 2000 || y > 2100) return null;
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
/* La date limite, même écrite dans une autre langue : le jour et l'année lus dans le texte, retrouvés parmi les dates clés de l'analyse (toujours en AAAA-MM-JJ) */
const dueOf = d => {
  const t = String((d && d.date_limite) || '').replace(/[٠-٩۰-۹]/g, c => c.charCodeAt(0) % 16), p = parseDue(t); if (p || !t) return p || null;
  const N = (t.split(/[,،]\s/)[0].match(/\d+/g) || []).map(Number), K = (Array.isArray(d.dates_cles) ? d.dates_cles : []).find(x => x && /^\d{4}-\d\d-\d\d$/.test(String(x.date)) && N.includes(+x.date.slice(8)) && (!N.some(n => n > 1999) || N.includes(+x.date.slice(0, 4))));
  return K ? K.date : null;
};
async function dosSave(R) { // crochet appelé par runReal (analyse prête) et nextStep (solution prête)
  try {
    if (!R || !R.data || R.data.courrier === false) return;
    if (R.dossier && R.dossier.rel) return repSave(R); // relance : la fiche garde la réponse d'origine
    const d = R.data, s = R.dossier && R.dossier.sol, str = (v, n) => String(v == null ? '' : v).slice(0, n);
    if (R.demo) { R.demo = demoKind(R); R.dosId = 'ex-' + R.demo; R.dosH = ''; } else if (R.dosH === undefined) R.dosH = (await pagesKey(R.pages) || '').slice(0, 16); // empreinte : reconnaître le même courrier rescanné
    const all = R.demo ? exAll() : dosAll(), arn = d.arnaque === true, u = !R.demo && !arn && d.suite && typeof d.suite === 'object' ? d.suite : null, tgt = u && all.find(x => x.id === String(u.id)), grp = tgt ? affOf(tgt) : [];
    const again = u && u.etat === 'meme_courrier' && (grp.find(x => x.dc && x.dc === d.date_courrier) || (grp.length === 1 && grp[0])); // même courrier, repris en photo : on retrouve sa fiche
    const old = all.find(x => x.id === R.dosId) || (R.dosH && all.find(x => x.h === R.dosH)) || again;
    const { g } = gainOf(d), gs = s && +s.gain_euros > 0 ? Math.round(+s.gain_euros * 100) / 100 : 0;
    const x = Object.assign(old || { ...(R.demo ? { demo: R.demo } : {}), id: R.demo ? R.dosId : 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), at: new Date().toISOString(), st: 'todo' }, {
      h: R.dosH, org: str(d.organisme, 80), type: str(d.type, 60), titre: str(d.titre, 140), montant: str(d.montant, 40), dl: str(d.date_limite, 90),
      due: arn ? null : dueOf(d) || parseDue(s && s.date_limite) || (old && old.due) || null, arn: arn ? 1 : 0,
      gain: gs || g, sens: str((s && s.gain_sens) || (d.gain && d.gain.sens) || '', 12), urg: str(d.urgence, 10), lang: R.lang || 'fr', ...(R.lang && R.lang !== 'fr' ? { cat: catDe(d, R.lang)[0] } : {}), ...(FO[d.forme] ? { forme: d.forme } : {})
    });
    if (R.demo) x.d0 = R.d0;
    const L = v => (Array.isArray(v) ? v : []).filter(Boolean);
    if (Array.isArray(d.references)) x.refs = L(d.references).slice(0, 5).map(y => str(y.valeur, 40));
    if (/^\d{4}-\d{2}-\d{2}$/.test(d.date_courrier || '')) x.dc = d.date_courrier;
    if (L(d.a_verifier).length) x.pts = L(d.a_verifier).slice(0, 6).map(y => str(y, 260)); // ce que la suite de l'affaire doit savoir : points repérés et réponses déjà données
    if (R.dossier && L(R.dossier.qa).length) x.qa = R.dossier.qa.slice(0, 8).map(y => str(y.q, 160) + ' → ' + str(y.a, 160));
    if (!old && tgt && u.etat !== 'meme_courrier') { x.aff = tgt.aff || tgt.id; x.suite = { p: str(u.pourquoi, 200), n: str(u.nouveau, 300), e: str(u.etat, 14) }; } // suite d'une affaire : reconnue toute seule
    if (s) { x.sl = s.message && s.message.corps ? 0 : 1; x.verdict = str(s.verdict, 160); if (x.st === 'todo') x.st = 'ready'; if (!x.plan || !old || s !== R.solSaved) { x.plan = L(s.etapes).slice(0, 5).map(y => ({ t: str(y.titre, 90), q: str(y.quand, 60), k: str(y.type, 12) })); R.solSaved = s; } }
    R.dosId = x.id;
    (R.demo ? exPut : dosPut)([x].concat(all.filter(y => y.id !== x.id)));
    if (old && (repGet(old.id) || {}).paid) { R.paid = true; R.pid = R.pid || repGet(old.id).pid; } // déjà payé : on ne repaie pas en rescannant
    repSave(R); if (docPref() === '1' && (R.pages || []).length && !R.docOk) { R.docOk = 1; docKeep(R); }
    if (['accueil', 'historique', 'calendrier', 'fiche'].includes(S.screen)) rerender();
  } catch (e) {}
}
/* Une AFFAIRE = tous les courriers d'un même problème (x.aff = id du premier). La liste montre une ligne par affaire : son dernier courrier. */
const affKey = x => x.aff || x.id, affDay = x => x.dc || String(x.at || '').slice(0, 10);
const affOf = x => x.demo ? [x] : dosAll().filter(y => affKey(y) === affKey(x)).sort((a, b) => affDay(a).localeCompare(affDay(b)) || (a.at || '').localeCompare(b.at || ''));
const affHead = x => affOf(x).pop() || x;
function dosHeads() {
  const g = {}, t = new Date().toLocaleDateString('sv-SE'); dosAll().forEach(x => (g[affKey(x)] = g[affKey(x)] || []).push(x));
  return Object.values(g).map(L => { const h = affHead(L[0]), due = L.filter(x => x.st !== 'done' && x.due && x.due >= t).map(x => x.due).sort()[0]; // la date la plus proche encore valable de toute l'affaire
    return { ...h, due: due || h.due, gain: Math.max(...L.map(x => +x.gain || 0)), nb: L.length }; });
}
const dayFR = s => { const [y, m, d] = String(s || '').slice(0, 10).split('-').map(Number); return y ? fmtS(new Date(y, m - 1, d)) : ''; };
const affList = () => dosHeads().sort((a, b) => (b.at || '').localeCompare(a.at || '')).slice(0, 12).map(h => { const L = affOf(h); // résumé envoyé à l'IA pour qu'elle reconnaisse une suite
  return { id: affKey(h), org: h.org, type: h.type, titre: h.titre, montant: h.montant, refs: [...new Set(L.flatMap(x => x.refs || []))].join(', '), recu: affDay(h), etat: h.sentAt ? 'réponse envoyée le ' + h.sentAt.slice(0, 10) : { todo: 'pas encore traité', ready: 'réponse prête, pas envoyée', done: 'réglé' }[h.st] }; });
const affHist = R => { const x = R && R.dosId && dosGet(R.dosId); if (!x) return []; // ce qui s'est déjà passé, pour que la solution en tienne compte
  return affOf(x).filter(y => y.id !== x.id && affDay(y) <= affDay(x)).flatMap(y => [`${affDay(y)} : ${fo(y, 5)} de ${y.org}, ${y.type}. ${y.titre}.${y.montant ? ' Montant : ' + y.montant + '.' : ''}`, y.pts && y.pts.length ? `Points repérés alors : ${y.pts.join(' / ').slice(0, 800)}` : '', y.qa && y.qa.length ? `Réponses déjà données par la personne : ${y.qa.join(' / ').slice(0, 800)}` : '', y.verdict ? `Conseil donné alors : ${y.verdict}. ${y.sentAt ? 'La personne a envoyé sa réponse le ' + y.sentAt.slice(0, 10) + '.' : 'On ne sait pas si la réponse a été envoyée.'}` : '']).filter(Boolean).slice(-16); };
const dosOpen = () => dosHeads().filter(x => x.st !== 'done');
const dosRang = x => { if (affWait(x)) { const i = relInfo(x); return i.a !== 'rien' && i.left <= 0 ? 1 : 4; } if (x.st === 'done') return 5; const n = dosLeft(x); return n == null || n < -30 ? 3 : n <= 7 ? 0 : 2; }; // ce qui presse, relance prête, autres dates, sans date, on attend, plié
const dosSort = a => a.map(x => [dosRang(x), x]).sort(([a, p], [b, q]) => a - b || (a === 0 || a === 2 ? p.due.localeCompare(q.due) : 0) || (q.at || '').localeCompare(p.at || '')).map(p => p[1]);
const dosSoon = () => S.reminders ? dosSort(dosOpen().filter(x => { const n = dosLeft(x); return n != null && n <= 7; })) : [];
const dosTotal = () => Math.round(dosHeads().reduce((a, x) => a + (+x.gain > 0 ? +x.gain : 0), 0) * 100) / 100;
const dosOrg = x => esc(String(x.org || '').replace(/\s*\([^)]*\)?\s*/g, ' ').replace(/\s+,/g, ',').trim() || 'Courrier');
const affWait = x => x.st === 'done' && !!x.sentAt && !x.fin; // réponse partie : on attend la leur
/* ---------- Un courrier en une ligne : qui écrit, de quoi il s'agit, où ça en est ---------- */
/* Un titre trop long : on garde le sujet (ce qui est avant « : »), sinon on s'arrête à un mot plein. Jamais au milieu de « 2 janvier » ou de « 34,90 € ». Une négation reste entière ou part toute entière (« n'est pas payée » coupé après « pas » dirait autre chose), et un titre qui tient n'est jamais touché */
const FIN_MOT = /(?:[\s,;:(–—-]+(?:l[ea]s?|d[eu]s?|à|au|aux|et|ou|en|une?|pour|par|sur|avec|chez|que?|qui|t[ao]n?|tes|s[ao]n?|ses|leurs?|ces?|cet|cette|n°|mais(?:\s+pas)?|avant|après|dans|sans|sous|entre|contre|déjà|si|car|a|ont|est|sont|[cs]['’]est|(?:n['’](?:est|a|ont)|ne\s+(?:sont|peut|peux|peuvent|doit|dois|doivent))\s+(?:pas|plus|jamais)|(?:ne\s+|n['’])\S+)?|\s+[ldnscj]['’])$/i;
const net = (t, n) => { t = nbsp(String(t || '').trim()); const u = t.replace(/\s*(?:…|\.\.\.)$/, ''); let c = u.length < t.length; t = u; if (t.length > n) { c = true; const s = t.split(/\s:\s/)[0]; if (s.length > 8 && s.length <= n) t = s; else { t = t.slice(0, n + 1); const i = t.lastIndexOf(' '); t = t.slice(0, i > 3 ? i : n); } } for (let i = 0; c && i < 5 && FIN_MOT.test(t); i++) t = t.replace(FIN_MOT, ''); return t || 'Courrier'; };
// Nom court d'un organisme : celui que tout le monde emploie, jamais une moitié de nom
const ORG_N = [[/allocations? familiales|\bcaf\b/i, 'CAF'], [/traitement automatis[ée] des infractions|\bantai\b/i, 'ANTAI'], [/titres s[ée]curis[ée]s|\bants\b/i, 'ANTS'], [/direction g[ée]n[ée]rale des finances|\bdgfip\b|service des imp[ôo]ts/i, 'Impôts'], [/assurance maladie|\bcpam\b|\bameli\b/i, 'Assurance Maladie'], [/france travail|p[ôo]le emploi/i, 'France Travail'], [/\burssaf\b/i, 'URSSAF'], [/mutualit[ée] sociale agricole|\bmsa\b/i, 'MSA']];
const orgCourt = (o, max = 30) => { const k = ORG_N.find(n => n[0].test(o)), sg = String(o || '').length > 30 && /\(([A-Z][A-Z.&-]{1,8})\)/.exec(o); if (k || sg) return k ? k[1] : sg[1]; let t = String(o || '').replace(/\s*\([^)]*\)?\s*/g, ' ').split(/\s*[,·–—]\s*/)[0].trim(); if (t.length > 26) t = t.replace(/^(?:le|la|les|l')\s*/i, ''); if (t.length > 26) { const i = t.slice(10).search(/\s(?:d[eu]s?|du|d')[\s']?/i); if (i >= 0) t = t.slice(0, i + 10); } t = net(t, max); return t[0].toUpperCase() + t.slice(1); };
/* Le petit mot juste devant un organisme : « à la CAF », « de l'ANTAI », « du Cabinet Varenne », « de Lumio Télécom ». p : « à » ou « de » */
const ORG_ART = [[/^(?:antai|ants|urssaf|assurance|agence|office|académie|université|école|étude|hôpital|association|administration|inspection)(?!\p{L})/iu, "l'", "l'"], [/^(?:caf|msa|cpam|mairie|préfecture|sous-préfecture|caisse|banque|société|mutuelle|direction|région|métropole|régie|trésorerie|police|gendarmerie|ville|commune|clinique|commission|cour|maison)(?!\p{L})/iu, 'la ', 'la '], [/^impôts(?!\p{L})/iu, 'aux ', 'des '], [/^(?:cabinet|centre|service|tribunal|département|conseil|syndicat|trésor|greffe|groupe|ministère|rectorat|crous|commissariat|collège|lycée|fonds|pôle)(?!\p{L})/iu, 'au ', 'du ']];
const orgAvec = (o, p) => { const n = orgCourt(o, 40), a = ORG_ART.find(k => k[0].test(n)), m = a && a[p === 'à' ? 1 : 2]; return (m ? (/^l/.test(m) ? p + ' ' : '') + m : p === 'de' && /^[aeiouyhâàéèêëîïôöûü]/i.test(n) ? "d'" : p + ' ') + n; };
function etatOf(x) { // [couleur, phrase courte]
  if (affWait(x)) { const i = relInfo(x); return i.a === 'rien' ? ['g', 'Rien à faire'] : i.left <= 0 ? ['a', i.a === 'recours' ? 'La suite est à préparer' : 'Relance prête'] : ['g', `${i.n ? 'Relance partie' : 'Envoyée'} le ${fmtS(i.from)}`]; }
  if (x.st === 'done') return ['m', x.arn ? 'Arnaque évitée' : 'C\'est plié'];
  if (x.arn && x.st === 'todo') return ['r', 'Arnaque : ne paie pas'];
  const n = dosLeft(x), d = dosDate(x), c = n == null ? 'g' : n <= 7 ? 'r' : n <= 30 ? 'a' : 'g';
  const q = n == null ? '' : n < 0 ? 'Date dépassée' : n === 0 ? 'À faire aujourd\'hui' : n === 1 ? 'À faire demain' : n <= 7 ? `Plus que ${n}\u00a0jours` : `Avant le ${fmtS(d)}`;
  return x.st === 'ready' ? (c === 'r' ? [c, q] : ['v', x.sl ? 'Solution prête' : 'Prêt à envoyer']) : [c, q || 'À regarder'];
}
const E_C = { v: 'e-v', a: 'e-a', r: 'e-r', m: 'e-m', g: 'e-g' }; // violet prêt, orange bientôt, rouge urgent, vert plié, gris rien ne presse
const catX = x => x.cat || catOf([x.org, x.type, x.titre].join(' '))[0];
const gainMini = sens => sens === 'recupere' || sens === 'recevoir' ? 'à récupérer' : 'en moins'; // les deux seuls mots du gain, partout pareils
const gainTxt = (g, sens) => +g > 0 ? `<b>${fmtE(+g < 100 ? Math.round(+g * 100) / 100 : Math.round(+g))}</b><small>${gainMini(sens)}</small>` : '';
// o : { date } case du jour à la place de l'objet (1 = date limite, sinon la date donnée) ; { gli } glisser vers la droite = plié ; { q } cherchable ; { nu } sans l'état (le titre du groupe le dit déjà)
function ligne(x, o = {}) {
  const e = etatOf(x), d = o.date && (o.date === 1 ? dosDate(x) : o.date), t = d && /^Avant le/.test(e[1]) ? `Dans ${dosLeft(x)} jours` : e[1], q = o.q ? [x.titre, x.org, x.type, CATS.find(c => c[0] === catX(x))[1]].join(' ') : '';
  return `<div class="fr ${o.gli ? 'gli' : ''}" data-k="${esc(x.id)}" ${q ? `data-q="${esc(q.toLowerCase())}"` : ''}>${o.gli ? `<div class="bg">${I('check', 22, 'currentColor', 2.6)}C'est plié</div>` : ''}<button class="fg" data-dos="${esc(x.id)}">
    ${d ? `<span class="li-d ${e[0] === 'r' ? 'r' : ''}"><small>${MOIS[d.getMonth()].replace('.', '')}</small><b>${d.getDate()}</b></span>` : `<span class="li-i">${ob(catX(x), 48)}</span>`}
    <span class="li-t"><b dir="auto">${esc(orgCourt(x.org, 21))}</b><small dir="auto">${esc(net(x.titre || x.type || 'Courrier', 60))}</small>${o.nu ? '' : `<em class="${E_C[e[0]]}">${e[0] === 'm' ? I('check', 15, 'currentColor', 2.6) : ''}${t}${x.nb > 1 ? ` · ${x.nb} courriers` : ''}</em>`}</span>
    <span class="li-g">${gainTxt(x.gain, x.sens)}</span></button></div>`;
}
const lignes = (L, o) => `<div class="lis">${L.map(x => ligne(x, o)).join('')}</div>`;

/* ---------- Exemples fictifs : la lettre seule (demo/carte-….webp, brand/objets/scenes.py) et l'objet de son thème, celui du résultat ---------- */
const EX_TXT = { saisie: ['Menace de saisie', '1 248 €', 'à contester', 'saisie'], recouv: ['Dette internet', '69 €', 'à ne pas payer', 'recouv'], amende: ['Amende radar', '45 €', 'au lieu de 180 €', 'voiture'], caf: ['Dette Caf', '487 €', 'à contester', 'aides'], impots: ['Avis d\'impôt', '214 €', 'à récupérer', 'impots'] };
function exCarte(k, gd) {
  const T = EX_TXT[k], x = dosGet('ex-' + k), e = x && x.st !== 'todo' ? etatOf(x) : null;
  return `<button class="xc" data-open="${k}"><span class="xc-i"><img class="xc-l" src="demo/carte-${k}.webp?v=__DEMOV__" alt="" width="800" height="640" decoding="async"><span class="xc-o">${ob(T[3], gd ? 136 : 88)}</span></span><b>${T[0]}</b><small>${e ? `<em class="${E_C[e[0]]}">${e[1]}</em>` : `<b>${nbsp(T[1])}</b> ${nbsp(T[2])}`}</small></button>`;
}
const exemples = (cls = '') => `<div class="car ${cls}">${Object.keys(EX_TXT).map(k => exCarte(k, cls === 'gd')).join('')}</div>`;

/* Compteur « trouvé pour toi » : monte depuis la dernière valeur vue */
function dosRoll(root) {
  const el = root.querySelector('[data-dosroll]'); if (!el) return;
  const to = +el.dataset.dosroll; let fr = +ls.get('cplie-gvu') || 0; ls.set('cplie-gvu', String(to));
  if (fr >= to || RM()) return;
  const f = v => fmtE(Math.round(v)), t0 = performance.now() + 250, dur = 1300; el.textContent = f(fr);
  const st = t => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (t - t0) / dur)); el.textContent = p < 1 ? f(fr + (to - fr) * (1 - Math.pow(1 - p, 4))) : fmtE(to); if (p < 1) requestAnimationFrame(st); };
  requestAnimationFrame(st);
}
/* La somme de la jauge : elle monte de zéro à chaque arrivée sur l'écran */
function monte(root) {
  const el = root.querySelector('[data-monte]'); if (!el || RM()) return;
  const to = +el.dataset.monte, t0 = performance.now() + 200, f = v => fmtE(Math.round(v)); el.textContent = f(0);
  const st = t => { if (!el.isConnected) return; const p = Math.max(0, Math.min(1, (t - t0) / 1250)); el.textContent = f(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(st); };
  requestAnimationFrame(st);
}
/* Rappels : ce qui presse, en une fenêtre */
function dosBellSheet() {
  const L = dosSoon(), W = S.reminders ? relDue() : [], n = L.length + W.length;
  if (!n) return sheet(`${shOb('cloche')}<h3>${S.reminders ? 'Rien d\'urgent' : 'Tes rappels sont coupés'}</h3><p>${S.reminders ? 'Aucune date dans les 7 prochains jours. Je te préviens ici dès qu\'une date approche.' : 'Active « Me prévenir » dans ton profil : je te montre ici ce qui presse.'}</p>${btn('data-act="close"', '', 'D\'accord', 'ghost')}`);
  sheet(`${shOb('cloche')}<h3>${!L.length ? (W.length === 1 ? 'Une relance est prête' : W.length + ' relances sont prêtes') : n === 1 ? 'Une date approche' : n + ' choses à faire'}</h3>${lignes(L.concat(W))}
    <p class="small">Rappel affiché dans l'appli. Pas encore de notification sur le téléphone.</p>`);
}
