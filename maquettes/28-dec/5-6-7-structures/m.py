"""Trois facons de construire l'appli, dans le style valide de la maquette 4 (matiere, bulles, couleurs du courrier)."""
import base64
import json

import cv2
import numpy as np

A = '/tmp/claude-0/s/058074136069/scratchpad/'
ic = json.load(open(A + 'of/prototype/src/icons.json'))
ex = json.load(open(A + 'of/prototype/src/exemples.json'))


def b(f):
    return base64.b64encode(open(A + f, 'rb').read()).decode()


def I(n, z=22, w=2):
    return (f'<svg width="{z}" height="{z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{w}" '
            f'stroke-linecap="round" stroke-linejoin="round">{ic[n]}</svg>')


def im(f):
    return 'data:image/webp;base64,' + b(f)


def m3(w):
    """La feuille a plat (794 x 1123) posee sur la feuille de la photo (largeur w)."""
    q = np.float32([[x * w / 100, y * w * 4 / 300] for x, y in ex['saisie']['q']])
    M = cv2.getPerspectiveTransform(np.float32([[0, 0], [794, 0], [794, 1123], [0, 1123]]), q)
    M = M / M[2, 2]
    v = [M[0, 0], M[1, 0], 0, M[2, 0], M[0, 1], M[1, 1], 0, M[2, 1], 0, 0, 1, 0, M[0, 2], M[1, 2], 0, 1]
    return 'matrix3d(' + ','.join(f'{x:.8f}' for x in v) + ')', q


css = '@font-face{font-family:Inter;src:url(data:font/woff2;base64,' + b('mq2/inter.woff2') + ''');font-weight:100 900}
*{margin:0;padding:0;box-sizing:border-box}body{background:#777;display:flex;gap:20px;padding:20px;font-family:Inter;color:#fff;font-size:16px;line-height:21px;letter-spacing:-.012em;-webkit-font-smoothing:antialiased}
.p{position:relative;width:360px;height:740px;overflow:hidden;flex:none;background:#111}svg,img{display:block;flex:none}.f{position:absolute}.n{white-space:nowrap}
.gr::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.14;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.35'/%3E%3C/svg%3E")}
.gl{background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(20px) saturate(170%);backdrop-filter:blur(20px) saturate(170%);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 0 0 .75px rgba(255,255,255,.14),0 8px 24px -8px rgba(0,0,0,.45)}
.dk{background:rgba(28,14,16,.62)}
.ro{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:15px;font-weight:600}
.pi{height:44px;border-radius:22px;display:flex;align-items:center;padding:0 16px;gap:8px;font-weight:600;font-size:15px;white-space:nowrap}
.bt{height:54px;border-radius:27px;background:#fff;color:#111;font-size:17px;font-weight:600;letter-spacing:-.02em;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 10px 26px -10px rgba(0,0,0,.6)}.bt.s{justify-content:space-between;padding:0 22px}.bt span{font-weight:500;color:#5b5660}
.me{color:#7DF5C4}.do{color:rgba(255,255,255,.7)}
h1{font-size:30px;line-height:36px;font-weight:700;letter-spacing:-.03em}
s{text-decoration-thickness:1.5px}
/* 5 : la pile */
.c{position:absolute;left:12px;right:12px;border-radius:20px;padding:13px 16px;box-shadow:inset 0 1px 0 rgba(255,255,255,.38),inset 0 0 0 .75px rgba(255,255,255,.1),0 -10px 24px -8px rgba(0,0,0,.5);overflow:hidden}
.c .l{display:flex;justify-content:space-between;gap:12px;position:relative}.c b{display:block;font-size:17px;line-height:21px;font-weight:600;letter-spacing:-.02em;white-space:nowrap}.c small{display:block;font-size:14px;line-height:18px;color:rgba(255,255,255,.76);white-space:nowrap}.c .l>div+div{text-align:right}
.fe{border-radius:3px;box-shadow:0 1px 1px rgba(0,0,0,.25),0 16px 30px -8px rgba(0,0,0,.55)}
.li{border-radius:20px;background:rgba(255,255,255,.1);box-shadow:inset 0 1px 0 rgba(255,255,255,.2);padding:0 14px}.li div{display:flex;align-items:center;gap:12px;min-height:48px;font-size:16px}.li div+div{border-top:1px solid rgba(255,255,255,.13)}.li span{margin-left:auto;color:rgba(255,255,255,.76);white-space:nowrap}
.mk{position:absolute;background:#5BF0B4;mix-blend-mode:multiply;border-radius:3px}.sk{position:absolute;height:3px;border-radius:2px;background:#4B22D6;transform:rotate(-2deg)}
/* 6 : le scanner */
.ca{position:absolute;height:29px;border-radius:15px;padding:0 10px;display:flex;align-items:center;font-size:13px;font-weight:600;letter-spacing:-.015em;white-space:nowrap;color:#fff;background:rgba(20,11,12,.86);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 6px 16px -4px rgba(0,0,0,.5)}
.sh{position:absolute;left:0;right:0;bottom:0;border-radius:34px 34px 0 0;padding:10px 20px 0}.sh::before{content:"";display:block;width:38px;height:5px;border-radius:3px;background:rgba(255,255,255,.35);margin:0 auto 12px}
.it{display:grid;grid-template-columns:40px 1fr auto;gap:12px;align-items:center;height:62px}.it img{width:40px;height:52px;object-fit:cover;object-position:top;border-radius:3px;box-shadow:0 4px 10px -2px rgba(0,0,0,.5)}.it b{display:block;font-weight:600}.it small{display:block;font-size:14px;line-height:18px}.it>b{font-size:17px}
/* 7 : l'histoire */
.t{position:absolute;left:14px;right:14px;border-radius:26px;overflow:hidden;box-shadow:inset 0 0 0 .75px rgba(255,255,255,.16),0 24px 40px -18px rgba(0,0,0,.7)}.t>img{width:100%;object-fit:cover}.t h2,.he h2{font-size:27px;line-height:31px;font-weight:700;letter-spacing:-.032em}
.xp{border-radius:4px;width:328px;box-shadow:0 10px 20px -8px rgba(0,0,0,.6)}.tx{font-size:16px;line-height:22px;margin-top:9px}
'''


def carte(y, h, coul, qui, quoi, comb, quand, cl='', dans=''):
    return (f'<div class="c gr" style="top:{y}px;height:{h}px;background:{coul}"><div class="l"><div><b>{qui}</b><small>{quoi}</small></div>'
            f'<div><b>{comb}</b><small class="{cl}">{quand}</small></div></div>{dans}</div>')


V = 'linear-gradient(160deg,#2F8567,#17513F 70%)'
R = 'linear-gradient(160deg,#A83040,#64182A 75%)'
B = 'linear-gradient(160deg,#2F7FC9,#1A4F8E 75%)'
O = 'linear-gradient(160deg,#C98A3C,#8A5420 75%)'
P = 'linear-gradient(160deg,#6462CF,#3B398E 75%)'

# --- 5. La pile -------------------------------------------------------------
dans = (f'<img class="fe f" src="{im("mq2/amende.webp")}" style="left:16px;top:66px;width:304px">'
        '<div class="f" style="left:0;right:0;bottom:0;height:250px;background:linear-gradient(180deg,rgba(23,81,63,0),#17513F 40%)"></div>'
        '<div class="f" style="left:16px;right:16px;bottom:62px"><div style="display:flex;justify-content:space-between;font-size:15px;margin-bottom:12px"><b>Plus que 5 jours</b><span class="do">68 € dimanche</span></div>'
        '<div class="bt" style="height:50px">Payer ou contester</div></div>')
p1 = f'''<div class="p" id="p1" style="background:#0E0C12"><div class="f" style="left:20px;right:12px;top:14px;display:flex;justify-content:space-between;align-items:center"><h1>Mes courriers</h1><span class="ro gl">IM</span></div>
{carte(68, 384, V, 'ANTAI', 'Amende, excès de vitesse', '45 €', 'avant samedi', '', dans)}
{carte(402, 200, R, 'Cabinet Varenne', 'Dernier avis avant saisie', '1 248 €', '3 problèmes trouvés', 'me')}
{carte(462, 200, B, 'Caf', 'Trop-perçu d’APL', '487,32 €', 'avant le 2 février')}
{carte(522, 200, O, 'Arvel', 'Mise en demeure', '289 €', 'à vérifier')}
{carte(582, 200, P, 'Finances publiques', 'Remboursement d’impôt', '+214 €', 'pour toi', 'me')}
<div class="f" style="left:0;right:0;bottom:0;height:98px;background:linear-gradient(180deg,rgba(14,12,18,0),#0E0C12 34%)"></div>
<div class="f" style="left:12px;right:12px;bottom:14px;display:flex;gap:8px"><div class="bt" style="flex:1">{I('camera', 22)}Scanner un courrier</div><span class="ro gl" style="width:54px;height:54px">{I('folder', 23)}</span></div></div>'''


def z(x, y, w, h):
    return f'left:{x/7.94:.2f}%;top:{y/11.23:.2f}%;width:{w/7.94:.2f}%;height:{h/11.23:.2f}%'


marques = ''.join(f'<i class="mk" style="{z(58, y, 492, 24)}"></i>' for y in (527, 558, 589, 620)) + f'<i class="mk" style="{z(420, 717, 298, 21)}"></i>'
p2 = f'''<div class="p gr" id="p2" style="background:linear-gradient(165deg,#A83040,#64182A 46%,#3A0F1C)">
<div class="f" style="left:16px;right:16px;top:14px;display:flex;justify-content:space-between;z-index:2"><span class="ro gl">{I('chevron-down', 24, 2.2)}</span><span class="ro gl">{I('ellipsis', 22)}</span></div>
<div class="f" style="left:20px;right:20px;top:76px;display:grid;grid-template-columns:138px 1fr;gap:20px;z-index:2"><div style="position:relative;height:195px;transform:rotate(-2.2deg)"><img class="fe" style="width:138px;height:195px" src="{im('mq2/saisie.webp')}">{marques}<span class="f ro gl dk" style="right:-9px;bottom:-9px;width:38px;height:38px">{I('maximize-2', 17, 2.2)}</span></div>
<div style="align-self:center"><b style="font-size:19px;line-height:24px;font-weight:600;letter-spacing:-.02em">Cabinet Varenne</b><p class="do" style="margin:1px 0 14px">Dernier avis avant saisie</p><p class="do">Ils demandent</p><s style="font-size:21px;line-height:27px;font-weight:600" class="do">1 248 €</s></div></div>
<div class="f" style="left:20px;right:20px;top:294px;z-index:2"><p>À payer, sans doute</p><b class="me" style="font-size:58px;line-height:62px;font-weight:700;letter-spacing:-.04em">0 €</b>
<p style="margin:6px 0 16px;font-size:17px;line-height:23px">La facture est sans doute trop ancienne et les frais ne sont pas à ta charge. Réponds-leur par écrit.</p>
<div class="li"><div>{I('search', 20)}Problèmes trouvés<span>3</span></div><div>{I('calendar-days', 20)}Délai<span>fixé par eux, 11 déc.</span></div><div>{I('volume-2', 20)}Écouter le courrier<span>{I('chevron-right', 18)}</span></div></div></div>
<div class="f" style="left:16px;right:16px;bottom:18px;z-index:2"><div class="bt s">Préparer ma lettre<span>1,99 €</span></div></div></div>'''

# --- 6. Le scanner d'abord --------------------------------------------------
W1, X1, Y1 = 312, 24, 54
t1, q1 = m3(W1)
fond = f'<div class="f" style="inset:-30px;background:url({im("mq2/saisie-t.webp")}) center/100% 100%"></div>'
flou = '-webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent),linear-gradient(180deg,transparent,#000 5%,#000 95%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect'
pts = ' '.join(f'{x+X1:.1f},{y+Y1:.1f}' for x, y in q1)


def coins(q, dx, dy, k=.13):
    q = q + np.float32([dx, dy])
    d = ''
    for i in range(4):
        c, a, e = q[i], q[i - 1], q[(i + 1) % 4]
        la, le = np.linalg.norm(a - c), np.linalg.norm(e - c)
        u, v = c + (a - c) / la * 34, c + (e - c) / le * 34
        r1, r2 = c + (a - c) / la * 9, c + (e - c) / le * 9
        d += f'M{u[0]:.1f} {u[1]:.1f}L{r1[0]:.1f} {r1[1]:.1f}Q{c[0]:.1f} {c[1]:.1f} {r2[0]:.1f} {r2[1]:.1f}L{v[0]:.1f} {v[1]:.1f}'
    return d


g1 = q1.copy()
ctr = g1.mean(0)
g1 = ctr + (g1 - ctr) * 1.03
s1 = f'''<div class="p" id="s1">{fond}<img class="f" src="{im('of/demo/saisie.webp')}" style="left:{X1}px;top:{Y1}px;width:{W1}px;{flou}">
<svg class="f" style="left:0;top:0" width="360" height="560" fill="none"><polygon points="{pts}" fill="rgba(255,255,255,.07)"/><path d="{coins(g1, X1, Y1)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>
<div class="f" style="left:0;right:0;bottom:0;height:330px;background:linear-gradient(180deg,rgba(22,12,10,0),rgba(22,12,10,.75) 45%)"></div>
<div class="f" style="left:16px;right:16px;top:14px;display:flex;justify-content:space-between;align-items:center"><span class="ro gl dk">IM</span><span class="pi gl dk">Ne bouge plus</span><span class="ro gl dk">{I('zap', 20)}</span></div>
<div class="f" style="left:40px;right:40px;top:462px;display:flex;justify-content:space-between;align-items:center;text-align:center;font-size:13px;line-height:16px;font-weight:500"><div style="width:58px"><span class="ro gl" style="width:48px;height:48px;margin:0 auto 5px">{I('images', 22)}</span>Photos</div><span style="width:74px;height:74px;border-radius:50%;box-shadow:inset 0 0 0 4px #fff;display:grid;place-items:center"><i style="width:58px;height:58px;border-radius:50%;background:#fff"></i></span><div style="width:58px"><span class="ro gl" style="width:48px;height:48px;margin:0 auto 5px">{I('message-square-text', 21)}</span>SMS</div></div>
<div class="sh gl dk" style="height:190px"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:20px;line-height:26px;font-weight:700;letter-spacing:-.025em">À régler</b><span class="do">4 courriers</span></div>
<div class="it"><img src="{im('mq2/amende.webp')}"><div><b>Amende, excès de vitesse</b><small style="color:#FFC2B0">Plus que 5 jours</small></div><b>45 €</b></div>
<div class="it" style="border-top:1px solid rgba(255,255,255,.13)"><img src="{im('mq2/caf.webp')}"><div><b>Trop-perçu d’APL</b><small class="do">Encore 36 jours</small></div><b class="n">487,32 €</b></div></div></div>'''

W2 = 430
t2, q2 = m3(W2)
X2, Y2 = -50, 40
H2 = np.array([[float(v) for v in t2[9:-1].split(',')][i] for i in (0, 4, 12, 1, 5, 13, 3, 7, 15)]).reshape(3, 3)


def pt(x, y):
    a, c, w = H2 @ np.array([x, y, 1.])
    return a / w + X2, c / w + Y2


marq2 = (''.join(f'<i class="mk" style="left:58px;top:{y}px;width:492px;height:25px"></i>' for y in (526, 557, 588, 619)) + '<i class="mk" style="left:420px;top:715px;width:298px;height:24px"></i>'
         + ''.join(f'<i class="sk" style="left:{x}px;top:{y}px;width:{w}px;height:4px"></i>' for x, y, w in ((474, 538, 74), (486, 569, 62), (486, 600, 62), (486, 631, 62))))


def bulle(x, y, txt, haut=0):
    a, c = pt(x, y)
    return f'<span class="ca" style="left:{a:.0f}px;top:{c - 15 + haut:.0f}px">{txt}</span>'


def acc(y0, y1):
    a, c = pt(556, y0)
    d, e = pt(556, y1)
    return f'<path d="M{a:.1f} {c:.1f}q5 0 5 5L{(a + d) / 2 + 5:.1f} {e - 5:.1f}q0 5 -5 5" />'


s2 = f'''<div class="p" id="s2">{fond}<div class="f" style="left:{X2}px;top:{Y2}px;width:{W2}px;height:{W2*4/3:.0f}px"><img src="{im('of/demo/saisie.webp')}" style="width:100%"><div class="f" style="left:0;top:0;width:794px;height:1123px;transform-origin:0 0;transform:{t2};mix-blend-mode:multiply">{marq2}</div></div>
<div class="f" style="left:0;right:0;top:0;height:110px;background:linear-gradient(180deg,rgba(40,24,18,.9),rgba(40,24,18,0))"></div>
<svg class="f" style="left:0;top:0" width="360" height="560" fill="none" stroke="#4B22D6" stroke-width="2" stroke-linecap="round">{acc(530, 580)}{acc(592, 642)}</svg>
{bulle(572, 555, 'Trop ancienne')}{bulle(572, 617, 'Pas à ta charge')}{bulle(546, 768, 'Pas sans un juge')}
<div class="f" style="left:16px;right:16px;top:14px;display:flex;justify-content:space-between"><span class="ro gl dk">{I('x', 22, 2.2)}</span><div style="display:flex;gap:8px"><span class="ro gl dk">{I('volume-2', 21)}</span><span class="ro gl dk">{I('languages', 21)}</span></div></div>
<div class="sh gl dk" style="height:272px;background:rgba(34,17,15,.8)"><div style="display:flex;justify-content:space-between;align-items:flex-end"><div><p class="do">À payer, sans doute</p><b class="me" style="display:block;font-size:52px;line-height:54px;font-weight:700;letter-spacing:-.04em">0 €</b></div><div style="text-align:right"><p class="do">Ils demandent</p><s class="do" style="font-size:23px;line-height:34px;font-weight:600">1 248 €</s></div></div>
<p style="font-size:17px;line-height:23px;margin:10px 0 16px">Ne paie pas tout de suite. Réponds-leur par écrit, je prépare la lettre avec toi.</p><div class="bt s">Préparer ma lettre<span>1,99 €</span></div></div></div>'''

# --- 7. Une histoire par courrier -------------------------------------------
h1 = f'''<div class="p" id="h1" style="background:#0E0C12"><div class="f" style="left:20px;right:16px;top:14px;display:flex;justify-content:space-between;align-items:center"><div><h1>Aujourd’hui</h1></div><span class="ro gl">IM</span></div>
<div class="t gr" style="top:72px;height:424px;background:#5C1526"><img src="{im('mq3/g-saisie.webp')}" style="height:280px"><div class="f" style="left:0;right:0;top:110px;height:172px;background:linear-gradient(180deg,rgba(92,21,38,0),rgba(92,21,38,.9) 58%,#5C1526 74%)"></div>
<div class="f" style="left:20px;right:20px;bottom:20px;z-index:2"><h2>On te réclame 1 248 €.<br>Sans doute pour rien.</h2><p class="do" style="margin:7px 0 16px">Cabinet Varenne, avis avant saisie</p><div class="bt" style="height:50px">Voir pourquoi</div></div></div>
<div class="t gr" style="top:512px;height:330px;background:#164D3C"><img src="{im('mq3/g-amende.webp')}" style="height:250px"><div class="f" style="left:0;right:0;top:0;height:250px;background:linear-gradient(180deg,rgba(22,77,60,0) 12%,rgba(22,77,60,.94) 40%,#164D3C 52%)"></div><h2 class="f" style="left:20px;right:20px;top:98px;z-index:2">45 € avant samedi,<br>68 € dimanche.</h2></div>
<div class="f" style="left:0;right:0;bottom:0;height:110px;background:linear-gradient(180deg,rgba(14,12,18,0),rgba(14,12,18,.9) 60%)"></div>
<div class="f" style="left:14px;right:14px;bottom:14px;display:flex;gap:8px"><div class="gl dk" style="flex:1;height:56px;border-radius:28px;padding:4px;display:grid;grid-template-columns:1fr 1fr 1fr;font-size:12px;line-height:14px;font-weight:600"><span style="display:grid;place-content:center;justify-items:center;gap:2px;border-radius:24px;background:rgba(255,255,255,.18)">{I('sun', 21)}Aujourd’hui</span><span class="do" style="display:grid;place-content:center;justify-items:center;gap:2px">{I('folder', 21)}Papiers</span><span class="do" style="display:grid;place-content:center;justify-items:center;gap:2px">{I('shield-check', 21)}Vérifier</span></div><span class="ro" style="width:56px;height:56px;background:#fff;color:#111">{I('camera', 25)}</span></div></div>'''

xb = [('x1', 38, '<i class="mk" style="left:2%;top:14%;width:96%;height:72%"></i>', 'Cette facture a plus de deux ans. Elle est sans doute trop vieille pour t’être réclamée.'),
      ('x2', 66, '<i class="sk" style="left:71%;top:29%;width:25%"></i><i class="sk" style="left:71%;top:71%;width:25%"></i>', 'Ces frais ne sont pas à ta charge.'),
      ('x3', 38, '<i class="mk" style="left:2%;top:14%;width:96%;height:72%"></i>', 'Ils ne peuvent rien saisir sans la décision d’un juge.')]
corps = ''.join(f'<div style="margin-top:20px"><div style="position:relative"><img class="xp" src="{im(f"mq3/{f}.webp")}">{m}</div><p class="tx">{t}</p></div>' for f, _, m, t in xb)
h2 = f'''<div class="p gr" id="h2" style="background:linear-gradient(180deg,#5C1526,#2E0C19 85%)"><img class="f" src="{im('mq3/g-saisie.webp')}" style="left:0;top:0;width:360px;height:270px;object-fit:cover"><div class="f" style="left:0;right:0;top:84px;height:188px;background:linear-gradient(180deg,rgba(88,20,37,0),rgba(88,20,37,.92) 56%,#571424 74%)"></div>
<div class="f" style="left:16px;right:16px;top:14px;display:flex;justify-content:space-between;z-index:3"><span class="ro gl dk">{I('x', 22, 2.2)}</span><div style="display:flex;gap:8px"><span class="ro gl dk">{I('volume-2', 21)}</span><span class="ro gl dk">{I('languages', 21)}</span></div></div>
<div class="he f" style="left:16px;right:16px;top:196px;z-index:2"><h2>On te réclame 1 248 €.<br>Sans doute pour rien.</h2>{corps}</div>
<div class="f" style="left:0;right:0;bottom:0;height:120px;z-index:3;background:linear-gradient(180deg,rgba(46,12,25,0),#2E0C19 45%)"></div><div class="f" style="left:16px;right:16px;bottom:18px;z-index:4"><div class="bt s">Préparer ma lettre<span>1,99 €</span></div></div></div>'''

open('mq.html', 'w', encoding='utf-8').write(f'<!doctype html><html lang="fr"><meta charset="utf-8"><style>{css}</style>{p1}{p2}{s1}{s2}{h1}{h2}</html>')
