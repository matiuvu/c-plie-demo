import json,base64
S='/tmp/claude-0/s/058074136069/scratchpad/'; O=S+'of/'
ic=json.load(open(O+'prototype/src/icons.json'))
b=lambda f:base64.b64encode(open(f,'rb').read()).decode()
def I(n,z=20,w=1.9,c=''): return f'<svg class="{c}" width="{z}" height="{z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round">{ic[n]}</svg>'
ob=lambda n,z=40: f'<img src="data:image/webp;base64,{b(O+"assets/o/"+n+".webp")}" width="{z}" height="{z}">'
logo=lambda z=28: f'<img src="data:image/svg+xml;base64,{b(O+"assets/favicon.svg")}" width="{z}" height="{z}" style="border-radius:{z*.26}px">'
F=lambda n,f: f'@font-face{{font-family:{n};src:url(data:font/ttf;base64,{b(f)});font-weight:100 900}}'
css=f'@font-face{{font-family:Y;src:url(data:font/woff2;base64,{b(O+"assets/syne-800.woff2")});font-weight:800}}.wm{{font:800 18px/22px Y;letter-spacing:-.01em}}'+F('A','HankenGrotesk.ttf')+F('B','Onest.ttf')+F('C','Geist.ttf')+'''
*{margin:0;padding:0;box-sizing:border-box}body{background:#888;display:flex;gap:20px;padding:20px}
.p{position:relative;width:360px;height:740px;overflow:hidden;flex:none;-webkit-font-smoothing:antialiased}.p svg,.p img{display:block;flex:none}
.n{white-space:nowrap}
/* ---------------- 1 : la boîte aux lettres, claire ---------------- */
.a{font-family:A;background:#F5F4F8;color:#1C1729;font-size:15px;line-height:20px;letter-spacing:-.003em}
.a .top{display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 16px}
.a .top>div{display:flex;align-items:center;gap:10px;font-weight:650;font-size:17px}
.a .ib{width:40px;height:40px;display:grid;place-items:center;color:#3B3450}.a .me{width:32px;height:32px;border-radius:50%;background:#E7E0FB;color:#4B27C4;display:grid;place-items:center;font-size:13px;font-weight:650}
.a h1{font-size:28px;line-height:34px;font-weight:650;letter-spacing:-.022em;padding:4px 16px 0}
.a .sub{padding:4px 16px 0;color:#645E73}
.a .seg{display:flex;gap:24px;margin:12px 16px 0;border-bottom:1px solid #E3E0EA}.a .seg span{padding-bottom:11px;color:#645E73;font-weight:550}.a .seg .on{color:#1C1729;box-shadow:inset 0 -2px #5B35D5;font-weight:650}.a .seg i{font-style:normal;color:#8A8398;font-weight:500;margin-left:5px}
.a .gr{padding:15px 16px 7px;font-size:13px;line-height:18px;font-weight:600;color:#645E73}
.a .card{margin:0 16px;background:#fff;border:1px solid #E9E6EF;border-radius:14px}
.a .r{display:grid;grid-template-columns:40px 1fr auto;gap:12px;padding:12px 14px;align-items:start}.a .r+.r{border-top:1px solid #EFEDF4}
.a .av{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font-size:14px;font-weight:650;letter-spacing:.01em}
.a .r b{display:block;font-weight:650;font-size:16px}.a .r small{display:block;font-size:14px;color:#645E73}
.a .r .m{text-align:right;font-weight:650;font-size:16px;white-space:nowrap}
.a .tag{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:6px;font-size:13px;font-weight:600;margin-top:5px}
.a .t-r{background:#FCE9ED;color:#B0263F}.a .t-g{background:#E0F4EB;color:#0A6B48}.a .t-n{background:#F0EEF5;color:#524B63}
.a .bar{position:absolute;left:0;right:0;bottom:0;background:#fff;border-top:1px solid #E6E3EC;padding:10px 16px 8px}
.a .cta{height:52px;border-radius:12px;background:#5B35D5;color:#fff;font-weight:650;font-size:16px;display:flex;align-items:center;justify-content:center;gap:10px}
.a .tabs{display:flex;justify-content:space-between;padding:10px 20px 0}.a .tabs div{display:grid;justify-items:center;gap:3px;font-size:12px;line-height:15px;font-weight:550;color:#7A7389;width:72px}.a .tabs .on{color:#5B35D5;font-weight:650}
.a .who{display:flex;gap:12px;align-items:center;padding:2px 16px 0}.a .who b{display:block;font-weight:650;font-size:16px}.a .who small{font-size:14px;color:#645E73}
.a .sum{padding:18px 16px 0;font-size:36px;line-height:42px;font-weight:650;letter-spacing:-.025em}.a .sum small{font-size:16px;font-weight:500;color:#645E73;letter-spacing:0;margin-left:6px}
.a .ok{margin:14px 16px 0;padding:14px;border-radius:14px;background:#E0F4EB;color:#07553A;display:grid;grid-template-columns:24px 1fr;gap:12px}.a .ok b{display:block;font-size:16px;font-weight:650}.a .ok p{color:#1F6149}
.a .pb{display:grid;grid-template-columns:22px 1fr;gap:12px;padding:13px 14px}.a .pb+.pb{border-top:1px solid #EFEDF4}.a .pb b{display:block;font-weight:650}.a .pb small{display:block;font-size:14px;color:#645E73}.a .pb svg{margin-top:-1px;color:#C22F49}
.a .doc{display:grid;grid-template-columns:44px 1fr 24px;gap:12px;align-items:center;padding:12px 14px}.a .doc img{border:1px solid #E3E0EA;border-radius:4px}.a .doc b{display:block;font-weight:650}.a .doc small{font-size:14px;color:#645E73}
/* ---------------- 2 : le violet franc ---------------- */
.b{font-family:B;background:#5B2FE0;color:#fff;font-size:15px;line-height:21px;letter-spacing:-.005em}
.b .top{display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 20px}.b .top>span{font-weight:650;font-size:18px;letter-spacing:-.02em}
.b .ic{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.16);display:grid;place-items:center}
.b .k{padding:10px 20px 0;font-size:16px;font-weight:500;color:#E3D9FF}
.b .big{padding:2px 20px 0;font-size:60px;line-height:68px;font-weight:600;letter-spacing:-.045em}
.b .q{padding:4px 20px 0;font-size:16px;line-height:23px;color:#fff}
.b .mint{margin:18px 20px 0;height:54px;border-radius:16px;background:#79F2C3;color:#150A33;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:center;gap:10px}
.b .sh{position:absolute;left:0;right:0;bottom:0;background:#fff;color:#17102B;border-radius:24px 24px 0 0;padding:20px 20px 0}
.b .sh h2{font-size:18px;line-height:24px;font-weight:600;letter-spacing:-.015em}
.b .r{display:grid;grid-template-columns:44px 1fr auto;gap:12px;align-items:center;padding:13px 0}.b .r+.r{border-top:1px solid #EFECF5}.b .r b{display:block;font-weight:600;font-size:16px}.b .r small{display:block;font-size:14px;line-height:19px;color:#6A6379}.b .r .m{font-weight:600;font-size:16px;white-space:nowrap}
.b .g{color:#08754D!important}
.b .tabs{position:absolute;left:0;right:0;bottom:0;height:72px;background:#fff;border-top:1px solid #ECE9F3;display:grid;grid-template-columns:1fr 1fr 1fr;align-items:center;justify-items:center;color:#7A7389;font-size:12px;line-height:15px;font-weight:500}.b .tabs div{display:grid;justify-items:center;gap:3px}.b .tabs .on{color:#5B2FE0;font-weight:600}.b .tabs .sc{width:92px;height:48px;border-radius:16px;background:#5B2FE0;color:#fff;place-content:center}
.b .let{position:relative;margin:4px 20px 0;height:158px;border-radius:8px;background:#fff url(data:image/png;base64,'''+b('mil.png')+''') center/100% auto no-repeat}.b .let span{position:absolute;right:8px;bottom:8px;width:40px;height:40px;border-radius:12px;background:#5B2FE0;color:#fff;display:grid;place-items:center}
.b .vs{display:grid;grid-template-columns:1fr 1fr;gap:0;margin-top:2px}.b .vs div+div{padding-left:18px;border-left:1px solid #E8E4F1}.b .vs small{display:block;font-size:14px;color:#6A6379}.b .vs b{display:block;margin-top:2px;font-size:36px;line-height:44px;font-weight:600;letter-spacing:-.035em}
.b .why{margin-top:18px;padding-top:8px;border-top:1px solid #EFECF5}.b .why div{display:grid;grid-template-columns:20px 1fr;gap:12px;padding:9px 0;font-size:15px;line-height:21px}.b .why svg{color:#08754D;margin-top:1px}
.b .cta{height:54px;border-radius:16px;background:#5B2FE0;color:#fff;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:space-between;padding:0 20px;margin-top:10px}.b .cta span{font-weight:500;color:#D9CCFF}
.b .lk{display:block;text-align:center;font-weight:500;color:#5B2FE0;padding:13px 0 16px}
/* ---------------- 3 : le sombre précis ---------------- */
.c{font-family:C;background:#171230;color:#F4F2F8;font-size:15px;line-height:21px;letter-spacing:-.006em}
.c .top{display:flex;align-items:center;justify-content:space-between;height:60px;padding:0 20px}
.c .me{width:32px;height:32px;border-radius:50%;background:#332A5C;color:#CFC5F5;display:grid;place-items:center;font-size:13px;font-weight:600}
.c h1{padding:6px 20px 0;font-size:26px;line-height:32px;font-weight:600;letter-spacing:-.03em}.c .sub{padding:4px 20px 0;color:#B3ACCF}
.c .wk{display:grid;grid-template-columns:repeat(7,1fr);margin:20px 14px 0;text-align:center}.c .wk small{display:block;font-size:12px;line-height:16px;color:#9C94BD}.c .wk b{display:grid;place-items:center;width:38px;height:38px;margin:6px auto 0;border-radius:50%;font-size:16px;font-weight:500;color:#CBC6D8}.c .wk .td b{box-shadow:inset 0 0 0 1.5px #5A5270;color:#fff}.c .wk .du b{background:#7650F5;color:#fff;font-weight:600}
.c .ln{height:1px;background:#2F2852;margin:18px 20px 0}
.c .r{display:grid;grid-template-columns:52px 1fr auto;gap:12px;padding:15px 0;margin:0 20px}.c .r+.r{border-top:1px solid #2F2852}.c .d{color:#B3ACCF;font-size:14px;line-height:17px}.c .d b{display:block;font-size:20px;line-height:24px;font-weight:600;color:#F4F2F8;letter-spacing:-.02em}.c .r>div>b{font-weight:600;font-size:16px}.c .r small{display:block;font-size:14px;color:#B3ACCF}.c .m{font-weight:600;font-size:16px;white-space:nowrap}
.c .vi{color:#B7A3FF!important}.c .mi{color:#62E0AE!important}.c .ro{color:#FF8FA6!important}
.c .tabs{position:absolute;left:0;right:0;bottom:0;height:76px;background:#1C1738;border-top:1px solid #2F2852;display:grid;grid-template-columns:1fr 1fr 1fr;align-items:center;justify-items:center;font-size:12px;line-height:15px;font-weight:500;color:#9C94BD}.c .tabs div{display:grid;justify-items:center;gap:4px}.c .tabs .on{color:#fff}.c .tabs .sc{width:56px;height:56px;border-radius:50%;background:#7650F5;color:#fff;place-content:center}
.c .bill{margin:16px 20px 0;background:#211B40;border-radius:16px;padding:4px 16px}
.c .bl{display:grid;grid-template-columns:1fr auto;gap:12px;padding:12px 0}.c .bl+.bl{border-top:1px solid #332C58}.c .bl b{display:block;font-weight:500;font-size:15px}.c .bl small{display:block;font-size:14px}.c .bl .m{font-weight:500}.c .bl s{color:#9C94BD;text-decoration-color:#FF8FA6}
.c .tot{display:grid;grid-template-columns:1fr auto;padding:14px 0;border-top:1px solid #564C85;align-items:center}.c .tot b{font-size:16px;font-weight:600}.c .tot .m{font-size:26px;line-height:30px;letter-spacing:-.03em}
.c .st{display:grid;grid-template-columns:22px 1fr;gap:12px;margin:16px 20px 0}.c .st b{font-weight:600}.c .st small{display:block;font-size:14px;color:#B3ACCF}
.c .dk{position:absolute;left:0;right:0;bottom:0;padding:12px 20px 18px;background:#171230;border-top:1px solid #2F2852}.c .cta{height:54px;border-radius:14px;background:#7650F5;color:#fff;font-size:16px;font-weight:600;display:flex;align-items:center;justify-content:space-between;padding:0 20px}.c .cta span{font-weight:500;color:#DDD3FF}
'''
av=lambda t,b1,c: f'<span class="av" style="background:{b1};color:{c}">{t}</span>'
A1=f'''<div class="p a" id="a1"><div class="top"><div>{logo(28)}<span class="wm">C-Plié</span></div><div style="gap:4px"><span class="ib">{I('search',22)}</span><span class="me">IM</span></div></div>
<h1>Tes courriers</h1><p class="sub">Le prochain est à régler avant samedi.</p>
<div class="seg"><span class="on">À régler<i>4</i></span><span>Réglés<i>1</i></span></div>
<p class="gr">Cette semaine</p><div class="card"><div class="r">{av('AN','#E9E3FB','#4B27C4')}<div><b>ANTAI</b><small>Amende, excès de vitesse</small><span class="tag t-r">Plus que 5 jours</span></div><span class="m">45 €</span></div></div>
<p class="gr">Plus tard</p><div class="card"><div class="r">{av('CV','#ECEAF1','#4A435C')}<div><b>Cabinet Varenne</b><small>Dernier avis avant saisie</small><span class="tag t-g">4 problèmes trouvés</span></div><span class="m">1 248 €</span></div>
<div class="r">{av('LT','#ECEAF1','#4A435C')}<div><b>Lumio Télécom</b><small>Ton forfait augmente</small><span class="tag t-g">Réponse prête</span></div><span class="m">+5 €/mois</span></div>
<div class="r">{av('CA','#ECEAF1','#4A435C')}<div><b>Caf</b><small>Trop-perçu d'APL</small></div><span class="m">487,32 €</span></div></div>
<div class="bar"><div class="cta">{I('camera',21)}Scanner un courrier</div><div class="tabs"><div class="on">{I('inbox',22)}Courriers</div><div>{I('calendar-days',22)}Dates</div><div>{I('shield-check',22)}Outils</div></div></div></div>'''
pb=lambda t,s: f'<div class="pb">{I("circle-x",21,2)}<div><b>{t}</b><small>{s}</small></div></div>'
A2=f'''<div class="p a" id="a2"><div class="top" style="padding:0 8px"><span class="ib">{I('chevron-left',24)}</span><span class="ib">{I('ellipsis',22)}</span></div>
<div class="who">{av('CV','#E5E2EC','#4A435C')}<div><b>Cabinet Varenne</b><small>Dernier avis avant saisie</small></div></div>
<img src="data:image/png;base64,{b('vign.png')}" style="position:absolute;right:16px;top:62px;width:70px;height:99px;border:1px solid #DDD9E6;border-radius:4px">
<p class="sum">1 248 €<small>réclamés</small></p>
<div class="ok">{I('shield-check',24,1.9)}<div><b>Ne paie pas tout de suite</b><p>Tu n'as sans doute rien à payer. Je peux écrire la lettre qui le dit.</p></div></div>
<p class="gr">4 problèmes dans ce courrier</p><div class="card">{pb('Dette sans doute trop ancienne','Facture de 2023, le délai est de 2 ans.')}{pb('107,30 € de frais en trop','Sans jugement, ils ne sont pas à ta charge.')}{pb('Aucune saisie possible','Il leur faut d’abord passer devant un juge.')}{pb('Une mention obligatoire manque','L’article de loi sur les frais n’est pas cité.')}</div>
<div class="bar" style="padding-bottom:16px"><div class="cta">Préparer ma lettre, 1,99 €</div></div></div>'''
B1=f'''<div class="p b" id="b1"><div class="top"><div style="display:flex;gap:10px;align-items:center">{logo(28)}<span class="wm">C-Plié</span></div><div style="display:flex;gap:8px"><span class="ic">{I('search',19)}</span><span class="ic" style="font-size:13px;font-weight:600">IM</span></div></div>
<p class="k">À payer avant samedi</p><p class="big">45 €</p><p class="q">Ton amende pour excès de vitesse.<br>Dimanche, elle passe à 68 €.</p><div class="mint">Régler l'amende</div>
<div class="sh" style="height:426px"><h2>Ensuite</h2><div style="margin-top:4px">
<div class="r">{ob('saisie',44)}<div><b>Avis avant saisie</b><small class="g">4 problèmes trouvés</small></div><span class="m">1 248 €</span></div>
<div class="r">{ob('telecom',44)}<div><b>Forfait qui augmente</b><small>Réponse prête à envoyer</small></div><span class="m">5 €/mois</span></div>
<div class="r">{ob('aides',44)}<div><b>Trop-perçu d'APL</b><small>Avant le 2 février</small></div><span class="m">487,32 €</span></div>
<div class="r">{ob('impots',44)}<div><b>Remboursement d'impôt</b><small class="g">Arrivé le 21 décembre</small></div><span class="m g">+214 €</span></div></div></div>
<div class="tabs"><div class="on">{I('house',22)}Accueil</div><div class="sc">{I('camera',24)}</div><div>{I('folder',22)}Papiers</div></div></div>'''
w=lambda t: f'<div>{I("check",20,2.4)}<span>{t}</span></div>'
B2=f'''<div class="p b" id="b2"><div class="top"><span class="ic">{I('chevron-left',21)}</span><span class="ic">{I('ellipsis',20)}</span></div><div class="let"><span>{I("maximize-2",19)}</span></div>
<div class="sh" style="height:498px;padding-top:24px"><div class="vs"><div><small>Ils demandent</small><b>1 248 €</b></div><div><small>À payer, sans doute</small><b class="g">0 €</b></div></div>
<div class="why">{w('La facture date de 2023. Elle est sans doute trop ancienne pour un juge.')}{w('Les 107,30 € de frais ne sont pas dus.')}{w('Sans jugement, personne ne peut saisir ton salaire ni ton compte.')}</div>
<p style="font-size:15px;line-height:21px;color:#6A6379;margin:10px 0 0">Il faut quand même leur répondre par écrit. Je prépare la lettre, tu n'as plus qu'à l'envoyer.</p>
<div class="cta" style="position:absolute;left:20px;right:20px;bottom:20px">Préparer ma lettre<span>1,99 €</span></div></div></div>'''
W=[('lun.','28','td'),('mar.','29',''),('mer.','30',''),('jeu.','31',''),('ven.','1',''),('sam.','2','du'),('dim.','3','')]
C1=f'''<div class="p c" id="c1"><div class="top">{logo(30)}<div style="display:flex;gap:14px;align-items:center;color:#CBC6D8">{I('search',22)}<span class="me">IM</span></div></div>
<h1>Une chose à régler<br>cette semaine</h1>
<div class="wk">{''.join(f'<div class="{c}"><small>{a}</small><b>{n}</b></div>' for a,n,c in W)}</div><div class="ln"></div>
<div class="r"><div class="d"><b>2</b>janv.</div><div><b>Amende, excès de vitesse</b><small>ANTAI</small><small class="ro">68 € à partir du 3 janvier</small></div><span class="m">45 €</span></div>
<div class="r"><div class="d"><b>1</b>févr.</div><div><b>Ton forfait augmente</b><small>Lumio Télécom</small><small class="mi">Réponse prête</small></div><span class="m">5 €/mois</span></div>
<div class="r"><div class="d"><b>2</b>févr.</div><div><b>Trop-perçu d'APL</b><small>Caf</small></div><span class="m">487,32 €</span></div>
<div class="r"><div class="d" style="padding-top:3px">Pas de date</div><div><b>Avis avant saisie</b><small>Cabinet Varenne</small><small class="mi">4 problèmes trouvés</small></div><span class="m">1 248 €</span></div>
<div class="tabs"><div class="on">{I('calendar-days',22)}À régler</div><div class="sc">{I('camera',25)}</div><div>{I('folder',22)}Papiers</div></div></div>'''
C2=f'''<div class="p c" id="c2"><div class="top" style="padding:0 16px"><span style="color:#CBC6D8">{I('chevron-left',24)}</span><span style="font-weight:500;color:#B7A3FF">Voir la lettre</span></div>
<h1>Sans doute rien à payer</h1><p class="sub">Cabinet Varenne, dernier avis avant saisie. J'ai vérifié chaque ligne.</p>
<div class="bill"><div class="bl"><div><b>Facture de 2023</b><small class="mi">Trop ancienne, sans doute</small></div><span class="m"><s>1 086,40 €</s></span></div>
<div class="bl"><div><b>Intérêts de retard</b><small class="mi">Tombent avec la facture</small></div><span class="m"><s>54,30 €</s></span></div>
<div class="bl"><div><b>Frais de recouvrement</b><small class="mi">Pas à ta charge</small></div><span class="m"><s>79,00 €</s></span></div>
<div class="bl"><div><b>Frais de dossier</b><small class="mi">Pas à ta charge</small></div><span class="m"><s>28,30 €</s></span></div>
<div class="tot"><div><b>À payer, sans doute</b><br><small style="font-size:14px;color:#B3ACCF">Ils réclament 1 248 €</small></div><span class="m mi">0 €</span></div></div>
<div class="st"><span class="mi">{I('shield-check',22)}</span><div><b>Ils ne peuvent rien saisir</b><small>Ni ton salaire ni ton compte, tant qu'un juge n'a pas décidé.</small></div></div>
<div class="dk"><div class="cta">Préparer ma lettre<span>1,99 €</span></div></div></div>'''
open('mq.html','w').write(f'<!doctype html><meta charset=utf-8><style>{css}</style>{A1}{A2}{B1}{B2}{C1}{C2}')
