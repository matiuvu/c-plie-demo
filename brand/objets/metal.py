"""Des planches « deux métaux » (6 objets chacune) aux images de l'appli.
   python metal.py [<nom>…]   → assets/o/<nom>.webp (208 px) et assets/o/g/<nom>.webp (512 px)
   Il faut : pip install numpy scipy "pillow>=11.3" opencv-python-headless pymatting
   planches/metal-N.avif : la planche (1536 × 1024, 3 colonnes, 2 rangées, fond gris uni ; en AVIF 4:4:4, car le WebP abîme la couleur des bords). planches/metal-forme-N.png : la silhouette (blanc = objet)."""
import sys, warnings, numpy as np, cv2
from pathlib import Path
from PIL import Image
from scipy import ndimage as ni
from canva import pose
ICI = Path(__file__).resolve().parent; SORTIE = ICI.parents[1] / 'assets/o'
PLANCHES = [  # « - » = objet non gardé
    'voiture logement dette huissier justice calendrier',
    'banque impots urssaf aides credit recouv',
    'saisie assurance sante travail ecole identite',
    'energie telecom facture colis autre dossier',
    'lettres pile plie premium sms stylo',
    'bouclier alerte cadenas loupe cloche sablier',
    'calcul camera corbeille perso - -',
    '- envoi - famille sonnette casque']
RESERVE = {'famille', 'sonnette', 'casque'}  # prêts pour les offres Famille et Assistant : dans brand/objets/reserve, pas encore dans l'appli
# Les indices posés à l'œil, par planche : « plein » = fait partie de l'objet, « vide » = hors de l'objet, « ouvert » = on voit le fond à travers
INDICES = {
    1: {'plein': [[(204, 421), (208, 431), (216, 436), (225, 440), (236, 443), (244, 443), (252, 441), (260, 437), (271, 428), (280, 419), (287, 408), (290, 399), (250, 399), (215, 410)]]},
    2: {'plein': [[(418, 335), (434, 338), (435, 341), (435, 361), (420, 372), (400, 380), (400, 345)]]},
    3: {'ouvert': [[(887, 682), (899, 677), (899, 713), (887, 707)]]},
    5: {'vide': [[(100, 457), (112, 456), (423, 396), (440, 384), (450, 470), (100, 484)]]}}
# Un objet violet passé dans un autre métal de la famille (trop de violet « fait mal à la tête ») : objet où prendre la couleur, teintes, contraste, nuance
METAL = {'huissier': (('travail', 14, 40), 1.0, (.90, .79, .74)), 'loupe': (('colis', 14, 40), .95, (1, 1, 1)), 'sablier': (('recouv', 345, 18), .95, (1, 1, 1))}
TAILLE = {'premium': 1.07, 'stylo': 1.04, 'assurance': 1.03, 'sablier': 1.02, 'aides': .97, 'colis': .96, 'sante': .97, 'dette': .98}  # à l'œil
OMBRE = {'facture', 'pile', 'lettres', 'plie', 'colis', 'dossier'}  # un reste d'ombre collé au bord, à enlever
doux = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1))

def planche(i):
    """L'image, et son fond : une surface douce calée sur les endroits vides."""
    im = np.asarray(Image.open(ICI / f'planches/metal-{i}.avif').convert('RGB')).astype(np.float32); h, w = im.shape[:2]; med = np.median(im.reshape(-1, 3), 0); vide = np.flatnonzero(ni.maximum_filter(np.abs(im - med).max(-1), 25) < 14)[::97]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); X, Y = (x / w - .5).ravel(), (y / h - .5).ravel(); A = np.stack([np.ones_like(X), X, Y, X * X, Y * Y, X * Y], 1)
    return im, np.stack([(A @ np.linalg.lstsq(A[vide], im[..., c].ravel()[vide], rcond=None)[0]).reshape(h, w) for c in range(3)], -1)

def silhouettes(i, im, B):
    """Où sont les objets : tout ce qui n'a pas la couleur du fond, même à l'ombre, plus la silhouette. Et les vrais trous."""
    h, w = im.shape[:2]; F = np.asarray(Image.open(ICI / f'planches/metal-forme-{i}.png').convert('L')).astype(np.float32) / 255; D = im - B; ind = INDICES.get(i, {})
    def zone(n):
        m = np.zeros((h, w), np.uint8)
        for q in ind.get(n, []): cv2.fillPoly(m, [np.array(q, np.int32)], 1)
        return m > 0
    plein, ouvert = zone('plein'), zone('ouvert'); L = np.stack([ni.gaussian_filter(D[..., c], .8) for c in range(3)], -1); k = -(L * B).sum(-1) / (B * B).sum(-1); reste = np.sqrt(((L + k[..., None] * B) ** 2).sum(-1)); n = np.sqrt((L ** 2).sum(-1))
    fond = (reste < 6.5) & (k > -.03) & (k < .62); obj = ((n > 9) & ~fond) | ((F > .6) & (reste > 3.5)); obj = cv2.morphologyEx(obj.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
    obj = (obj | plein) & ~zone('vide'); obj = cv2.morphologyEx(obj.astype(np.uint8), cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))) > 0
    lab, m = ni.label(~obj); bord = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); r = range(1, m + 1); s, fr, f = ni.sum(~obj, lab, r), ni.mean(fond & (k < .33), lab, r), ni.mean(F, lab, r)
    trou = np.isin(lab, [q for q in r if q not in bord and s[q - 1] > 45 and fr[q - 1] > .8 and f[q - 1] < .55]) | ouvert
    obj = ni.binary_fill_holes(obj) & ~trou; lab, m = ni.label(obj, np.ones((3, 3))); obj = np.isin(lab, 1 + np.flatnonzero(ni.sum(obj, lab, range(1, m + 1)) > 600))
    return np.where(~ni.binary_dilation(trou, iterations=4), ni.gaussian_filter(obj.astype(np.float32), 1.5) > .5, obj), k, reste, plein, ouvert

def detoure(i, veut):
    """Le bord au pixel près (« closed form matting ») : combien d'objet dans chaque point, et sa vraie couleur, sans le fond."""
    from pymatting import estimate_alpha_cf, estimate_foreground_ml
    im, B = planche(i); h, w = im.shape[:2]; obj, k, reste, plein, ouvert = silhouettes(i, im, B); lab, m = ni.label(obj, np.ones((3, 3))); cs = ni.center_of_mass(obj, lab, range(1, m + 1)); e5, e7 = (cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)) for n in (5, 7))
    for j, nom in enumerate(PLANCHES[i - 1].split()):
        if nom == '-' or nom not in veut: continue
        seul = np.isin(lab, [g + 1 for g, (y, x) in enumerate(cs) if int(y // (h // 2)) == j // 3 and int(x // (w // 3)) == j % 3]); ys, xs = np.nonzero(seul); y0, y1, x0, x1 = max(ys.min() - 14, 0), min(ys.max() + 15, h), max(xs.min() - 14, 0), min(xs.max() + 15, w); z = np.s_[y0:y1, x0:x1]
        o = seul[z].astype(np.uint8); cr = im[z]; sur = cv2.erode(o, e5); tri = np.where(sur > 0, 1.0, np.where(cv2.dilate(o, e7) > 0, .5, 0.0)); d = ni.distance_transform_edt(o)
        sf = (reste[z] < 3.0) & (k[z] > -.02) & (k[z] < .55) & (sur == 0); sf = (ni.binary_opening(sf, np.ones((2, 2))) & ~plein[z]) | ouvert[z]; tri[sf] = 0.0  # exactement la couleur du fond : c'est le fond
        tri[(o > 0) & ~sf & (d >= ni.maximum_filter(d, 3) - .01) & (cv2.dilate(sur, e7) == 0) & (d > 1.6)] = 1.0  # une tige fine : on garde son axe
        I = (cr / 255).astype(np.float64); a = np.clip((estimate_alpha_cf(I, tri, laplacian_kwargs={'epsilon': 1e-6}) - .04) / .92, 0, 1); C = estimate_foreground_ml(I, a)
        _, (iy, ix) = ni.distance_transform_edt(d <= 3.2, return_indices=True); V = np.sqrt(((cr[iy, ix] - B[z]) ** 2).sum(-1)); q = ni.gaussian_filter(np.clip((V - 26) / 30, 0, 1).astype(np.float32), 1.5)  # un bord de la couleur du fond : on se fie à la forme
        a = q * a + (1 - q) * np.clip((ni.gaussian_filter(o.astype(np.float32), 1.1) - .22) / .56, 0, 1); a = np.where(sf & (ni.binary_erosion(sf) | (a < .5)), 0, a); a = np.where(a > .96, 1, np.where(a < .03, 0, a))
        yield nom, (C * 255).clip(0, 255).round().astype(np.float32), a.astype(np.float32), np.array([x0, y0]), (cr, B[z])

def sans_ombre(C, a):
    """Du gris sombre collé au bord d'un métal coloré : c'est un reste d'ombre, pas l'objet. Là, le bord est refait d'après la forme."""
    _, s, l = teinte(C); d = ni.distance_transform_edt(a > .5); _, (iy, ix) = ni.distance_transform_edt(d <= 6, return_indices=True); k = (d <= 6) & (a > 0) & (s[iy, ix] > .5) & (s < .42) & (l < 150); lab, m = ni.label(k, np.ones((3, 3)))
    k = np.isin(lab, 1 + np.flatnonzero(ni.sum(k, lab, range(1, m + 1)) > 14)); pres = ni.binary_dilation(k, iterations=5); coeur = cv2.morphologyEx(((a > .5) & ~k).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    g = np.clip((ni.gaussian_filter(coeur.astype(np.float32), 1.3) - .3) / .45, 0, 1); z = ni.gaussian_filter(pres.astype(np.float32), 1.2); return np.minimum(a, a * (1 - z) + g * z)

def grave(C, a, p, cx=258, cy=684, L=196, pente=-.1245):
    """Le logo en incrustation de platine dans la carte violette : il suit le plan de la carte, un creux fin en haut, un reflet en bas."""
    E = 4; h, w = a.shape; logo = np.asarray(Image.open(ICI / 'planches/metal-logo.webp').convert('RGBA')).astype(np.float32); f = L * E / logo.shape[0]; ox, oy = (cx - p[0]) * E, (cy - p[1]) * E
    m = np.float32([[f, 0, ox - .515 * L * E], [f * pente, f, oy - .506 * L * E - pente * .515 * L * E]]); pre = np.dstack([logo[..., :3] * logo[..., 3:] / 255, logo[..., 3]])
    G = cv2.resize(cv2.warpAffine(cv2.GaussianBlur(pre, (0, 0), .6 / f if f < 1 else .1), m, (w * E, h * E), flags=cv2.INTER_LINEAR), (w, h), interpolation=cv2.INTER_AREA); al = G[..., 3] / 255; col = G[..., :3] / np.maximum(al, 1e-3)[..., None]
    lum = C.mean(-1); grain = np.clip(lum / np.maximum(ni.gaussian_filter(lum, 2.2), 1), .86, 1.16); large = ni.gaussian_filter(lum, 14); large = np.clip(large / np.median(large[al > .5]), .8, 1.25) ** .45; col = col * (grain ** .8 * large)[..., None]
    creux = np.clip(ni.gaussian_filter(1 - ni.shift(al, (1.5, 1.3), order=1), .8), 0, 1) * al * .34; R = C * (1 - al[..., None]) + col * (1 - creux[..., None]) * al[..., None]
    lis = np.clip(ni.shift(al, (1.1, .7), order=1) - al, 0, 1) * .42; R = R + (255 - R) * lis[..., None]; omb = np.clip(ni.shift(al, (-1.0, -.8), order=1) - al, 0, 1) * .30; return np.clip(R * (1 - omb[..., None]), 0, 255)

def verre(C, a, p, im, B):
    """Le verre du sablier : on voit à travers. Le sable reste plein, les reflets deviennent un voile blanc, les bords sombres un trait fin."""
    h, w = a.shape; P = [(1177, 636), (1173, 664), (1186, 700), (1214, 728), (1240, 751), (1213, 777), (1186, 806), (1173, 842), (1177, 872), (1194, 898), (1311, 898), (1328, 872), (1333, 842), (1320, 806), (1291, 777), (1263, 751), (1291, 728), (1320, 700), (1333, 664), (1329, 636)]
    z = np.zeros((h * 4, w * 4), np.uint8); cv2.fillPoly(z, [((np.array(P) - p) * 4).astype(np.int32)], 255); z = cv2.resize(cv2.GaussianBlur(z, (0, 0), 5), (w, h), interpolation=cv2.INTER_AREA) / 255
    sable = doux((ni.gaussian_filter(im.max(-1) - im.min(-1), .7) - 34) / 40); viol = (im[..., 2] > im[..., 0] + 30) & (im[..., 2] > im[..., 1] + 34); viol = ni.gaussian_filter(viol.astype(np.float32), 1); sable = np.where(viol > .3, 1, sable); viol = np.clip(viol / .3, 0, 1)[..., None]  # le bord du socle vu dans le verre : dans sa nouvelle couleur
    e = ni.gaussian_filter((im - B).mean(-1), .5); voile = np.clip(.13 + np.clip(e / (255 - B.mean(-1)), 0, 1), 0, .92); trait = np.clip(np.clip(-e / B.mean(-1), 0, 1) * 1.15, 0, .8); t = sable + (1 - sable) * (trait + (1 - trait) * voile)
    coul = (im * (1 - viol) + C * viol) * sable[..., None] + (1 - sable[..., None]) * (np.array([92, 88, 116], np.float32) * trait[..., None] + np.array([250, 248, 255], np.float32) * ((1 - trait) * voile)[..., None]); return C * (1 - z[..., None]) + coul / np.maximum(t, 1e-3)[..., None] * z[..., None], a * (1 - z) + t * z

def teinte(C):
    mx, mn = C.max(-1), C.min(-1); d = np.maximum(mx - mn, 1e-3); r, g, b = C[..., 0], C[..., 1], C[..., 2]; h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return h, d / np.maximum(mx, 1), .3 * r + .59 * g + .11 * b

def rampe(C, a, h0, h1):
    """Les vraies couleurs d'un métal de la famille, du plus sombre au plus clair."""
    h, s, l = teinte(C); k = (a > .98) & (s > .45) & ((h >= h0) & (h <= h1) if h0 < h1 else (h >= h0) | (h <= h1)); c = C[k][np.argsort(l[k])]; n = len(c) // 64; return np.stack([c[i * n:(i + 1) * n].mean(0) for i in range(64)])

def change(C, a, R, serre):
    """Le violet devient un autre métal, sans toucher à la lumière ni au brossé. Ses reflets sur le platine redeviennent neutres."""
    h, s, l = teinte(C); vi = doux((s - .16) / .26) * doux(np.minimum(h - 222, 312 - h) / 14); k = (vi > .9) & (a > .98); t = 31.5 + (np.interp(l, np.quantile(l[k], np.linspace(0, 1, 64)), np.linspace(0, 63, 64)) - 31.5) * serre
    t0 = np.floor(t).clip(0, 62).astype(int); f = (t - t0).clip(0, 1)[..., None]; N = R[t0] * (1 - f) + R[t0 + 1] * f; q = (ni.gaussian_filter((ni.distance_transform_edt(~k) < 26).astype(np.float32), 5) * doux((s - .04) / .08))[..., None]
    return ((C * (1 - q) + l[..., None] * np.array([1.012, 1.0, .985], np.float32) * q) * (1 - vi[..., None]) + N * vi[..., None]).clip(0, 255)

def eclat(C, g=.88, s=1.06):
    """Un peu plus de lumière dans les tons moyens, sans délaver : l'objet ressort mieux la nuit."""
    v = C / 255; l = v.max(-1, keepdims=True); v = v * l ** g / np.maximum(l, 1e-3); m = v.mean(-1, keepdims=True); return ((m + (v - m) * s) * 255).clip(0, 255)

if __name__ == '__main__':
    warnings.filterwarnings('ignore'); tous = {n for l in PLANCHES for n in l.split() if n != '-'}; veut = set(sys.argv[1:]) or tous; pris = veut | {METAL[n][0][0] for n in veut if n in METAL}; O = {}; tot = [0, 0]
    for i, l in enumerate(PLANCHES, 1):
        if pris & set(l.split()):
            for nom, *r in detoure(i, pris): O[nom] = r
    for n in sorted(veut):
        C, a, p, (im, B) = O[n]
        if n in METAL: (q, h0, h1), serre, nuance = METAL[n]; C = change(C, a, rampe(*O[q][:2], h0, h1) * np.array(nuance, np.float32), serre)
        if n in OMBRE: a = sans_ombre(C, a)
        C = eclat(C)
        if n == 'premium': C = grave(C, a, p)
        if n == 'sablier': C, a = verre(C, a, p, im, B)
        d = ICI / 'reserve' if n in RESERVE else SORTIE; (d / 'g').mkdir(parents=True, exist_ok=True)
        for j, (cote, f, q) in enumerate(((208, d / f'{n}.webp', 88), (512, d / f'g/{n}.webp', 86))): pose(C, a, cote, TAILLE.get(n, 1))[0].save(f, quality=q, method=6, alpha_quality=94); tot[j] += f.stat().st_size
    print(len(veut), 'objets', [t // 1024 for t in tot], 'Ko')
