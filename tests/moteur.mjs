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
const A = await cle(), B = await cle(), jwk = { ...(await crypto.subtle.exportKey('jwk', A.publicKey)), kid: 'k1' }, ia = []; let lent = 0, sature = false, usage = { input_tokens: 1000, output_tokens: 100 };
globalThis.fetch = async (u, o = {}) => {
  const h = new URL(u).hostname, J = (x, s = 200) => new Response(JSON.stringify(x), { status: s });
  if (h === 'www.googleapis.com') return J({ keys: [jwk] });
  if (h === 'api.stripe.com') return String(u).endsWith('/pi_paye') ? J({ status: 'succeeded', amount_received: 199 }) : J({ error: { type: 'x' } }, 404);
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
ok('inscription comptée', (await appel('/hit', { e: ['porte', 'compte', 'inventé'], s: 'tiktok' }))[1].ok === true); const [, tb] = await appel('/stats', { t: m.t, a: 'get', days: 7 }); ok('et visible dans le tableau', JSON.stringify(tb).includes('"porte"') && JSON.stringify(tb).includes('"compte"') && !JSON.stringify(tb).includes('inventé'));
await appel('/stats', { t: m.t, a: 'cap', v: 1 }); usage = { input_tokens: 4e5, output_tokens: 100 }; await lire({ t: v.t }); // un appel à plus de 1 $, le budget réglé juste avant
await rien('budget du jour atteint : l\'analyse gratuite attend demain', () => lire({ t: v.t }), 503, 'busy'); ok('mais ce qui est payé continue', (await suite({ titre: 'x' }))[0] === 200);
await appel('/auth', { a: 'out', t: m.t }); ok('déconnexion', (await appel('/stats', { t: m.t, a: 'get' }))[0] === 401); await appel('/auth', { a: 'del', t: v.t }); await rien('compte supprimé : plus d\'analyse', () => lire({ t: v.t }), 401, 'compte');
console.log(`${bon} contrôles bons, ${ko} défaut(s)`); process.exitCode = ko ? 1 : 0;
