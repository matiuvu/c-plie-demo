// Worker « app » : sert le site (copie de GitHub Pages) avec les en-têtes que GitHub Pages ne permet pas :
// - Permissions-Policy payment : Google Pay dans le paiement intégré Stripe (Chrome Android) ;
// - pas de cache sur la page : chaque mise à jour se voit tout de suite.
// Déploiement : script Cloudflare « app » → https://app.c-plie.workers.dev
const ORIGIN = 'https://matiuvu.github.io/c-plie-demo';
export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Méthode non permise', { status: 405 });
    const r = await fetch(ORIGIN + (u.pathname === '/' ? '/index.html' : u.pathname), { cf: { cacheTtl: 0 } });
    const h = new Headers(r.headers);
    h.set('Permissions-Policy', 'payment=(self "https://js.stripe.com" "https://checkout.stripe.com")');
    h.set('X-Content-Type-Options', 'nosniff');
    h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    if ((h.get('Content-Type') || '').includes('text/html')) h.set('Cache-Control', 'no-cache');
    ['x-github-request-id', 'x-fastly-request-id', 'x-served-by', 'x-cache', 'x-cache-hits', 'x-timer', 'via', 'expires'].forEach(k => h.delete(k));
    return new Response(r.body, { status: r.status, headers: h });
  }
};
