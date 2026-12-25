/* ---------- Plusieurs courriers d'un coup (grand public) ----------
   Chaque fichier = un courrier (des photos peuvent être regroupées en un seul), analysés un par un, puis liste des résultats → V.reel. */
const LOT_MAX = 10;
S.lot = []; S.lotOn = false; S.lotMsg = '';
const lotPdf = f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
const lotImg = f => /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|heif|gif)$/i.test(f.name);
const lotName = n => /^(screenshot|capture)/i.test(n) ? 'Capture d\'écran' : String(n || '').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[_-]+/g, ' ').trim() || 'Courrier';
let LOT_ID = 0;
function lotAdd(files) {
  closeSheet();
  const ok = files.filter(f => lotPdf(f) || lotImg(f));
  if (ok.length < files.length) toast('Je ne lis que les photos et les PDF', false);
  let cut = 0;
  for (const f of ok) {
    if (S.lot.length >= LOT_MAX) { cut++; continue; }
    S.lot.push({ id: ++LOT_ID, files: [f], name: lotName(f.name), pdf: lotPdf(f), st: 'wait', fresh: true, thumb: lotPdf(f) ? null : URL.createObjectURL(f) });
  }
  if (cut) toast(`${LOT_MAX} courriers maximum à la fois : ${cut} fichier${cut > 1 ? 's' : ''} mis de côté`, false);
  if (S.screen !== 'lot') go('lot', 1); else rerender();
}
const LOT_ERR = { busy: 'Limite du jour atteinte : réessaie demain', rate_limited: 'Limite atteinte : réessaie plus tard', network: 'Pas de connexion', image_rejected: 'Fichier illisible', cancelled: 'Arrêté' };
const lotUrg = { haute: ['e-r', 'Urgent'], moyenne: ['e-a', 'À traiter'], basse: ['e-g', 'Pas urgent'] };
const lotDate = s => jourC(String(s || '').split(/[,(;]/)[0].replace(/^avant (?:le )?/i, ''));
function lotRow(it) {
  const d = it.R && it.R.data, ico = `<span class="li-i ${it.thumb ? 'im' : ''}">${it.thumb ? `<img src="${it.thumb}" alt="">` : I(it.pdf ? 'file-text' : 'image', 26, 'currentColor', 1.6)}</span>`;
  const T = (a, b, c = '') => `<span class="li-t"><b dir="auto">${a}</b><small dir="auto">${b}</small>${c}</span>`;
  if (it.st === 'ok' && d) {
    const u = lotUrg[d.urgence], dl = lotDate(d.date_limite), { g, G } = gainOf(d);
    return `<div class="fr"><button class="fg" data-act="lotopen" data-i="${it.id}">${ico}${d.courrier === false ? T('Pas un courrier administratif', esc(it.name)) : `${T(esc(orgCourt(d.organisme || it.name)), esc(nbsp(net(d.titre || it.name, 60))), `<em class="${d.arnaque ? 'e-r' : u ? u[0] : 'e-g'}">${d.arnaque ? 'Arnaque : ne paie pas' : dl ? `Avant le ${esc(dl)}` : u ? u[1] : ''}</em>`)}<span class="li-g">${gainTxt(g, G.sens)}</span>`}</button></div>`;
  }
  const sub = it.st === 'wait' ? (it.files.length > 1 ? `${it.files.length} images` : it.pdf ? 'PDF' : 'Image') : it.st === 'prep' ? 'Je prépare les pages…' : it.st === 'run' ? 'Je lis et je vérifie…' : esc(LOT_ERR[it.err] || 'Je n\'ai pas pu le lire');
  const side = it.st === 'wait' && !S.lotOn ? `<span class="lot-a">${it.files.length > 1 ? `<button class="lk" data-act="lotsplit" data-i="${it.id}">Séparer</button>` : ''}<button class="ib" data-act="lotdel" data-i="${it.id}" aria-label="Retirer ${esc(it.name)}">${I('x', 22, 'currentColor', 1.8)}</button></span>` : it.st === 'run' || it.st === 'prep' ? '<span class="spin"></span>' : '';
  return `<div class="fr"><div class="fg">${ico}${T(esc(it.name), it.st === 'err' ? `<em class="e-r">${sub}</em>` : sub)}${side}</div></div>`;
}
V.lot = () => {
  const L = S.lot, n = L.length, ok = L.filter(x => x.st === 'ok'), todo = L.filter(x => x.st === 'wait' || x.st === 'err').length, allDone = n && !todo && !S.lotOn;
  const real = ok.filter(x => x.R.data && x.R.data.courrier !== false), gain = real.reduce((a, x) => a + gainOf(x.R.data).g, 0), urg = real.filter(x => x.R.data.urgence === 'haute' && !x.R.data.arnaque).length, imgs = L.filter(x => x.st === 'wait' && !x.pdf && x.files.length === 1).length;
  const pick = (cls, label, icon) => `<label class="btn ${cls}">${I(icon, 20, 'currentColor', 2)}${label}<input type="file" accept="image/*,application/pdf,.pdf" multiple data-lot hidden></label>`;
  const order = allDone ? L.slice().sort((a, b) => { const r = x => (x.R && x.R.data && { haute: 0, moyenne: 1, basse: 2 }[x.R.data.urgence]) ?? 3; return r(a) - r(b); }) : L;
  const [t, p] = !n ? ['', ''] : S.lotOn ? [`Courrier ${Math.min(n, ok.length + L.filter(x => x.st === 'err').length + 1)} sur ${n}`, 'Tu peux quitter cet écran : je continue.'] : allDone ? [`${ok.length} courrier${ok.length > 1 ? 's' : ''} analysé${ok.length > 1 ? 's' : ''}`, 'Le plus urgent en premier.'] : [`${n} courrier${n > 1 ? 's' : ''} à analyser`, 'Chaque fichier est un courrier.'];
  return `
<section class="screen lot">
  ${hdr('Plusieurs courriers')}
  <div class="scroll pad">${n ? `
    <h1 class="hl">${t}</h1><p class="hl-s">${p}</p>
    ${S.lotOn ? `<div class="ds-prog in"><i style="--p:${(ok.length + .4) / n}"></i></div>` : ''}
    ${allDone && gain && !urg ? kvs([['À gagner', fmtE(gain), '', 'ok']]) : allDone && (urg || gain) ? `<div class="fa">${urg ? `<div class="no"><b>${urg}</b><small>urgent${urg > 1 ? 's' : ''}</small></div>` : ''}${gain ? `<div class="ok"><b>${fmtE(gain)}</b><small>à gagner</small></div>` : ''}</div>` : ''}
    ${S.lotMsg ? `<p class="note">${I('info', 20, 'currentColor', 1.8)}<span>${esc(S.lotMsg)}</span></p>` : ''}
    <div class="lis">${order.map(lotRow).join('')}</div>
    ${imgs > 1 && !S.lotOn && !allDone ? `<p class="note">${I('layers', 20, 'currentColor', 1.8)}<span>Ces ${imgs} images sont un seul courrier ? <button class="lk" data-act="lotgroup">Les regrouper</button></span></p>` : ''}`
    : vide('pile', 'Tous tes courriers d\'un coup', `Photos ou PDF, ${LOT_MAX} au plus. Je les lis un par un.`)}</div>
  <div class="dock">${!n ? pick('', 'Choisir mes courriers', 'file-up') : S.lotOn ? `<button class="btn" disabled><span class="spin"></span>Analyse en cours</button>` : todo ? `<button class="btn" data-act="lotrun">Analyser ${todo > 1 ? `les ${todo} courriers` : 'le courrier'}</button>${n < LOT_MAX ? pick('ghost', 'En ajouter', 'plus') : ''}` : n < LOT_MAX ? pick('ghost', 'En ajouter', 'plus') : ''}</div>
</section>`;
};
const lotUpd = () => { if (S.screen === 'lot') rerender(); };
async function lotRun() {
  if (S.lotOn) return;
  const todo = S.lot.filter(x => x.st === 'wait' || x.st === 'err'); if (!todo.length) return;
  S.lotOn = true; S.lotMsg = ''; todo.forEach(x => { x.st = 'wait'; x.err = null; }); lotUpd();
  const lang = phoneLang();
  for (const it of todo) {
    if (!S.lot.includes(it)) continue;
    try {
      if (!it.pages) {
        it.st = 'prep'; lotUpd();
        const blobs = [];
        for (const f of it.files) {
          if (blobs.length >= PG_MAX()) break;
          if (lotPdf(f)) blobs.push(...await pdfPages(f, PG_MAX() - blobs.length)); else blobs.push(...await feuilles(f, PG_MAX() - blobs.length));
        }
        if (!blobs.length) throw { code: 'image_rejected' };
        it.pages = blobs.map(pageDe);
        if (!it.thumb || it.pdf) it.thumb = it.pages[0].url;
      }
      it.st = 'run'; lotUpd();
      const key = await pagesKey(it.pages), hit = key && ACACHE.get(key); let d;
      if (hit && hit.lang === lang) d = JSON.parse(JSON.stringify(hit.data));
      else {
        d = await engineJSON(lang, it.pages);
        if (key && d && typeof d === 'object') ACACHE.set(key, { lang, data: JSON.parse(JSON.stringify(d)) });
      }
      it.R = { pages: it.pages, lang, data: d && typeof d === 'object' ? formePose(d, it.pages) : { courrier: false, en_clair: String(d) }, lot: true };
      it.st = 'ok'; dosSave(it.R); // mémoire locale des dossiers, comme une analyse seule
    } catch (e) {
      it.st = 'err'; it.err = (e && e.code) || 'def';
      if (it.err === 'compte') { it.st = 'wait'; S.lotOn = false; meSet(null); lotUpd(); return avecCompte(lotRun, S.lot.filter(x => x.st === 'wait').map(x => x.thumb)); } // session finie
      if (it.err === 'rate_limited') { S.lotMsg = 'Limite d\'utilisation atteinte : réessaie plus tard. Les courriers déjà lus sont gardés.'; lotUpd(); break; }
    }
    lotUpd();
  }
  S.lotOn = false; lotUpd();
  const done = S.lot.filter(x => x.st === 'ok').length;
  if (S.screen !== 'lot' && done) toast(`${done} courrier${done > 1 ? 's' : ''} analysé${done > 1 ? 's' : ''} : résultats dans « Plusieurs courriers »`);
}
function lotFree(it) { if (it.thumb && !(it.pages || []).some(p => p.url === it.thumb)) URL.revokeObjectURL(it.thumb); if (S.real !== it.R) (it.pages || []).forEach(p => URL.revokeObjectURL(p.url)); }
function lotGroup() { // les photos seules en attente deviennent les pages d'un même courrier
  const ims = S.lot.filter(x => x.st === 'wait' && !x.pdf && x.files.length === 1); if (ims.length < 2) return;
  const files = enOrdre(ims.flatMap(x => x.files)).slice(0, PG_MAX());
  if (ims.length > PG_MAX()) toast(`${PG_MAX()} pages maximum par courrier`, false);
  const at = S.lot.indexOf(ims[0]); ims.slice(1).forEach(lotFree);
  S.lot = S.lot.filter(x => !ims.includes(x) || x === ims[0]);
  Object.assign(S.lot[at], { files, name: 'Un seul courrier', fresh: true });
  rerender();
}
function lotSplit(id) {
  const it = S.lot.find(x => x.id === id); if (!it || it.files.length < 2) return;
  const parts = it.files.map(f => ({ id: ++LOT_ID, files: [f], name: lotName(f.name), pdf: false, st: 'wait', fresh: true, thumb: URL.createObjectURL(f) }));
  lotFree(it); S.lot.splice(S.lot.indexOf(it), 1, ...parts); S.lot = S.lot.slice(0, LOT_MAX); rerender();
}

