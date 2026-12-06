import os, subprocess

from pathlib import Path
BRAND = Path(__file__).resolve().parent.parent
HERE = Path(__file__).resolve().parent
BRIC = BRAND / 'fonts' / 'bricolage-grotesque-latin-wght-normal.woff2'
ONEST = BRAND / 'fonts' / 'onest-latin-wght-normal.woff2'

CONCEPTS = [
    dict(id='1-le-pli', n='01', name='Le Pli', idea='Une coche en papier plié posée sur ton courrier.',
         why='Le nom en une image : le papier est plié, le dossier est coché.', glow='#7B5CFF'),
    dict(id='2-verre', n='02', name='Verre liquide', idea='Un C en verre, traversé par une coche lumineuse.',
         why='Le style des icônes 2026 : verre, lumière, profondeur.', glow='#1FC99A'),
    dict(id='3-sceau', n='03', name='Le Sceau', idea='Un tampon « dossier réglé » sur fond guilloché.',
         why='Les motifs des billets et des papiers officiels, version premium.', glow='#8F74FF'),
    dict(id='4-envol', n='04', name="L'Envol", idea='Un avion en papier qui dessine un C en partant.',
         why='Ton courrier part, et le problème avec.', glow='#6F8BFF'),
]

APPS = [('Agenda', '#FF6B5B', 'cal'), ('Photos', '#F7B733', 'sun'), ('Banque', '#2E7CF6', 'card'),
        ('Notes', '#F5C542', 'lines'), ('Météo', '#38B6FF', 'cloud'), ('Musique', '#FF3E7F', 'note'),
        ('Santé', '#FF5C8A', 'heart')]


def glyph(k):
    w = 'fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"'
    return {
        'cal': f'<rect x="26" y="30" width="48" height="44" rx="8" {w}/><path d="M26 44H74M38 24V34M62 24V34" {w}/>',
        'sun': f'<circle cx="50" cy="50" r="13" {w}/><path d="M50 22V28M50 72V78M22 50H28M72 50H78M30 30L34 34M66 66L70 70M30 70L34 66M66 34L70 30" {w}/>',
        'card': f'<rect x="22" y="32" width="56" height="38" rx="7" {w}/><path d="M22 45H78M32 60H44" {w}/>',
        'lines': f'<path d="M30 34H70M30 50H70M30 66H56" {w}/>',
        'cloud': f'<path d="M36 68H66A12 12 0 0 0 64 44A16 16 0 0 0 34 48A10 10 0 0 0 36 68Z" {w}/>',
        'note': f'<path d="M44 66V30L70 26V60" {w}/><circle cx="38" cy="66" r="7" {w}/><circle cx="64" cy="61" r="7" {w}/>',
        'heart': f'<path d="M50 72C30 58 24 48 28 38C32 28 46 28 50 38C54 28 68 28 72 38C76 48 70 58 50 72Z" {w}/>',
    }[k]


def app_tile(color, k):
    return (f'<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="23" fill="{color}"/>'
            f'<rect width="100" height="100" rx="23" fill="url(#hl)"/>{glyph(k)}'
            f'<defs><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/>'
            f'<stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs></svg>')


def wordmark(size, dark):
    col = '#fff' if dark else '#140E33'
    return (f'<div class="wm" style="font-size:{size}px;color:{col}">C<span class="dash"></span>Plié'
            f'<span class="ia" style="font-size:{size * .34}px">IA</span></div>')


CSS = f'''
@font-face{{font-family:Bric;src:url(file://{BRIC}) format("woff2");font-weight:200 800}}
@font-face{{font-family:Onest;src:url(file://{ONEST}) format("woff2");font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1350px;background:#0B0820;font-family:Onest;color:#fff;overflow:hidden}}
.hero{{position:relative;height:740px;overflow:hidden;background:#0B0820}}
.hero .g1{{position:absolute;left:50%;top:400px;width:900px;height:900px;margin:-450px;border-radius:50%;filter:blur(90px);opacity:.55}}
.hero .grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:54px 54px;mask-image:radial-gradient(circle at 50% 50%,#000 20%,transparent 70%)}}
.tag{{position:absolute;left:56px;top:52px}}
.tag small{{display:block;font-size:20px;letter-spacing:.32em;color:rgba(255,255,255,.55);font-weight:500}}
.tag b{{display:block;font-family:Bric;font-weight:700;font-size:64px;letter-spacing:-.02em;margin-top:6px}}
.idea{{position:absolute;right:56px;top:66px;width:330px;text-align:right;font-size:22px;line-height:1.4;color:rgba(255,255,255,.72)}}
.big{{position:absolute;left:50%;top:200px;width:420px;height:420px;margin-left:-210px;filter:drop-shadow(0 50px 60px rgba(10,0,60,.75)) drop-shadow(0 12px 18px rgba(0,0,0,.35))}}
.refl{{position:absolute;left:50%;top:640px;width:420px;height:420px;margin-left:-210px;transform:scaleY(-1);opacity:.22;mask-image:linear-gradient(to top,#000 0%,transparent 22%);-webkit-mask-image:linear-gradient(to top,#000 0%,transparent 22%)}}
.why{{position:absolute;left:0;right:0;bottom:26px;text-align:center;font-size:21px;color:rgba(255,255,255,.6)}}
.low{{display:grid;grid-template-columns:1fr 410px;gap:26px;padding:30px 40px 40px;height:610px;background:#0B0820}}
.col{{display:flex;flex-direction:column;gap:20px}}
.card{{border-radius:34px;padding:30px 34px;display:flex;align-items:center;gap:22px}}
.light{{background:#F6F4FF}}
.darkc{{background:#16112E;border:1px solid rgba(255,255,255,.08)}}
.card img{{width:104px;height:104px;filter:drop-shadow(0 10px 14px rgba(40,10,140,.35))}}
.wm{{font-family:Bric;font-weight:700;letter-spacing:-.035em;display:flex;align-items:center;line-height:1}}
.dash{{display:inline-block;width:.28em;height:.13em;border-radius:.1em;background:linear-gradient(90deg,#8B6BFF,#3DEBB0);margin:0 .06em;transform:translateY(.06em)}}
.ia{{font-family:Onest;font-weight:700;letter-spacing:.04em;margin-left:.35em;padding:.22em .45em;border-radius:.5em;background:linear-gradient(135deg,#7B5CFF,#4B2BE0);color:#fff;align-self:flex-start;margin-top:.1em}}
.sizes{{background:#16112E;border:1px solid rgba(255,255,255,.08);border-radius:34px;padding:24px 30px;display:flex;align-items:flex-end;gap:26px;flex:1}}
.sizes div{{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:16px;color:rgba(255,255,255,.5)}}
.phone{{border-radius:58px;border:12px solid #050409;background:#000;overflow:hidden;position:relative;height:540px}}
.wall{{position:absolute;inset:0;background:radial-gradient(circle at 20% 15%,#FFC7B8 0,transparent 45%),radial-gradient(circle at 85% 30%,#C9B6FF 0,transparent 50%),radial-gradient(circle at 40% 85%,#9FD8FF 0,transparent 55%),#E9E2F7}}
.status{{position:relative;display:flex;justify-content:space-between;padding:22px 34px 0;font-weight:600;font-size:19px;color:#1a1530}}
.island{{position:absolute;left:50%;top:16px;width:118px;height:34px;margin-left:-59px;background:#000;border-radius:20px}}
.apps{{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:26px 0;padding:44px 18px 0}}
.app{{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:15px;color:#1a1530;font-weight:500}}
.app svg,.app img{{width:72px;height:72px;filter:drop-shadow(0 4px 8px rgba(30,10,80,.18))}}
.app.me span{{font-weight:700}}
.dock{{position:absolute;left:14px;right:14px;bottom:14px;height:104px;border-radius:38px;background:rgba(255,255,255,.38);border:1px solid rgba(255,255,255,.6);display:flex;align-items:center;justify-content:space-around}}
.dock svg{{width:68px;height:68px}}
.badge{{position:absolute;top:-6px;right:-6px;width:26px;height:26px;border-radius:50%;background:#FF3B30;color:#fff;font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid #E9E2F7}}
'''


def board(c):
    ic = f'../svg/{c["id"]}.svg'
    apps = []
    order = [APPS[0], APPS[1], None, APPS[2], APPS[3], APPS[4], APPS[5], APPS[6]]
    for a in order:
        if a is None:
            apps.append(f'<div class="app me"><div style="position:relative"><img src="{ic}"><i class="badge">1</i></div><span>C-Plié</span></div>')
        else:
            apps.append(f'<div class="app">{app_tile(a[1], a[2])}<span>{a[0]}</span></div>')
    dock = ''.join(app_tile(col, k) for col, k in [('#34C759', 'heart'), ('#0A84FF', 'cloud'), ('#5856D6', 'note'), ('#FF9500', 'lines')])
    html = f'''<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>
<div class="hero"><div class="g1" style="background:{c["glow"]}"></div><div class="grid"></div>
<div class="tag"><small>PISTE {c["n"]}</small><b>{c["name"]}</b></div>
<div class="idea">{c["idea"]}</div>
<img class="refl" src="{ic}"><img class="big" src="{ic}">
<div class="why">{c["why"]}</div></div>
<div class="low"><div class="col">
<div class="card light"><img src="{ic}">{wordmark(66, False)}</div>
<div class="card darkc"><img src="{ic}">{wordmark(66, True)}</div>
<div class="sizes"><div><img src="{ic}" width="88"><span>88</span></div><div><img src="{ic}" width="60"><span>60</span></div><div><img src="{ic}" width="40"><span>40</span></div><div><img src="{ic}" width="24"><span>24</span></div><div><img src="{ic}" width="16"><span>16</span></div></div>
</div>
<div class="phone"><div class="wall"></div><div class="island"></div><div class="status"><span>9:41</span><span>●●● 100%</span></div>
<div class="apps">{''.join(apps)}</div><div class="dock">{dock}</div></div>
</div></body></html>'''
    p = str(HERE / f'board-{c["id"]}.html')
    open(p, 'w').write(html)
    subprocess.run(['python3', str(HERE / 'shot.py'), p, str(BRAND / 'planches' / f'C-Plie-logo-{c["n"]}.png'), '1080', '1350', '1'], check=True)


import sys
os.makedirs(BRAND / 'planches', exist_ok=True)
if __name__ == "__main__":
    for c in CONCEPTS:
        if len(sys.argv) < 2 or c['n'] in sys.argv[1:]:
            board(c)
    print('done')
