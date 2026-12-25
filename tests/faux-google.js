/* Un faux Google et un faux serveur, pour essayer l'inscription sans sortir d'ici et sans rien dépenser.
     const vu = await faux(page, { auth, ia, panne, lent })   → vu.auth, vu.ia, vu.hit (statistiques), vu.google : ce qui a été demandé
   panne : Google ne répond pas (vu.panne = false pour le rétablir) ; auth(b), ia(b) : renvoient [réponse, statut] pour changer la réponse. */
const H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const BOUTON = `window.google={accounts:{id:{initialize(c){window.__cb=c.callback},renderButton(b,q){b.insertAdjacentHTML('beforeend','<button class="faux-g" style="width:'+q.width+'px;height:44px;border-radius:22px;border:1px solid #dadce0;background:#fff;color:#3c4043;font:500 14px Arial;display:block;margin:0 auto">Continuer avec Google</button>');b.querySelector('.faux-g').onclick=()=>window.__cb({credential:'faux.jeton.google'})}}}}`;
module.exports = async function (p, o = {}) {
  const vu = { auth: [], ia: [], hit: [], google: 0, panne: !!o.panne };
  await p.route('https://accounts.google.com/**', r => { vu.google++; return vu.panne ? r.abort() : r.fulfill({ status: 200, contentType: 'text/javascript', body: BOUTON }); });
  await p.route('https://c-plie.c-plie.workers.dev/**', async r => {
    const q = r.request(), u = new URL(q.url()).pathname; if (q.method() === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
    const J = (x, s = 200) => r.fulfill({ status: s, headers: { ...H, 'content-type': 'application/json' }, body: JSON.stringify(x) }).catch(() => {}), b = JSON.parse(q.postData() || '{}'), dors = ms => new Promise(z => setTimeout(z, ms));
    if (u === '/hit') { vu.hit.push(...(b.e || []).map(e => e + ' ' + b.s)); return r.fulfill({ status: 204, headers: H }); }
    if (u === '/auth') { vu.auth.push(b.a); if (o.lentAuth) await dors(o.lentAuth); const z = o.auth && o.auth(b); return z ? J(...z) : J({ email: 'ines.moreau@arvel.example', name: 'Inès', cus: null, ...(b.a === 'google' ? { t: 'a'.repeat(64) } : {}) }); }
    if (u === '/' && q.method() === 'POST') { vu.ia.push({ t: b.t, n: (b.images || []).length, src: b.src, step: b.step, data: b.step ? b.step.data : b.data }); await dors(o.lent || 300); const z = o.ia && o.ia(b, vu.ia.length); return z ? J(...z) : J({ code: 'api' }, 502); }
    return J({}, 503);
  });
  return vu;
};
