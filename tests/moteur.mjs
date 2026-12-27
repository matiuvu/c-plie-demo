/* Le moteur (moteur/worker.js), essayé sans Cloudflare, sans Google, sans Stripe et sans IA : tout est imité ici, rien ne sort, rien n'est dépensé.
     node tests/moteur.mjs        (Node 22 ou plus récent)
   Vérifie : la connexion Google, « un compte avant l'analyse », ce qui est payé, le budget du jour, et ce que l'IA reçoit selon courrier / e-mail / SMS / arnaque. */
import { DatabaseSync } from 'node:sqlite'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cplie-')), copie = path.join(tmp, 'moteur.mjs'); fs.copyFileSync(new URL('../moteur/worker.js', import.meta.url), copie);
const { default: W, Stats } = await import(pathToFileURL(copie).href); fs.rmSync(tmp, { recursive: true });

/* ---------- Ce qu'il y a autour du moteur, imité ---------- */
const carnets = {}, carnet = n => { if (carnets[n]) return carnets[n]; const db = new DatabaseSync(':memory:'); return carnets[n] = new Stats({ storage: { sql: { exec(q, ...a) { const r = db.prepare(q).all(...a); return { toArray: () => r, one: () => r[0], [Symbol.iterator]: () => r[Symbol.iterator]() }; } } } }); };
let panne = false; const STATS = { idFromName: n => n, get: n => ({ fetch: async (u, o) => { if (panne) throw new Error('carnet en panne'); return carnet(n).fetch(new Request(u, o)); } }) };
const env = { STATS, GOOGLE_ID: 'moi.apps', ADMIN_EMAIL: 'Chef@exemple.example', STATS_KEY: 'vieille-cle', ANTHROPIC_API_KEY: 'fausse-cle', STRIPE_SK: 'faux', STRIPE_PK: 'faux' };
const cle = () => crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
const A = await cle(), B = await cle(), jwk = { ...(await crypto.subtle.exportKey('jwk', A.publicKey)), kid: 'k1' }, ia = []; 
/* Un faux Stripe : ce qu'on lui demande de créer est noté dans « caisse », et quelques clients existent déjà */
const caisse = [], ilYa = j => (Date.now() / 1000 | 0) - j * 86400, liste = (...data) => ({ data }), anPay = (j, x = {}) => ({ status: 'succeeded', created: ilYa(j), metadata: { how: 'y' }, latest_charge: { refunded: false }, ...x });
const PAIES = { cus_an: liste(anPay(20)), cus_rendu: liste(anPay(20, { latest_charge: { refunded: true } })), cus_vieux: liste(anPay(400)), cus_autre: liste(anPay(20, { metadata: { how: 'u' } })), cus_rate: liste(anPay(20, { status: 'requires_payment_method' })) }, ABOS = { cus_mois: liste({ status: 'active' }), cus_stop: liste({ status: 'canceled' }) };
const DEJA = { 'payment_intents/pi_paye': { status: 'succeeded', amount_received: 199 }, 'payment_intents/pi_an': { ...anPay(1), amount_received: 3999, customer: 'cus_an', id: 'pi_an' }, 'checkout/sessions/cs_an': { id: 'cs_an', mode: 'payment', status: 'complete', payment_status: 'paid', metadata: { how: 'y' }, customer: 'cus_an', created: ilYa(0) }, 'checkout/sessions/cs_un': { id: 'cs_un', mode: 'payment', status: 'complete', payment_status: 'paid', metadata: { how: 'u' }, customer: null } };
function faux(u, o) {
  const p = u.pathname.replace('/v1/', ''), c = u.searchParams.get('customer');
  if (o.method === 'POST') { const f = Object.fromEntries(new URLSearchParams(o.body)); caisse.push([p, f]); return [{ customers: { id: 'cus_neuf' }, payment_intents: { id: 'pi_neuf', status: 'succeeded', created: ilYa(0), livemode: false }, 'checkout/sessions': { id: 'cs_neuf', client_secret: 'secret' } }[p] || {}, 200]; }
  if (p === 'prices') return [liste({ id: 'price_u', currency: 'eur', unit_amount: 199 }, { id: 'price_m', currency: 'eur', unit_amount: 499, recurring: { interval: 'month' } }), 200];
  if (p === 'payment_intents') return [PAIES[c] || liste(), 200]; if (p === 'subscriptions') return [ABOS[c] || liste(), 200];
  return DEJA[p] ? [DEJA[p], 200] : [{ error: { type: 'x' } }, 404];
}
let lent = 0, sature = false, usage = { input_tokens: 1000, output_tokens: 100 };
globalThis.fetch = async (u, o = {}) => {
  const h = new URL(u).hostname, J = (x, s = 200) => new Response(JSON.stringify(x), { status: s });
  if (h === 'www.googleapis.com') return J({ keys: [jwk] });
  if (h === 'api.stripe.com') { const [x, s] = faux(new URL(u), o); return J(x, s); }
  if (h === 'api.anthropic.com') { const b = JSON.parse(o.body), t = b.messages[0].content.filter(x => x.type === 'text').map(x => x.text).join('\n'); ia.push({ t, model: b.model, stream: !!b.stream, speed: b.speed }); if (b.speed && sature) return J({ error: { type: 'rate_limit_error' } }, 429); if (lent && b.stream && !/"extraits"/.test(t)) await new Promise(r => setTimeout(r, lent)); const r = '{"ok":true}';
    return b.stream ? new Response(['message_start', 'content_block_delta', 'message_delta'].map((type, i) => 'data: ' + JSON.stringify([{ type, message: { usage } }, { type, delta: { type: 'text_delta', text: r } }, { type, delta: { stop_reason: 'end_turn' }, usage }][i]) + '\n\n').join('')) : J({ content: [{ type: 'text', text: r }], usage, stop_reason: 'end_turn' }); }
  throw new Error('sortie interdite pendant un essai : ' + h);
};
const u = x => Buffer.from(x).toString('base64url'), now = Date.now() / 1000 | 0; let ip = 0;
const jeton = async (c, k = A, h = {}) => { const s = u(JSON.stringify({ alg: 'RS256', kid: 'k1', ...h })) + '.' + u(JSON.stringify({ iss: 'https://accounts.google.com', aud: 'moi.apps', sub: '1', email: 'chef@exemple.example', email_verified: true, given_name: 'Zoé', iat: now, exp: now + 3600, ...c })); return s + '.' + u(new Uint8Array(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', k.privateKey, Buffer.from(s)))); };
const appel = async (p, b, e = env) => { const w = [], r = await W.fetch(new Request('https://x' + p, { method: 'POST', headers: { Origin: 'https://app.c-plie.workers.dev', 'CF-Connecting-IP': '10.0.0.' + (++ip % 250) }, body: JSON.stringify(b) }), e, { waitUntil: x => w.push(x) }), t = await r.text(); await Promise.all(w); let j = t; try { j = JSON.parse(t); } catch (x) {} return [r.status, j]; };
let ko = 0, bon = 0; const ok = (n, v) => { if (v) bon++; else { ko++; console.log('  !! ' + n); } };
const entre = async c => appel('/auth', { a: 'google', cred: c });

/* ---------- La connexion Google ---------- */
ok('signature truquée refusée', (await entre(await jeton({}, B)))[0] === 401);
ok('jeton d\'une autre appli refusé', (await entre(await jeton({ aud: 'autre' })))[0] === 401);
ok('jeton périmé refusé', (await entre(await jeton({ exp: now - 100 })))[0] === 401);
ok('e-mail non vérifié refusé', (await entre(await jeton({ email_verified: false })))[0] === 401);
ok('faux émetteur refusé', (await entre(await jeton({ iss: 'x' })))[0] === 401);
ok('« alg none » refusé', (await entre(await jeton({}, A, { alg: 'none' })))[0] === 401);
ok('n\'importe quoi refusé', (await entre('a.b.c'))[0] === 401);
ok('ancien lien du tableau : marche avant l\'administrateur', (await appel('/stats', { k: 'vieille-cle', a: 'get', days: 7 }))[0] === 200);
const [, v] = await entre(await jeton({ sub: '2', email: 'client@exemple.example' }));
ok('client connecté, pas administrateur', v.t && !v.admin); ok('client refusé au tableau', (await appel('/stats', { t: v.t, a: 'get' }))[0] === 403);
const [, m] = await entre(await jeton({})); ok('administrateur reconnu', m.t && m.admin === true);
ok('l\'administrateur voit le tableau', (await appel('/stats', { t: m.t, a: 'get', days: 7 }))[1].day); ok('l\'ancien lien est coupé', (await appel('/stats', { k: 'vieille-cle', a: 'get' }))[0] === 401);
ok('faux jeton refusé', (await appel('/stats', { t: 'f'.repeat(64), a: 'get' }))[0] === 401); ok('actions internes interdites', (await appel('/auth', { a: 'in', t: 'x', sub: '1' }))[0] === 400 && (await appel('/stats', { t: m.t, a: 'me' }))[0] === 400);
await appel('/auth', { a: 'link', t: v.t, cus: 'cus_abc' }); ok('Premium retrouvé', (await entre(await jeton({ sub: '2', email: 'client@exemple.example' })))[1].cus === 'cus_abc');

/* ---------- Un compte avant l'analyse ---------- */
const img = [{ type: 'image/jpeg', data: 'aaaa' }], lire = (x = {}, e) => appel('/', { images: img, lang: 'fr', ...x }, e), recopie = (x = {}, e) => appel('/lignes', { images: ['aaaa'], ...x }, e), rien = async (nom, f, s, c) => { const n = ia.length, [st, j] = await f(); ok(`${nom} : ${st} ${j.code}`, st === s && j.code === c && ia.length === n); };
await rien('analyse sans compte', () => lire(), 401, 'compte'); await rien('analyse avec un faux jeton', () => lire({ t: 'f'.repeat(64) }), 401, 'compte'); await rien('analyse avec un jeton bizarre', () => lire({ t: { a: 1 } }), 401, 'compte'); await rien('recopie sans compte', () => recopie(), 401, 'compte');
ok('analyse avec un compte', (await lire({ t: v.t }))[1].data.ok === true); ok('recopie avec un compte', (await recopie({ t: v.t }))[0] === 200);
panne = true; await rien('comptes en panne, analyse', () => lire({ t: v.t }), 503, 'api'); await rien('comptes en panne, recopie', () => recopie({ t: v.t }), 503, 'api'); panne = false;
ok('COMPTE = non : ouvert à tous', (await lire({}, { ...env, COMPTE: 'non' }))[0] === 200); ok('sans identifiant Google : ouvert à tous', (await lire({}, { ...env, GOOGLE_ID: '' }))[0] === 200);

/* ---------- Ce qui est payé ---------- */
const suite = (d, pay = { pid: 'pi_paye' }) => appel('/', { lang: 'fr', pay, step: { data: d, qa: [{ q: 'Quand ?', a: 'En juin' }] } });
await rien('solution sans paiement', () => suite({ titre: 'x' }, {}), 402, 'unpaid'); await rien('solution avec un faux paiement', () => suite({ titre: 'x' }, { pid: 'pi_faux' }), 402, 'unpaid'); await rien('un compte ne remplace pas le paiement', () => suite({ titre: 'x' }, { t: v.t }), 402, 'unpaid');
ok('solution payée, même sans compte', (await suite({ titre: 'x' }))[0] === 200); ok('solution pour l\'administrateur', (await suite({ titre: 'x' }, { t: m.t }))[0] === 200);

/* ---------- L'année : payée une seule fois, jamais renouvelée ---------- */
{ const an = async x => { caisse.length = 0; return [...await appel('/pay', { v: 'e', ...x }), caisse[0]]; };
  const [, pk] = await appel('/pay/pk', {}); ok('ce qui se vend est annoncé', pk.an === 3999 && pk.n === 10 && pk.pk === 'faux');
  const [s1, r1, y] = await an({ how: 'y', prix: 3999, email: 'client@exemple.example' }), f = y[1];
  ok('année : un paiement unique de 39,99 €', s1 === 200 && r1.clientSecret === 'secret' && y[0] === 'checkout/sessions' && f.mode === 'payment' && f['line_items[0][price_data][unit_amount]'] === '3999' && f['line_items[0][price_data][currency]'] === 'eur' && !f['line_items[0][price]'] && !Object.keys(f).some(k => /recurring|subscription/.test(k)));
  ok('année : rattachée à un client, reconnaissable', f.customer_creation === 'always' && f['payment_intent_data[metadata][how]'] === 'y' && f['metadata[how]'] === 'y' && f['managed_payments[enabled]'] === 'false');
  for (const [how, prix] of [['y', 2999], ['m', 699], ['u', 299], ['y', 0]]) { const [s, j, c] = await an({ how, prix }); ok(`prix affiché différent (${how} ${prix}) : rien n'est demandé`, s === 409 && j.code === 'prix' && !c); const w = await appel('/pay/wallet', { how, prix, pm: 'pm_x' }); ok(`et Google Pay non plus (${how} ${prix})`, w[0] === 409 && !caisse.length); }
  for (const [how, id, mode] of [['u', 'price_u', 'payment'], ['m', 'price_m', 'subscription']]) { const [s, , c] = await an({ how }); ok(`ancienne appli, sans le prix (${how})`, s === 200 && c[1]['line_items[0][price]'] === id && c[1].mode === mode); }
  caisse.length = 0; const [, g] = await appel('/pay/wallet', { how: 'y', prix: 3999, pm: 'pm_x', email: 'client@exemple.example' }), p = (caisse.find(c => c[0] === 'payment_intents') || [])[1] || {};
  ok('année par Google Pay', g.paid && g.how === 'y' && g.customer === 'cus_neuf' && p.amount === '3999' && p.customer === 'cus_neuf' && p['metadata[how]'] === 'y' && !caisse.some(c => /subscriptions/.test(c[0])) && Math.abs(g.fin - Date.now() - 366 * 864e5) < 5000);
  caisse.length = 0; const [, g1] = await appel('/pay/wallet', { how: 'u', prix: 199, pm: 'pm_x' }); ok('un courrier par Google Pay : comme avant', g1.paid && g1.how === 'u' && !g1.fin && caisse.length === 1 && caisse[0][1].amount === '199' && !caisse[0][1].customer);
  const [, c1] = await appel('/pay/check', { sid: 'cs_an' }), [, c2] = await appel('/pay/check', { sid: 'cs_un' }), [, c3] = await appel('/pay/check', { sid: 'pi_an' });
  ok('retour de paiement : l\'année est reconnue', c1.paid && c1.how === 'y' && c1.customer === 'cus_an' && c1.fin > Date.now() && c2.paid && c2.how === 'u' && !c2.fin && c3.how === 'y' && c3.customer === 'cus_an');
  for (const [cus, actif, fin] of [['cus_an', true, true], ['cus_mois', true, false], ['cus_rendu', false, false], ['cus_vieux', false, false], ['cus_autre', false, false], ['cus_rate', false, false], ['cus_stop', false, false], ['cus_inconnu', false, false]]) { const [, j] = await appel('/pay/premium', { customer: cus }); ok(`Premium de ${cus} : ${JSON.stringify(j)}`, j.active === actif && (j.fin > Date.now()) === fin); }
  ok('l\'année ouvre les solutions', (await suite({ titre: 'x' }, { cus: 'cus_an', id: 'd-an-1' }))[0] === 200);
  for (const cus of ['cus_rendu', 'cus_vieux', 'cus_autre', 'cus_stop']) await rien(`${cus} : pas de solution`, () => suite({ titre: 'x' }, { cus, id: 'd-1' }), 402, 'unpaid');
  await rien('le paiement de l\'année ne sert pas de courrier payé', () => suite({ titre: 'x' }, { pid: 'pi_an' }), 402, 'unpaid'); }

/* ---------- Premium : 10 courriers par mois, autant de questions qu'il faut ---------- */
{ const mois = (id, x = {}) => suite({ titre: 'x' }, { cus: 'cus_mois', id, ...x }), L = []; for (let i = 1; i <= 10; i++) { L.push((await mois('d-mois-' + i))[0]); L.push((await mois('d-mois-' + i))[0]); }
  ok('10 courriers, plusieurs questions chacun', L.length === 20 && L.every(s => s === 200));
  { const n = ia.length, [s, j] = await mois('d-mois-11'); ok('le 11e attend le mois prochain, sans dépense', s === 429 && j.code === 'quota' && j.n === 10 && ia.length === n); }
  ok('un courrier déjà commencé continue', (await mois('d-mois-3'))[0] === 200); ok('un courrier payé à part passe quand même', (await mois('d-mois-11', { pid: 'pi_paye' }))[0] === 200);
  const vrai = Date.now; Date.now = () => vrai() + 32 * 864e5; ok('le mois suivant, ça repart', (await mois('d-mois-11'))[0] === 200); Date.now = vrai;
  const vieux = (d, cus = 'cus_an') => suite(d, { cus }); for (let i = 0; i < 9; i++) await vieux({ titre: 'courrier ' + i }); const [a] = await vieux({ titre: 'courrier 0' }), [b, j] = await vieux({ titre: 'un de trop' }); ok('ancienne appli, sans numéro : le même courrier ne compte qu\'une fois', a === 200 && b === 429 && j.code === 'quota'); }

/* ---------- Ce que l'IA reçoit : courrier papier, e-mail, SMS, arnaque ---------- */
const dit = async f => { const n = ia.length; await f(); return ia.slice(n).map(x => x.t); };
for (const [src, mot] of [['capture', 'capture d\'écran'], ['photo', 'photo prise'], ['pdf', 'fichier PDF'], ['texte', 'texte copié']]) for (const x of [{}, { stream: true, v: 2 }]) { const L = await dit(() => lire({ t: v.t, src, ...x })); const t = L.find(y => y.includes('"forme"')) || ''; ok(`${src}${x.v ? ' (rapide)' : ''} : l'indice est donné`, t.includes('arrivé dans l\'appli par') && t.includes(mot) && /"forme": "courrier" \| "email" \| "sms"/.test(t) && t.includes('"arnaque": true | false') && L.length === (x.v ? 2 : 1)); }
for (const src of ['__proto__', 'constructor', 'autre chose', 12, null, { a: 1 }]) { const [t] = await dit(() => lire({ t: v.t, src })); ok(`indice inconnu (${JSON.stringify(src)}) : ignoré`, t && !t.includes('arrivé dans l\'appli') && !t.includes('undefined') && !t.includes('[object')); }
const [ps] = await dit(() => suite({ forme: 'sms', titre: 'x' })), [pe] = await dit(() => suite({ forme: 'email', titre: 'x' })), [pc] = await dit(() => suite({ forme: 'courrier', titre: 'x' })), [pv] = await dit(() => suite({ titre: 'x' })), [pa] = await dit(() => suite({ forme: 'sms', arnaque: true, titre: 'x' })), [pp] = await dit(() => suite({ forme: '__proto__', arnaque: 'oui', titre: 'x' }));
ok('SMS : règles du SMS', /analysé un SMS/.test(ps) && /Reçu par SMS/.test(ps) && !/Reçu par E-MAIL|COURRIER PAPIER|ARNAQUE PROBABLE/.test(ps)); ok('e-mail : règles de l\'e-mail', /analysé un e-mail/.test(pe) && /Reçu par E-MAIL/.test(pe) && !/Reçu par SMS|ARNAQUE PROBABLE/.test(pe)); ok('courrier : règles du courrier', /Reçu par COURRIER PAPIER/.test(pc) && !/Reçu par (?:SMS|E-MAIL)|ARNAQUE PROBABLE/.test(pc));
ok('ancienne analyse, sans forme : comme avant', /analysé le courrier/.test(pv) && !/Reçu par|ARNAQUE PROBABLE|undefined/.test(pv)); ok('arnaque : jamais de réponse à l\'expéditeur', /ARNAQUE PROBABLE/.test(pa) && /SA BANQUE/.test(pa) && !/Reçu par SMS/.test(pa)); ok('valeurs bizarres : ignorées', !/ARNAQUE PROBABLE|Reçu par|undefined|\[object/.test(pp));
ok('aucun modèle inattendu', ia.every(x => typeof x.model === 'string' && x.model.startsWith('claude-')));

/* ---------- La recopie au fil de l'eau, la vitesse rapide ---------- */
for (const l of [0, 60]) { lent = l; const [, x] = await lire({ t: v.t, stream: true, v: 2, m: 1 }); const b = [...String(x).matchAll(/\u0001([^\u0002]*)\u0002/g)].map(k => k[1]).join(''), a = String(x).replace(/\u0001[^\u0002]*\u0002/g, ''); ok(`recopie entière au fil de l'eau (${l ? 'elle arrive la première' : 'ensemble'})`, a === '{"ok":true}' && b === '{"ok":true}'); } lent = 0;
{ const [, x] = await lire({ t: v.t, stream: true, v: 2 }); ok('ancienne appli : un seul morceau', String(x).split('\u0001').length === 2); }
const vit = async (e, f = () => lire({ t: v.t, stream: true, v: 2, m: 1 }, e)) => { const n = ia.length, [st] = await f(); return [st, ia.slice(n).map(x => x.speed || '-').join(' ')]; };
ok('vitesse normale par défaut', (await vit(env))[1] === '- -'); ok('RAPIDE = oui : les deux lectures', (await vit({ ...env, RAPIDE: 'oui' }))[1] === 'fast fast');
sature = true; { const [st, s] = await vit({ ...env, RAPIDE: 'oui' }); ok('vitesse rapide saturée : vitesse normale', st === 200 && s.split(' ').sort().join(' ') === '- - fast fast'); } sature = false;

/* ---------- Le tableau et le budget du jour ---------- */
ok('inscription comptée', (await appel('/hit', { e: ['porte', 'compte', 'inventé'], s: 'tiktok' }))[1].ok === true); await appel('/hit', { e: ['veutf', 'veuta'] }); const [, tb] = await appel('/stats', { t: m.t, a: 'get', days: 7 }); ok('et visible dans le tableau', JSON.stringify(tb).includes('"porte"') && JSON.stringify(tb).includes('"compte"') && !JSON.stringify(tb).includes('inventé')); ok('l\'année payée et « Préviens-moi » aussi', tb.now.direct.test_y >= 2 && tb.now.direct.veutf === 1 && tb.now.direct.veuta === 1);
await appel('/stats', { t: m.t, a: 'cap', v: 1 }); usage = { input_tokens: 4e5, output_tokens: 100 }; await lire({ t: v.t }); // un appel à plus de 1 $, le budget réglé juste avant
await rien('budget du jour atteint : l\'analyse gratuite attend demain', () => lire({ t: v.t }), 503, 'busy'); ok('mais ce qui est payé continue', (await suite({ titre: 'x' }))[0] === 200);
await appel('/auth', { a: 'out', t: m.t }); ok('déconnexion', (await appel('/stats', { t: m.t, a: 'get' }))[0] === 401); await appel('/auth', { a: 'del', t: v.t }); await rien('compte supprimé : plus d\'analyse', () => lire({ t: v.t }), 401, 'compte');
console.log(`${bon} contrôles bons, ${ko} défaut(s)`); process.exitCode = ko ? 1 : 0;
