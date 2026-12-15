import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from icones_cplie import ICONS, icon
from illus_cplie import ALL, CSS
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# fichiers SVG
for n in ICONS:
    for m in ('contour', 'actif'):
        s = icon(n, 24, m, ink='#17113A').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ', 1).replace('var(--ring,#fff)', '#fff')
        open(f'{R}/icones/{n}-{m}.svg', 'w').write(s)
for n, f in ALL.items():
    open(f'{R}/icones/illu-{n}.svg', 'w').write(f())
NOMS = {'accueil':'Accueil','echeances':'Échéances','scanner':'Scanner','courriers':'Courriers','profil':'Profil','cloche':'Rappels','appareil':'Appareil','importer':'Importer','trouve':'Trouvé','premium':'Premium','envoyer':'Envoyer','protection':'Anti-arnaque','plie':'Plié','alerte':'Risque','rechercher':'Rechercher','lettre':'E-mail'}
cells = ''.join(f'<div class="c"><div class="r"><span class="a">{icon(n,28,"contour",ink="#17113A")}</span><span class="b">{icon(n,28,"actif")}</span><span class="v">{icon(n,28,"blanc")}</span></div><small>{NOMS[n]}</small></div>' for n in ICONS)
TIT={'aucun-courrier':'Aucun courrier','rien-a-surveiller':'Rien à surveiller','tout-est-plie':'Tout est plié','trouve-pour-toi':'Trouvé pour toi'}
ill = ''.join(f'<div class="il">{f()}<small>{TIT[n]}</small></div>' for n, f in ALL.items())
html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Brico;src:url(../fonts/bricolage-grotesque-latin-wght-normal.woff2)}}@font-face{{font-family:Onest;src:url(../fonts/onest-latin-wght-normal.woff2)}}
body{{margin:0;background:#F6F4FC;font-family:Onest;color:#17113A;width:1200px;padding:56px 60px;box-sizing:border-box}}
h1{{font:800 44px Brico;letter-spacing:-.03em;margin:0}}h2{{font:800 24px Brico;margin:44px 0 18px}}p{{color:#6F6A88;font-size:17px;margin:8px 0 0}}
.g{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}}
.c{{background:#fff;border-radius:22px;padding:18px;box-shadow:0 10px 30px -18px rgba(40,20,120,.35)}}
.r{{display:flex;gap:12px}}.r span{{width:56px;height:56px;border-radius:16px;display:grid;place-items:center}}
.a{{background:#F3F0FC}}.b{{background:#F3F0FC}}.v{{background:linear-gradient(135deg,#7E55FF,#3A16C9)}}
.c small,.il small{{display:block;margin-top:10px;font-weight:700;font-size:15px}}
.ils{{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}}.il{{background:#fff;border-radius:22px;padding:14px;text-align:center;box-shadow:0 10px 30px -18px rgba(40,20,120,.35)}}
.il svg{{width:100%;height:auto}}.leg{{display:flex;gap:22px;margin-top:14px;color:#6F6A88;font-size:14px;font-weight:600}}
{CSS}</style></head><body>
<h1>Icônes et illustrations C-Plié</h1><p>Signature : le coin plié sur tout ce qui est papier, et le point menthe du logo sur l'icône active.</p>
<h2>16 icônes</h2><div class="leg"><span>1. Normale</span><span>2. Active (dégradé + point menthe)</span><span>3. Sur fond violet</span></div><br>
<div class="g">{cells}</div>
<h2>4 illustrations (animées dans l'appli)</h2><div class="ils">{ill}</div>
</body></html>'''
open(f'{R}/icones/planche.html', 'w').write(html)
