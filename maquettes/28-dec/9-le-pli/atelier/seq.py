"""ecrit les listes d'images : ouvre (ferme -> C -> a plat) et plie (a plat -> ferme, menthe)"""
import json, sys
D = '/tmp/claude-0/s/058074136069/scratchpad/pliage/'
w, h, ech, pref, n1, n2, n3 = int(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], *map(int, sys.argv[5:8])
U = 2.137 / 360
py = lambda y: (324 - y) * U
S = lambda k: k * k * (3 - 2 * k)
mix = lambda a, b, k: {q: a[q] + (b[q] - a[q]) * k for q in a}
part = lambda k, a, b: S(min(1, max(0, (k - a) / (b - a))))
FERME = dict(haut=176, bas=178, rx=-24, ry=-22, rz=7, x=.02, y=py(226), ech3=.80, l_bas=2.4, l_cle=.86)
C = dict(haut=52, bas=108, rx=-12, ry=-26, rz=3, x=.09, y=py(246), ech3=.76, l_bas=4.2, l_cle=.86)
PLAT = dict(haut=4, bas=5, rx=0, ry=0, rz=0, x=0, y=py(293), ech3=1, l_bas=.9, l_cle=.74)
FIN = dict(haut=176, bas=178, rx=-22, ry=-22, rz=7, x=0, y=py(232), ech3=.88, l_bas=2.2, l_cle=.84)
base = dict(zoom=1.17, dist=7, w=w, h=h, ech=ech, bas_pos=[-.6, -4.6, 4.2])
L = []
for i in range(n1):
    k = i / n1
    p = mix(FERME, C, S(k))
    p['haut'] = 176 + (52 - 176) * part(k, 0, .8)
    p['bas'] = 178 + (108 - 178) * part(k, .15, 1)
    L.append({**base, **p, 'marque': D + 'm-marteau.png', 'out': f'{D}{pref}o{i:02d}.png'})
for i in range(n2 + 1):
    k = i / n2
    p = mix(C, PLAT, k)
    p['haut'] = 52 + (4 - 52) * part(k, 0, .85)
    p['bas'] = 108 + (5 - 108) * part(k, .1, 1)
    L.append({**base, **p, 'marque': D + 'm-marteau.png', 'out': f'{D}{pref}o{n1 + i:02d}.png'})
for i in range(n3):
    k = i / (n3 - 1)
    p = mix(PLAT, FIN, S(k))
    p['bas'] = 5 + (178 - 5) * part(k, 0, .75)
    p['haut'] = 4 + (176 - 4) * part(k, .3, 1)
    L.append({**base, **p, 'lettre': D + 'reponse.png', 'dos': '#2FD8A0', 'marque': D + 'm-coche.png', 'out': f'{D}{pref}p{i:02d}.png'})
json.dump(L[::2], open(f'{D}{pref}1.json', 'w'))
json.dump(L[1::2], open(f'{D}{pref}2.json', 'w'))
print(len(L))
