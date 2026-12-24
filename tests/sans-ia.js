/* Verrou des essais : aucun test ne peut appeler la vraie IA (chaque appel coûte de l'argent au fondateur).
   À charger avant tout script Playwright :  export NODE_OPTIONS="-r /chemin/vers/tests/sans-ia.js"
   Les appels à l'IA sont coupés et signalés. Un script peut toujours répondre à sa place avec page.route() (voir tests/rejoue.js). */
let pw; try { pw = require('playwright'); } catch (e) { /* pas un test de navigateur */ }
if (pw && !pw.chromium.sansIA) {
  const launch = pw.chromium.launch.bind(pw.chromium); pw.chromium.sansIA = true;
  pw.chromium.launch = async (...a) => {
    const b = await launch(...a), nc = b.newContext.bind(b);
    b.newContext = async (...x) => {
      const c = await nc(...x);
      await c.route(u => u.hostname === 'c-plie.c-plie.workers.dev', r => {
        const q = r.request(), ia = q.method() === 'POST' && ['/', '/lignes'].includes(new URL(q.url()).pathname);
        if (!ia) return r.fallback(); console.log('!! appel à l\'IA coupé : ' + q.url()); return r.abort();
      });
      return c;
    };
    b.newPage = async (...x) => (await b.newContext(...x)).newPage();
    return b;
  };
}
