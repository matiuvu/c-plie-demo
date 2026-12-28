"""Les traits de surligneur de l'appli (27 déc. 2026, « Ton courrier, surligné »). Dessinés ici, écrits dans prototype/src/css/14-surligneur.css.
--tr1 à --tr3 : l'encre se voit (traces, bords plus chargés), pour le papier ; `traitsImg` (31-surligne.js) les lit tous les trois pour peindre sur la photo. --tp1 et --tp2 : pleins, pour écrire en sombre par-dessus sur un fond violet.
Ce sont des masques : la couleur vient de .sur-l (lavande), .sur-r (rose), .sur-m (menthe).
Dans le CSS et pas en fichiers à part : un masque qui n'arrive pas ferait un bloc plein sur le texte.
  python3 brand/scripts/surligneur.py        (il faut numpy, scipy et Pillow)
"""
import base64, io
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d
R = Path(__file__).resolve().parents[2]
doux = lambda v, l: 1 / (1 + np.exp(-np.clip(v / l, -40, 40)))
un = lambda g: g / np.abs(g).max()


def trait(graine, W=900, H=132, pente=18, plein=False, mord=1.0):
    r = np.random.default_rng(graine); x, y = np.arange(W), np.arange(H)[:, None]
    n = lambda s: un(gaussian_filter1d(r.normal(0, 1, W), s))
    haut = 11 + n(120) * 5 + n(9) * 1.3 * mord; bas = H - 11 + n(140) * 5 + n(9) * 1.3 * mord
    k = y / H; m = lambda s: un(gaussian_filter1d(r.normal(0, 1, H), s))[:, None]
    g = 8 + pente * (1 - k) + m(7) * 2.6 * mord; d = W - 8 - pente * k + m(7) * 2.6 * mord  # la pointe du feutre est de biais
    a = doux(y - haut, .9) * doux(bas - y, .9) * doux(x - g, .9) * doux(d - x, .9)
    if plein: return np.clip(a, 0, 1)
    t1, t2 = un(gaussian_filter(r.normal(0, 1, (H, W)), (1.0, 170))), un(gaussian_filter(r.normal(0, 1, (H, W)), (4.2, 300)))
    t = .86 + .05 * t1 + .06 * t2 + .13 * np.exp(-((x - g) / 20) ** 2) + .13 * np.exp(-((d - x) / 22) ** 2) + .07 * np.exp(-((y - haut) / 5) ** 2) + .07 * np.exp(-((bas - y) / 5) ** 2)
    return np.clip(a * np.clip(t, 0, 1), 0, 1)


def ecrit(a, w, h, q):
    im = np.zeros((*a.shape, 4), np.uint8); im[..., :3] = 255; im[..., 3] = (a * 255).astype(np.uint8); b = io.BytesIO()
    Image.fromarray(im).resize((w, h), Image.LANCZOS).save(b, 'WEBP', quality=60, alpha_quality=q, method=6)
    return 'url(data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode() + ')'


T = {f'tr{i + 1}': ecrit(trait(s), 600, 88, 60) for i, s in enumerate((4, 11, 23))}
T |= {f'tp{i + 1}': ecrit(trait(s, W=420, pente=13, plein=True, mord=.8), 280, 88, 55) for i, s in enumerate((7, 31))}
(R / 'prototype/src/css/14-surligneur.css').write_text("""/* Le surligneur : une couleur, un sens, sur leur courrier comme dans nos phrases. Traits dessinés par brand/scripts/surligneur.py (ne pas les écrire à la main).
   lavande : ce qu'on te demande · rose : attention (une date, une menace) · menthe : bon pour toi */
:root{""" + ';'.join(f'--{k}:{v}' for k, v in T.items()) + """}
.sur{position:relative;z-index:0;white-space:nowrap;padding:0 .14em;margin:0 -.05em;color:#120B2E;--k:var(--tp1)}
.sur::before{content:'';position:absolute;inset:0 -.05em;z-index:-1;background:var(--c);-webkit-mask:var(--k) 0 0/100% 100%;mask:var(--k) 0 0/100% 100%}
.sur-l{--c:var(--su-l)}.sur-r{--c:var(--su-r);--k:var(--tp2)}.sur-m{--c:var(--su-m);--k:var(--tp2)}
.pap .sur{--k:var(--tr1)}
/* le trait se pose de gauche à droite, une fois, quand la phrase arrive. En sombre, il fait apparaître les mots en passant */
.trace .sur::before{animation:suT .42s cubic-bezier(.3,.1,.2,1) calc(var(--d,0)*1ms + .25s) both;transform-origin:0 50%}
[dir=rtl] .trace .sur::before{transform-origin:100% 50%}
@keyframes suT{from{transform:scaleX(0)}}
""")
print({k: len(v) for k, v in T.items()})
