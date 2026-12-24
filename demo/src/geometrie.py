"""Écrit prototype/src/exemples.json : où sont, sur la photo de chaque exemple, la feuille, les trouvailles et les dates.
   python3 demo/src/geometrie.py <mesures.json de lettres.js> <dossier des <nom>.json rendus par brand/objets/scenes.py scan>
   q = coins de la feuille sur la photo (%). z = trouvailles, dans l'ordre de `zones` de l'exemple : centre sur la photo (%), taille sur la feuille (%).
   d = dates à imprimer : quoi, taille, gras, couleur, largeur libre (px CSS), origine et vecteurs sur la photo (%)."""
import json, re, sys, pathlib
W, H = 794, 1123
MES, DOS = json.load(open(sys.argv[1])), pathlib.Path(sys.argv[2])
ORDRE = {  # nom de zone, plusieurs zones réunies, ou « zone:début:largeur » (partie d'une ligne)
    'saisie': ['org', 'totrow', ('frais1r', 'frais2r'), 'saisie', 'delai', 'facture', 'ref'],
    'recouv': ['org', 'total', 'delai', 'frais', 'ref'],
    'caf': ['org', 'total', 'delai', 'retenue', 'ref'],
    'amende': ['ref', 'min:.30:.53', 'org', 'point', 'min:.855:.145'],
    'impots': ['org', 'ref', 'total'],
}
FIN = {('saisie', 'L'), ('recouv', 'L'), ('recouv', 'D')}  # dates en fin de ligne : elles peuvent être plus longues
def union(L): l, t = min(x[0] for x in L), min(x[1] for x in L); return [l, t, max(x[0] + x[2] for x in L) - l, max(x[1] + x[3] for x in L) - t]
G = {}
for k, L in ORDRE.items():
    photo, css, z = json.loads((DOS / f'{k}.json').read_text()), MES[k]['z'], []
    for n in L:
        if isinstance(n, tuple): p, c = union([photo['z'][a] for a in n]), union([css[a] for a in n]); x = p[0] + p[2] / 2
        elif ':' in n: b, o, w = n.split(':'); o, w = float(o), float(w); p, c = photo['z'][b], [0, 0, css[b][2] * w, css[b][3] - 12]; x = p[0] + p[2] * (o + w / 2)
        else: p, c = photo['z'][n], css[n]; x = p[0] + p[2] / 2
        z.append([round(x, 2), round(p[1] + p[3] / 2, 2), round(c[2] / W * 100, 2), round(c[3] / H * 100, 2)])
    d = [[f['k'], f['s'], f['b'], ', '.join(re.findall(r'\d+', f['c'])[:3]), round(f['w'] * (1.3 if (k, f['k']) in FIN else 1), 2), *f['o'], *f['u'], *f['v']] for f in photo['d']]
    G[k] = dict(q=photo['quad'], z=z, d=d)
out = pathlib.Path(__file__).resolve().parents[2] / 'prototype/src/exemples.json'
out.write_text('{\n' + ',\n'.join(f'"{k}": ' + json.dumps(v, separators=(',', ':')) for k, v in G.items()) + '\n}\n'); print('exemples.json :', ', '.join(G))
