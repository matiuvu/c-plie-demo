import re
S='/tmp/claude-0/s/058074136069/scratchpad/'
PH=S+'lux/dl/phosphor/assets/fill/'
def ic(n,c=''):
    s=open(PH+n+'-fill.svg',encoding='utf-8').read(); d=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    return f'<svg class="{c}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">{d}</svg>'
N='\u202f'; B='\u00a0'
def ligne(o,t,s,m,k,c=''):
    return f'<button class="li"><img src="i/{o}.webp" alt="" width="50" height="50"><span><b>{t}</b><small class="{c}">{s}</small></span><span class="m"><b>{m}{B}€</b><small>{k}</small></span></button>'
def ex(f,t,m,s):
    return f'<button class="ex"><img src="i/{f}.webp" alt="" width="720" height="576"><b>{t}</b><small><b>{m}{B}€</b> {s}</small></button>'
jours=''.join(f'<i class="{"auj" if i==0 else ""}{"tard" if i==6 else ""}" style="--i:{i}"><u></u><em>{j}</em></i>' for i,j in enumerate(['Lun','Mar','Mer','Jeu','Ven','Sam','Dim']))
def tab(i,t,on=''): return f'<button class="tb {on}">{ic(i)}<span>{t}</span></button>'
APP=f'''<main id="ap" class="ap">
<div class="df" id="df">
<header><span class="lg"><img src="i/logo.png" width="30" height="30" alt=""><b>C-Plié</b></span><button class="cl" aria-label="Rappels : 2">{ic('bell')}<i>2</i></button></header>
<h1>Bonjour Inès</h1>
<button class="pq" id="pq" aria-label="Scanner un courrier">
<img class="pq-m" src="i/plaque.webp" alt="" width="1360" height="944"><span class="pq-r"></span><span class="pq-b"></span>
<span class="pq-t"><b>Scanner<br>un courrier</b><small>Une photo, et c'est plié.</small></span>
<span class="pt">{ic('camera')}Ouvrir l'appareil</span>
<span class="fe"><span class="fe-l"><img src="i/lettre.webp" alt=""><i class="s1"></i></span><span class="fe-f"></span><i class="co a"></i><i class="co b"></i><i class="co c"></i><i class="co d"></i><span class="fe-v"></span></span>
<span class="af"><span class="ok"><b data-n="2224">2{B}224{B}€</b><small>trouvés pour toi</small></span><span><b data-n="4">4</b><small>à faire</small></span><span><b data-n="1">1</b><small>plié</small></span></span>
</button>
<h2>À faire en premier</h2>
<section class="un"><img class="un-o" src="i/voiture.webp" alt="" width="116" height="116">
<h3>Amende de 45{B}€</h3><p>68{B}€ dès dimanche</p>
<div class="se" aria-label="Encore 6 jours à 45 €, puis 68 €">{jours}</div>
<button class="bt">Voir quoi faire{ic('caret-right')}</button></section>
<button class="lo"><img src="i/sms.webp" alt="" width="58" height="58"><span><b>Un message louche{N}?</b><small>Je te montre les pièges.</small></span>{ic('caret-right')}</button>
<h2>Mes courriers<button>Tout voir</button></h2>
<div class="ls">{ligne('sante','Mutuelle Horizon','Relance prête','140','à récupérer','w')}{ligne('logement','Agence immobilière','Avant le 13 janvier','112','en moins','w')}{ligne('aides','Caf','Prêt à envoyer','487','en moins','v')}{ligne('saisie','Cabinet Varenne','Réponse envoyée','1'+B+'248','en moins')}</div>
<h2>Essaie avec un exemple</h2>
<div class="cr">{ex('carte-saisie','Menace de saisie','1'+B+'248','à contester')}{ex('carte-recouv','Dette internet','69','à ne pas payer')}{ex('carte-impots','Impôts','214','à récupérer')}</div>
<p class="fi">Exemples inventés. C-Plié est indépendant{N}: il n'est affilié à aucun organisme.</p>
</div>
<nav>{tab('house','Accueil','on')}{tab('list-checks','À faire')}<button class="fb" aria-label="Scanner un courrier"><i><img src="i/rond.webp" alt="" width="64" height="64">{ic('camera')}</i><span>Scanner</span></button>{tab('folder','Papiers')}{tab('user','Profil')}</nav><div class="mo" role="status">Maquette{N}: seul l'accueil est dessiné</div>
</main>'''
TETE='''<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>C-Plié, l'accueil</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0B0918"><link rel="stylesheet" href="ac.css"></head><body>'''
open(S+'ac/page/appli.html','w',encoding='utf-8').write(TETE+APP+'<script src="ac.js"></script></body></html>')

PG=TETE.replace("<title>C-Plié, l'accueil</title>","<title>Accueil C-Plié, maquette</title><meta name=\"claude:search\" content=\"Maquette de l'accueil de C-Plié refait, à toucher\">")
open(S+'ac/page/index.html','w',encoding='utf-8').write(PG+APP+'<script src="ac.js"></script></body></html>')
