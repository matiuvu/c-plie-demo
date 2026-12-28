"""assemble la maquette seule : page/appli.html (essai), et les images en webp"""
import os, sys
from PIL import Image
D = '/tmp/claude-0/s/058074136069/scratchpad/pliage/'
I = D + 'page/i/'
def w(src, dst, q=84, taille=None, boite=None):
    im = Image.open(src)
    if boite: im = im.crop(boite)
    if taille and im.size != taille: im = im.resize(taille, Image.LANCZOS)
    im.save(I + dst, 'WEBP', quality=q, method=5)
ok = 0
sec = {'o': (['ap2/ao%02d.png' % i for i in range(10)], 24), 'p': (['ap2/ap%02d.png' % i for i in range(6)], 15)}
for s, n in (('o', 25), ('p', 16)):
    for i in range(n):
        f = f'{D}gr/{s}{i:02d}.png'
        if os.path.exists(f): w(f, f'{s}{i:02d}.webp', 80); ok += 1
        else: # en attendant : la petite image la plus proche
            L, m = sec[s]
            k = round(i / m * (len(L) - 1)) if s == 'p' else (round(i / 9 * 4) if i <= 9 else 4 + round((i - 9) / 15 * 5))
            w(D + L[k], f'{s}{i:02d}.webp', 70, (540, 972))
for n in ('o09', 'o24', 'p00', 'p15'):
    f = f'{D}hd/{n}.png'
    if os.path.exists(f): w(f, f'h-{n}.webp', 86)
    else: w(I + n + '.webp', f'h-{n}.webp')
f = D + 'hd/feuille.png'
f = f if os.path.exists(f) else D + 't6c.png'
im = Image.open(f); W, H = im.size
im = im.convert('RGB')
coupe = next(y for y in range(int(H * .6), H) if im.getpixel((W // 2, y))[2] - im.getpixel((W // 2, y))[1] > 110) - max(1, round(1.2 * W / 360))
# la feuille du haut est un peu plus courte : les trois problemes ont leur place sous le pli
a, b, k = round(H * 57 / 648), round(H * 238 / 648), coupe / (464 / 648 * H)
c = round(a + (206 - 57) / 648 * H)
fe = Image.new('RGB', (W, coupe))
fe.paste(im.crop((0, 0, W, a)), (0, 0)); fe.paste(im.crop((0, a, W, b)).resize((W, c - a), Image.LANCZOS), (0, a)); fe.paste(im.crop((0, b, W, coupe)).resize((W, coupe - c), Image.LANCZOS), (0, c))
fe.save(D + 'feuille2.png')
w(D + 'feuille2.png', 'feuille.webp', 88)
w(f, 'rabat.webp', 90, boite=(0, coupe, W, H))
print(ok, 'images finales', W, H, 'rabat', (W, H - coupe))
for n in ('g-c', 'g-ferme', 'g-ouvre', 'g-plie', 'mur'):
    if os.path.exists(D + n + '.png'): Image.open(D + n + '.png').save(I + n + '.webp', 'WEBP', quality=90, method=5)
for n in ('voiture', 'facture', 'coche'): Image.open(D + f'page/i/v-{n}.png').save(I + f'v-{n}.webp', 'WEBP', quality=92, method=5)
