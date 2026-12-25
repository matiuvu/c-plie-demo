// Worker « app » : sert le site (copie de GitHub Pages) avec les en-têtes que GitHub Pages ne permet pas :
// - Permissions-Policy payment : Google Pay dans le paiement intégré Stripe (Chrome Android) ;
// - pas de cache sur la page : chaque mise à jour se voit tout de suite.
// Déploiement : script Cloudflare « app » → https://app.c-plie.workers.dev
const ORIGIN = 'https://matiuvu.github.io/c-plie-demo';
export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Méthode non permise', { status: 405 });
    // Liens suivis (influenceurs, pubs) : /v/lea → l'appli, qui note d'où vient la visite
    const v = u.pathname.match(/^\/v\/([a-z0-9][a-z0-9-]{0,29})\/?$/i);
    if (v) return new Response(null, { status: 302, headers: { Location: '/?s=' + v[1].toLowerCase(), 'Cache-Control': 'no-store' } });
    const page = { '/': '/index.html', '/tableau': '/tableau.html', '/confidentialite': '/confidentialite.html', '/conditions': '/conditions.html' }[u.pathname] || u.pathname;
    const q = new Headers(); ['range', 'if-none-match', 'if-modified-since'].forEach(k => { const x = req.headers.get(k); if (x) q.set(k, x); });
    // gardé chez Cloudflare, près de la personne : un an si le nom porte l'empreinte du contenu, une heure pour les images (?v=) et les polices ; jamais une erreur
    const fixe = /\/assets\/(app|langues)\.[0-9a-f]{8}\.(css|js)$/.test(page), ver = (u.searchParams.get('v') || '').match(/^\w{1,20}$/), doux = ver || /\/assets\/(fonts\/|syne-800)/.test(page);
    const ttl = fixe ? 31536000 : doux ? 3600 : 0;
    const r = await fetch(ORIGIN + page + (ver ? '?v=' + ver[0] : ''), { headers: q, cf: ttl ? { cacheEverything: true, cacheTtlByStatus: { '200-299': ttl, '300-599': 0 } } : { cacheTtl: 0 } });
    const h = new Headers(r.headers);
    h.set('Permissions-Policy', 'payment=(self "https://js.stripe.com" "https://checkout.stripe.com")');
    h.set('X-Content-Type-Options', 'nosniff');
    h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    // la page : toujours vérifiée ; les fichiers dont le nom porte l'empreinte du contenu : gardés un an ; les images (?v=) : une semaine
    if ((h.get('Content-Type') || '').includes('text/html') || /\/(sw\.js|manifest\.webmanifest)$/.test(page)) h.set('Cache-Control', 'no-cache');
    else if (r.ok && fixe) h.set('Cache-Control', 'public, max-age=31536000, immutable');
    else if (r.ok && doux) h.set('Cache-Control', 'public, max-age=604800');
    ['x-github-request-id', 'x-fastly-request-id', 'x-served-by', 'x-cache', 'x-cache-hits', 'x-timer', 'via', 'expires'].forEach(k => h.delete(k));
    return new Response([204, 304].includes(r.status) ? null : r.body, { status: r.status, headers: h });
  }
};
