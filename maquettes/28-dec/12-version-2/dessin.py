import re,json,glob
S='/tmp/claude-0/s/058074136069/scratchpad/'
A=glob.glob(S+'mq11/pk/phosphor*/package/assets/')[0]
B={'lettre':'2e05baf92e705010b96c2c6fc835b3a3','arvel':'8af1c59cbf82ce29483cfa34f1ff3159','voiture':'0179d60c9e0418a67d18857836540dd2','dette':'cf89e562e044a1107a257457858e5a19','aides':'ee2b6b9f8d01b79b33624a31a8e8dbed','logement':'aac7de83af1b1ccbc78b0afad3bc1124','impots':'d8a55e92a51518bee2269176bcf97a45','sante':'c20272ac59c81c47a9aad77b7434364f','banque':'3e27ae29b600d7bba16780fa56533bd5','envoi':'a14557c72efe81ab55697acd1c0c950e','logo':'aa6e3849ebe745f6919dc64cd7099afd','police':'73e9156e550909f06f87fd89beaff1c9','a1':'1c87b937d357838e349ab2b77e0527f3','a2':'b7f4a92e90912fa9c2e754f844f581ae','a3':'294f4af2ec706f170182d931ca77c4e0','a4':'0534b086c25bcc57f1bcea7058507e08'}
b=lambda n:'/_blob/'+B[n]
def ic(n,t,st=''):
    w,f=n.split('/'); s=open(f'{A}{w}/{f}.svg').read(); p=re.search(r'<svg[^>]*>(.*)</svg>',s,re.S).group(1)
    p=re.sub(r'<(path|circle|rect|line|polyline|polygon)([^>]*?)/>',r'<\1\2></\1>',p)
    return f'<svg width="{t}" height="{t}" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true" style="display: block; flex: none{"; "+st if st else ""}">{p}</svg>'
N='\u00a0'
NUIT,LIG,INK,IN2='#0E0A1F','#292246','#F7F5FF','#B5AECF'
VIO='radial-gradient(130% 110% at 96% 0%, #8662FF 0%, #6338F2 40%, #4A22D0 100%)'
T="font-family: 'Bricolage Grotesque', Figtree, sans-serif; font-weight: 700; letter-spacing: -0.02em"
def page(titre,corps,css='',js='return {};',w=360,h=648,fond=NUIT,extra=''):
    return f'''<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{titre}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=Figtree:wght@400;500;600;700&display=swap">
<style>
@font-face{{font-family:Logo;src:url({b('police')}) format("woff2");font-weight:800}}
body{{margin:0}}
a{{color:inherit;text-decoration:none}}a:hover{{color:inherit}}
button{{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:left}}
a:active,button:active{{opacity:.72}}
:focus-visible{{outline:3px solid #4AE3A5;outline-offset:2px}}
{css}@media (prefers-reduced-motion:reduce){{*{{animation:none!important;transition:none!important}}}}
</style>
</helmet>
<div style="position: relative; width: {w}px; height: {h}px; box-sizing: border-box; overflow: hidden; background: {fond}; color: {INK}; font-family: Figtree, sans-serif; font-size: 14px; line-height: 20px; -webkit-font-smoothing: antialiased">
{corps}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":{w},"height":{h}}}}}'>
class Component extends DCLogic {{
{extra}renderVals() {{ {js} }}
}}
</script>
</body>
</html>
'''
def rond(i,label,href=None,fond='rgba(20,12,48,.34)',t=20):
    s=f'display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: {fond}; color: #fff; flex: none; position: relative'
    return f'<a href="{href}" aria-label="{label}" style="{s}">{ic(i,t)}</a>' if href else f'<button aria-label="{label}" style="{s}">{ic(i,t)}</button>'
def ligne(o,n,q,qc,m,s,sc=IN2,href=None,der=False):
    t='a' if href else 'button'
    return f'''<{t}{f' href="{href}"' if href else ''} style="display: flex; align-items: center; gap: 14px; width: 100%; height: 66px">
<img src="{b(o)}" alt="" style="width: 44px; height: 44px; flex: none">
<span style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex: 1; min-width: 0; height: 100%; box-sizing: border-box; border-bottom: 1px solid {'transparent' if der else LIG}">
<span style="display: flex; flex-direction: column; gap: 1px; min-width: 0"><span style="font-size: 16px; line-height: 21px; font-weight: 600; white-space: nowrap">{n}</span><span style="color: {qc}; white-space: nowrap">{q}</span></span>
<span style="display: flex; flex-direction: column; gap: 1px; text-align: right; flex: none"><span style="font-size: 16px; line-height: 21px; font-weight: 600">{m}</span><span style="color: {sc}">{s}</span></span>
</span></{t}>'''
def barre(on):
    def o(i,l,h=None):
        a=l==on; c='#fff' if a else '#A69FC4'; t='a' if h and not a else 'button'
        return f'<{t}{f" href={chr(34)}{h}{chr(34)}" if t=="a" else ""} style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 6px; height: 54px; color: {c}; font-size: 12px; line-height: 15px; font-weight: {600 if a else 500}">{ic(("fill/" if a else "regular/")+i+("-fill" if a else ""),25)}<span>{l}</span></{t}>'
    return f'''<nav aria-label="Menu" style="position: absolute; left: 0; right: 0; bottom: 0; height: 76px; box-sizing: border-box; padding: 4px 8px 8px; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); align-items: center; background: #15102B; border-top: 1px solid {LIG}">
{o('house','Accueil','Main.dc.html')}
{o('check-circle','À faire')}
<a href="Scanner.dc.html" style="display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 3px; height: 54px; color: #fff; font-size: 12px; line-height: 15px; font-weight: 600"><span style="display: grid; place-items: center; width: 56px; height: 34px; border-radius: 17px; background: #6D45FF">{ic('bold/scan-bold',22)}</span><span>Scanner</span></a>
{o('folder','Papiers','Papiers.dc.html')}
{o('user','Profil')}
</nav>'''
def coins(c='#fff',t=22,e=3):
    s=f'position: absolute; width: {t}px; height: {t}px; box-sizing: border-box; border: {e}px solid {c}'
    return ''.join(f'<span style="{s}; {p}"></span>' for p in('left: 0; top: 0; border-right: 0; border-bottom: 0; border-radius: 9px 0 0 0','right: 0; top: 0; border-left: 0; border-bottom: 0; border-radius: 0 9px 0 0','right: 0; bottom: 0; border-left: 0; border-top: 0; border-radius: 0 0 9px 0','left: 0; bottom: 0; border-right: 0; border-top: 0; border-radius: 0 0 0 9px'))
E=N+'€'
F={}
F['Main']=page('Accueil',f'''<header style="position: absolute; inset: 0 0 auto; height: 304px; border-radius: 0 0 28px 28px; background: {VIO}">
<div style="display: flex; align-items: center; gap: 8px; height: 44px; padding: 14px 16px 0 20px"><img src="{b('logo')}" alt="" style="width: 38px; height: 38px; margin-left: -6px"><span style="flex: 1; font-family: Logo, 'Bricolage Grotesque', sans-serif; font-weight: 800; font-size: 20px; letter-spacing: -0.04em">C-Plié</span><button aria-label="4 rappels" style="display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; background: rgba(20,12,48,.26); position: relative">{ic('fill/bell-fill',21)}<span style="position: absolute; right: -1px; top: -2px; min-width: 19px; height: 19px; border-radius: 10px; background: #fff; color: #3B17B8; font-size: 12px; line-height: 19px; font-weight: 700; text-align: center">4</span></button></div>
<div style="position: absolute; left: 20px; top: 70px; width: 210px"><p style="margin: 0 0 4px; font-size: 15px; color: #E4DBFF">Bonjour Inès</p><h1 style="margin: 0; {T}; font-size: 31px; line-height: 35px">Une photo,<br>et c’est plié.</h1><p style="margin: 10px 0 0; font-size: 15px; line-height: 21px; color: #E4DBFF">Lettre, e-mail ou SMS</p></div>
<div style="position: absolute; right: 18px; top: 68px; width: 138px; height: 150px">
<div style="position: absolute; inset: 4px 2px; overflow: hidden"><img src="{b('lettre')}" alt="" style="position: absolute; left: -9px; top: 8px; width: 150px; filter: drop-shadow(0 10px 14px rgba(20,4,90,.38))"><span class="rayon" style="position: absolute; left: 0; right: 0; top: 0; height: 74px; background: linear-gradient(180deg, rgba(74,227,165,0), rgba(74,227,165,.42)); border-bottom: 2px solid #5CF2B4; box-sizing: border-box"></span></div>{coins()}</div>
<a href="Scanner.dc.html" style="position: absolute; left: 20px; right: 20px; bottom: 16px; height: 54px; display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: 18px; background: #fff; color: #3B17B8; font-size: 17px; font-weight: 700">{ic('fill/camera-fill',24)}Scanner un courrier</a>
</header>
<section style="position: absolute; left: 20px; right: 20px; top: 304px">
<div style="display: flex; align-items: center; justify-content: space-between; height: 56px; padding-top: 6px; box-sizing: border-box"><h2 style="margin: 0; {T}; font-size: 21px; line-height: 26px">À faire en premier</h2><a href="Papiers.dc.html" style="color: #C2B0FF; font-size: 15px; font-weight: 600; padding: 12px 0">Tout voir</a></div>
{ligne('voiture','Amende de vitesse','Plus que 5 jours','#FF9DAE','45'+E,'puis 68'+E)}
{ligne('dette','Arvel','Avant le 8 janvier',IN2,'289'+E,'69'+E+' en trop','#5BE8AE','Courrier.dc.html',True)}
<div style="display: flex; align-items: center; justify-content: space-between; height: 54px; margin-top: 6px; padding: 0 16px; border-radius: 16px; background: #0F2E2A; font-size: 15px"><span style="color: #CFF7E6">Trouvé pour toi en tout</span><span style="color: #5BE8AE; font-size: 18px; font-weight: 700">2{N}224{E}</span></div>
</section>
{barre('Accueil')}''','@keyframes r{0%{transform:translateY(-76px)}100%{transform:translateY(146px)}}.rayon{transform:translateY(8px);animation:r 2.4s cubic-bezier(.45,.05,.55,.95) .4s 4 alternate}\n')
K=360/980
F['Courrier']=page('Ton courrier',f'''<div style="position: absolute; inset: 0 0 auto; height: 216px; overflow: hidden; background: #EDEAE0"><img src="{b('arvel')}" alt="La lettre d’Arvel, avec 69 € de frais de recouvrement" style="position: absolute; left: -58px; top: -211px; width: 480px">
<span class="cadre" style="position: absolute; left: 13px; top: 94px; width: 334px; height: 30px; box-sizing: border-box; border-radius: 8px; border: 2.500px solid #17A673; background: rgba(74,227,165,.26); transform: rotate(-.5deg)"></span>
<span style="position: absolute; inset: 0 0 auto; height: 64px; background: {NUIT}"></span>
<span style="position: absolute; left: 141px; top: 98px; height: 22px; padding: 0 10px; border-radius: 6px; background: #0B7D55; color: #fff; font-size: 13px; line-height: 22px; font-weight: 700">Pas à toi de payer</span></div>
<div style="position: absolute; left: 12px; right: 12px; top: 10px; display: flex; align-items: center; justify-content: space-between">{rond('bold/caret-left-bold','Retour','Main.dc.html','#241D45')}<span style="font-size: 17px; line-height: 22px; font-weight: 700">Arvel Recouvrement</span>{rond('fill/speaker-high-fill','Écouter',None,'#241D45')}</div>
<main style="position: absolute; left: 0; right: 0; top: 192px; bottom: 0; border-radius: 24px 24px 0 0; background: {NUIT}; padding: 20px 20px 0">
<h1 style="margin: 0; {T}; font-size: 30px; line-height: 34px">Ne paie pas tout.<br>69{E} sont en trop.</h1>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0; margin-top: 14px; padding: 12px 0; border-radius: 20px; background: #1B1536">
<div style="padding: 0 16px"><p style="margin: 0; color: {IN2}">Ils demandent</p><p style="margin: 2px 0 0; {T}; font-size: 28px; line-height: 34px; color: {IN2}">289{E}</p></div>
<div style="padding: 0 16px; border-left: 1px solid #352C5A"><p style="margin: 0; color: {IN2}">Sans les frais</p><p style="margin: 2px 0 0; {T}; font-size: 28px; line-height: 34px; color: #5BE8AE">220{E}</p></div></div>
<div style="display: flex; align-items: center; justify-content: space-between; height: 52px; margin-top: 4px; border-bottom: 1px solid {LIG}; font-size: 16px"><span style="color: {IN2}">Réponds avant</span><span style="font-weight: 600">vendredi 8 janvier</span></div>
<button style="display: flex; align-items: center; justify-content: space-between; width: 100%; height: 52px; border-bottom: 1px solid {LIG}; font-size: 16px"><span style="font-weight: 600">Pourquoi 69{E} en trop ?</span>{ic('bold/caret-right-bold',18,'color: #A69FC4')}</button>
<button style="display: flex; align-items: center; justify-content: space-between; width: 100%; height: 52px; font-size: 16px"><span style="font-weight: 600">La lettre en mots simples</span>{ic('bold/caret-right-bold',18,'color: #A69FC4')}</button>
</main>
<footer style="position: absolute; left: 0; right: 0; bottom: 0; padding: 8px 16px 16px; background: {NUIT}">
<a href="Reponse.dc.html" ref="{{{{ lien }}}}" onPointerDown="{{{{ prend }}}}" onPointerMove="{{{{ tire }}}}" onPointerUp="{{{{ lache }}}}" onPointerCancel="{{{{ lache }}}}" onDragStart="{{{{ non }}}}" aria-label="Débloquer ma solution, 1,99 euro" style="position: relative; display: block; height: 66px; border-radius: 33px; overflow: hidden; touch-action: pan-y; user-select: none; background: linear-gradient(180deg, #FFFFFF 0%, #EEEAF7 18%, #CFC8E2 62%, #B7AFD0 100%); box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgba(60,40,120,.35), 0 0 0 1px rgba(255,255,255,.18)">
<span style="position: absolute; inset: 0 52px 0 66px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #1B0F4A; font-size: 17px; line-height: 21px; font-weight: 700; white-space: nowrap">Débloquer ma solution<span style="font-size: 14px; line-height: 18px; font-weight: 600; color: #493C78">Clé en main, 1,99{E}</span></span>
<span style="position: absolute; right: 18px; top: 23px; color: #5A4C8C; display: flex">{ic('bold/caret-double-right-bold',20)}</span>
<span ref="{{{{ bouton }}}}" class="med" style="position: absolute; left: 6px; top: 6px; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(160deg, #fff 6%, #EFEEF4 28%, #B4B1C4 66%, #9390A6 84%, #DAD8E4); box-shadow: 0 2px 5px rgba(30,15,80,.4)"><span style="display: grid; place-items: center; width: 45px; height: 45px; border-radius: 50%; background: radial-gradient(100% 100% at 32% 8%, #4F38CC, #1D1160 52%, #0B0628)"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19.500 8.600A8.700 8.700 0 1 0 19.500 23.400" stroke="#EDE8FF" stroke-width="4.400"></path><path d="M13.500 16H27M22.500 11.500 27 16l-4.500 4.500" stroke="#4AE3A5" stroke-width="3"></path></svg></span></span></a>
</footer>''','@keyframes c{from{clip-path:inset(0 100% 0 0 round 8px)}}.cadre{animation:c .7s cubic-bezier(.3,.7,.3,1) .5s backwards}@keyframes m{0%,100%{transform:none}50%{transform:translateX(9px)}}.med{animation:m 1.6s ease-in-out 1.4s 3}\n',
'return { lien: this.lien, bouton: this.bouton, prend: this.prend, tire: this.tire, lache: this.lache, non: (e) => e.preventDefault() };',extra='''lien = { current: null }; bouton = { current: null }; x = null; d = 0;
prend = (e) => { this.x = e.clientX; this.d = 0; const b = this.bouton.current; if (b) { b.style.animation = 'none'; b.style.transition = 'none'; } };
tire = (e) => { if (this.x === null) return; const l = this.lien.current, b = this.bouton.current; if (!l || !b) return; const k = l.getBoundingClientRect().width / l.offsetWidth || 1; const max = l.offsetWidth - 66; this.d = Math.max(0, Math.min(max, (e.clientX - this.x) / k)); b.style.transform = 'translateX(' + this.d + 'px)'; };
lache = () => { if (this.x === null) return; this.x = null; const l = this.lien.current, b = this.bouton.current; if (!l || !b) return; if (this.d > (l.offsetWidth - 66) * 0.7) { l.click(); } b.style.transition = 'transform .28s cubic-bezier(.3,.7,.3,1)'; b.style.transform = 'none'; };
''')
par=lambda t:f'<p style="margin: 0 0 12px">{t}</p>'
def etape(n,t,on):
    return f'<span style="display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; color: {"#fff" if on else "#D9CEFF"}; white-space: nowrap"><span style="display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: {"#fff" if on else "rgba(20,12,48,.3)"}; color: {"#3B17B8" if on else "#fff"}; font-size: 13px; font-weight: 700">{n}</span>{t}</span>'
F['Reponse']=page('Ta réponse',f'''<div style="position: absolute; inset: 0; background: {VIO}"></div>
<div style="position: absolute; left: 12px; right: 12px; top: 12px; display: flex; justify-content: space-between">{rond('bold/caret-left-bold','Retour','Courrier.dc.html','rgba(20,12,48,.26)')}{rond('fill/speaker-high-fill','Écouter',None,'rgba(20,12,48,.26)')}</div>
<div style="position: absolute; left: 20px; right: 20px; top: 64px"><h1 style="margin: 0; {T}; font-size: 30px; line-height: 34px">Ta réponse est prête.</h1><div style="display: flex; justify-content: space-between; margin-top: 12px">{etape(1,'Envoie',1)}{etape(2,'Paie 220'+E,0)}{etape(3,'C’est plié',0)}</div></div>
<article style="position: absolute; left: 16px; right: 16px; top: 156px; bottom: 0; box-sizing: border-box; padding: 18px 20px 0; border-radius: 6px 6px 0 0; background: #FFFFFF; color: #221B3D; font-size: 14.5px; line-height: 21px; box-shadow: 0 -2px 26px rgba(20,4,90,.3)">
<div style="display: flex; flex-direction: column; gap: 5px; padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid #E3DFF0"><span><span style="color: #655D84">À</span> contact@arvel.example</span><span style="font-weight: 700">Je conteste vos frais de recouvrement, dossier ARV-55120</span></div>
{par('Madame, Monsieur,')}{par('<span style="background: #C9F7E2; box-shadow: 0 0 0 3px #C9F7E2; border-radius: 1px">Je conteste les 69,00'+E+' de frais</span> de votre courrier du 22'+N+'décembre 2026. Selon l’article L111-8 du code des procédures civiles d’exécution, sans décision d’un juge, ils restent à la charge du créancier.')}{par('Je vous demande de les retirer et de me confirmer par écrit le montant de 220,00'+E+'.')}{par('Cordialement,<br>Inès Moreau')}
</article>
<footer style="position: absolute; left: 0; right: 0; bottom: 0; box-sizing: border-box; height: 84px; padding: 12px 16px 18px; display: flex; gap: 10px; background: {NUIT}; border-top: 1px solid {LIG}">
<a href="mailto:contact@arvel.example" style="flex: 1; display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: 18px; background: #6D45FF; color: #fff; font-size: 17px; font-weight: 700">{ic('fill/paper-plane-tilt-fill',22)}Envoyer l’e-mail</a>
<button aria-label="Modifier" style="display: grid; place-items: center; width: 60px; border-radius: 18px; background: #241D45; color: #fff">{ic('fill/pencil-simple-fill',22)}</button></footer>''')
def pochette(o,t,n,k):
    return f'''<button style="position: relative; width: 126px; height: 118px; flex: none; color: #fff"><svg width="126" height="118" viewBox="0 0 126 118" aria-hidden="true" style="position: absolute; inset: 0"><path d="M0 24a12 12 0 0 1 12-12h26c4 0 7 1.500 9.500 4.500L54 24h60a12 12 0 0 1 12 12v70a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#4420BE"></path><path d="M12 38a8 8 0 0 1 8-8h86a8 8 0 0 1 8 8v40H12z" fill="#EFEBFB"></path></svg><img src="{b(o)}" alt="" style="position: absolute; right: 14px; top: 2px; width: 62px; height: 62px"><svg width="126" height="118" viewBox="0 0 126 118" aria-hidden="true" style="position: absolute; inset: 0"><path d="M0 62a12 12 0 0 1 12-12h102a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#6A41F5"></path></svg><span style="position: absolute; left: 14px; bottom: 11px; display: flex; flex-direction: column"><span style="font-size: 16px; line-height: 21px; font-weight: 700">{t}</span><span style="color: #E9E1FF">{n}</span></span></button>'''
F['Papiers']=page('Mes papiers',f'''<div style="display: flex; align-items: center; gap: 8px; padding: 14px 16px 0 20px"><h1 style="flex: 1; margin: 0; {T}; font-size: 30px; line-height: 44px">Mes papiers</h1>{rond('bold/magnifying-glass-bold','Chercher',None,'#241D45')}{rond('bold/plus-bold','Ajouter','Scanner.dc.html','#241D45')}</div>
<div style="display: flex; gap: 12px; padding: 16px 20px 0; overflow-x: auto; scrollbar-width: none">{pochette('logement','Logement','3 papiers',0)}{pochette('banque','Banque','5 papiers',1)}{pochette('sante','Santé','2 papiers',2)}{pochette('impots','Impôts','4 papiers',3)}</div>
<section style="position: absolute; left: 20px; right: 20px; top: 210px">
<h2 style="margin: 0; {T}; font-size: 21px; line-height: 26px; padding-bottom: 6px">En cours</h2>
{ligne('voiture','Amende de vitesse','Plus que 5 jours','#FF9DAE','45'+E,'puis 68'+E)}{ligne('dette','Arvel','Avant le 8 janvier',IN2,'289'+E,'69'+E+' en trop','#5BE8AE','Courrier.dc.html')}{ligne('aides','Caf','Avant le 15 janvier',IN2,'487'+E,'à vérifier',IN2,None,True)}
<h2 style="margin: 16px 0 0; {T}; font-size: 21px; line-height: 26px; padding-bottom: 6px">C’est plié</h2>
{ligne('impots','Impôts','Reçu le 21 décembre',IN2,'+214'+E,'remboursés','#5BE8AE',None,True)}
</section>
{barre('Papiers')}''')
def trouve(l,t,w,h,d): return f'<span style="position: absolute; left: {l}px; top: {t}px; width: {w}px; height: {h}px; border-radius: 6px; box-shadow: 0 0 0 2px #17A673; background: rgba(74,227,165,.26); animation: t .3s ease-out {d}s backwards"></span>'
def lu(a,v,c,d,der=0): return f'<div style="display: flex; align-items: center; justify-content: space-between; height: 42px; font-size: 16px; border-bottom: 1px solid {"transparent" if der else "#2B2644"}; animation: t .3s ease-out {d}s backwards"><span style="color: #B5AECF">{a}</span><span style="font-weight: 600; color: {c}">{v}</span></div>'
F['Scanner']=page('Scanner',f'''<div style="position: absolute; left: 0; right: 0; top: 58px; height: 452px; overflow: hidden"><img src="{b('arvel')}" alt="La lettre posée sur une table" style="position: absolute; left: 0; top: -36px; width: 360px; height: 480px">
{trouve(57,18,84,18,1.0)}{trouve(57,197,247,14,1.9)}{trouve(57,213,247,18,2.0)}
<span class="lum" style="position: absolute; left: 0; right: 0; top: 0; height: 120px; box-sizing: border-box; background: linear-gradient(180deg, rgba(74,227,165,0), rgba(74,227,165,.38)); border-bottom: 2px solid #4AE3A5; opacity: 0"></span>
<div style="position: absolute; left: 20px; right: 14px; top: 8px; bottom: 28px">{coins('#fff',30,4)}</div></div>
<div style="position: absolute; left: 12px; right: 12px; top: 10px; display: flex; align-items: center; justify-content: space-between">{rond('bold/x-bold','Fermer','Main.dc.html','#241F33')}<h1 style="margin: 0; {T}; font-size: 19px; line-height: 24px">C’est lu</h1>{rond('fill/lightning-fill','Lampe',None,'#241F33')}</div>
<section style="position: absolute; left: 0; right: 0; bottom: 0; top: 492px; border-radius: 14px 14px 0 0; background: {NUIT}; padding: 14px 20px 0">
<p style="margin: 0; {T}; font-size: 20px; line-height: 26px">Arvel te demande 289{E}.</p><p style="margin: 1px 0 0; font-size: 15px; color: #5BE8AE">69{E} sont en trop.</p>
<a href="Courrier.dc.html" style="position: absolute; left: 20px; right: 20px; bottom: 16px; height: 54px; display: grid; place-items: center; border-radius: 18px; background: #6D45FF; color: #fff; font-size: 17px; font-weight: 700">Voir quoi faire</a></section>''','@keyframes t{from{opacity:0}}@keyframes l{0%{transform:translateY(-120px);opacity:1}90%{opacity:1}100%{transform:translateY(480px);opacity:0}}.lum{animation:l 2.3s cubic-bezier(.45,.05,.55,.95) .4s}\n',fond='#000')
for i,(n,t,k) in enumerate([('AvantAccueil','Accueil aujourd’hui','a1'),('AvantCourrier','Courrier aujourd’hui','a2'),('AvantReponse','Réponse aujourd’hui','a3'),('AvantPapiers','Papiers aujourd’hui','a4')]):
    F[n]=page(t,f'<img src="{b(k)}" alt="{t}" style="display: block; width: 360px; height: 648px">',h=648)
P=S+'v2/project/'
X=lambda i:i*440
bd={}
for i,(n,t) in enumerate([('Main','Accueil'),('Scanner','Scanner'),('Courrier','Ton courrier'),('Reponse','Ta réponse'),('Papiers','Mes papiers')]): bd[n+'.dc.html']={'x':X(i),'y':0,'w':360,'h':740,'title':t,'radius':28,'is_interactive':True}
for n,t,i in [('AvantAccueil','Accueil aujourd’hui',0),('AvantCourrier','Ton courrier aujourd’hui',2),('AvantReponse','Ta réponse aujourd’hui',3),('AvantPapiers','Mes papiers aujourd’hui',4)]: bd[n+'.dc.html']={'x':X(i),'y':1010,'w':360,'h':648,'title':t,'radius':28}
json.dump({'v':3,'createdOnFiles':{'v':1,'at':'2026-12-28T05:00:00Z'},'title':'C-Plié, version 2','launch':{'view':'focused','file':'Main.dc.html'},'pages':[],'boards':bd,'order':list(bd),'notes':{'t1':{'x':0,'y':-240,'text':'Version 2','kind':'title1','maxW':2120},'t2':{'x':0,'y':768,'text':'Aujourd’hui','kind':'title1','maxW':2120}},'designSystems':[]},open(P+'canvas.json','w'),ensure_ascii=False,indent=1)
for n,x in F.items(): open(P+n+'.dc.html','w').write(x)
L={'lettre':'audit/site/assets/lettre.webp','arvel':'of/demo/recouv.webp','logo':'audit/site/brand/objets/planches/metal-logo.webp','police':'mq11/page/logo.woff2','a1':'audit/img1/accueil.png','a2':'audit/img1/reel.png','a3':'audit/img1/solution.png','a4':'audit/img1/papiers.png'}
loc={'/_blob/'+v:'file://'+S+L.get(k,f'audit/site/assets/o/{k}.webp') for k,v in B.items()}
json.dump(loc,open(S+'v2/loc.json','w'))
print({n:len(x) for n,x in F.items()})
