"""Tour 2 : 6 directions très différentes, pour trouver le style qu'il aime."""
import subprocess
from pathlib import Path
B = Path(__file__).resolve().parent.parent
BRIC = B / 'fonts' / 'bricolage-grotesque-latin-wght-normal.woff2'

T = 'rx="23" width="100" height="100"'
ICONS = [
 ('A', 'La Page', 'Ton courrier devient l\'icône : une feuille au coin plié, un C net.', f'''
  <defs><linearGradient id="a1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEE9FF"/></linearGradient>
  <linearGradient id="a2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9B8FF"/><stop offset="1" stop-color="#7B5CFF"/></linearGradient></defs>
  <path d="M23 0H72L100 28V77A23 23 0 0 1 77 100H23A23 23 0 0 1 0 77V23A23 23 0 0 1 23 0Z" fill="url(#a1)"/>
  <path d="M72 0V18A10 10 0 0 0 82 28H100Z" fill="url(#a2)"/>
  <text x="47" y="74" text-anchor="middle" font-family="Bric" font-weight="800" font-size="66" fill="#2A1677">C</text>
  <rect x="62" y="50" width="20" height="9" rx="4.5" fill="#22C98E"/>'''),
 ('B', 'Le Trait', 'Un seul geste : le C se termine en coche. Fin, élégant, lumineux.', f'''
  <defs><linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2A1B6B"/><stop offset="1" stop-color="#0E0930"/></linearGradient>
  <linearGradient id="b2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9A6FF"/><stop offset=".55" stop-color="#7B5CFF"/><stop offset="1" stop-color="#3EF0B0"/></linearGradient>
  <filter id="bg"><feGaussianBlur stdDeviation="3"/></filter></defs>
  <rect {T} fill="url(#b1)"/>
  <path d="M66 30A26 26 0 1 0 50 76L58 84L82 56" fill="none" stroke="#3EF0B0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".45" filter="url(#bg)"/>
  <path d="M66 30A26 26 0 1 0 50 76L58 84L82 56" fill="none" stroke="url(#b2)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'''),
 ('C', 'Plio', 'Une mascotte : un petit courrier sympa qui t\'aide. Idéal pour TikTok.', f'''
  <defs><linearGradient id="c1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8F6BFF"/><stop offset="1" stop-color="#4A1FD8"/></linearGradient></defs>
  <rect {T} fill="url(#c1)"/>
  <ellipse cx="50" cy="86" rx="22" ry="4" fill="#1B0E5C" opacity=".35"/>
  <path d="M30 20H60L74 34V76A6 6 0 0 1 68 82H30A6 6 0 0 1 24 76V26A6 6 0 0 1 30 20Z" fill="#fff"/>
  <path d="M60 20V30A4 4 0 0 0 64 34H74Z" fill="#D9CCFF"/>
  <ellipse cx="41" cy="50" rx="4" ry="5.5" fill="#1B1340"/><ellipse cx="57" cy="50" rx="4" ry="5.5" fill="#1B1340"/>
  <circle cx="42.3" cy="48.2" r="1.4" fill="#fff"/><circle cx="58.3" cy="48.2" r="1.4" fill="#fff"/>
  <path d="M42 61Q49 67 56 61" fill="none" stroke="#1B1340" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="34" cy="59" r="3.5" fill="#FF8FB8" opacity=".7"/><circle cx="64" cy="59" r="3.5" fill="#FF8FB8" opacity=".7"/>'''),
 ('D', 'L\'Enveloppe', 'Le rabat de l\'enveloppe forme une coche : courrier réglé.', f'''
  <defs><linearGradient id="d1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6A3DFF"/><stop offset="1" stop-color="#2D128F"/></linearGradient>
  <linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E6DEFF"/></linearGradient></defs>
  <rect {T} fill="url(#d1)"/>
  <rect x="18" y="28" width="64" height="46" rx="8" fill="url(#d2)"/>
  <path d="M20 32L44 54L80 28" fill="none" stroke="#22C98E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'''),
 ('E', 'Aurore IA', 'Une étoile en papier plié sur un dégradé vivant : l\'IA, version douce.', f'''
  <defs><radialGradient id="e1" cx="20%" cy="15%" r="90%"><stop offset="0" stop-color="#FF9BD2"/><stop offset=".45" stop-color="#7B5CFF"/><stop offset="1" stop-color="#1E1170"/></radialGradient>
  <radialGradient id="e2" cx="90%" cy="95%" r="60%"><stop offset="0" stop-color="#3EF0B0" stop-opacity=".9"/><stop offset="1" stop-color="#3EF0B0" stop-opacity="0"/></radialGradient></defs>
  <rect {T} fill="url(#e1)"/><rect {T} fill="url(#e2)"/>
  <path d="M50 16Q54 46 84 50Q54 54 50 84Q46 54 16 50Q46 46 50 16Z" fill="#fff"/>
  <path d="M50 16Q54 46 84 50L50 50Z M50 84Q46 54 16 50L50 50Z" fill="#E4DAFF"/>'''),
 ('F', 'Le Badge', 'Clair et pro, comme une appli bancaire : blanc, noir, une touche menthe.', f'''
  <rect {T} fill="#FFFFFF"/>
  <rect x="1" y="1" width="98" height="98" rx="22" fill="none" stroke="#E7E3F3" stroke-width="2"/>
  <text x="44" y="70" text-anchor="middle" font-family="Bric" font-weight="800" font-size="58" letter-spacing="-3" fill="#0F0B24">C</text>
  <circle cx="70" cy="62" r="11" fill="#22C98E"/>
  <path d="M65 62L69 66L76 58" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'''),
]

def svg(body, size): return f'<svg width="{size}" height="{size}" viewBox="0 0 100 100" style="filter:drop-shadow(0 {size*.08:.0f}px {size*.12:.0f}px rgba(0,0,0,.45))">{body}</svg>'

cells = ''
for k, name, idea, body in ICONS:
    small = ''.join(svg(body.replace('id="', f'id="s{s}').replace('url(#', f'url(#s{s}'), s) for s in (56, 32))
    big = svg(body.replace('id="', 'id="L').replace('url(#', 'url(#L'), 190)
    cells += f'<div class="c"><div class="big">{big}</div><div class="sm">{small}</div><b><i>{k}</i>{name}</b><p>{idea}</p></div>'

html = f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:Bric;src:url(file://{BRIC}) format("woff2");font-weight:200 800}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1120px;background:radial-gradient(circle at 50% 0%,#241760,#0B0820 60%);font-family:Bric;color:#fff;padding:56px 48px}}
h1{{font-size:54px;font-weight:800;letter-spacing:-.03em}} .sub{{font-size:24px;color:#B9B0DD;margin:10px 0 40px}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:24px}}
.c{{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:32px;padding:28px;display:grid;grid-template-columns:200px 1fr;grid-template-rows:auto auto 1fr;column-gap:22px}}
.big{{grid-row:1/4}} .sm{{display:flex;align-items:flex-end;gap:14px;height:64px}}
b{{font-size:30px;font-weight:800;letter-spacing:-.02em;margin-top:14px;display:flex;align-items:center;gap:10px}}
i{{font-style:normal;font-size:18px;width:34px;height:34px;border-radius:10px;background:#6A3DFF;display:inline-flex;align-items:center;justify-content:center}}
p{{font-size:19px;line-height:1.35;color:#C9C2E8;margin-top:8px}}
</style><h1>Logo · tour 2</h1><div class="sub">6 styles très différents. Lequel te parle le plus ?</div><div class="g">{cells}</div>'''
out = Path(__file__).with_name('board2.html'); out.write_text(html)
subprocess.run(['node', '-e', f'''const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1120}}}});await p.goto('file://{out}');await p.waitForTimeout(500);await p.screenshot({{path:'{out.with_name("C-Plie-logos-tour2.png")}'}});await b.close();}})()'''], check=True)
print('ok')
