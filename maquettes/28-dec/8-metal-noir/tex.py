"""La lettre en metal noir : une image de couleur (encre argent) et une image de matiere (brillant de l'encre, satin de la feuille)."""
import cv2
import numpy as np

A = '/tmp/claude-0/s/058074136069/scratchpad/'
W, H = 1448, 2048
rng = np.random.default_rng(7)

im = cv2.resize(cv2.imread(A + 'mq3/saisie-3.png'), (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
bl, gr, ro = im[..., 0], im[..., 1], im[..., 2]
lum = .114 * bl + .587 * gr + .299 * ro
encre = np.clip((228 - lum) / 120, 0, 1)
rouge = np.clip((ro - np.maximum(gr, bl) - 40) / 60, 0, 1)
gris = np.clip((250 - lum) / 14, 0, 1) * (encre < .05)

feuille = np.float32([25, 17, 18])  # BGR
argent = np.float32([250, 240, 238])
corail = np.float32([112, 104, 255])
teinte = argent * (1 - rouge[..., None]) + corail * rouge[..., None]
coul = feuille * (1 + .5 * gris[..., None]) * (1 - encre[..., None]) + teinte * encre[..., None]
cv2.imwrite('lettre.webp', np.clip(coul, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])

# metal brosse : un grain tire en longueur
br = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype(np.float32), (0, 0), sigmaX=60, sigmaY=.55)
br /= br.std()
rug = (.40 + br * .012) * (1 - encre) + .24 * encre
met = .55 * (1 - encre) + 1. * encre
mr = np.zeros((H, W, 3), np.float32)
mr[..., 1], mr[..., 0] = rug * 255, met * 255  # vert = rugosite, bleu = metal
cv2.imwrite('matiere.webp', np.clip(mr, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80])
vide = np.zeros((512, 362, 3), np.float32)
vide[..., 1] = np.clip(.34 + cv2.resize(br, (362, 512)) * .02, 0, 1) * 255
vide[..., 0] = .55 * 255
cv2.imwrite('brosse.webp', np.clip(vide, 0, 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 80])
