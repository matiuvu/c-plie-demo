"""Des planches Canva (9 objets chacune) aux images de l'appli.
   python canva.py [<nom>…]   → assets/o/<nom>.webp (208 px) et assets/o/g/<nom>.webp (512 px)
   Il faut : pip install numpy scipy pillow opencv-python-headless
   Le fond est enlevé au pixel près, et la couleur du bord est nettoyée : aucun liseré clair sur fond sombre."""
import sys, numpy as np, cv2
from pathlib import Path
from PIL import Image
from scipy import ndimage as ni
ICI = Path(__file__).resolve().parent; SORTIE = ICI.parents[1] / 'assets/o'
PLANCHES = [
    'calcul calendrier sablier dossier lettres aides bouclier loupe banque',
    '- logement sante ecole energie impots justice telecom travail',
    '- autre pile plie corbeille cloche - - -',
    'camera perso alerte sms cadenas stylo reveil valide colis',
    # fond gris moyen (planches 5 à 7) : meilleur pour le blanc et l'argent. « - » = objet non gardé
    'dette recouv huissier urssaf saisie credit assurance identite facture',
    '- premium - - - - - - -',
    '- envoi - voiture - - - - -']
GRIS = {5, 6, 7}
# les trous où l'on voit le fond à travers l'objet : (x, y)
TROUS = {1: [(893, 168), (1106, 128)],
         2: [(494, 901), (1685, 1469), (553, 1623), (218, 1624), (160, 1624), (498, 1622)],
         3: [(1694, 804), (896, 148), (977, 756)],
         4: [(1012, 860)]}
SEUIL = 15  # au-dessus : c'est l'objet, sans aucun doute
TAILLE = {}  # correction de taille à l'œil, objet par objet (1 = rien)

def fond(im, ecart=9):
    """Le fond n'est pas parfaitement uni : une surface douce, calée sur les endroits vides."""
    h, w = im.shape[:2]; med = np.median(im.reshape(-1, 3), 0); vide = (ni.maximum_filter(np.abs(im - med).max(-1), 25) < ecart).ravel()
    y, x = np.mgrid[0:h, 0:w].astype(np.float32); X, Y = (x / w - .5).ravel(), (y / h - .5).ravel(); A = np.stack([np.ones_like(X), X, Y, X * X, Y * Y, X * Y], 1); k = np.flatnonzero(vide)[::97]
    return np.stack([(A @ np.linalg.lstsq(A[k], im[..., c].ravel()[k], rcond=None)[0]).reshape(h, w) for c in range(3)], -1)

def lire(i, ecart=9):
    im = np.asarray(Image.open(ICI / f'planches/planche-{i}.webp').convert('RGB')).astype(np.float32); B = fond(im, ecart); D = im - B
    L = np.stack([ni.gaussian_filter(D[..., c], 1.0) for c in range(3)], -1); forme = np.asarray(Image.open(ICI / f'planches/forme-{i}.png').convert('L')) > 127
    return im, B, D, L, np.sqrt((L ** 2).sum(-1)), forme

def gros(obj):
    l2, m = ni.label(obj, np.ones((3, 3))); s = ni.sum(obj, l2, range(1, m + 1)); return np.isin(l2, 1 + np.flatnonzero(s > 4000))

def bords(im, B, D, obj, bas, haut, fin=0):
    """Le bord : combien d'objet et combien de fond dans chaque point, puis la vraie couleur de l'objet, sans le fond."""
    d = ni.distance_transform_edt(obj); coeur = d > 4.5; _, (iy, ix) = ni.distance_transform_edt(~coeur, return_indices=True); F = im[iy, ix]; V = F - B; v2 = (V ** 2).sum(-1)
    a = np.clip((D * V).sum(-1) / np.maximum(v2, 1), 0, 1); geo = np.clip((d - .9) / 1.9, 0, 1); k = np.clip((np.sqrt(v2) - bas) / (haut - bas), 0, 1)
    if fin: a = np.minimum(a, np.clip(d / fin, 0, 1))
    a = k * a + (1 - k) * geo  # bord de la couleur du fond : on se fie à la forme, pas à la couleur
    a = np.where(coeur, 1, np.where(obj, a, 0)); a = np.where(a > .93, 1, np.where(a < .05, 0, a))
    net = np.clip(B + D / np.maximum(a, .35)[..., None], 0, 255); q = np.clip((a - .35) / .4, 0, 1)[..., None]; C = np.where(coeur[..., None], im, q * net + (1 - q) * F)
    return C, a, im, B

def detoure_gris(i):
    """Fond gris moyen : tout se distingue du fond. Il reste à enlever les ombres (le fond, en plus sombre) hors de la silhouette."""
    im, B, D, L, n, forme = lire(i, 14); k = -(L * B).sum(-1) / (B * B).sum(-1); reste = np.sqrt(((L + k[..., None] * B) ** 2).sum(-1))
    ombre = (k > 0) & (k < .66) & (reste < 11) & ~forme; obj = ((n > 14) & ~ombre) | forme; obj = cv2.morphologyEx(obj.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0
    lab, m = ni.label(~obj); bord = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); r = range(1, m + 1); s, e, f = ni.sum(~obj, lab, r), ni.mean(n, lab, r), ni.mean(forme, lab, r)
    trou = np.isin(lab, [q for q in r if q not in bord and s[q - 1] > 60 and e[q - 1] < 9 and f[q - 1] < .5])  # les vrais trous : on y voit le fond
    obj = gros(ni.binary_fill_holes(obj) & ~trou); obj = np.where(~ni.binary_dilation(trou, iterations=6), ni.gaussian_filter(obj.astype(np.float32), 1.6) > .5, obj)
    return bords(im, B, D, obj, 38, 88, 1.2)

def detoure(i):
    if i in GRIS: return detoure_gris(i)
    im, B, D, _, n, forme = lire(i)
    # le bord franc suffit pour les couleurs ; pour le blanc sur fond clair, il faut la silhouette (forme-N.png). Tout le reste est du halo de compression
    fort = n > SEUIL; dehors = ~fort; lab, _ = ni.label(dehors); bord = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])); vide = np.isin(lab, bord[bord > 0])
    rond = lambda r: (np.add.outer(np.arange(-r, r + 1) ** 2, np.arange(-r, r + 1) ** 2) <= r * r).astype(np.uint8)
    creux = vide & ni.binary_erosion(forme, iterations=1); large = ni.binary_dilation(cv2.morphologyEx(creux.astype(np.uint8), cv2.MORPH_OPEN, rond(5)) > 0, iterations=3) & creux; obj = fort | large | (creux & (n > 3.2))
    trou = np.zeros_like(fort)
    for x, y in TROUS.get(i, []):
        k = lab[y - 3:y + 4, x - 3:x + 4]; k = k[k > 0]
        if k.size and np.bincount(k).argmax() not in bord: trou |= lab == np.bincount(k).argmax()
        else: print('  trou introuvable', i, x, y)
    obj = gros(ni.binary_fill_holes(obj) & ~trou)
    # un bord blanc n'a presque pas de contraste : on lisse son contour, sinon il paraît grignoté. Les bords de couleur gardent leur dessin exact
    ecart = np.sqrt((D ** 2).sum(-1)); plein = np.maximum(ni.gaussian_filter(obj.astype(np.float32), 7), 1e-3); loin = ~ni.binary_dilation(trou, iterations=6)
    for sous, lisse in ((95, 2.2), (48, 4.5)):
        pale = ni.gaussian_filter((ecart < sous).astype(np.float32) * obj, 7) / plein; obj = np.where((pale > .5) & loin, ni.gaussian_filter(obj.astype(np.float32), lisse) > .5, obj)
    if i == 2: obj &= ~((n < 26) & ni.binary_dilation(trou, iterations=26))  # entre les fils de la balance et du pompon
    return bords(im, B, D, obj, 60, 130)

def verre(C, a, im, B):
    """Le verre du sablier : on voit à travers. Le sable et les bords gris restent, le reste est un voile blanc, plus fort sous les reflets."""
    y, x = np.mgrid[0:im.shape[0], 0:im.shape[1]]; zone = np.clip(np.minimum.reduce([x - 1500, 1850 - x, y - 200, 541 - y]) / 5, 0, 1); doux = lambda v: np.clip(v, 0, 1) ** 2 * (3 - 2 * np.clip(v, 0, 1))
    s = doux((ni.gaussian_filter(im.max(-1) - im.min(-1), .8) - 22) / 46)
    ys, xs = np.nonzero((s > .6) & (y > 438) & (y < 541) & (x > 1540) & (x < 1812)); tas = np.zeros(s.shape, np.uint8); cv2.fillConvexPoly(tas, cv2.convexHull(np.stack([xs, ys], 1).astype(np.int32)), 1); s = np.maximum(s, ni.gaussian_filter(tas.astype(np.float32), .9))  # le tas de sable, même sous le reflet
    e = (im - B).mean(-1); bord = doux((-ni.gaussian_filter(e, .8) - 20) / 46); voile = .20 + .46 * doux((ni.gaussian_filter(e, 2.2) + 13) / 22)
    g = bord + (1 - bord) * voile; t = s + (1 - s) * g; v = (im * (s + (1 - s) * bord)[..., None] + 255 * ((1 - s) * (1 - bord) * voile)[..., None]) / np.maximum(t, 1e-3)[..., None]; k = zone[..., None]
    return C * (1 - k) + v * k, a * (1 - zone + zone * t)

def pose(C, a, cote, k=1.0):
    """L'objet au milieu d'un carré, avec une ombre douce dessous."""
    ys, xs = np.nonzero(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; p = np.dstack([C[y0:y1, x0:x1] * a[y0:y1, x0:x1, None], a[y0:y1, x0:x1] * 255]); h, w = p.shape[:2]
    hull = cv2.convexHull(np.stack([xs[::7], ys[::7]], 1).astype(np.int32)); plein = np.sqrt(cv2.contourArea(hull)) / max(h, w)  # un objet mince peut être plus grand, un objet carré un peu plus petit
    r = cote * np.clip(.93 - .24 * (plein - .62), .82, .90) * k / max(h, w); W, H = max(1, round(w * r)), max(1, round(h * r)); q = cv2.resize(p, (W, H), interpolation=cv2.INTER_AREA if r < 1 else cv2.INTER_CUBIC).clip(0, 255)
    n = np.zeros((cote, cote, 4), np.float32); X, Y = (cote - W) // 2, round((cote - H) * .42); n[Y:Y + H, X:X + W] = q
    al = n[..., 3] / 255; s = ni.gaussian_filter(ni.shift(al, (cote * .028, 0), order=1), cote * .017) * .34; T = np.array([18, 6, 52], np.float32)  # l'ombre
    t = al + s * (1 - al); rgb = (n[..., :3] + T * (s * (1 - al))[..., None]) / np.maximum(t, 1e-4)[..., None]
    return Image.fromarray(np.dstack([rgb, t * 255]).round().clip(0, 255).astype('uint8'), 'RGBA'), max(W, H) / cote

if __name__ == '__main__':
    veut = sys.argv[1:]; tot = 0; (SORTIE / 'g').mkdir(parents=True, exist_ok=True)
    for i, noms in enumerate(PLANCHES, 1):
        noms = noms.split()
        if veut and not set(veut) & set(noms): continue
        C, a, im, B = detoure(i)
        if i == 1: C, a = verre(C, a, im, B)
        c = im.shape[0] // 3; lab, m = ni.label(a > .02, np.ones((3, 3))); cs = ni.center_of_mass(a > .02, lab, range(1, m + 1))
        for j, nom in enumerate(noms):
            if nom == '-' or (veut and nom not in veut): continue
            ks = [k + 1 for k, (y, x) in enumerate(cs) if int(y // c) == j // 3 and int(x // c) == j % 3]; seul = a * np.isin(lab, ks)
            for cote, f, q in ((208, SORTIE / f'{nom}.webp', 88), (512, SORTIE / f'g/{nom}.webp', 86)):
                p, r = pose(C, seul, cote, TAILLE.get(nom, 1)); p.save(f, quality=q, method=6, alpha_quality=94); tot += f.stat().st_size
            print(f'{nom:11} {r:.2f}', end='  ')
    print('\n', tot // 1024, 'Ko')
