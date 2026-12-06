"""Logo, tour 3 : 3 icônes retravaillées + 4 mots-symboles stylés -> C-Plie-tour3.png"""
import math, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; B = HERE.parent; F = B / 'fonts'
sys.path.insert(0, str(B / 'ruban')); import ruban

def font(name, file, w='normal', st='normal'):
    return f'@font-face{{font-family:{name};src:url(file://{F/file}) format("woff2");font-weight:{w};font-style:{st}}}'

# ---------- I1 : Ruban lumière ----------
def ruban2(p):
    R, r = ruban.R, ruban.r
    return f'''<svg viewBox="0 0 100 100" width="{{s}}" height="{{s}}"><defs>
 <radialGradient id="{p}bg" cx="28%" cy="12%" r="100%"><stop offset="0" stop-color="#3B27A8"/><stop offset=".5" stop-color="#160D47"/><stop offset="1" stop-color="#05031A"/></radialGradient>
 <radialGradient id="{p}gm" cx="85%" cy="92%" r="55%"><stop offset="0" stop-color="#2BE3A6" stop-opacity=".45"/><stop offset="1" stop-color="#2BE3A6" stop-opacity="0"/></radialGradient>
 <radialGradient id="{p}gv" cx="45%" cy="45%" r="45%"><stop offset="0" stop-color="#8B6BFF" stop-opacity=".6"/><stop offset="1" stop-color="#8B6BFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="{p}top" x1=".1" y1="0" x2=".7" y2=".9"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F1ECFF"/><stop offset="1" stop-color="#C7B6FF"/></linearGradient>
 <linearGradient id="{p}bot" x1="0" y1=".3" x2="1" y2=".9"><stop offset="0" stop-color="#3A12C9"/><stop offset=".55" stop-color="#6E45FF"/><stop offset="1" stop-color="#B49CFF"/></linearGradient>
 <linearGradient id="{p}sh" x1="0" y1="0" x2="1" y2=".2"><stop offset="0" stop-color="#0A0430" stop-opacity=".75"/><stop offset=".35" stop-color="#0A0430" stop-opacity="0"/></linearGradient>
 <linearGradient id="{p}spec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".52" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="{p}rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="{p}ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#03010F" flood-opacity=".7"/></filter>
 <filter id="{p}gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.4"/></filter></defs>
 <rect width="100" height="100" rx="23" fill="url(#{p}bg)"/><rect width="100" height="100" rx="23" fill="url(#{p}gm)"/>
 <circle cx="52" cy="50" r="42" fill="url(#{p}gv)"/>
 <rect width="100" height="100" rx="23" fill="url(#{p}rim)"/>
 <rect x=".5" y=".5" width="99" height="99" rx="22.5" fill="none" stroke="#fff" stroke-opacity=".1"/>
 <g transform="translate(2.5 0)"><g filter="url(#{p}ds)"><path d="{ruban.BOTTOM}" fill="url(#{p}bot)"/><path d="{ruban.BOTTOM}" fill="url(#{p}sh)"/>
 <path d="{ruban.TOP}" fill="url(#{p}top)"/><path d="{ruban.TOP}" fill="url(#{p}spec)" opacity=".5"/></g>
 <path d="M{ruban.P(ruban.CREASE_O, R)} L{ruban.P(ruban.CREASE_I, r)}" stroke="#fff" stroke-width="1" stroke-linecap="round"/>
 <circle cx="77.5" cy="74" r="6" fill="#3EF0B0" filter="url(#{p}gl)" opacity=".8"/>
 <circle cx="77.5" cy="74" r="4.4" fill="#3EF0B0"/><circle cx="76.3" cy="72.7" r="1.5" fill="#fff" opacity=".7"/></g></svg>'''

# ---------- I2 : C. éditorial (serif) ----------
def serif(p):
    return f'''<svg viewBox="0 0 100 100" width="{{s}}" height="{{s}}"><defs>
 <linearGradient id="{p}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1A1240"/><stop offset="1" stop-color="#050310"/></linearGradient>
 <radialGradient id="{p}g" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#6A3DFF" stop-opacity=".55"/><stop offset="1" stop-color="#6A3DFF" stop-opacity="0"/></radialGradient>
 <linearGradient id="{p}t" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#CBBEFF"/></linearGradient>
 <linearGradient id="{p}rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="{p}gl" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.6"/></filter></defs>
 <rect width="100" height="100" rx="23" fill="url(#{p}bg)"/><rect width="100" height="100" rx="23" fill="url(#{p}g)"/><rect width="100" height="100" rx="23" fill="url(#{p}rim)"/>
 <rect x=".5" y=".5" width="99" height="99" rx="22.5" fill="none" stroke="#fff" stroke-opacity=".1"/>
 <text x="44" y="79" text-anchor="middle" font-family="ISerif" font-size="96" fill="url(#{p}t)">C</text>
 <circle cx="76" cy="73" r="6.5" fill="#3EF0B0" filter="url(#{p}gl)" opacity=".8"/><circle cx="76" cy="73" r="5" fill="#3EF0B0"/></svg>'''

# ---------- I3 : Origami (C en facettes de papier) ----------
def origami(p):
    # C anguleux : barre haute, montant gauche, barre basse ; coins pliés en triangles
    return f'''<svg viewBox="0 0 100 100" width="{{s}}" height="{{s}}"><defs>
 <linearGradient id="{p}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7F4FF"/><stop offset="1" stop-color="#E4DCFF"/></linearGradient>
 <filter id="{p}ds" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#2A1677" flood-opacity=".35"/></filter></defs>
 <rect width="100" height="100" rx="23" fill="url(#{p}bg)"/>
 <rect x=".5" y=".5" width="99" height="99" rx="22.5" fill="none" stroke="#2A1677" stroke-opacity=".08"/>
 <g filter="url(#{p}ds)">
  <path d="M40 22H76L66 36H40Z" fill="#8F6BFF"/>
  <path d="M40 22L26 36H40Z" fill="#5B2EF0"/>
  <path d="M26 36H40V64H26Z" fill="#4318D1"/>
  <path d="M26 64H40L40 78Z" fill="#2A0E9A"/>
  <path d="M40 64H66L76 78H40Z" fill="#7B5CFF"/>
  <path d="M40 36L26 36L40 22Z" fill="#B9A6FF" opacity=".35"/>
 </g>
 <circle cx="80" cy="74" r="4.6" fill="#22C98E"/></svg>'''

ICONS = [('1', 'Ruban lumière', 'Le Ruban, en mieux : vraie lumière, papier brillant, halo menthe.', ruban2),
         ('2', 'C. Éditorial', 'Un C à empattements, façon magazine de luxe, et le point menthe.', serif),
         ('3', 'Origami', 'Un C en facettes de papier plié, clair et graphique.', origami)]

WM = [('A', 'Minuscules', '<span class="wA">c-plié<b>.</b></span>', 'Moderne et doux, comme Stripe ou Qonto. Le point = c\'est réglé.'),
      ('B', 'Duo de polices', '<span class="wB"><i>C-</i>Plié</span>', 'Le « C- » solide, « Plié » en italique élégant. Très tendance, très premium.'),
      ('C', 'Large & espacé', '<span class="wC">C·PLIÉ<sup>IA</sup></span>', 'Lettres larges et aérées : techno, sûr de lui.'),
      ('D', 'Dégradé', '<span class="wD">C-Plié</span>', 'Lettres pleines en dégradé violet → menthe. Le plus « waouh ».')]

ic_cells = ''.join(f'<div class="ic"><div class="row">{fn("b"+k).replace("{s}","210")}<div class="mini">{fn("m"+k).replace("{s}","64")}{fn("n"+k).replace("{s}","34")}</div></div><b><i>{k}</i>{n}</b><p>{d}</p></div>' for k, n, d, fn in ICONS)
wm_cells = ''.join(f'<div class="wm"><div class="wv">{h}</div><div class="wt"><b><i>{k}</i>{n}</b><p>{d}</p></div></div>' for k, n, h, d in WM)
html = f'''<!doctype html><meta charset="utf-8"><style>
{font('Bric','bricolage-grotesque-latin-wght-normal.woff2','200 800')}{font('Onest','onest-latin-wght-normal.woff2','100 900')}
{font('ISerif','instrument-serif.woff2')}{font('ISerifI','instrument-serif-italic.woff2')}
{font('Unb','unbounded-700.woff2','700')}{font('Syne','syne-800.woff2','800')}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1550px;background:radial-gradient(circle at 50% 0%,#251866,#0A0720 55%);font-family:Onest;color:#fff;padding:52px 44px}}
h1{{font-family:Bric;font-size:52px;letter-spacing:-.03em}} h2{{font-family:Bric;font-size:34px;margin:40px 0 18px;letter-spacing:-.02em}}
.sub{{font-size:23px;color:#B9B0DD;margin-top:8px}}
.icons{{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}}
.ic{{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:30px;padding:24px 20px}}
.ic svg{{display:block;filter:drop-shadow(0 18px 26px rgba(0,0,0,.5))}} .row{{display:flex;flex-direction:column;align-items:center;gap:16px}}
.mini{{display:flex;gap:14px;align-items:flex-end}}
b{{font-family:Bric;font-size:27px;display:flex;align-items:center;gap:10px;margin-top:18px}}
b i{{font-style:normal;font-size:17px;min-width:32px;height:32px;border-radius:10px;background:#6A3DFF;display:inline-flex;align-items:center;justify-content:center}}
p{{font-size:18px;line-height:1.35;color:#C9C2E8;margin-top:6px}}
.wms{{display:grid;gap:16px}}
.wm{{display:grid;grid-template-columns:470px 1fr;align-items:center;gap:26px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);border-radius:30px;padding:16px 26px 16px 16px}}
.wv{{height:128px;border-radius:22px;background:#0F0A2C;display:flex;align-items:center;justify-content:center}}
.wt b{{margin-top:0}}
.wA{{font-family:Bric;font-weight:800;font-size:76px;letter-spacing:-.05em}} .wA b{{display:inline;font-size:inherit;color:#3EF0B0;margin:0}}
.wB{{font-family:ISerifI;font-size:84px;letter-spacing:-.01em}} .wB i{{font-family:Bric;font-style:normal;font-weight:800;font-size:.86em;letter-spacing:-.04em;margin-right:.04em;background:linear-gradient(90deg,#fff 55%,#3EF0B0 56%);-webkit-background-clip:text;color:transparent}}
.wC{{font-family:Unb;font-weight:700;font-size:54px;letter-spacing:.06em}} .wC sup{{font-family:Onest;font-size:.32em;font-weight:800;letter-spacing:.08em;margin-left:.3em;padding:.2em .4em;border-radius:.4em;background:#6A3DFF;vertical-align:top}}
.wD{{font-family:Syne;font-weight:800;font-size:80px;letter-spacing:-.03em;background:linear-gradient(100deg,#B9A6FF,#7B5CFF 45%,#3EF0B0);-webkit-background-clip:text;color:transparent}}
</style><h1>Logo · tour 3</h1><div class="sub">Choisis 1 icône (1, 2 ou 3) + 1 écriture (A, B, C ou D). Exemple : « 1 + B ».</div>
<h2>L'icône</h2><div class="icons">{ic_cells}</div><h2>L'écriture du nom</h2><div class="wms">{wm_cells}</div>'''
out = HERE / 'tour3.html'; out.write_text(html)
subprocess.run(['node','-e',f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1550}}}});await p.goto('file://{out}');await p.waitForTimeout(700);await p.screenshot({{path:'{HERE/'C-Plie-logos-tour3.png'}'}});await b.close()}})()"],check=True)
print('ok')
