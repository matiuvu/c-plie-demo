"""Des rendus Blender (PNG) aux images de l'appli (WebP).
   python web.py objets <rendus> [<nom>…]     → assets/o/<nom>.webp (208 px) et assets/o/g/<nom>.webp (512 px, si elle existe déjà)
   python web.py lettre <rendu.png>           → assets/lettre.webp, avec son ombre (accueil)
   python web.py cartes <rendus> <nom>…       → demo/carte-<nom>.webp (vignettes « Exemple »)
   python web.py photos <rendus> <nom>…       → demo/<nom>.webp (photo à scanner)"""
import sys, numpy as np
from pathlib import Path
from PIL import Image, ImageChops, ImageEnhance, ImageFilter
R = Path(__file__).resolve().parents[2]; MODE, A = sys.argv[1], sys.argv[2:]
if MODE == 'objets':  # l'ombre s'efface en ellipse, jamais coupée net
    src, dst = Path(A[0]), R / 'assets/o'; noms = A[1:] or [f.stem for f in sorted(src.glob('*.png'))]; (dst / 'g').mkdir(parents=True, exist_ok=True); tot = 0
    for n in noms:
        a = np.asarray(Image.open(src / f'{n}.png').convert('RGBA')).astype(np.float32); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; al = a[..., 3] / 255; lum = a[..., :3].max(-1) / 255
        ombre = np.clip((.42 - lum) / .30, 0, 1) * np.clip((.90 - al) / .25, 0, 1)
        # ellipse centrée sur l'ombre, plus large que haute
        r = np.sqrt(((x - w * .5) / (w * .5)) ** 2 + ((y - h * .80) / (h * .235)) ** 2); k = 1 - np.clip((r - .30) / .66, 0, 1); k = k * k * (3 - 2 * k)
        a[..., 3] *= 1 - ombre * (1 - k); im = Image.fromarray(a.clip(0, 255).astype('uint8'))
        p = im.convert('RGBa').resize((208, 208), Image.LANCZOS).convert('RGBA'); p.save(dst / f'{n}.webp', quality=88, method=6, alpha_quality=92); tot += (dst / f'{n}.webp').stat().st_size
        if (dst / 'g' / f'{n}.webp').exists(): im.save(dst / 'g' / f'{n}.webp', quality=86, method=6, alpha_quality=90); tot += (dst / 'g' / f'{n}.webp').stat().st_size
    print(len(noms), 'objets', tot // 1024, 'Ko')
if MODE == 'lettre':
    im = Image.open(A[0]).convert('RGBA'); a = im.getchannel('A'); b = a.point(lambda v: 255 if v > 8 else 0).getbbox(); im = im.crop(b); w, h = im.size; print('lettre', w, h)
    L = 460; k = L / w; im = im.convert('RGBa').resize((L, round(h * k)), Image.LANCZOS).convert('RGBA'); w, h = im.size
    # un peu plus de lumière sur le papier
    c = im.convert('RGB').point(lambda v: min(255, int(((v / 255) ** .92) * 262))); im = Image.merge('RGBA', (*c.split(), im.getchannel('A')))
    m = (26, 14, 26, 46); n = Image.new('RGBA', (w + m[0] + m[2], h + m[1] + m[3]), (0, 0, 0, 0)); al = Image.new('L', n.size, 0); al.paste(im.getchannel('A'), (m[0], m[1]))
    for dy, fl, op in ((5, 4, .22), (20, 15, .40)):
        s = ImageChops.offset(al, 0, dy).filter(ImageFilter.GaussianBlur(fl)).point(lambda v, o=op: int(v * o)); lay = Image.new('RGBA', n.size, (26, 6, 96, 0)); lay.putalpha(s); n = Image.alpha_composite(n, lay)
    t = Image.new('RGBA', n.size, (0, 0, 0, 0)); t.paste(im, (m[0], m[1])); n = Image.alpha_composite(n, t); n.save(R / 'assets/lettre.webp', quality=88, method=6, alpha_quality=92); print(n.size)
if MODE == 'cartes':  # la lettre seule, fond transparent : le bruit presque invisible autour de l'ombre est effacé
    for k in A[1:]:
        a = np.asarray(Image.open(f'{A[0]}/{k}.png').convert('RGBa').resize((720, 576), Image.LANCZOS).convert('RGBA')).copy(); a[a[..., 3] < 3] = 0
        Image.fromarray(a).save(R / f'demo/carte-{k}.webp', quality=80, method=6, alpha_quality=70)
if MODE == 'photos':
    for k in A[1:]: Image.open(f'{A[0]}/{k}.png').convert('RGB').save(R / f'demo/{k}.webp', quality=80, method=6)
