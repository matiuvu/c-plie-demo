"""Planche de présentation du logo « Le Ruban » -> C-Plie-logo-final.png"""
import subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; B = HERE.parent
sys.path.insert(0, str(HERE)); import ruban
BRIC = B / 'fonts' / 'bricolage-grotesque-latin-wght-normal.woff2'
ONEST = B / 'fonts' / 'onest-latin-wght-normal.woff2'
SYNE = B / 'fonts' / 'syne-800.woff2'
ic = lambda s, k: ruban.lumiere(k).replace('<svg ', f'<svg width="{s}" height="{s}" ', 1)
wm = lambda s, col: f'<div class="wm {"dk" if col == "#FFFFFF" else "lt"}" style="font-size:{s}px"><span>{ic(s*1.15, "w"+str(s)+col[1:])}</span><em>C-Plié</em><sup>IA</sup></div>'
apps = [('#FF6B5B','Agenda'),('#F7B733','Photos'),(None,'C-Plié'),('#2E7CF6','Banque'),('#38B6FF','Météo'),('#22C55E','Santé'),('#FF3E7F','Musique'),('#A3A3A3','Réglages')]
grid = ''.join(f'<div class="ap">{ic(118,"g") if c is None else f"<div class=t style=background:{c}></div>"}<small>{n}</small></div>' for c, n in apps)
html = f'''<!doctype html><meta charset="utf-8"><style>
@font-face{{font-family:Bric;src:url(file://{BRIC}) format("woff2");font-weight:200 800}}
@font-face{{font-family:Syne;src:url(file://{SYNE}) format("woff2");font-weight:800}}
@font-face{{font-family:Onest;src:url(file://{ONEST}) format("woff2");font-weight:100 900}}
*{{box-sizing:border-box;margin:0}}
body{{width:1080px;height:1350px;background:radial-gradient(circle at 50% 22%,#2C1C78,#0B0820 62%);font-family:Onest;color:#fff;overflow:hidden}}
.top{{height:700px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;padding-top:110px;position:relative}}
.top>svg{{filter:drop-shadow(0 40px 60px rgba(0,0,0,.6)) drop-shadow(0 0 80px rgba(123,92,255,.35))}}
.top p{{font-size:27px;color:#C9C2E8;text-align:center;line-height:1.4}} .top p b{{color:#fff}}
.k{{position:absolute;left:56px;top:50px;font-size:20px;letter-spacing:.3em;color:rgba(255,255,255,.5)}}
.k b{{display:block;font-family:Bric;font-size:60px;letter-spacing:-.03em;color:#fff;margin-top:6px}}
.row{{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:0 40px}}
.card{{border-radius:32px;height:150px;display:flex;align-items:center;justify-content:center}}
.l{{background:#F6F3FF}} .d{{background:#140E33;border:1px solid rgba(255,255,255,.08)}}
.wm{{display:flex;align-items:center;font-family:Syne;font-weight:800;letter-spacing:-.03em;line-height:1}}
.wm em{{font-style:normal;-webkit-background-clip:text;color:transparent;background-image:linear-gradient(100deg,#C9B8FF,#8B6BFF 45%,#3EF0B0)}} .wm.lt em{{background-image:linear-gradient(100deg,#6A3DFF,#4318D1 45%,#0FB57E)}}
.wm span{{margin-right:.32em;display:flex}} .wm i{{display:inline-block;width:.3em;height:.12em;border-radius:.1em;background:linear-gradient(90deg,#8F6BFF,#3EF0B0);margin:0 .07em;transform:translateY(.06em)}}
.wm sup{{font-family:Onest;font-size:.3em;font-weight:800;letter-spacing:.06em;margin-left:.28em;align-self:flex-start;padding:.22em .4em .18em;border-radius:.45em;background:linear-gradient(135deg,#8F6BFF,#5122EE);color:#fff;line-height:1}}
.ph{{margin:24px 40px 0;height:400px;border-radius:32px;background:linear-gradient(160deg,#E9E2FF,#FBD9EC 60%,#D7F5EA);display:grid;grid-template-columns:repeat(4,1fr);padding:40px 50px;row-gap:30px}}
.ap{{display:flex;flex-direction:column;align-items:center;gap:10px}} .ap small{{font-size:21px;color:#2A2440;font-weight:600}}
.t{{width:118px;height:118px;border-radius:27px;opacity:.85}}
</style>
<div class="top"><div class="k">LOGO<b>C-Plié</b></div>{ic(330,"big")}
<p>Un <b>C en papier plié</b> en deux : c'est le « plié ».<br>Le point menthe dit <b>« c'est réglé, point final. »</b></p></div>
<div class="row"><div class="card l">{wm(56,"#140E33")}</div><div class="card d">{wm(56,"#FFFFFF")}</div></div>
<div class="ph">{grid}</div>'''
out = HERE / 'planche.html'; out.write_text(html)
subprocess.run(['node','-e',f"const {{chromium}}=require('playwright');(async()=>{{const b=await chromium.launch();const p=await b.newPage({{viewport:{{width:1080,height:1350}}}});await p.goto('file://{out}');await p.waitForTimeout(500);await p.screenshot({{path:'{HERE/'C-Plie-logo-final.png'}'}});await b.close()}})()"],check=True)
print('ok')
