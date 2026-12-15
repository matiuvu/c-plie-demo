import json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from icones_cplie import icon
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SJ = json.load(open(f'{R}/icones/solar.json'))
def sol(k, st='bold-duotone', size=28, col='currentColor'):
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" style="color:{col}">{SJ["icons"][SJ["map"][k]+"-"+st]}</svg>'
D3 = {'accueil':'house','echeances':'spiral_calendar','scanner':'camera','courriers':'card_index_dividers','profil':'bust_in_silhouette','cloche':'bell','appareil':'camera','importer':'page_facing_up','trouve':'money_bag','premium':'gem_stone','envoyer':'incoming_envelope','protection':'shield','plie':'check_mark_button','alerte':'warning','rechercher':'magnifying_glass_tilted_left','lettre':'envelope'}
NOMS = {'accueil':'Accueil','echeances':'Échéances','scanner':'Scanner','courriers':'Courriers','profil':'Profil','cloche':'Rappels','appareil':'Appareil','importer':'Importer','trouve':'Trouvé','premium':'Premium','envoyer':'Envoyer','protection':'Anti-arnaque','plie':'Plié','alerte':'Risque','rechercher':'Rechercher','lettre':'E-mail'}
rows = ''
for k in NOMS:
    rows += f'''<div class="c"><small>{NOMS[k]}</small>
<span class="a">{icon(k,28,"contour",ink="#17113A")}</span>
<span class="b">{sol(k,"bold-duotone",30,"#6A3DFF")}</span><span class="b2">{sol(k,"bold",30,"#fff")}</span>
<span class="d"><img src="3d/{D3[k]}.png"></span></div>'''
html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Brico;src:url(../fonts/bricolage-grotesque-latin-wght-normal.woff2)}}@font-face{{font-family:Onest;src:url(../fonts/onest-latin-wght-normal.woff2)}}
body{{margin:0;background:#F6F4FC;font-family:Onest;color:#17113A;width:1200px;padding:50px 56px;box-sizing:border-box}}
h1{{font:800 42px Brico;letter-spacing:-.03em;margin:0}}p{{color:#6F6A88;font-size:17px;margin:8px 0 26px}}
.hd,.c{{display:grid;grid-template-columns:150px 1fr 1fr 1fr 1fr;align-items:center;gap:10px}}
.hd{{font:800 15px Onest;color:#6F6A88;padding:0 18px 10px}}.hd b{{color:#17113A;font-size:17px;display:block}}
.g{{display:grid;grid-template-columns:1fr 1fr;gap:10px 18px}}
.c{{grid-template-columns:110px 1fr 1fr 1fr 1fr;background:#fff;border-radius:20px;padding:10px 14px;box-shadow:0 10px 30px -20px rgba(40,20,120,.35)}}
.c small{{font-weight:700;font-size:14px}}.c span{{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;justify-self:center}}
.a{{background:#F3F0FC}}.b{{background:#EFE9FF}}.b2{{background:linear-gradient(135deg,#7E55FF,#3A16C9);box-shadow:0 8px 16px -8px #4A1BE0}}
.d{{background:linear-gradient(160deg,#F7F4FF,#E9E2FF)}}.d img{{width:40px;height:40px;filter:drop-shadow(0 4px 5px rgba(40,10,120,.25))}}
.k{{display:grid;grid-template-columns:110px 1fr 1fr 1fr 1fr;gap:10px;font:800 12.5px Onest;color:#6F6A88;text-align:center;padding:0 14px 10px}}
</style></head><body>
<h1>Quel style d'icônes ?</h1><p>Colonne 1 : nos icônes actuelles (traits fins). Colonnes 2-3 : icônes pleines, le style des applis bancaires. Colonne 4 : vraie 3D.</p>
<div class="g"><div class="k"><span></span><span>1. Actuel</span><span>2. Pleine</span><span>3. Pleine sur violet</span><span>4. 3D</span></div>
<div class="k"><span></span><span>1. Actuel</span><span>2. Pleine</span><span>3. Pleine sur violet</span><span>4. 3D</span></div>{rows}</div>
</body></html>'''
open(f'{R}/icones/comparaison.html','w').write(html)
