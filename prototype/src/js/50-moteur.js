/* ---------- Le moteur : l'analyse faite par l'IA, à travers notre serveur (moteur/worker.js) ---------- */
const ENGINE_URL = 'https://c-plie.c-plie.workers.dev';
const b64 = blob => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = ko; r.readAsDataURL(blob); });
async function engineJSON(lang, pages, signal, onPart, aff) { // avec onPart, le texte arrive au fil de l'eau
  const images = await Promise.all(pages.map(async p => ({ type: p.blob.type || 'image/jpeg', data: await b64(p.blob) })));
  const call = async live => {
    let r;
    try { r = await fetch(ENGINE_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang, images, ...(live ? { stream: 1, v: 2, aff: aff || [] } : {}) }), signal }); }
    catch (e) { throw { code: e && e.name === 'AbortError' ? 'cancelled' : 'network' }; }
    if (live && r.ok && r.body && /text\/plain/.test(r.headers.get('Content-Type') || '')) {
      const rd = r.body.getReader(), dec = new TextDecoder(); let t = '', last = 0;
      const J = x => JSON.parse(x.slice(x.indexOf('{'), x.lastIndexOf('}') + 1)); // le flux contient l'analyse et, glissée entre \u0001 et \u0002, la recopie du courrier
      const cut = () => { const i = t.indexOf('\u0001'), j = t.indexOf('\u0002'); return i < 0 ? [t, ''] : [t.slice(0, i) + (j < 0 ? '' : t.slice(j + 1)), j < 0 ? '' : t.slice(i + 1, j)]; };
      let early = false; const part = () => { const [a, b] = cut(); let d = null; if (!early && b) { const k = a.search(/,\s*"dates_cles"\s*:/); if (k > 0) { early = true; try { d = mergeRead(JSON.parse(a.slice(a.indexOf('{'), k) + '}'), J(b)); } catch (e) {} } } onPart(a, d); };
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
  if (ti && ti.v && X && !X.found) { X.liveT = 1; const st = sc.querySelector('.an-status'); if (st.textContent !== ti.v) { st.textContent = ti.v; st.classList.add('typing', 'lv2'); } if (ti.done) st.classList.remove('typing'); }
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
async function shrink(file) { // photo réduite (1600 px) : plus rapide à envoyer
  try {
    const bm = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bm.width, bm.height));
    const c = document.createElement('canvas'); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
    c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(b => r(b || file), 'image/jpeg', .86));
  } catch (e) { return file; }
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
