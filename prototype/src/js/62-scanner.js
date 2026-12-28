V.lecture = () => {
  const P = S.real ? S.real.pages : [], L = langOf(S.real && S.real.lang), lg = `dir="${L[3] ? 'rtl' : 'ltr'}" lang="${L[0]}"`;
  return `
<section class="screen dark an-screen rx-screen v8">
  <div class="rx-top">
    <button class="rx-x" data-act="realstop" aria-label="${gui('cancel')}">${I('x', 19, '#fff', 2.2)}</button>
    <div class="an-prog" aria-hidden="true"><i></i></div>
    <b class="an-pct">0 %</b>
  </div>
  <div class="an-head" ${lg}>
    <div class="an-steps rx-eye">${[...gui('steps'), ''].map((t, i) => `<span class="as ${i ? '' : 'on'}" data-s="${i}"><em>${i < AN_STEPS.length ? `${i + 1}/${AN_STEPS.length}` : I('check', 11, 'currentColor', 3.2)}</em><span>${t}</span></span>`).join('')}</div>
    <h1 class="an-status" aria-live="polite">${motJuste(gui('frame'))}</h1>
  </div>
  <div class="rx-stage" dir="ltr">
    <div class="rx-amb"></div>
    ${P[0] ? `<img class="rx-photo" src="${P[0].url}" alt="${esc(gui('page')(1))}">` : ''}
    <svg class="rx-quad" aria-hidden="true"><path class="rx-dim" fill-rule="evenodd"></path><path class="rx-qpath"></path><path class="rx-kpath"></path></svg>
    <div class="rx-cam"><div class="rx-page">${P.map((p, i) => `<div class="rx-pg ${i ? '' : 'on'}" data-pg="${i}"><canvas class="rx-cv" role="img" aria-label="${esc(gui('page')(i + 1))}"></canvas><div class="rx-marks"></div></div>`).join('')}<i class="rx-beam"></i><span class="rx-scan"><i></i></span><i class="rx-gl"></i></div></div>
    <div class="rx-seal">${I('check', 28, '#fff', 3.2)}</div>
    ${P.length > 1 ? `<span class="rx-pgn" data-lpg>1 / ${P.length}</span>` : ''}
  </div>
  <div class="rx-foot"><div class="an-live" ${lg} aria-live="polite"></div><p class="rx-priv" ${lg}>${I('shield-check', 13, 'currentColor', 2.4)}<span>${S.real && S.real.demo ? gui('privDemo') : gui('priv')(P.length > 1)}</span></p></div>
</section>`;
};
/* ---- Géométrie du scanner : homographie (4 coins → 4 coins), projection d'un point, matrice CSS ---- */
function rxH(s, d) {
  const A = [], b = [];
  for (let i = 0; i < 4; i++) { const [x, y] = s[i], [u, v] = d[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v); }
  for (let c = 0; c < 8; c++) {
    let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
    [A[c], A[p]] = [A[p], A[c]]; [b[c], b[p]] = [b[p], b[c]];
    const k = A[c][c] || 1e-12;
    for (let r = 0; r < 8; r++) if (r !== c && A[r][c]) { const f = A[r][c] / k; for (let j = c; j < 8; j++) A[r][j] -= f * A[c][j]; b[r] -= f * b[c]; }
  }
  return [...b.map((v, i) => v / (A[i][i] || 1e-12)), 1];
}
const rxP = (h, x, y) => { const w = h[6] * x + h[7] * y + h[8]; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
const rxM3 = h => `matrix3d(${[h[0], h[3], 0, h[6], h[1], h[4], 0, h[7], 0, 0, 1, 0, h[2], h[5], 0, h[8]].map(v => +v.toPrecision(9)).join(',')})`;
const rxEase = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const rxBack = t => { const c = 1.25; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
/* Trouve la feuille dans la photo : la plus grande zone claire, ses 4 coins (en px de la photo). null si on ne la trouve pas */
function rxQuad(src, iw, ih) {
  try {
    const W = 200, H = Math.max(8, Math.round(W * ih / iw)), N = W * H, c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, L = new Uint8Array(N), hist = new Uint32Array(256);
    for (let i = 0; i < N; i++) { const v = (px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11) | 0; L[i] = v; hist[v]++; }
    let sum = 0, sB = 0, wB = 0, best = 0, th = 128; for (let i = 0; i < 256; i++) sum += i * hist[i];
    for (let t = 0; t < 256; t++) { wB += hist[t]; if (!wB) continue; const wF = N - wB; if (!wF) break; sB += t * hist[t]; const v = wB * wF * (sB / wB - (sum - sB) / wF) ** 2; if (v > best) { best = v; th = t; } }
    const lab = new Int32Array(N), q = new Int32Array(N); let bestN = 0, bestL = 0, cur = 0;
    for (let s0 = 0; s0 < N; s0++) {
      if (L[s0] <= th || lab[s0]) continue;
      cur++; let h = 0, t = 0; q[t++] = s0; lab[s0] = cur;
      while (h < t) { const p = q[h++], x = p % W; for (const n of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, p - W, p + W]) if (n >= 0 && n < N && !lab[n] && L[n] > th) { lab[n] = cur; q[t++] = n; } }
      if (t > bestN) { bestN = t; bestL = cur; }
    }
    if (bestN < N * .15) return null;
    const E = [[0, 0, 1e9], [0, 0, -1e9], [0, 0, -1e9], [0, 0, 1e9]]; // HG : min x+y · HD : max x−y · BD : max x+y · BG : min x−y
    for (let p = 0; p < N; p++) if (lab[p] === bestL) { const x = p % W, y = (p / W) | 0, a = x + y, b = x - y; if (a < E[0][2]) E[0] = [x, y, a]; if (b > E[1][2]) E[1] = [x, y, b]; if (a > E[2][2]) E[2] = [x, y, a]; if (b < E[3][2]) E[3] = [x, y, b]; }
    const Q = E.map(([x, y]) => [(x + .5) / W * iw, (y + .5) / H * ih]);
    const area = Math.abs(Q.reduce((s, [x, y], i) => { const [x2, y2] = Q[(i + 1) % 4]; return s + x * y2 - x2 * y; }, 0)) / 2 / (iw * ih);
    if (area < .2) return null;
    if (area > .9) return [[0, 0], [iw, 0], [iw, ih], [0, ih]];
    for (let i = 0; i < 4; i++) { // forme plausible : convexe, angles entre 60° et 120°
      const [a, b, c2] = [Q[(i + 3) % 4], Q[i], Q[(i + 1) % 4]], u = [a[0] - b[0], a[1] - b[1]], v = [c2[0] - b[0], c2[1] - b[1]];
      const cos = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v) || 1), cr = u[0] * v[1] - u[1] * v[0];
      if (Math.abs(cos) > .5 || cr > 0) return null;
    }
    const cx = Q.reduce((s, p) => s + p[0], 0) / 4, cy = Q.reduce((s, p) => s + p[1], 0) / 4; // un poil vers l'intérieur : pas de bord de table
    return Q.map(([x, y]) => [x + (cx - x) * .012, y + (cy - y) * .012]);
  } catch (e) { return null; }
}
/* Redresse la feuille : copie la photo dans une page droite (pixel par pixel, par petits paquets pour ne pas figer l'animation) */
async function rxWarp(img, Q, cv, alive) {
  const iw = img.naturalWidth, ih = img.naturalHeight, ds = Math.min(1, 2200 / Math.max(iw, ih)), SW = Math.round(iw * ds), SH = Math.round(ih * ds);
  const sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sg = sc.getContext('2d', { willReadFrequently: true }); sg.imageSmoothingQuality = 'high'; sg.drawImage(img, 0, 0, SW, SH);
  const src = new Uint32Array(sg.getImageData(0, 0, SW, SH).data.buffer), q = Q.map(([x, y]) => [x * ds, y * ds]);
  const wq = (Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) + Math.hypot(q[2][0] - q[3][0], q[2][1] - q[3][1])) / 2, hq = (Math.hypot(q[3][0] - q[0][0], q[3][1] - q[0][1]) + Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1])) / 2;
  let a = hq / Math.max(1, wq); if (Math.abs(a - 1.414) < .14) a = 1.414; a = Math.max(.6, Math.min(1.8, a));
  const PW = Math.round(Math.min(1400, Math.max(500, wq * 1.04))), PH = Math.round(PW * a);
  cv.width = PW; cv.height = PH;
  const g = cv.getContext('2d'), out = g.createImageData(PW, PH), o = new Uint32Array(out.data.buffer), h = rxH([[0, 0], [PW, 0], [PW, PH], [0, PH]], q);
  for (let y = 0, t0 = performance.now(); y < PH; y++) { // on rend la main toutes les 14 ms : peu de lignes à la fois sur un petit téléphone, beaucoup sur un grand
    let X = h[1] * (y + .5) + h[2] + h[0] * .5, Y = h[4] * (y + .5) + h[5] + h[3] * .5, Wd = h[7] * (y + .5) + h[8] + h[6] * .5;
    for (let x = 0, k = y * PW; x < PW; x++, k++, X += h[0], Y += h[3], Wd += h[6]) {
      const sx = X / Wd - .5, sy = Y / Wd - .5, ix = sx | 0, iy = sy | 0;
      if (ix < 0 || iy < 0 || ix >= SW - 1 || iy >= SH - 1) { o[k] = 0xFFF4F6F7; continue; }
      const fx = sx - ix, fy = sy - iy, i0 = iy * SW + ix, p00 = src[i0], p10 = src[i0 + 1], p01 = src[i0 + SW], p11 = src[i0 + SW + 1];
      const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      const r = (p00 & 255) * w00 + (p10 & 255) * w10 + (p01 & 255) * w01 + (p11 & 255) * w11;
      const gg = (p00 >> 8 & 255) * w00 + (p10 >> 8 & 255) * w10 + (p01 >> 8 & 255) * w01 + (p11 >> 8 & 255) * w11;
      const b = (p00 >> 16 & 255) * w00 + (p10 >> 16 & 255) * w10 + (p01 >> 16 & 255) * w01 + (p11 >> 16 & 255) * w11;
      o[k] = 0xFF000000 | (b << 16) | (gg << 8) | r;
    }
    if ((y & 3) === 3 && performance.now() - t0 > 14) { await new Promise(ok => setTimeout(ok, 0)); if (!alive()) return null; t0 = performance.now(); }
  }
  if (!alive()) return null;
  g.putImageData(out, 0, 0);
  return a;
}
/* Une capture d'écran ou un PDF : déjà droit, on le copie sans le déformer. Toutes les pages ont la forme de la première (a1) : une page plus courte ou plus longue est posée dedans, sur sa propre couleur.
   Renvoie [forme, coins de l'image dans la page, en %] */
function rxPlein(img, cv, a1) {
  const iw = img.naturalWidth, ih = img.naturalHeight, r = ih / iw, a = a1 || Math.max(.6, Math.min(2.5, r)), W = Math.round(Math.min(1400, Math.max(500, iw * Math.max(1, r / a)))), H = Math.round(W * a), k = Math.min(W / iw, H / ih), w = iw * k, h = ih * k, x = (W - w) / 2;
  cv.width = W; cv.height = H; const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, x, 0, w, h);
  try { const [R, V, B] = g.getImageData(Math.round(x + 3), Math.max(0, Math.round(h - 4)), 1, 1).data; g.globalCompositeOperation = 'destination-over'; g.fillStyle = `rgb(${R},${V},${B})`; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; } catch (e) {}
  const l = x / W * 100, d = 100 - l, b = h / H * 100; return [a, [[l, 0], [d, 0], [d, b], [l, b]]];
}
/* Repère les lignes de texte de la page redressée (bandes d'encre) et, dans chaque ligne, les blocs séparés par un grand blanc (colonnes) */
function textBands(cv, plein) { // plein = capture d'écran : le texte peut aussi être clair sur fond sombre
  try {
    const W = 420, H = Math.max(8, Math.round(W * cv.height / cv.width)), c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), I2 = new Float64Array((W + 1) * (H + 1));
    for (let i = 0; i < W * H; i++) L[i] = px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11;
    for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += L[y * W + x]; I2[(y + 1) * (W + 1) + x + 1] = I2[y * (W + 1) + x + 1] + s; } }
    const r = 10, mx = Math.round(W * .02), my = Math.round(H * .01), ink = new Uint8Array(W * H), rows = new Uint16Array(H);
    for (let y = my; y < H - my; y++) {
      const y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
      for (let x = mx; x < W - mx; x++) {
        const a = Math.max(0, x - r), b = Math.min(W, x + r + 1), M = (I2[y1 * (W + 1) + b] - I2[y0 * (W + 1) + b] - I2[y1 * (W + 1) + a] + I2[y0 * (W + 1) + a]) / ((b - a) * (y1 - y0));
        if (M > 105 ? L[y * W + x] < M - 24 : plein && L[y * W + x] > M + 24) { ink[y * W + x] = 1; rows[y]++; }
      }
    }
    const on = y => rows[y] >= Math.max(2, W * .006), out = [];
    for (let y = 0, s = -1, gap = 0; y <= H; y++) {
      if (y < H && on(y)) { if (s < 0) s = y; gap = 0; continue; }
      if (s >= 0 && y < H && gap < 1 && on(y + 1)) { gap++; continue; }
      if (s >= 0) { const e = y - 1 - gap; if (e - s + 1 >= 3 && e - s + 1 <= H * .05) out.push([s, e]); s = -1; gap = 0; }
    }
    const gapMax = Math.round(W * .024);
    return out.map(([y0, y1]) => {
      const col = new Uint8Array(W); for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) if (ink[y * W + x]) col[x] = 1;
      const segs = []; let a = -1, last = -99;
      for (let x = 0; x < W; x++) if (col[x]) { if (a < 0) a = x; else if (x - last > gapMax) { segs.push([a, last]); a = x; } last = x; }
      a >= 0 && segs.push([a, last]);
      const sg = segs.filter(([p, q]) => q - p >= W * .006).map(([p, q]) => ({ l: p / W * 100, w: (q - p + 1) / W * 100 }));
      if (!sg.length) return null;
      const l = sg[0].l, rr = sg[sg.length - 1].l + sg[sg.length - 1].w;
      return { t: y0 / H * 100, h: (y1 - y0 + 1) / H * 100, l, w: rr - l, s: sg };
    }).filter(Boolean);
  } catch (e) { return []; }
}
/* Lecture exacte (vrais courriers) : la page redressée est découpée en morceaux de lignes, numérotés sur une planche ;
   le serveur fait recopier chaque morceau, et le surligneur se pose sur les mots exacts au lieu d'une position estimée. */
function textBlocks(cv, plein) {
  const W = 1000, H = Math.round(W * cv.height / cv.width), c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, 0, W, H);
  const px = g.getImageData(0, 0, W, H).data, L = new Float32Array(W * H), S1 = new Float64Array((W + 1) * (H + 1));
  for (let i = 0; i < W * H; i++) L[i] = px[i * 4] * .3 + px[i * 4 + 1] * .59 + px[i * 4 + 2] * .11;
  for (let y = 0; y < H; y++) { let s = 0; for (let x = 0; x < W; x++) { s += L[y * W + x]; S1[(y + 1) * (W + 1) + x + 1] = S1[y * (W + 1) + x + 1] + s; } }
  const r = 20, ink = new Uint8Array(W * H), m = 10;
  for (let y = m; y < H - m; y++) { const y0 = Math.max(0, y - r), y1 = Math.min(H, y + r + 1);
    for (let x = m; x < W - m; x++) { const a = Math.max(0, x - r), b = Math.min(W, x + r + 1), M = (S1[y1 * (W + 1) + b] - S1[y0 * (W + 1) + b] - S1[y1 * (W + 1) + a] + S1[y0 * (W + 1) + a]) / ((b - a) * (y1 - y0)); if (plein && M < 105 ? 255 - L[y * W + x] < (255 - M) * .86 - 4 : L[y * W + x] < M * .86 - 4) ink[y * W + x] = 1; } }
  // les traits (cadres, tableaux) ne sont pas du texte
  for (let x = 0; x < W; x++) for (let y = 0, s = 0; y <= H; y++) { if (y < H && ink[y * W + x]) { s++; continue; } if (s > 60) for (let k = y - s; k < y; k++) ink[k * W + x] = 0; s = 0; }
  for (let y = 0; y < H; y++) for (let x = 0, s = 0; x <= W; x++) { if (x < W && ink[y * W + x]) { s++; continue; } if (s > 60) for (let k = x - s; k < x; k++) ink[y * W + k] = 0; s = 0; }
  const sm = new Uint8Array(W * H), G = 15; // on relie les lettres et les mots d'une même ligne
  for (let y = 0; y < H; y++) for (let x = 0, last = -99; x < W; x++) if (ink[y * W + x]) { if (x - last <= G) for (let k = last; k < x; k++) sm[y * W + k] = 1; sm[y * W + x] = 1; last = x; }
  const lab = new Int32Array(W * H), q = new Int32Array(W * H); let n = 0; const B = [];
  for (let s0 = 0; s0 < W * H; s0++) { if (!sm[s0] || lab[s0]) continue; n++; let h = 0, t = 0, l = W, rr = 0, tp = H, bt = 0, cnt = 0; q[t++] = s0; lab[s0] = n;
    while (h < t) { const p = q[h++], x = p % W, y = (p / W) | 0; if (x < l) l = x; if (x > rr) rr = x; if (y < tp) tp = y; if (y > bt) bt = y; if (ink[p]) cnt++;
      if (x > 0 && sm[p - 1] && !lab[p - 1]) { lab[p - 1] = n; q[t++] = p - 1; } if (x < W - 1 && sm[p + 1] && !lab[p + 1]) { lab[p + 1] = n; q[t++] = p + 1; }
      if (y > 0 && sm[p - W] && !lab[p - W]) { lab[p - W] = n; q[t++] = p - W; } if (y < H - 1 && sm[p + W] && !lab[p + W]) { lab[p + W] = n; q[t++] = p + W; } }
    B.push({ l, r: rr + 1, t: tp, b: bt + 1, n: cnt }); }
  B.sort((a, b) => (b.r - b.l) * (b.b - b.t) - (a.r - a.l) * (a.b - a.t)); // accents, points et bouts de mots : rattachés à leur ligne
  const O = []; for (const b of B) { const o = O.find(o => { const v = Math.min(o.b, b.b) - Math.max(o.t, b.t), hh = Math.min(o.b - o.t, b.b - b.t), dx = Math.max(o.l, b.l) - Math.min(o.r, b.r), H1 = Math.max(o.b, b.b) - Math.min(o.t, b.t); return (v > hh * .5 && dx <= Math.max(G, .55 * Math.max(o.b - o.t, b.b - b.t)) && H1 < (o.b - o.t) * 1.5) || (b.b - b.t < 7 && dx < 0 && v > -5); });
    if (o) { o.l = Math.min(o.l, b.l); o.r = Math.max(o.r, b.r); o.t = Math.min(o.t, b.t); o.b = Math.max(o.b, b.b); o.n += b.n; } else O.push({ ...b }); }
  const K = O.filter(b => { const w = b.r - b.l, h = b.b - b.t; return h >= 6 && h < H * .06 && w >= 10 && b.n > 14 && w > h * .7; }).sort((a, b) => a.t - b.t || a.l - b.l).slice(0, 150);
  K.forEach(b => { b.col = new Uint16Array(b.r - b.l); for (let y = b.t; y < b.b; y++) for (let x = b.l; x < b.r; x++) if (ink[y * W + x]) b.col[x - b.l]++; });
  return { W, H, K, ink };
}
function blockSheets(cv, T) { // la planche : morceaux rangés les uns après les autres, avec leur numéro
  const k = cv.width / T.W, W = 1240, out = []; let c, g, x, y, rh, open = false;
  const start = () => { c = document.createElement('canvas'); c.width = W; c.height = 1240; g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, c.height); x = 8; y = 8; rh = 0; open = true; };
  const end = () => { if (!open) return; const d = document.createElement('canvas'); d.width = W; d.height = Math.min(c.height, y + rh + 8); d.getContext('2d').drawImage(c, 0, 0); out.push(d.toDataURL('image/jpeg', .82).split(',')[1]); open = false; };
  T.K.forEach((b, i) => { const p = 4, sw = b.r - b.l + p * 2, sh = b.b - b.t + p * 2, z = Math.min(1.35, (W - 70) / sw, 60 / sh), w = sw * z, h = sh * z;
    if (!open) start(); if (x > 8 && x + 46 + w > W - 8) { x = 8; y += rh + 8; rh = 0; } if (y + h > 1230) { end(); start(); }
    g.fillStyle = '#D4002A'; g.font = 'bold 17px Arial'; g.textBaseline = 'middle'; g.textAlign = 'right'; g.fillText(i + 1, x + 36, y + h / 2);
    g.drawImage(cv, (b.l - p) * k, (b.t - p) * k, sw * k, sh * k, x + 44, y, w, h); x += 44 + w + 26; rh = Math.max(rh, h); });
  end(); return out.slice(0, 4);
}
async function rxLines(cv, signal, plein) { // → morceaux avec leur texte ; [] si la lecture échoue (on garde alors la position estimée)
  try { const T = textBlocks(cv, plein); if (!T.K.length) return null;
    const r = await fetch(ENGINE_URL + '/lignes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ images: blockSheets(cv, T), t: ls.get('cplie-ses') }), signal }); if (!r.ok) return null;
    String((await r.json()).t || '').split('\n').forEach(l => { const m = l.match(/^\s*(\d+)\s*\|\s*(.+?)\s*$/), b = m && T.K[m[1] - 1]; if (b) b.txt = m[2]; });
    return T; } catch (e) { return null; }
}
const lnKey = s => { const k = [], at = []; [...String(s)].forEach((ch, i) => { for (const c of ch.normalize('NFD').toLowerCase()) if (/[a-z0-9]/.test(c)) { k.push(c); at.push(i); } }); return { s: k.join(''), at }; };
function lnBox(T, b, i0, i1) { const eu = [...b.txt].slice(i1 + 1).join('').match(/^\s?[€%]/); if (eu) i1 += eu[0].length; // les lettres i0…i1 du morceau → rectangle : on compte les mots, sinon on répartit selon la largeur des lettres
  const ch = [...b.txt], w = b.r - b.l, words = []; ch.forEach((c, i) => { if (/\s/.test(c)) return; const q = words[words.length - 1]; if (q && q[1] === i - 1) q[1] = i; else words.push([i, i]); });
  const gaps = []; for (let x = 0, s = -1; x <= w; x++) { if (x < w && !b.col[x]) { if (s < 0) s = x; } else if (s >= 0) { gaps.push([s, x]); s = -1; } }
  const wd = c => /[ilIj.,:;'’|!]/.test(c) ? .5 : /\s/.test(c) ? .55 : /[mwMW€%]/.test(c) ? 1.55 : /[A-Z]/.test(c) ? 1.3 : 1, cum = [0]; ch.forEach(c => cum.push(cum[cum.length - 1] + wd(c))); const tot = cum[ch.length] || 1;
  let l = cum[i0] / tot * w, r = cum[i1 + 1] / tot * w; const a = words.findIndex(q => q[1] >= i0), z = words.findIndex(q => q[1] >= i1), big = gaps.sort((p, q) => (q[1] - q[0]) - (p[1] - p[0])).slice(0, words.length - 1).sort((p, q) => p[0] - q[0]);
  if (big.length === words.length - 1 && a >= 0 && z >= 0) { // le découpage en mots doit rester proche des proportions, sinon on ne s'y fie pas
    const L = a ? big[a - 1][1] : 0, R = z < words.length - 1 ? big[z][0] : w, tol = w * .06 + 14, el = cum[words[a][0]] / tot * w, er = cum[words[z][1] + 1] / tot * w;
    if (Math.abs(L - el) < tol && Math.abs(R - er) < tol && R > L) { l = L; r = R; } }
  l = Math.round(l + b.l); r = Math.round(r + b.l); let t = b.b, bt = b.t; for (let y = b.t; y < b.b; y++) for (let x = l; x < r; x++) if (T.ink[y * T.W + x]) { if (y < t) t = y; if (y > bt) bt = y; }
  if (bt <= t) { t = b.t; bt = b.b; } const P = (v, n) => v / n * 100;
  return { l: P(l, T.W), w: P(r - l, T.W), t: P(t, T.H), h: P(bt + 1 - t, T.H), band: { l: P(b.l, T.W), w: P(w, T.W) }, exact: 1 };
}
const dateForms = (v, due) => { const o = []; if (due) { const [y, m, d] = due.split('-').map(Number), M = new Date(y, m - 1, d).toLocaleDateString('fr-FR', { month: 'long' }), p = n => String(n).padStart(2, '0'); [`${d} ${M} ${y}`, `${p(d)}/${p(m)}/${y}`, `${d}er ${M} ${y}`, `${p(d)}/${p(m)}/${String(y).slice(2)}`].forEach(x => o.push(x)); } return o; };
function lnFind(T, needles, near) { // cherche les mots exacts ; plusieurs fois la même chose : on prend l'endroit le plus proche de la position estimée
  const B = T.K.filter(b => b.txt).map(b => ({ b, k: b.k || (b.k = lnKey(b.txt)) })), far = b => near ? Math.hypot((b.l + b.r) / 2 / T.W * 100 - near[0], ((b.t + b.b) / 2 / T.H * 100 - near[1]) * 2) : b.t / T.H;
  for (const nd of needles) { const n = lnKey(nd).s; if (n.length < 2) continue; const hit = [];
    B.forEach(({ b, k }) => { for (let i = k.s.indexOf(n); i >= 0; i = k.s.indexOf(n, i + 1)) { if (/\d/.test(n[0]) && /\d/.test(k.s[i - 1] || '') && k.at[i] - k.at[i - 1] === 1) continue; if (/\d/.test(n[n.length - 1]) && /\d/.test(k.s[i + n.length] || '') && k.at[i + n.length] - k.at[i + n.length - 1] === 1) continue; hit.push([far(b), b, k.at[i], k.at[i + n.length - 1]]); } });
    if (hit.length) { const h = hit.sort((p, q) => p[0] - q[0])[0]; return lnBox(T, h[1], h[2], h[3]); }
    if (n.length < 8) continue; // coupé sur deux lignes ou une lettre mal lue : le plus long passage commun
    let best = null; B.forEach(({ b, k }) => { for (let i = 0; i + 5 <= n.length; i++) for (let j = k.s.indexOf(n.slice(i, i + 5)); j >= 0; j = k.s.indexOf(n.slice(i, i + 5), j + 1)) { let e = 5; while (i + e < n.length && j + e < k.s.length && n[i + e] === k.s[j + e]) e++; const sc = e - far(b) * .02; if (!best || sc > best[0]) best = [sc, b, k.at[j], k.at[j + e - 1], e]; } });
    if (best && best[4] >= (/^\d+$/.test(n) ? n.length * .8 : Math.min(12, n.length * .5))) return lnBox(T, best[1], best[2], best[3]); }
  return null;
}
/* Prépare une page : coins de la feuille (donnés pour l'exemple, sinon détectés), page redressée, lignes de texte */
function rxPage(sc, i, alive) {
  const X = sc._rx; if (X.P[i]) return X.P[i];
  const pg = S.real && S.real.pages[i], cv = sc.querySelector(`.rx-pg[data-pg="${i}"] .rx-cv`);
  return X.P[i] = (async () => {
    if (!pg || !cv) return null;
    const img = new Image(); img.src = pg.url; try { await img.decode(); } catch (e) { return null; }
    const iw = img.naturalWidth, ih = img.naturalHeight;
    let Q = Array.isArray(pg.quad) && pg.quad.length === 4 ? pg.quad.map(([x, y]) => [x / 100 * iw, y / 100 * ih]) : rxQuad(img, iw, ih);
    if (!Q) Q = [[0, 0], [iw, 0], [iw, ih], [0, ih]];
    const plein = !!pg.quad && Q[0][0] === 0 && Q[0][1] === 0 && Q[2][0] === iw && Q[2][1] === ih, un = plein && i ? await rxPage(sc, 0, alive) : null;
    const [a, coins] = plein ? rxPlein(img, cv, un && un.a) : [await rxWarp(img, Q, cv, alive), PLEIN]; if (a == null) return null;
    const toPage = rxH(Q.map(([x, y]) => [x / iw * 100, y / ih * 100]), coins);
    const R = S.real, lines = R && !R.demo ? rxLines(cv, R.ctl && R.ctl.signal, plein) : null; // lecture exacte, en fond
    return { Q, iw, ih, a, cv, plein, bands: textBands(cv, plein), toPage, lines };
  })();
}
/* Place la feuille (et la photo d'origine) dans la scène ; renvoie les coins de la feuille à l'écran */
function rxLay(sc, p) {
  const X = sc._rx, stg = sc.querySelector('.rx-stage'), SW = stg.clientWidth, SH = stg.clientHeight, ph0 = sc.querySelector('.rx-photo');
  const pw = Math.max(150, Math.min(SW - 56, (SH - 44) / p.a)), phh = pw * p.a, fx = (SW - pw) / 2, fy = Math.max(8, (SH - phh) / 2);
  const ps = Math.min((SW - 20) / p.iw, (SH - 16) / p.ih), ox = (SW - p.iw * ps) / 2, oy = (SH - p.ih * ps) / 2;
  if (ph0) ph0.style.cssText = `left:${ox.toFixed(1)}px;top:${oy.toFixed(1)}px;width:${(p.iw * ps).toFixed(1)}px;height:${(p.ih * ps).toFixed(1)}px`;
  const pe = sc.querySelector('.rx-page'); pe.style.left = fx.toFixed(1) + 'px'; pe.style.top = fy.toFixed(1) + 'px'; pe.style.width = pw.toFixed(1) + 'px'; pe.style.height = phh.toFixed(1) + 'px';
  Object.assign(X, { SW, SH, pw, ph: phh, fx, fy });
  X.rect = [[fx, fy], [fx + pw, fy], [fx + pw, fy + phh], [fx, fy + phh]];
  return p.Q.map(([x, y]) => [ox + x * ps, oy + y * ps]);
}
/* Dessine le cadre : voile autour de la feuille, contour fin, et 4 coins qui suivent EXACTEMENT les bords de la feuille */
function rxFrame(sc, C, dimA) {
  const X = sc._rx, f = n => n.toFixed(1), P = C.map(([x, y]) => `${f(x)},${f(y)}`);
  sc.querySelector('.rx-dim').setAttribute('d', `M0,0H${X.SW}V${X.SH}H0Z M${P.join(' L')}Z`); sc.querySelector('.rx-dim').style.opacity = dimA;
  sc.querySelector('.rx-qpath').setAttribute('d', `M${P.join(' L')}Z`);
  sc.querySelector('.rx-kpath').setAttribute('d', C.map((p, i) => {
    const a = C[(i + 3) % 4], b = C[(i + 1) % 4], la = Math.hypot(a[0] - p[0], a[1] - p[1]) || 1, lb = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1, k = Math.min(22, la * .16, lb * .16);
    return `M${f(p[0] + (a[0] - p[0]) * k / la)},${f(p[1] + (a[1] - p[1]) * k / la)} L${f(p[0])},${f(p[1])} L${f(p[0] + (b[0] - p[0]) * k / lb)},${f(p[1] + (b[1] - p[1]) * k / lb)}`;
  }).join(' '));
}
/* Anime les 4 coins de A vers B ; chaque image : cadre + feuille déformée pour coller à ces coins */
function rxMorph(sc, A, B, ms, ease, each) {
  const X = sc._rx, pe = sc.querySelector('.rx-page'), loc = [[0, 0], [X.pw, 0], [X.pw, X.ph], [0, X.ph]];
  return new Promise(ok => {
    const t0 = performance.now(), f = now => {
      if (!pe.isConnected) return ok();
      const t = Math.min(1, (now - t0) / ms), e = ease(t), C = A.map((p, i) => [p[0] + (B[i][0] - p[0]) * e, p[1] + (B[i][1] - p[1]) * e]);
      X.C = C; each && each(C, t);
      if (X.flat) pe.style.transform = rxM3(rxH(loc, C.map(([x, y]) => [x - X.fx, y - X.fy])));
      t < 1 ? requestAnimationFrame(f) : ok();
    };
    requestAnimationFrame(f);
  });
}
function lectureAnim() {
  const sc = scr(); if (!sc || !sc.classList.contains('rx-screen') || sc._rx) return;
  const stg = sc.querySelector('.rx-stage'), st = sc.querySelector('.an-status'), bar = sc.querySelector('.an-prog i'), pct = sc.querySelector('.an-pct'), pe = sc.querySelector('.rx-page'), cam = sc.querySelector('.rx-cam');
  const R = S.real, X = sc._rx = { t0: performance.now(), pv: 0, P: [], lines: 0, intro: false, pg: 0 }, alive = () => sc.isConnected && S.screen === 'lecture' && S.real === R;
  const wait = ms => new Promise(ok => timers.push(setTimeout(ok, ms)));
  X.step = k => sc.querySelectorAll('.as').forEach((e, i) => { e.classList.toggle('on', i === k); e.classList.toggle('ok', i < k); });
  X.bar = v => { X.pv = v; bar.style.width = v.toFixed(1) + '%'; const t = Math.round(v) + ' %'; if (pct.textContent !== t) pct.textContent = t; };
  // Progression : 0 → 30 % pendant la mise en place, puis s'approche doucement de 90 % en attendant l'IA (jamais figée, jamais pleine)
  const tick = () => { if (!alive() || X.found) return; const s = (performance.now() - X.t0) / 1000; X.bar(Math.min(30, s * 11.5) + 60 * (1 - Math.exp(-Math.max(0, s - 2.6) / 14))); timers.push(setTimeout(tick, 120)); };
  tick();
  st.textContent = motJuste(gui('frame')); fitSay(st);
  const red = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (async () => {
    const p = await rxPage(sc, 0, alive); if (!alive()) return;
    if (!p) { X.intro = true; sc.classList.add('flat'); return X.go && X.go(); }
    const Qs = rxLay(sc, p), m = 14, V0 = [[m, m], [X.SW - m, m], [X.SW - m, X.SH - m], [m, X.SH - m]];
    stg.classList.add('in'); rxFrame(sc, V0, 0);
    await wait(red ? 0 : 240); if (!alive()) return;
    // 1. Détection : le viseur se resserre et se pose sur les 4 coins de la feuille
    stg.classList.add('det');
    await rxMorph(sc, V0, Qs, red ? 1 : 540, rxBack, C => rxFrame(sc, C, .62));
    navigator.vibrate && navigator.vibrate(6);
    await wait(red ? 0 : 120); if (!alive()) return;
    // 2. Redressement : la feuille se met à plat, droite, la photo d'origine s'efface
    X.flat = true; pe.style.transform = rxM3(rxH([[0, 0], [X.pw, 0], [X.pw, X.ph], [0, X.ph]], Qs.map(([x, y]) => [x - X.fx, y - X.fy]))); stg.classList.add('flat');
    await rxMorph(sc, Qs, X.rect, red ? 1 : 600, rxEase, (C, t) => rxFrame(sc, C, .62 * (1 - t)));
    pe.style.transform = ''; X.flat = false; stg.classList.add('flat2'); if (!alive()) return;
    // 3. Balayage : une seule passe de lumière ; chaque ligne lue s'allume au passage
    const B = p.bands, mk = sc.querySelector('.rx-pg[data-pg="0"] .rx-marks');
    mk.innerHTML = B.map((b, k) => b.s.filter(s => !p.plein || s.w > 9).map(s => `<i class="rx-ln" data-k="${k}" style="top:${(b.t + b.h).toFixed(2)}%;left:${s.l.toFixed(2)}%;width:${s.w.toFixed(2)}%"></i>`).join('')).join('');
    const SWP = red ? 300 : 860; pe.classList.add('swp'); pe.style.setProperty('--swp', SWP + 'ms');
    B.forEach((b, k) => timers.push(setTimeout(() => { if (!alive()) return; mk.querySelectorAll(`.rx-ln[data-k="${k}"]`).forEach(e => e.classList.add('rd')); X.lines++; if (!X.found && !X.liveT) rxSay(st, motJuste(gui('lines')(X.lines))); }, (b.t + b.h / 2) / 100 * SWP)));
    await wait(SWP + 80); if (!alive()) return;
    X.step(1); X.intro = true; stg.classList.add('rd');
    for (let i = 1; i < (S.real.pages || []).length; i++) rxPage(sc, i, alive); // autres pages : préparées en fond
    if (X.go) return X.go();
    if (X.tot) await rxFind(sc, R, null, X.tot); if (!alive()) return; if (X.go) return X.go();
    X.veille = true; rxVeille(sc);
  })();
}
/* L'IA réfléchit encore : la feuille ne bouge pas, une ligne de scan la parcourt de haut en bas et chaque ligne de texte s'allume à son passage.
   Les phrases avancent sans jamais boucler. S'arrête dès qu'il y a une trouvaille à montrer. */
function rxVeille(sc) {
  const X = sc._rx, R = S.real, st = sc.querySelector('.an-status'), pe = sc.querySelector('.rx-page'), P = 2600, n0 = X.nv = (X.nv || 0) + 1;
  pe.classList.remove('swp'); pe.style.setProperty('--scan', P + 'ms');
  sc.querySelectorAll('.rx-ln').forEach(e => { e.classList.remove('off'); e.style.animationDelay = Math.round(P * .84 * (parseFloat(e.style.top) || 0) / 100) + 'ms'; });
  void pe.offsetWidth; pe.classList.add('scan');
  const pas = () => {
    if (!sc.isConnected || S.screen !== 'lecture' || S.real !== R || X.nv !== n0 || !pe.classList.contains('scan')) return;
    const LT = gui('lect'), k = X.kv = (X.kv ?? -1) + 1; if (k < LT.length && !X.liveT) rxSay(st, LT[k]);
    const npg = R.pages.length; if (npg > 1 && k && k % 2 === 0) rxShow(sc, (X.pg + 1) % npg);
    timers.push(setTimeout(pas, P * 1.4));
  };
  pas();
}
const rxStop = sc => { sc.querySelector('.rx-page').classList.remove('scan'); sc._rx.nv = (sc._rx.nv || 0) + 1; };
/* La recopie est arrivée avant l'analyse : qui écrit et le montant, lus mot pour mot sur la feuille, se surlignent tout de suite.
   La date et ce qui cloche attendent l'analyse, qui peut les corriger. */
function lectureTot(z) {
  const sc = scr(), X = sc && sc.classList.contains('rx-screen') && sc._rx; if (!X || X.tot || X.go) return;
  const Z = (z.zones || []).filter(q => q && (q.quoi === 'organisme' || q.quoi === 'montant') && String(q.texte || '').trim()); if (!Z.length) return;
  const mot = q => { const v = Z.find(o => o.quoi === q); return v ? String(v.texte) : null; };
  X.tot = { zones: Z, organisme: mot('organisme'), montant: mot('montant') };
  if (X.veille) { rxStop(sc); rxFind(sc, S.real, null, X.tot).then(() => { if (sc.isConnected && S.screen === 'lecture' && sc._rx === X) X.go ? X.go() : rxVeille(sc); }); }
}
/* Affiche la page i (documents de plusieurs pages) */
function rxShow(sc, i) {
  const X = sc._rx; if (X.pg === i) return; X.pg = i;
  sc.querySelectorAll('.rx-pg').forEach(e => e.classList.toggle('on', +e.dataset.pg === i));
  const lp = sc.querySelector('[data-lpg]'); if (lp) lp.textContent = `${i + 1} / ${sc.querySelectorAll('.rx-pg').length}`;
}
/* Change la phrase d'état ; petite transition seulement quand la phrase change (pas pour le compteur de lignes) */
function rxSay(st, t) { if (!st || st.textContent === t) return; st.classList.remove('lv2', 'typing'); const k = s => s.replace(/\d+/g, ''); const sw = k(st.textContent) !== k(t); st.textContent = t; fitSay(st); if (sw) { st.classList.remove('sw'); void st.offsetWidth; st.classList.add('sw'); } }
const ZCOL = { organisme: 'v', montant: 'r', date: 'y', reference: 'b', danger: 'r' };
/* Textes trouvés par l'IA, mis en forme pour l'étiquette : MAJUSCULES adoucies, partie principale + précision */
function rxNice(v) {
  v = String(v || '').replace(/\s+/g, ' ').trim(); if (!v) return ['', ''];
  const SMALL = /^(de|du|des|la|le|les|et|à|au|aux|en|sur|pour|d|l)$/i;
  const soft = t => { const L = t.replace(/[^\p{L}]/gu, ''); if (L.length < 5 || L !== L.toUpperCase()) return t; return t.split(/(\s+|-|['’])/).map((w, i) => !/\p{L}/u.test(w) ? w : w.length <= 3 && !SMALL.test(w) ? w : i && SMALL.test(w) ? w.toLowerCase() : w.charAt(0) + w.slice(1).toLowerCase()).join(''); };
  const m = v.match(/^(.{4,}?)(?:\s*:\s+|\s+[—–-]\s+|\s*,\s+|\s*;\s*|\s+(?=\())(.+)$/);
  let a = soft(m ? m[1] : v), b = m ? soft(m[2]) : '';
  a = a.charAt(0).toUpperCase() + a.slice(1);
  return [a, b];
}
/* L'étiquette se lit en une seconde : une idée entière et deux lignes de précision au plus, jamais une phrase coupée au milieu.
   Le texte complet est sur l'écran du résultat. Renvoie [principal, précision, long ?] */
function rxCourt([a, b]) {
  const phrase = t => { const r = /\.\s+(?=[\p{Lu}«])/gu; let m; while ((m = r.exec(t))) if (m.index > 11 && !/(?:^|[\s(])(?:art|al|m|mm|mme|n|cf|ex|p)$/i.test(t.slice(0, m.index))) return t.slice(0, m.index); return t; };
  const a1 = phrase(a); if (a1 !== a || a1.length > 52) return [a1, '', a1.length > 52];
  if (b.length > 80) b = b.replace(/\s*\([^)]*\)/g, '').replace(/^[\s,;:]+/, '');
  b = phrase(b);
  if (b.length > 80) { const m = b.slice(0, 81).match(/^(.{6,}\S)\s*[,;:،؛]\s/); b = m ? m[1] : ''; }
  return [a, b.replace(/[\s.,;:]+$/, ''), false];
}
const fondNoir = (cv, b) => { try { const c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d'), k = (v, n) => Math.max(0, v / 100 * n); g.drawImage(cv, k(b.l, cv.width), k(b.t, cv.height), Math.max(4, k(b.w, cv.width)), Math.max(4, k(b.h, cv.height)), 0, 0, 8, 8); const p = g.getImageData(0, 0, 8, 8).data; let s = 0; for (let i = 0; i < 256; i += 4) s += p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; return s / 64 < 115; } catch (e) { return false; } };
/* La ligne exacte à surligner (en % de la page redressée).
   Zone avec cadre (exemple, mesurée) : on la resserre sur l'encre réellement présente.
   Zone approximative (vraie IA, un point x,y) : on s'accroche à la ligne de texte détectée la plus proche, puis au bloc de cette ligne le plus proche de x. */
function rxSnap(p, z, taken) {
  const P = (x, y) => rxP(p.toPage, x, y), B = p.bands || [];
  if (isFinite(+z.w) && isFinite(+z.h) && +z.w > 0) {
    const c = [P(+z.l, +z.t), P(+z.l + +z.w, +z.t), P(+z.l + +z.w, +z.t + +z.h), P(+z.l, +z.t + +z.h)];
    let l = Math.min(...c.map(v => v[0])), r = Math.max(...c.map(v => v[0])), t = Math.min(...c.map(v => v[1])), b = Math.max(...c.map(v => v[1]));
    const hit = B.filter(n => Math.min(b, n.t + n.h) - Math.max(t, n.t) > n.h * .45 && n.s.some(s => s.l < r && s.l + s.w > l));
    if (hit.length) {
      const segs = hit.flatMap(n => n.s.filter(s => s.l < r && s.l + s.w > l));
      t = Math.min(...hit.map(n => n.t)); b = Math.max(...hit.map(n => n.t + n.h));
      l = Math.max(l, Math.min(...segs.map(s => s.l))); r = Math.min(r, Math.max(...segs.map(s => s.l + s.w)));
    }
    return { l, t, w: r - l, h: b - t, band: hit.length === 1 ? hit[0] : null };
  }
  const [x, y] = P(isFinite(+z.x) ? +z.x : 50, +z.y);
  let best = null, sc0 = 5;
  B.forEach((n, i) => { const dy = Math.abs(n.t + n.h / 2 - y), dx = x < n.l ? n.l - x : x > n.l + n.w ? x - n.l - n.w : 0, s = dy + dx * .08 + (taken.has(i) ? 3 : 0); if (s < sc0) { sc0 = s; best = i; } });
  if (best == null) return { l: Math.max(2, x - 16), t: y - 1.3, w: 32, h: 2.6 };
  taken.add(best); const n = B[best];
  let s = n.s.find(s => x >= s.l && x <= s.l + s.w) || n.s.reduce((a, s) => Math.abs(s.l + s.w / 2 - x) < Math.abs(a.l + a.w / 2 - x) ? s : a);
  return { l: s.l, t: n.t, w: s.w, h: n.h, band: n };
}
function lectureDone(R) { // l'IA a répondu : la caméra va d'une trouvaille à l'autre, chaque ligne surlignée pile dessus, puis « C'est plié »
  const sc = scr();
  const go2 = () => { if (S.real !== R || S.screen !== 'lecture') return; if (!R.data) { timers.push(setTimeout(go2, 120)); return; } S.stack = S.stack.filter(x => x !== 'lecture'); S.screen = 'reel'; render(1); };
  if (!sc || !sc.classList.contains('rx-screen') || !sc._rx) return go2();
  const X = sc._rx; if (X.go) return; sc.classList.add('got');
  sc.addEventListener('click', e => { if (!e.target.closest('[data-act]')) go2(); });
  X.go = () => { rxStop(sc); rxFind(sc, R, go2); };
  if (X.intro && !X.joue) X.go(); // sinon, dès que les premières trouvailles sont montrées
}
async function rxFind(sc, R, go2, tot) { // tot : les premières trouvailles, avant l'analyse complète
  const X = sc._rx, d = tot || R.data || R.part || {}, vus = X.vus = X.vus || {}, st = sc.querySelector('.an-status'), stg = sc.querySelector('.rx-stage'), cam = sc.querySelector('.rx-cam'), pe = sc.querySelector('.rx-page');
  const alive = () => sc.isConnected && S.screen === 'lecture' && S.real === R, wait = ms => new Promise(ok => timers.push(setTimeout(ok, ms)));
  const L = langOf(R.lang), dir = L[3] ? 'rtl' : 'ltr';
  if (tot) X.joue = true; else { X.found = true; X.joue = false; } stg.classList.add('got');
  const prog = (to, dur) => { if (tot) return; const from = X.pv, t0 = performance.now(); const f = t => { if (!alive()) return; const k = Math.min(1, (t - t0) / dur); X.bar(from + (to - from) * k); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  if (d.courrier === false) { X.step(4); prog(100, 400); rxSay(st, gui('readEnd')); await wait(900); return go2(); }
  const A = v => Array.isArray(v) ? v.filter(Boolean) : [], ref = A(d.references)[0], bad = A(d.a_verifier);
  // Ce qu'on montre : jusqu'à 5 trouvailles, montant d'abord, puis du haut vers le bas de la feuille (la caméra descend, sans aller-retour)
  let di = 0;
  const val = z => z.quoi === 'danger' ? [gui('check'), 'triangle-alert', bad[di++], 'r', 2] : ({
    organisme: [gui('sender'), 'building-2', d.organisme, 'v', 4],
    montant: [d.sens === 'recevoir' ? gui('toGet') : d.sens === 'payer' ? gui('toPay') : gui('amount'), 'euro', d.montant, tot ? 'v' : d.sens === 'recevoir' ? 'g' : 'r', 1],
    date: [gui('deadline'), 'calendar-days', d.date_limite, 'y', 3],
    reference: [ref ? String(ref.nom || gui('ref')) : gui('ref'), 'file-text', ref && ref.valeur, 'b', 5]
  })[z.quoi];
  let items = A(d.zones).filter(z => ZCOL[z.quoi] && isFinite(+z.y)).map(z => { const v = val(z); return v && v[2] && String(v[2]).trim() ? { q: z.quoi, z, lab: v[0], ic: v[1], v: rxNice(v[2]), c: v[3], pri: v[4], pg: Math.max(0, Math.min(sc.querySelectorAll('.rx-pg').length - 1, (+z.page || 1) - 1)) } : null; }).filter(Boolean);
  const seenQ = new Set(); items = items.filter(it => it.q === 'danger' || (!seenQ.has(it.q) && seenQ.add(it.q)));
  items = items.sort((a, b) => a.pri - b.pri).slice(0, 6).sort((a, b) => (a.q === 'montant' ? -1 : b.q === 'montant' ? 1 : a.pg - b.pg || +a.z.y - +b.z.y));
  if (!items.length) items = [['organisme', 'v', 4], ['montant', d.sens === 'recevoir' ? 'g' : 'r', 1], ['date', 'y', 3]].map(([q]) => { const v = val({ quoi: q }); return v[2] ? { q, lab: v[0], ic: v[1], v: rxNice(v[2]), c: v[3], pg: 0 } : null; }).filter(Boolean);
  const taken = new Set(), P = [];
  for (const it of items) { const v = vus[it.q]; if (v && !tot) { Object.assign(it, { el: v.el, box: v.box, pg: v.pg, vu: 1 }); P[it.pg] = P[it.pg] || v.p; if (it.el) it.el.className = it.el.className.replace(/rx-hl \w/, 'rx-hl ' + it.c); continue; } // déjà surligné : il prend seulement sa vraie couleur
    const p = P[it.pg] || (P[it.pg] = await rxPage(sc, it.pg, alive)); if (!alive()) return; 
    const T = p && p.lines && await Promise.race([p.lines, new Promise(ok => setTimeout(() => ok(null), 3000))]); if (!alive()) return;
    if (T && it.z) { const z = it.z, or = String(d.organisme || ''), nd = [z.texte, ...(it.q === 'montant' ? [d.montant] : it.q === 'date' ? dateForms(d.date_limite, parseDue(d.date_limite)) : it.q === 'reference' ? [ref && ref.valeur] : it.q === 'organisme' ? [or.replace(/\s*[(,].*$/, ''), or] : [])].filter(Boolean);
      it.box = lnFind(T, nd, rxP(p.toPage, +z.x || 50, +z.y)); }
    if (!it.box && p && it.z && it.z.pb) { const [x, y] = rxP(p.toPage, it.z.x, it.z.y), [w, h] = it.z.pb; it.box = { l: x - w / 2, t: y - h / 2, w, h }; }
    if (!it.box) it.box = p && it.z ? rxSnap(p, it.z, taken) : null; }
  if (!tot && R.data) setTimeout(async () => { try { const F = await surDe(items, P, d); R.sur = R.sur || F; } catch (e) {} }, 60); // la page du courrier s'ouvre avec la vraie lettre, déjà surlignée
  sc.querySelectorAll('.rx-ln').forEach(e => e.classList.add('off'));
  // La caméra : cadre la ligne (et toute sa ligne si elle tient) sans jamais la couper, la pose au tiers haut ; renvoie sa position à l'écran
  const dpr = window.devicePixelRatio || 2;
  const camTo = it => {
    if (!it || !it.box) { cam.style.transform = 'translate3d(0,0,0) scale(1)'; return null; }
    const b = it.box, cw = (P[it.pg] || P[0] || { cv: { width: 1000 } }).cv.width, bw = b.w / 100 * X.pw, bh = b.h / 100 * X.ph;
    const smax = Math.max(1.6, Math.min(2.6, cw / (X.pw * dpr) * 1.9));
    let s = Math.min(smax, X.SW * .86 / Math.max(1, bw), X.SH * .2 / Math.max(1, bh)), cx = b.l + b.w / 2;
    const n = b.band; if (n) { const s2 = Math.min(s, X.SW * .9 / (n.w / 100 * X.pw)); if (s2 >= 1.5) { s = s2; cx = n.l + n.w / 2; } }
    s = Math.max(1.05, s);
    const px = X.fx + cx / 100 * X.pw, py = X.fy + (b.t + b.h / 2) / 100 * X.ph;
    let tx = X.SW / 2 - s * px; const ty = X.SH * .34 - s * py;
    if (s * X.pw > X.SW) tx = Math.min(-s * X.fx + 0, Math.max(X.SW - s * (X.fx + X.pw), tx)); // la feuille remplit la largeur : pas de vide sur le côté
    const bx = tx + s * (X.fx + b.l / 100 * X.pw); if (bx < 8) tx += 8 - bx; const bx2 = tx + s * (X.fx + (b.l + b.w) / 100 * X.pw); if (bx2 > X.SW - 8) tx -= bx2 - (X.SW - 8);
    cam.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
    return { x1: tx + s * (X.fx + b.l / 100 * X.pw), x2: tx + s * (X.fx + (b.l + b.w) / 100 * X.pw), y1: ty + s * (X.fy + b.t / 100 * X.ph), y2: ty + s * (X.fy + (b.t + b.h) / 100 * X.ph) };
  };
  const hl = it => { // le surligneur, posé pile sur la ligne
    if (!it.box) return; const b = it.box, el = document.createElement('i'), py = it.z && it.z.pb && b.h > 2.4 ? 0 : b.h * .28, px2 = .6;
    el.className = `rx-hl ${it.c}${P[it.pg] && P[it.pg].plein && fondNoir(P[it.pg].cv, b) ? ' nuit' : ''}`; el.style.cssText = `left:${(b.l - px2).toFixed(2)}%;top:${(b.t - py).toFixed(2)}%;width:${(b.w + px2 * 2).toFixed(2)}%;height:${(b.h + py * 2).toFixed(2)}%`;
    sc.querySelector(`.rx-pg[data-pg="${it.pg}"] .rx-marks`).appendChild(el); it.el = el;
  };
  const bubble = (it, pos) => { // l'étiquette : sous la ligne (ou au-dessus s'il n'y a pas la place), jamais dessus
    stg.querySelectorAll('.rx-bub').forEach(o => { o.classList.add('out'); setTimeout(() => o.remove(), 260); });
    if (!it) return;
    const el = document.createElement('div'), [t1, t2, big] = rxCourt(it.v); el.className = `rx-bub ${it.c}`; el.setAttribute('dir', dir);
    el.innerHTML = `<span class="rb-ic">${I(it.ic, 16, 'currentColor', 2.3)}</span><span class="rb-tx"><small>${esc(it.lab)}</small><b class="${big ? 'lg' : ''}">${esc(t1)}</b>${t2 ? `<em>${esc(t2)}</em>` : ''}</span>`;
    stg.appendChild(el);
    const w = el.offsetWidth, h = el.offsetHeight, cx = pos ? (pos.x1 + pos.x2) / 2 : X.SW / 2;
    let y = pos ? pos.y2 + 12 : X.SH * .62, up = false; if (pos && y + h > X.SH - 6) { y = pos.y1 - 12 - h; up = true; }
    const x = Math.max(10, Math.min(X.SW - w - 10, cx - w / 2));
    el.style.left = x.toFixed(0) + 'px'; el.style.top = Math.max(4, y).toFixed(0) + 'px'; el.style.setProperty('--ax', Math.max(18, Math.min(w - 18, cx - x)).toFixed(0) + 'px');
    el.classList.toggle('up', up); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  };
  const HIT = 860, slots = items.filter((it, i) => it.q !== 'danger' || i === items.findIndex(o => o.q === 'danger')).sort((a, b) => a.pri - b.pri).slice(0, 4), box = sc.querySelector('.an-live'); // en bas : une place vide par trouvaille…
  if (box) { box.innerHTML = items.filter(it => slots.includes(it)).map(it => `<div class="lv-r wait" data-n="${items.indexOf(it)}"></div>`).join(''); box.classList.toggle('odd', slots.length % 2 === 1); sc.classList.add('live'); }
  const dit = it => `<i>${I(it.ic, 14, 'currentColor', 2.3)}</i><b dir="auto">${esc(it.q === 'danger' ? (it.z && it.z.texte && it.z.texte.length < 21 ? it.z.texte : gui('check')) : it.q === 'date' ? it.v[0].replace(/^[a-zà-ÿ]{3,8}\.?\s+(?=\d)/i, '') : it.q === 'organisme' ? net(orgCourt(it.v[0]), 15) : it.v[0].length > 18 ? net(it.v[0].split(/,\s/)[0], 18) : it.v[0])}</b>`;
  const land = it => { const el = box && box.querySelector(`[data-n="${items.indexOf(it)}"]`); if (!el) return; // …remplie au moment où le surligneur passe
    el.className = `lv-r ${it.vu ? '' : 'in '}${it.c}`; el.innerHTML = dit(it);
    const t = el.lastElementChild; if (t.scrollWidth > t.clientWidth) t.classList.add('sm'); }; // un numéro long se lit en entier, en un peu plus petit
  if (!tot) items.filter(it => it.vu).forEach(land); // déjà trouvés : ils gardent leur place
  prog(91, 400); if (!tot) { rxSay(st, d.type ? rxNice(d.type)[0].slice(0, 46) : gui('readOk')); st.classList.add('id');
  await wait(440); if (!alive()) return; st.classList.remove('id'); }
  for (const it of items) {
    if (it.vu) continue;
    rxSay(st, { organisme: gui('qOrg'), montant: tot ? gui('amount') : d.sens === 'recevoir' ? gui('qGet') : gui('qPay'), date: gui('qDate'), danger: gui('qBad'), reference: gui('qRef') }[it.q]);
    prog(Math.min(97, X.pv + 6 / items.length * 1), HIT);
    if (it.pg !== X.pg) rxShow(sc, it.pg);
    bubble(null); const pos = camTo(it);
    await wait(340); if (!alive()) return; hl(it);
    await wait(110); if (!alive()) return; bubble(it, pos); land(it); navigator.vibrate && navigator.vibrate(8);
    await wait(HIT - 450); if (!alive()) return;
  }
  if (tot) { items.forEach(it => { vus[it.q] = { el: it.el, box: it.box, pg: it.pg, p: P[it.pg] }; }); bubble(null); camTo(null); await wait(420); X.joue = false; return; }
  // Vue d'ensemble : la feuille entière, toutes les trouvailles visibles, chacune reçoit son sceau
  bubble(null); camTo(null); X.step(2); prog(99, 700); rxSay(st, bad.length ? gui('suspN')(bad.length) : gui('verify'));
  stg.classList.add('vfy');
  const all = items.filter(it => it.el).sort((a, b) => a.box.t - b.box.t);
  all.forEach((it, k) => timers.push(setTimeout(() => { if (!alive()) return; const pin = document.createElement('i'); pin.className = 'rx-pin ' + (it.c === 'r' ? 'w' : 'ok'); pin.style.cssText = `top:${(it.box.t + it.box.h / 2).toFixed(2)}%;left:${Math.min(97, it.box.l + it.box.w + 2.2).toFixed(2)}%`; pin.innerHTML = it.c === 'r' ? '!' : I('check', 9, '#fff', 3.6); it.el.parentNode.appendChild(pin); }, 260 + k * 90)));
  if (sc.querySelectorAll('.rx-pg').length > 1 && all[0] && all[0].pg !== X.pg) rxShow(sc, all[0].pg);
  await wait(760); if (!alive()) return;
  X.step(4); stg.classList.add('fin'); sc.classList.add('fin'); prog(100, 300);
  const last = sc.querySelector('.as[data-s="4"] span'); if (last) last.innerHTML = `${esc(gui('found')(items.length))}<span class="rx-dots">${items.map(it => `<i class="${it.c}"></i>`).join('')}</span>`;
  rxSay(st, gui('plie')); navigator.vibrate && navigator.vibrate([12, 60, 18]);
  await wait(950); go2();
}

