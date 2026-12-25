/* Logo « Ruban lumière » (brand/ruban/ruban.py, fonction lumiere) : un C en papier plié + un point menthe. */
const RUBAN = ['M23.11 60.86 A29 29 0 0 1 71.55 30.60 L60.77 38.85 A15.5 15.5 0 0 0 34.84 46.78 Z', 'M70.15 70.86 A29 29 0 0 1 23.11 60.86 L34.84 46.78 A15.5 15.5 0 0 0 61.52 60.37 Z']; // le haut et le bas du C plié
const BRAND_SVG = `<defs>
 <radialGradient id="@@bg" cx="28%" cy="12%" r="100%"><stop offset="0" stop-color="#3B27A8"/><stop offset=".5" stop-color="#160D47"/><stop offset="1" stop-color="#05031A"/></radialGradient>
 <radialGradient id="@@gm" cx="85%" cy="92%" r="55%"><stop offset="0" stop-color="#2BE3A6" stop-opacity=".45"/><stop offset="1" stop-color="#2BE3A6" stop-opacity="0"/></radialGradient>
 <radialGradient id="@@gv" cx="45%" cy="45%" r="45%"><stop offset="0" stop-color="#8B6BFF" stop-opacity=".6"/><stop offset="1" stop-color="#8B6BFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="@@top" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient>
 <linearGradient id="@@bot" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".55" stop-color="#6E45FF"/><stop offset="1" stop-color="#B49CFF"/></linearGradient>
 <linearGradient id="@@sh" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#0A0430" stop-opacity=".75"/><stop offset=".35" stop-color="#0A0430" stop-opacity="0"/></linearGradient>
 <linearGradient id="@@spec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".52" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="@@rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="@@ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#03010F" flood-opacity=".7"/></filter>
 <filter id="@@gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
 <rect width="100" height="100" rx="23" fill="url(#@@bg)"/><rect width="100" height="100" rx="23" fill="url(#@@gm)"/>
 <circle cx="52" cy="50" r="42" fill="url(#@@gv)"/>
 <rect width="100" height="100" rx="23" fill="url(#@@rim)"/>
 <rect x=".5" y=".5" width="99" height="99" rx="22.5" fill="none" stroke="#fff" stroke-opacity=".1"/>
 <g transform="translate(2.5 0)"><g filter="url(#@@ds)"><path d="${RUBAN[1]}" fill="url(#@@bot)"/><path d="${RUBAN[1]}" fill="url(#@@sh)"/>
 <path d="${RUBAN[0]}" fill="url(#@@top)"/><path d="${RUBAN[0]}" fill="url(#@@spec)" opacity=".5"/></g>
 <path d="M23.11 60.86 L34.84 46.78" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
 <circle cx="77.5" cy="74" r="6" fill="#3EF0B0" filter="url(#@@gl)" opacity=".8"/>
 <circle cx="77.5" cy="74" r="4.4" fill="#3EF0B0"/><circle cx="76.3" cy="72.7" r="1.5" fill="#fff" opacity=".7"/></g>`;
function brandIcon(px) {
  const id = 'r' + Math.random().toString(36).slice(2, 7);
  return `<svg class="brand-ic" aria-hidden="true" width="${px}" height="${px}" viewBox="0 0 100 100">${BRAND_SVG.replace(/@@/g, id)}</svg>`;
}
const logo = (px = 22) => `<span class="logo-l">${brandIcon(Math.round(px * 1.36))}<b class="wm" style="font-size:${px}px">C-Plié</b></span>`;
/* Le médaillon de la glissière « Débloquer ma solution » (choix du fondateur, 25 déc. 2026) : le C du logo, et son point menthe devenu une flèche qui sort par l'ouverture du C.
   L'émail nuit et le cercle de métal sont dans 30-resultat.css. La flèche est un dessin à part : elle avance quand on tient le bouton. */
function medaillon() {
  const id = 'm' + Math.random().toString(36).slice(2, 7), svg = (cl, x) => `<svg class="${cl}" width="40.5" height="40.5" viewBox="0 0 100 100"><g transform="translate(-12.2 -8.5) scale(1.17)">${x}</g></svg>`;
  return svg('gl-c', `<linearGradient id="${id}h" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient><linearGradient id="${id}b" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".5" stop-color="#7A52FF"/><stop offset="1" stop-color="#B9A3FF"/></linearGradient><path d="${RUBAN[1]}" fill="url(#${id}b)"/><path d="${RUBAN[0]}" fill="url(#${id}h)"/><path d="M24 59.8 34.3 47.4" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>`)
    + svg('gl-f', '<path d="M48 50H82M73.4 41.4 82 50 73.4 58.6" fill="none" stroke="#3EF0B0" stroke-width="6.2" stroke-linecap="round" stroke-linejoin="round"/>');
}
/* Amende radar : la vitesse mesurée, la marge du radar, la vitesse retenue */
function speedo(r) {
  const max = r.max || 160, a0 = -120, span = 240, ang = v => a0 + span * v / max;
  const R = 92, cx = 120, cy = 118;
  const pt = (v, rr) => { const t = (ang(v) - 90) * Math.PI / 180; return [cx + rr * Math.cos(t), cy + rr * Math.sin(t)]; };
  const arc = (v1, v2, rr) => { const [x1, y1] = pt(v1, rr), [x2, y2] = pt(v2, rr); return `M${x1.toFixed(1)} ${y1.toFixed(1)}A${rr} ${rr} 0 ${(v2 - v1) / max * span > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`; };
  const ticks = Array.from({ length: max / 10 + 1 }, (_, i) => { const v = i * 10, [x1, y1] = pt(v, R - 4), [x2, y2] = pt(v, R - (i % 2 ? 10 : 16)); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${v > r.limite ? '#FF8DA1' : 'rgba(255,255,255,.55)'}" stroke-width="${i % 2 ? 1.2 : 2}"/>${i % 2 || v === r.limite ? '' : (() => { const [tx, ty] = pt(v, R - 30); return `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}">${v}</text>`; })()}`; }).join('');
  const [lx, ly] = pt(r.limite, R + 9);
  return `<div class="dash" style="--rot:${ang(r.retenue)}deg">
    <div class="dash-top"><span>Ta vitesse ce jour-là</span><span class="mono">${r.quand}</span></div>
    <div class="gauge">
      <svg viewBox="0 0 240 196" role="img" aria-label="Vitesse retenue ${r.retenue} km/h pour une limite de ${r.limite} km/h">
        <defs><linearGradient id="gArc" x1="0" x2="1"><stop offset="0" stop-color="#7C5CFF"/><stop offset=".55" stop-color="#C084FC"/><stop offset="1" stop-color="#FF5C7A"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <path d="${arc(0, max, R)}" stroke="rgba(255,255,255,.08)" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path class="g-fill" d="${arc(0, r.retenue, R)}" stroke="url(#gArc)" stroke-width="12" fill="none" stroke-linecap="round" pathLength="100"/>
        <path class="g-fill" d="${arc(0, r.retenue, R)}" stroke="url(#gArc)" stroke-width="12" fill="none" stroke-linecap="round" pathLength="100" filter="url(#glow)" opacity=".7"/>
        <path d="${arc(r.limite, max, R + 9)}" stroke="#FF5C7A" stroke-width="3" fill="none" stroke-dasharray="2 4"/>
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="11" fill="#fff" stroke="#E0344F" stroke-width="3"/><text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" class="lim">${r.limite}</text>
        <g class="tk">${ticks}</g>
        <g class="needle"><path d="M${cx - 4} ${cy}L${cx} ${cy - R + 14}L${cx + 4} ${cy}Z" fill="#fff"/><circle cx="${cx}" cy="${cy}" r="9" fill="#1C0F57" stroke="#fff" stroke-width="3"/></g>
      </svg>
      <div class="g-read"><b data-countint="${r.retenue}">${r.retenue}</b><small>km/h retenus</small></div>
    </div>
    <div class="dash-row">
      <div><small>Mesurée</small><b>${r.mesuree} km/h</b></div>
      <div class="minus"><small>Marge</small><b>−${r.mesuree - r.retenue} km/h</b></div>
      <div><small>Limite</small><b>${r.limite} km/h</b></div>
      <div class="over"><small>Excès</small><b>+${r.retenue - r.limite} km/h</b></div>
    </div>
    <p class="dash-note">On retire à la vitesse mesurée la marge d'erreur du radar : 5 km/h en dessous de 100 km/h, 5 % au-dessus.</p>
  </div>`;
}
