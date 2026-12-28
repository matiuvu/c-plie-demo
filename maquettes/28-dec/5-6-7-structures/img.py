"""Gros plans du papier et extraits de lignes, a partir des courriers d'exemple."""
import cv2
import numpy as np

A = '/tmp/claude-0/s/058074136069/scratchpad/'
K = 3  # les feuilles sont dessinees a trois fois leur taille
rng = np.random.default_rng(4)


def papier(im):
    h, w = im.shape[:2]
    g = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 1.6)[..., None] * .03
    f = cv2.resize(rng.normal(0, 1, (h // 60 + 2, w // 60 + 2)).astype(np.float32), (w, h), interpolation=cv2.INTER_CUBIC)[..., None] * .008
    return np.clip(im.astype(np.float32) * np.float32([.945, .975, .99]) * (1 + g + f), 0, 255)


def macro(n, quad, foyer, sortie, W=760, H=640):
    im = papier(cv2.imread(f'{n}-3.png'))
    M = cv2.getPerspectiveTransform(np.float32(quad) * K, np.float32([[0, 0], [W, 0], [W, H], [0, H]]))
    p = cv2.warpPerspective(im, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE)
    y = np.abs(np.linspace(0, 1, H) - foyer)[:, None, None]
    niveaux = [p] + [cv2.GaussianBlur(p, (0, 0), s) for s in (1.6, 3.5, 7)]
    t = np.clip((y - .16) * 5.2, 0, 2.999)
    o = np.zeros_like(p)
    for k in range(3):
        a = np.clip(t - k, 0, 1)
        m = (t >= k) & (t < k + 1)
        o += np.where(m, niveaux[k] * (1 - a) + niveaux[k + 1] * a, 0)
    gx, gy = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H))
    lum = 1.02 - .30 * np.clip(gx - .55, 0, 1) - .22 * np.clip(.35 - gy, 0, 1) - .16 * np.clip(gy - .6, 0, 1)
    cv2.imwrite(sortie, np.clip(o * lum[..., None], 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 86])


def extrait(n, morceaux, sortie, larg, haut):
    """Les bouts d'une ligne de la lettre, le vide du milieu en moins."""
    im = cv2.imread(f'{n}-3.png')
    o = np.full((haut * K, larg * K, 3), 255, np.uint8)
    for (x, y, w, h), (px, py) in morceaux:
        c = im[y * K:(y + h) * K, x * K:(x + w) * K]
        o[py * K:(py + h) * K, px * K:(px + w) * K] = c
    cv2.imwrite(sortie, papier(o).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90])


macro('saisie', [[-10, 268], [640, 160], [560, 560], [40, 600]], .5, 'g-saisie.webp')
macro('amende', [[20, 60], [640, -10], [600, 330], [60, 380]], .42, 'g-amende.webp')
extrait('saisie', [((64, 525, 300, 26), (10, 6))], 'x1.webp', 312, 38)
extrait('saisie', [((64, 587, 150, 26), (10, 6)), ((470, 587, 74, 26), (228, 6)), ((64, 617, 150, 26), (10, 34)), ((470, 617, 74, 26), (228, 34))], 'x2.webp', 312, 66)
extrait('saisie', [((422, 718, 296, 22), (10, 8))], 'x3.webp', 312, 38)
a = [cv2.resize(cv2.imread(f), (380, 320)) for f in ('g-saisie.webp', 'g-amende.webp')]
b = np.full((320, 330, 3), 90, np.uint8)
y = 10
for f in ('x1.webp', 'x2.webp', 'x3.webp'):
    i = cv2.imread(f)
    i = cv2.resize(i, (312, i.shape[0] * 312 // i.shape[1]))
    b[y:y + i.shape[0], 8:320] = i
    y += i.shape[0] + 12
cv2.imwrite(A + 'ph/g.png', np.hstack(a + [b]))
