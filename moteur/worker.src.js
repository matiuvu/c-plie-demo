/*
 * C-Plié IA : moteur d'analyse (Cloudflare Worker, offre gratuite).
 * NE PAS ÉDITER moteur/worker.js : il est généré par prototype/build.py depuis moteur/worker.src.js et prototype/src/prompts.js.
 * Le site public (GitHub Pages) envoie les pages du courrier ici (ou, pour les questions et la solution, l'analyse et les réponses) ; ce Worker les transmet à Claude
 * avec la clé API, qui reste cachée dans Cloudflare (variable secrète ANTHROPIC_API_KEY).
 * Aucune page n'est enregistrée : tout est oublié après la réponse.
 * Code en un seul fichier, sans dépendance, pour pouvoir le coller depuis un téléphone.
 */
const APP = 'https://app.c-plie.workers.dev'; // le site servi par Cloudflare (moteur/site.js)
const ORIGINS = [APP, 'https://matiuvu.github.io', 'http://localhost:8765'];
const MAX_PAGES = 20, MAX_BYTES = 24e6, PER_IP_PER_HOUR = 80;
const LANGS = { fr: 'français', ar: 'arabe', en: 'anglais', es: 'espagnol', pt: 'portugais', tr: 'turc', ro: 'roumain', uk: 'ukrainien', ru: 'russe', zh: 'chinois simplifié', fa: 'dari', ps: 'pachto' };
const hits = new Map(); // limite simple par adresse IP (au mieux : remise à zéro quand Cloudflare recycle le Worker)

/* ---------- Paiement Stripe (formulaire intégré dans l'appli, Stripe vendeur officiel : Managed Payments) ----------
   Clés rangées dans Cloudflare : STRIPE_SK (secrète) et STRIPE_PK (publique). Rien n'est stocké ici :
   on demande toujours à Stripe si un paiement ou un abonnement est réel, donc impossible de tricher depuis le téléphone. */
const SITE_GH = 'https://matiuvu.github.io/c-plie-demo/';
const siteOf = req => (req.headers.get('Origin') === APP ? APP + '/' : SITE_GH); // retour après paiement : là d'où on vient
let PRICES = null; // { u: price_…, m: price_… } trouvés une fois chez Stripe (1,99 € ponctuel, 4,99 €/mois)
async function stripe(env, path, form) {
  const r = await fetch('https://api.stripe.com/v1/' + path, {
    method: form ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + env.STRIPE_SK, ...(form ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}) },
    body: form ? new URLSearchParams(form).toString() : undefined
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error('stripe'), { status: r.status, detail: j.error && (j.error.code || j.error.type), msg: j.error && j.error.message });
  return j;
}
async function prices(env) {
  if (PRICES) return PRICES;
  const l = await stripe(env, 'prices?active=true&limit=100');
  const f = (amt, rec) => (l.data || []).find(p => p.currency === 'eur' && p.unit_amount === amt && !!p.recurring === rec && (!rec || p.recurring.interval === 'month'));
  const u = f(199, false), m = f(499, true);
  if (!u || !m) throw Object.assign(new Error('prices'), { status: 500, detail: 'prices_missing' });
  return (PRICES = { u: u.id, m: m.id });
}
async function pay(path, req, env, out) {
  if (!env.STRIPE_SK || !env.STRIPE_PK) return out({ code: 'no_stripe_key' }, 500);
  let b = {}; try { b = await req.json(); } catch (e) {}
  try {
    if (path === '/pay') { // ouvre un paiement : renvoie le secret du formulaire intégré
      const how = b.how === 'm' ? 'm' : 'u', P = await prices(env);
      const f = {
        ui_mode: 'embedded_page', mode: how === 'm' ? 'subscription' : 'payment',
        'line_items[0][price]': P[how], 'line_items[0][quantity]': '1',
        'managed_payments[enabled]': 'true', locale: 'fr'
      };
      if (b.v === 'e') { // paiement 1 toucher (Express Checkout + carte), Stripe classique : C-Plié vendeur officiel
        f['managed_payments[enabled]'] = 'false'; f.ui_mode = 'elements'; f['allowed_payment_method_types[0]'] = 'card'; f['allowed_payment_method_types[1]'] = 'link';
        f.return_url = siteOf(req) + '?sid={CHECKOUT_SESSION_ID}'; // carte = Google Pay + Apple Pay ; pas de Klarna / Amazon Pay
      } else if (b.page === 1) { // page Stripe (Google Pay / Apple Pay) puis retour automatique dans l'appli
        f.ui_mode = 'hosted_page'; f.success_url = siteOf(req) + '?sid={CHECKOUT_SESSION_ID}'; f.cancel_url = siteOf(req);
      } else { f.redirect_on_completion = 'if_required'; f.return_url = siteOf(req) + '?sid={CHECKOUT_SESSION_ID}'; }
      if (typeof b.ref === 'string' && /^[\w-]{1,100}$/.test(b.ref)) f.client_reference_id = b.ref;
      if (typeof b.email === 'string' && b.email.length < 200 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email)) f.customer_email = b.email;
      const s = await stripe(env, 'checkout/sessions', f);
      return out(b.page === 1 ? { url: s.url, id: s.id } : { clientSecret: s.client_secret, id: s.id, pk: env.STRIPE_PK });
    }
    if (path === '/pay/pk') return out({ pk: env.STRIPE_PK }); // clé publique (préparation de Google Pay / Apple Pay)
    if (path === '/pay/wallet') { // Google Pay / Apple Pay ouvert par le bouton de l'appli : on encaisse avec la carte du portefeuille
      const how = b.how === 'm' ? 'm' : 'u';
      if (typeof b.pm !== 'string' || !/^pm_\w+$/.test(b.pm)) return out({ code: 'bad_request' }, 400);
      const email = typeof b.email === 'string' && b.email.length < 200 && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email) ? b.email : null;
      const ref = typeof b.ref === 'string' && /^[\w-]{1,100}$/.test(b.ref) ? b.ref : '';
      if (how === 'u') {
        const pi = await stripe(env, 'payment_intents', { amount: '199', currency: 'eur', payment_method: b.pm, confirm: 'true', 'automatic_payment_methods[enabled]': 'true', 'automatic_payment_methods[allow_redirects]': 'never', description: 'C-Plié · solution d\'un courrier', ...(email ? { receipt_email: email } : {}), 'metadata[how]': 'u', 'metadata[ref]': ref });
        return out(pi.status === 'succeeded' ? { paid: true, how, id: pi.id } : pi.status === 'requires_action' ? { action: pi.client_secret, id: pi.id } : { paid: false, code: pi.status });
      }
      const P = await prices(env);
      const cus = await stripe(env, 'customers', { ...(email ? { email } : {}), 'metadata[ref]': ref });
      const pm = await stripe(env, 'payment_methods/' + b.pm + '/attach', { customer: cus.id });
      const sub = await stripe(env, 'subscriptions', { customer: cus.id, 'items[0][price]': P.m, default_payment_method: pm.id, payment_behavior: 'allow_incomplete', 'expand[0]': 'latest_invoice.confirmation_secret', 'metadata[ref]': ref });
      if (sub.status === 'active' || sub.status === 'trialing') return out({ paid: true, how, id: sub.id, customer: cus.id });
      const cs = sub.latest_invoice && sub.latest_invoice.confirmation_secret && sub.latest_invoice.confirmation_secret.client_secret;
      return out(cs && sub.status === 'incomplete' ? { action: cs, id: sub.id, pm: pm.id } : { paid: false, code: sub.status });
    }
    if (path === '/pay/check') { // le paiement est-il vraiment passé ? (demandé à Stripe)
      if (typeof b.sid === 'string' && /^pi_\w+$/.test(b.sid)) { const pi = await stripe(env, 'payment_intents/' + b.sid); return out({ paid: pi.status === 'succeeded', how: 'u', customer: null, test: !pi.livemode }); }
      if (typeof b.sid === 'string' && /^sub_\w+$/.test(b.sid)) { const sb = await stripe(env, 'subscriptions/' + b.sid); const ok = sb.status === 'active' || sb.status === 'trialing'; return out({ paid: ok, how: 'm', customer: ok ? sb.customer : null, test: !sb.livemode }); }
      if (typeof b.sid !== 'string' || !/^cs_[\w]+$/.test(b.sid)) return out({ code: 'bad_request' }, 400);
      const s = await stripe(env, 'checkout/sessions/' + b.sid);
      const paid = s.status === 'complete' && (s.payment_status === 'paid' || s.payment_status === 'no_payment_required');
      return out({ paid, how: s.mode === 'subscription' ? 'm' : 'u', customer: paid ? s.customer || null : null, test: !s.livemode });
    }
    if (path === '/pay/premium') { // l'abonnement est-il toujours actif ?
      if (typeof b.customer !== 'string' || !/^cus_\w+$/.test(b.customer)) return out({ code: 'bad_request' }, 400);
      const l = await stripe(env, 'subscriptions?status=all&limit=10&customer=' + b.customer);
      return out({ active: (l.data || []).some(x => x.status === 'active' || x.status === 'trialing' || x.status === 'past_due') });
    }
    if (path === '/pay/portal') { // gérer ou résilier l'abonnement (page Stripe)
      if (typeof b.customer !== 'string' || !/^cus_\w+$/.test(b.customer)) return out({ code: 'bad_request' }, 400);
      const s = await stripe(env, 'billing_portal/sessions', { customer: b.customer, return_url: siteOf(req), locale: 'fr' });
      return out({ url: s.url });
    }
    if (path === '/pay/domain') { // une fois : déclare le site Cloudflare à Stripe (Google Pay, Link)
      const d = await stripe(env, 'payment_method_domains', { domain_name: new URL(APP).host });
      return out({ domain: d.domain_name, google_pay: d.google_pay && d.google_pay.status, enabled: d.enabled });
    }
    return out({ code: 'not_found' }, 404);
  } catch (e) { return out({ code: 'stripe', detail: e.detail || null, msg: e.msg || null }, e.status === 404 ? 404 : 502); }
}
/*PROMPTS*/
export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const out = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method === 'GET') return out({ ok: true, moteur: 'C-Plié IA' });
    if (req.method !== 'POST') return out({ code: 'method' }, 405);
    if (!ORIGINS.includes(origin)) return out({ code: 'origin' }, 403);
    const path = new URL(req.url).pathname;
    if (path.startsWith('/pay')) return pay(path, req, env, out);
    if (!env.ANTHROPIC_API_KEY) return out({ code: 'no_key' }, 500);

    const ip = req.headers.get('CF-Connecting-IP') || '?', now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 3600e3);
    if (h.length >= PER_IP_PER_HOUR) return out({ code: 'rate_limited' }, 429);
    hits.set(ip, h.concat(now));

    if (+(req.headers.get('Content-Length') || 0) > MAX_BYTES) return out({ code: 'too_big' }, 413);
    let body; try { body = await req.json(); } catch (e) { return out({ code: 'bad_request' }, 400); }
    const lang = LANGS[body.lang] || LANGS.fr;
    let content;
    if (body.step) { // étape suivante : une question de plus, ou la solution (texte seul)
      const st = body.step, qa = Array.isArray(st.qa) ? st.qa.slice(0, 12) : [];
      if (!st.data || typeof st.data !== 'object' || JSON.stringify(st.data).length > 60000 || qa.some(x => !x || typeof x.q !== 'string' || typeof x.a !== 'string' || x.q.length > 600 || x.a.length > 600)) return out({ code: 'bad_request' }, 400);
      content = [{ type: 'text', text: stepPrompt({ data: st.data, dossier: { qa } }, lang) }];
    } else {
      const pages = Array.isArray(body.images) ? body.images.slice(0, MAX_PAGES) : [];
      if (!pages.length || pages.some(p => !/^image\/(jpeg|png|webp|gif)$/.test(p.type) || typeof p.data !== 'string')) return out({ code: 'image_rejected' }, 400);
      content = [...pages.map(p => ({ type: 'image', source: { type: 'base64', media_type: p.type, data: p.data } })), { type: 'text', text: realPrompt(lang, pages.length) }];
    }

    const live = !!body.stream && !body.step; // analyse en direct : le texte est renvoyé au fil de l'eau
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify({
        model: 'claude-opus-5-5', max_tokens: 16000,
        output_config: { effort: 'medium' },
        ...(live ? { stream: true } : { fallbacks: 'default' }), // sans direct : si le modèle refuse par prudence, l'API réessaie sur un autre modèle (en direct, l'appli redemande sans direct)
        messages: [{ role: 'user', content }]
      })
    });
    if (live && r.ok && r.body) {
      const enc = new TextEncoder(), dec = new TextDecoder(); let buf = '';
      const ts = new TransformStream({
        transform(chunk, ctl) {
          buf += dec.decode(chunk, { stream: true }); let i;
          while ((i = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
            if (!line.startsWith('data:')) continue;
            let ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { continue; }
            if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') ctl.enqueue(enc.encode(ev.delta.text));
            else if ((ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason === 'refusal') || ev.type === 'error') ctl.enqueue(enc.encode('\u0000' + (ev.type === 'error' ? 'api' : 'refused')));
          }
        }
      });
      return new Response(r.body.pipeThrough(ts), { headers: { ...cors, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache' } });
    }
    const res = await r.json().catch(() => ({}));
    if (!r.ok) return out({ code: r.status === 429 ? 'rate_limited' : r.status === 400 ? 'image_rejected' : 'api', detail: res.error && res.error.type }, r.status === 429 ? 429 : 502);
    if (res.stop_reason === 'refusal') return out({ code: 'refused' }, 422);
    const text = (res.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    try { return out({ data: JSON.parse(text.slice(a, b + 1)), usage: res.usage && { in: res.usage.input_tokens, out: res.usage.output_tokens } }); }
    catch (e) { return out({ code: 'invalid_json' }, 502); }
  }
};
