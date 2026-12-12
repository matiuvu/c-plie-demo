"""Courrier FICTIF de la démo → « photo » réaliste (perspective, ombre, papier, lumière) + zones MESURÉES.

Usage : python3 demo/src/photo.py   (il faut Node + Playwright + Chromium, numpy, Pillow)
Sortie : demo/avis-saisie.jpg, et sur la sortie standard les zones (en % de la photo) et les coins de la feuille,
à recopier dans DEMO_SAISIE_A.zones / DEMOS.saisie.quad (prototype/src/app.js).
"""
import json, os, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

HERE = Path(__file__).resolve().parent
OUT = HERE.parent / 'avis-saisie.jpg'
W, H = 1440, 1920                      # photo 3:4, comme un téléphone
PW, PH = 794, 1123                     # page A4 en px CSS
QUAD = [(232, 150), (1262, 178), (1352, 1772), (116, 1740)]   # coins de la feuille dans la photo (HG, HD, BD, BG)

def homography(src, dst):
    A, b = [], []
    for (x, y), (u, v) in zip(src, dst):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; b += [u, v]
    h = np.linalg.solve(np.array(A, float), np.array(b, float)); return np.append(h, 1).reshape(3, 3)

def main():
    tmp = Path(tempfile.mkdtemp()); png, js = tmp / 'flat.png', tmp / 'boxes.json'
    env = dict(os.environ, NODE_PATH=subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
    subprocess.run(['node', str(HERE / 'render.js'), str(HERE / 'avis-saisie.html'), str(png), str(js)], check=True, env=env)
    boxes = json.loads(js.read_text())
    rng = np.random.default_rng(7)

    # 1. Table en bois foncé (procédural) : veines étirées + grain fin
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    low = np.array(Image.fromarray((rng.random((H // 6, 24)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), np.float32) / 255
    vein = np.sin((x / W * 7 + low * 2.2 + y / H * .6) * np.pi * 2) * .5 + .5
    grain = np.array(Image.fromarray((rng.random((H // 3, W // 16)) * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.5)), np.float32) / 255
    k = .78 + .13 * vein + .09 * grain
    base = np.array([92, 72, 56], np.float32)
    bg = base[None, None, :] * k[..., None]

    # 2. Feuille : page réduite proprement (LANCZOS), teinte papier, fibres
    page = Image.open(png).convert('RGB').resize((1300, round(1300 * PH / PW)), Image.LANCZOS)
    pa = np.asarray(page, np.float32) / 255
    tint = np.array([.985, .978, .962], np.float32)
    fib = np.array(Image.fromarray((rng.random((page.height // 2, page.width // 2)) * 255).astype(np.uint8)).resize(page.size, Image.BILINEAR), np.float32) / 255
    pa = pa * tint * (1 - .012 * fib[..., None])
    page = Image.fromarray((pa * 255).clip(0, 255).astype(np.uint8))

    # Homographie photo → page (PIL attend sortie → entrée)
    src = [(0, 0), (page.width, 0), (page.width, page.height), (0, page.height)]
    Hm = homography(QUAD, src)
    warped = page.transform((W, H), Image.PERSPECTIVE, tuple(Hm.flatten()[:8]), Image.BICUBIC)
    mask = Image.new('L', (W, H), 0); ImageDraw.Draw(mask).polygon(QUAD, fill=255)
    mask_aa = mask.resize((W * 2, H * 2)).filter(ImageFilter.GaussianBlur(1.2)).resize((W, H), Image.LANCZOS)

    # 3. Ombres : portée douce + contact
    sh1 = np.asarray(mask.filter(ImageFilter.GaussianBlur(26)), np.float32) / 255
    sh1 = np.roll(np.roll(sh1, 22, 0), 12, 1)
    sh2 = np.asarray(mask.filter(ImageFilter.GaussianBlur(4)), np.float32) / 255
    sh2 = np.roll(sh2, 3, 0)
    bg = bg * (1 - .55 * sh1[..., None]) * (1 - .35 * sh2[..., None])

    m = np.asarray(mask_aa, np.float32)[..., None] / 255
    img = bg * (1 - m) + np.asarray(warped, np.float32) * m

    # 4. Lumière : fenêtre en haut à gauche, coin bas droit plus sombre, léger vignetage
    d = np.hypot((x - W * .15) / W, (y - H * .05) / H)
    light = 1.06 - .2 * d
    vig = 1 - .18 * (np.hypot((x - W / 2) / W, (y - H / 2) / H) ** 2) * 2
    img = img * (light * vig)[..., None]
    img = img * np.array([1.0, .995, .975])         # lumière un peu chaude
    img += rng.normal(0, .5, img.shape)            # bruit de capteur, très léger
    out = Image.fromarray(img.clip(0, 255).astype(np.uint8)).filter(ImageFilter.UnsharpMask(.8, 40, 3))
    out.save(OUT, 'JPEG', quality=int(os.environ.get('Q', 76)), optimize=True, progressive=True, subsampling=2)

    # 5. Zones mesurées : coins de chaque élément → photo, en %
    Hp = homography([(0, 0), (PW, 0), (PW, PH), (0, PH)], QUAD)
    def P(px, py):
        v = Hp @ [px, py, 1]; return v[0] / v[2], v[1] / v[2]
    def box(names):
        L = min(boxes[n][0] for n in names); T = min(boxes[n][1] for n in names)
        R = max(boxes[n][0] + boxes[n][2] for n in names); B = max(boxes[n][1] + boxes[n][3] for n in names)
        pts = [P(L, T), P(R, T), P(R, B), P(L, B)]
        xs = [p[0] / W * 100 for p in pts]; ys = [p[1] / H * 100 for p in pts]
        l, t, r, b = min(xs), min(ys), max(xs), max(ys)
        return {'x': round((l + r) / 2, 2), 'y': round((t + b) / 2, 2), 'l': round(l, 2), 't': round(t, 2), 'w': round(r - l, 2), 'h': round(b - t, 2)}
    zones = [('organisme', ['org']), ('montant', ['totrow']), ('danger', ['frais1r', 'frais2r']), ('danger', ['saisie']), ('date', ['delai']), ('danger', ['facture']), ('reference', ['ref'])]
    res = [dict(quoi=q, page=1, **box(n)) for q, n in zones]
    print(json.dumps(res, ensure_ascii=False))
    print('quad', [[round(a / W * 100, 2), round(b / H * 100, 2)] for a, b in QUAD])
    print(OUT, OUT.stat().st_size // 1024, 'Ko')

if __name__ == '__main__':
    main()
