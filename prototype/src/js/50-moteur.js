/* ---------- Le moteur : l'analyse faite par l'IA, à travers notre serveur (moteur/worker.js) ---------- */
const ENGINE_URL = 'https://c-plie.c-plie.workers.dev';
const b64 = blob => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(blob); });
async function engineJSON(lang, pages, signal, onPart, aff) { // avec onPart, le texte arrive au fil de l'eau
  const images = await Promise.all(pages.map(async p => ({ type: p.blob.type || 'image/jpeg', data: await b64(p.blob) })));
  const call = async live => {
    let r;
    try { r = await fetch(ENGINE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, images, t: ls.get('cplie-ses'), src: srcDe(pages), ...(live ? { stream: 1, v: 2, m: 1, aff: aff || [] } : {}) }), signal }); }
    catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
    if (live && r.ok && r.body && /text\/plain/.test(r.headers.get('Content-Type') || '')) {
      const rd = r.body.getReader(), dec = new TextDecoder(); let t = '', last = 0;
      const J = x => JSON.parse(x.slice(x.indexOf('{'), x.lastIndexOf('}') + 1)); // le flux contient l'analyse et, glissée entre \u0001 et \u0002, la recopie du courrier
      const cut = () => { let b = ''; const a = t.replace(/\u0001([^\u0002]*)(?:\u0002|$)/g, (_, x) => (b += x, '')); return [a, b]; }; // un seul morceau (ancien moteur) ou plusieurs, au fil de la recopie
      const Z = b => { const k = b.search(/,\s*"date_courrier"\s*:/); try { return k > 0 ? JSON.parse(b.slice(b.indexOf('{'), k) + '}') : null; } catch (e) { return null; } }; // la recopie donne d'abord les positions : inutile d'attendre la fin
      let early = false, vu = false; const part = () => { const [a, b] = cut(), z = early ? null : Z(b); let d = null; if (z) { const k = a.search(/,\s*"dates_cles"\s*:/); if (k > 0) { early = true; try { d = mergeRead(JSON.parse(a.slice(a.indexOf('{'), k) + '}'), z); } catch (e) {} } } onPart(a, d, z && !d && !vu ? (vu = true, mergeRead({}, z)) : null); };
      try { for (;;) { const { done, value } = await rd.read(); if (done) break; t += dec.decode(value, { stream: true }); const now = Date.now(); if (now - last > 90) { last = now; try { part(); } catch (e) {} } } }
      catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
      try { part(); } catch (e) {}
      if (t.includes('\u0000')) throw { code: 'retry' };
      try { const [a, b] = cut(), d = J(a); return d.courrier === false ? d : mergeRead(d, J(b)); } catch (e) { throw { code: 'retry' }; }
    }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.data) throw { code: j.code || 'api' };
    return j.data;
  };
  if (!onPart || !window.TextDecoder) return call(false);
  try { return await call(true); } catch (e) { if (e && e.code === 'retry') return call(false); throw e; } // refus ou texte coupé : une fois sans le direct
}
/* Analyse en direct : on lit le JSON pendant qu'il s'écrit (champs encore ouverts compris) */
function liveField(t, k) {
  const m = t.match(new RegExp('"' + k + '"\\s*:\\s*(null|"((?:[^"\\\\]|\\\\.)*)(")?)')); if (!m) return null;
  if (m[1] === 'null') return { v: '', done: true };
  let v = m[2].replace(/\\+$/, ''); try { v = JSON.parse('"' + v + '"'); } catch (e) {}
  return { v: v.replace(/\s+/g, ' ').trim(), done: !!m[3] };
}
function liveFeed(t) { // pendant la lecture, seul le titre s'écrit ; les détails arrivent un par un, avec le surligneur (rxFind)
  const sc = scr(); if (!sc || !sc.classList.contains('rx-screen')) return;
  const X = sc._rx;
  const ti = liveField(t, 'titre');
  if (ti && ti.v && X && !X.found && !X.joue) { X.liveT = 1; const st = sc.querySelector('.an-status'); if (st.textContent !== ti.v) { st.textContent = ti.v; st.classList.add('typing', 'lv2'); } if (ti.done) st.classList.remove('typing'); }
}
const LANGS = [['fr', 'Français', 'français'], ['ar', 'العربية', 'arabe', 1], ['en', 'English', 'anglais'], ['es', 'Español', 'espagnol'], ['pt', 'Português', 'portugais'], ['tr', 'Türkçe', 'turc'], ['it', 'Italiano', 'italien'], ['de', 'Deutsch', 'allemand'], ['pl', 'Polski', 'polonais'], ['ro', 'Română', 'roumain'], ['uk', 'Українська', 'ukrainien'], ['ru', 'Русский', 'russe'], ['bg', 'Български', 'bulgare'], ['sr', 'Srpski', 'serbe'], ['sq', 'Shqip', 'albanais'], ['ka', 'ქართული', 'géorgien'], ['hy', 'Հայերեն', 'arménien'], ['kab', 'Taqbaylit', 'kabyle'], ['ku', 'Kurdî', 'kurde (kurmandji)'], ['fa', 'فارسی', 'persan', 1], ['prs', 'دری', 'dari', 1], ['ps', 'پښتو', 'pachto', 1], ['ur', 'اردو', 'ourdou', 1], ['hi', 'हिन्दी', 'hindi'], ['pa', 'ਪੰਜਾਬੀ', 'pendjabi'], ['bn', 'বাংলা', 'bengali'], ['ta', 'தமிழ்', 'tamoul'], ['si', 'සිංහල', 'cingalais'], ['zh', '中文', 'chinois simplifié'], ['vi', 'Tiếng Việt', 'vietnamien'], ['tl', 'Tagalog', 'tagalog'], ['wo', 'Wolof', 'wolof'], ['ff', 'Pulaar', 'peul'], ['bm', 'Bamanankan', 'bambara'], ['snk', 'Soninkanxaane', 'soninké'], ['ln', 'Lingála', 'lingala'], ['sw', 'Kiswahili', 'swahili'], ['so', 'Soomaali', 'somali'], ['ti', 'ትግርኛ', 'tigrigna'], ['am', 'አማርኛ', 'amharique'], ['ht', 'Kreyòl ayisyen', 'créole haïtien']];
const FLAG = { fr: '🇫🇷', ar: '<b class="fl-ar">ع</b>', en: '🇬🇧', es: '🇪🇸', pt: '🇵🇹', tr: '🇹🇷', it: '🇮🇹', de: '🇩🇪', pl: '🇵🇱', ro: '🇷🇴', uk: '🇺🇦', ru: '🇷🇺', bg: '🇧🇬', sr: '🇷🇸', sq: '🇦🇱', ka: '🇬🇪', hy: '🇦🇲', kab: '<b class="fl-ar">ⵣ</b>', ku: '<b class="fl-ar">Ku</b>', fa: '🇮🇷', prs: '🇦🇫', ps: '🇦🇫', ur: '🇵🇰', hi: '🇮🇳', pa: '<b class="fl-ar">ਪ</b>', bn: '🇧🇩', ta: '<b class="fl-ar">த</b>', si: '🇱🇰', zh: '🇨🇳', vi: '🇻🇳', tl: '🇵🇭', wo: '🇸🇳', ff: '<b class="fl-ar">Ff</b>', bm: '🇲🇱', snk: '<b class="fl-ar">Sn</b>', ln: '🇨🇩', sw: '<b class="fl-ar">Sw</b>', so: '🇸🇴', ti: '🇪🇷', am: '🇪🇹', ht: '🇭🇹' };
const langOf = c => LANGS.find(l => l[0] === c) || LANGS[0];
const phoneLang = () => { const c = (navigator.language || 'fr').toLowerCase().replace(/^fa-af.*/, 'prs').split('-')[0]; return LANGS.some(l => l[0] === c) ? c : 'fr'; };
const UI = { // petits textes de l'écran résultat, traduits ; le reste vient de l'IA dans la langue choisie
  fr: ['En clair', 'Si tu ne fais rien', 'Ce que tu peux faire', 'À vérifier', 'Références', 'On te réclame', 'Tu vas recevoir', 'Montant', 'Date limite', 'Scanner un autre courrier'],
  en: ['In plain words', 'If you do nothing', 'What you can do', 'To check', 'References', 'They ask you for', 'You will receive', 'Amount', 'Deadline', 'Scan another letter'],
  ar: ['بكلمات بسيطة', 'إذا لم تفعل شيئًا', 'ما يمكنك فعله', 'للتحقق', 'المراجع', 'المبلغ المطلوب منك', 'ستتلقى', 'المبلغ', 'آخر أجل', 'مسح رسالة أخرى'],
  es: ['En claro', 'Si no haces nada', 'Lo que puedes hacer', 'A verificar', 'Referencias', 'Te reclaman', 'Vas a recibir', 'Importe', 'Fecha límite', 'Escanear otra carta']
};
const ui = (i) => (UI[S.real && S.real.lang] || UI.fr)[i];
/* Les autres langues sont dans un fichier à part, chargé seulement si on en a besoin (rien à télécharger en français) */
let LANG_P = null;
const langLoad = l => l === 'fr' ? Promise.resolve() : LANG_P || (LANG_P = new Promise(ok => { const s = document.createElement('script'); s.src = '__LANGUES__'; s.onload = ok; s.onerror = () => { LANG_P = null; ok(); }; document.head.appendChild(s); }));
langLoad(phoneLang());
/*COMMUN*/
/* Une image choisie ou partagée devient une page… ou plusieurs.
   Photo : réduite à 1600 px, plus rapide à envoyer. Capture d'écran : 900 px de large, la taille où même les petites lignes d'un e-mail se lisent (mesuré).
   Capture défilante (tout un e-mail dans une seule image, très haute) : coupée en pages, toujours entre deux lignes. */
const PLEIN = [[0, 0], [100, 0], [100, 100], [0, 100]]; // la page remplit l'image : pas de feuille à chercher dedans
const pageDe = blob => ({ blob, url: URL.createObjectURL(blob), ...(blob.plein ? { quad: PLEIN } : {}) });
const estCapture = (f, w, h) => h / w > 2.5 || (h / w > 1.5 && (/screen|capture|[ée]cran/i.test(f.name || '') || f.type === 'image/png' || w === Math.round(screen.width * (window.devicePixelRatio || 1))));
async function feuilles(file, room = PG_MAX()) {
  try {
    const bm = await createImageBitmap(file), w = bm.width, h = bm.height;
    const vient = (B, s) => { B.forEach(b => { b.src = s; }); return B; }; // par où c'est arrivé : un indice pour savoir si c'est un courrier, un e-mail ou un SMS (52-forme.js)
    if (estCapture(file, w, h)) return vient(await tranches(bm, w, h, room), 'capture');
    const k = Math.min(1, 1600 / Math.max(w, h));
    return vient([await enBlob(bm, 0, h, w, k, file)], /^texte-partage/.test(file.name || '') ? 'texte' : 'photo');
  } catch (e) { return [file]; }
}
const enBlob = (src, y, h, w, k, secours) => { // un morceau de l'image, de y à y + h
  const c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, y, w, h, 0, 0, c.width, c.height); // sans la puce graphique : une très longue capture ne tient pas dans ses limites
  return new Promise(r => c.toBlob(b => r(b || secours), 'image/jpeg', .88));
};
async function tranches(src, w, h, room) {
  const r = h / w, n = Math.max(1, Math.min(room, r <= 2.5 ? 1 : Math.round(r / 1.55))), hp = Math.min(h / n, w * 2.5), out = []; // hp : hauteur visée pour une page
  for (let i = 1, de = 0; i <= n; i++) {
    const c = i < n ? coupeOu(src, w, hp * i, hp) : [Math.min(h, Math.round(hp * n))], b = await enBlob(src, de, c[0] - de, w, Math.min(1, 900 / w));
    if (b) { b.plein = 1; out.push(b); } de = c[0] - (c[1] || 0);
  }
  if (hp * n < h - 9) toast(`${PG_MAX()} pages maximum par courrier`, false);
  return out;
}
/* Le plus grand vide près de y : des lignes de pixels toutes pareilles. Jamais au milieu d'un mot, et de préférence sur le fond de la page (un dégradé ou une image unie ne compte que s'il n'y a rien d'autre) : on cherche près, puis un peu plus loin.
   Renvoie [où couper, combien répéter sur la page suivante] : on répète un peu s'il n'y a aucun vide (une très grande image). */
function coupeOu(src, w, y, hp) {
  let best, y0;
  for (const d of [hp * .2, hp * .32]) {
    y0 = Math.round(y - d); const H = Math.round(d * 2 / 3), W = 200, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'medium'; g.drawImage(src, 0, y0, w, d * 2, 0, 0, W, H);
    const p = g.getImageData(0, 0, W, H).data, L = i => p[i * 4] * .3 + p[i * 4 + 1] * .59 + p[i * 4 + 2] * .11;
    const moy = (j, a) => { let t = 0; for (let x = a; x < a + 40; x++) t += L(j * W + x); return t / 40; }, uni = j => { const m = [30, 80, 130].map(a => moy(j, a)); return Math.max(...m) - Math.min(...m) < 6; }; // même couleur à gauche, au milieu et à droite
    best = [-1e9, H / 2];
    for (let j = 1, s = -1; j <= H; j++) {
      let n = 0; if (j < H) for (let x = 0; x < W; x++) if (Math.abs(L(j * W + x) - L((j - 1) * W + x)) > 9) n++;
      if (j < H && n < 2) { if (s < 0) s = j - 1; continue; }
      if (s >= 0) { const l = j - s, m = (s + j) / 2, note = Math.min(l, 24) - Math.abs(m - H / 2) / H * 22 - (uni(Math.floor(m)) ? 0 : 99); if (l > 2 && note > best[0]) best = [note, m]; s = -1; }
    }
    if (best[0] > -50) break;
  }
  return [Math.round(y0 + best[1] * 3), best[0] < -1e8 ? Math.round(w * .06) : 0];
}
/* Plusieurs captures ou photos prises à la suite : on les remet dans l'ordre où elles ont été prises (la date ou le numéro est dans leur nom) */
function enOrdre(files) {
  const moule = f => (f.name || '').replace(/\d+/g, '#').replace(/#.*#/, '#'), num = f => (f.name.match(/\d+/g) || []).map(x => x.padStart(20, '0')).join('');
  return files.length > 1 && files.every(f => /^image\//.test(f.type) && /\d{4}/.test(f.name || '') && !/[\da-f]{8}-[\da-f]{4}-/i.test(f.name)) && new Set(files.map(moule)).size === 1 ? files.slice().sort((a, b) => num(a) < num(b) ? -1 : num(a) > num(b) ? 1 : 0) : files;
}
function startReal() {
  const lang = (S.real && S.real.lang) || phoneLang(); realFree();
  S.real = { pages: S.pages.slice(), lang, data: null };
  camStop(); go('lecture', 1); langLoad(lang).then(runReal);
}
const ACACHE = new Map(); // en mémoire seulement : rien n'est gardé après fermeture
async function pagesKey(pages) {
  try { const bufs = await Promise.all(pages.map(p => p.blob.arrayBuffer())), all = new Uint8Array(bufs.reduce((a, b) => a + b.byteLength, 0)); let o = 0; bufs.forEach(b => { all.set(new Uint8Array(b), o); o += b.byteLength; });
    const h = await crypto.subtle.digest('SHA-256', all); return [...new Uint8Array(h)].map(x => x.toString(16).padStart(2, '0')).join(''); } catch (e) { return null; }
}
