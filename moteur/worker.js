/*
 * C-Plié IA : moteur d'analyse (Cloudflare Worker, offre gratuite).
 * Le site public (GitHub Pages) envoie les pages du courrier ici ; ce Worker les transmet à Claude
 * avec la clé API, qui reste cachée dans Cloudflare (variable secrète ANTHROPIC_API_KEY).
 * Aucune page n'est enregistrée : tout est oublié après la réponse.
 * Code en un seul fichier, sans dépendance, pour pouvoir le coller depuis un téléphone.
 */
const ORIGINS = ['https://matiuvu.github.io', 'http://localhost:8765'];
const MAX_PAGES = 20, MAX_BYTES = 24e6, PER_IP_PER_HOUR = 30;
const LANGS = { fr: 'français', ar: 'arabe', en: 'anglais', es: 'espagnol', pt: 'portugais', tr: 'turc', ro: 'roumain', uk: 'ukrainien', ru: 'russe', zh: 'chinois simplifié', fa: 'dari', ps: 'pachto' };
const hits = new Map(); // limite simple par adresse IP (au mieux : remise à zéro quand Cloudflare recycle le Worker)

const prompt = (lang, n) => `Tu es l'assistant de l'appli C-Plié. ${n > 1 ? `Les ${n} images jointes sont les pages d'un même courrier (administratif, facture, banque, assurance, employeur…), dans l'ordre : page 1 = première image. Lis-les toutes avant de répondre.` : 'L\'image jointe est la photo d\'un courrier (administratif, facture, banque, assurance, employeur…).'}
La personne n'aime pas la paperasse, ne connaît pas le vocabulaire administratif et peut parler un français approximatif.
Date du jour : ${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })}.

Réponds UNIQUEMENT avec un objet JSON, sans texte autour. Tous les textes sont en ${lang}, avec des mots simples et des phrases courtes (tutoiement si la langue le permet). Les montants, dates et références restent écrits comme sur le courrier.
{
 "courrier": true,                     // false si les images ne sont pas un courrier : alors remplis seulement "en_clair" pour le dire
 "organisme": "qui écrit",
 "type": "type de courrier, 2 à 5 mots",
 "titre": "le message principal en moins de 8 mots, ex. : La Caf te réclame 487 €",
 "en_clair": "ce qu'on te demande ou t'annonce, 2 ou 3 phrases",
 "sens": "payer" | "recevoir" | "info",
 "montant": "le montant principal tel qu'écrit, ou null",
 "date_limite": "la date limite telle qu'écrite, ou null",
 "urgence": "haute" | "moyenne" | "basse",
 "risque": "ce qui arrive si on ne fait rien, seulement si le courrier le dit ou si c'est une règle générale certaine, sinon null",
 "options": [{"titre": "action courte", "quand": "quand c'est adapté, 1 phrase"}],   // 2 à 4 options réalistes
 "a_verifier": ["point anormal ou douteux : erreur de calcul, frais suspects, mention manquante…"],   // [] si rien
 "references": [{"nom": "N° de dossier", "valeur": "…"}],
 "confiance": "haute" | "moyenne" | "basse",
 "confiance_note": "si une photo est floue, coupée, s'il semble manquer une page, ou si une info est incertaine ; sinon null"
}
Règles : n'invente jamais un chiffre, une date ou un article de loi. Si tu mentionnes une loi, précise qu'il faut la vérifier sur service-public.fr. C'est de l'information générale, pas un conseil juridique. Pour un cas grave (huissier, tribunal, expulsion), propose de contacter un point-justice (3039, gratuit).`;

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = { 'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
    const out = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' } });
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method === 'GET') return out({ ok: true, moteur: 'C-Plié IA' });
    if (req.method !== 'POST') return out({ code: 'method' }, 405);
    if (!ORIGINS.includes(origin)) return out({ code: 'origin' }, 403);
    if (!env.ANTHROPIC_API_KEY) return out({ code: 'no_key' }, 500);

    const ip = req.headers.get('CF-Connecting-IP') || '?', now = Date.now(), h = (hits.get(ip) || []).filter(t => now - t < 3600e3);
    if (h.length >= PER_IP_PER_HOUR) return out({ code: 'rate_limited' }, 429);
    hits.set(ip, h.concat(now));

    if (+(req.headers.get('Content-Length') || 0) > MAX_BYTES) return out({ code: 'too_big' }, 413);
    let body; try { body = await req.json(); } catch (e) { return out({ code: 'bad_request' }, 400); }
    const pages = Array.isArray(body.images) ? body.images.slice(0, MAX_PAGES) : [];
    if (!pages.length || pages.some(p => !/^image\/(jpeg|png|webp|gif)$/.test(p.type) || typeof p.data !== 'string')) return out({ code: 'image_rejected' }, 400);
    const lang = LANGS[body.lang] || LANGS.fr;

    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2026-10-21', 'anthropic-beta': 'server-side-fallback-2026-07-01' },
      body: JSON.stringify({
        model: 'claude-opus-5-5', max_tokens: 16000,
        output_config: { effort: 'medium' },
        fallbacks: 'default', // si le modèle refuse par prudence, l'API réessaie sur un autre modèle
        messages: [{ role: 'user', content: [...pages.map(p => ({ type: 'image', source: { type: 'base64', media_type: p.type, data: p.data } })), { type: 'text', text: prompt(lang, pages.length) }] }]
      })
    });
    const res = await r.json().catch(() => ({}));
    if (!r.ok) return out({ code: r.status === 429 ? 'rate_limited' : r.status === 400 ? 'image_rejected' : 'api', detail: res.error && res.error.type }, r.status === 429 ? 429 : 502);
    if (res.stop_reason === 'refusal') return out({ code: 'refused' }, 422);
    const text = (res.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    const a = text.indexOf('{'), b = text.lastIndexOf('}');
    try { return out({ data: JSON.parse(text.slice(a, b + 1)), usage: res.usage && { in: res.usage.input_tokens, out: res.usage.output_tokens } }); }
    catch (e) { return out({ code: 'invalid_json' }, 502); }
  }
};
