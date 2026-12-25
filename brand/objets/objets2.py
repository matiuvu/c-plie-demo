from lib2 import *
import bmesh
def badge(signe, m='badgev', r=.48, par=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    g = empty(loc, rot, 1, par); cyl(r, .22, m, .07, rot=(90, 0, 0), par=g)
    k = dict(vox=.009, par=g)  # coche et « ! » : un seul morceau chacun, jamais deux barres collées
    if signe == 'ok': bloc(trait([(-.2, -.005), (-.045, -.16), (.215, .15)], .064), .11, 'blancb', -.12, **k)
    if signe == '!': bloc(arrondi([(-.072, .27), (.072, .27), (.05, -.06), (-.05, -.06)], .04), .11, 'blancb', -.12, **k); bloc(rond(.068, 0, -.2), .11, 'blancb', -.12, **k)
    return g
def feuille(w=1.7, h=2.2, par=None, loc=(0, 0, 0), rot=(0, 0, 0), m='papier', pli=.4, lignes=(.55, .82, .82, .7, .82, .4), ep=.05, tete='encre'):
    g = empty(loc, rot, 1, par); x, y = w / 2, h / 2
    forme(arrondi([(-x, -y), (x, -y), (x, y - pli), (x - pli, y), (-x, y)], .05), ep, m, .012, par=g)
    if pli: forme(arrondi([(x - pli - .01, y - .01), (x - .01, y - pli - .01), (x - pli + .03, y - pli + .03)], .05), .035, 'papier2', .01, (0, -ep / 2 - .012, 0), par=g)
    z = y - .38
    for i, l in enumerate(lignes): L = w * .74 * l; box(L, .015, .11 if i == 0 else .055, tete if i == 0 else 'ligne', .02, (-w * .37 + L / 2, -ep / 2 - .008, z), par=g); z -= .33 if i == 0 else .235
    return g
def piece(r=.62, par=None, loc=(0, 0, 0), rot=(0, 0, 0), ep=.13, bi=True, signe='€', a='or', b='argent'):
    g = empty(loc, rot, 1, par); cyl(r, ep, a, .025, rot=(90, 0, 0), par=g); tore(r * .93, .022, a, (0, -ep / 2, 0), (90, 0, 0), g); tore(r * .93, .022, a, (0, ep / 2, 0), (90, 0, 0), g)
    if bi: cyl(r * .74, ep + .012, b, .01, rot=(90, 0, 0), par=g)
    if signe == '€' and bi: bloc(euro(r * .74), .06, 'laitonf', -ep / 2 - .02, g, vox=.008, it=3)
    elif signe: texte(signe, r * 1.12, .06, 'laitonf' if bi else a, .012, (0, -ep / 2 - .012, 0), par=g, font=POLICE)
    return g
def tranche(r, h, m, par, loc, n=80):  # pile : bord strié
    cyl(r, h, m, .02, loc, par=par)
    for i in range(n): a = i / n * 2 * math.pi; cyl(.008, h * .62, m, 0, (loc[0] + r * math.cos(a), loc[1] + r * math.sin(a), loc[2]), par=par, v=6)
def enveloppe(g, m='kraft', r='kraft2', w=2.55, h=1.7, fen=False):
    box(w, .16, h, m, .05, par=g); forme(arrondi([(-w / 2 + .05, h / 2 - .03), (w / 2 - .05, h / 2 - .03), (0, -.2)], .16), .05, r, .018, (0, -.085, 0), par=g)
    if fen: box(1.02, .03, .42, 'papier', .03, (.52, -.092, -.42), par=g); [box(l, .012, .045, 'encre', .01, (.2 + l / 2, -.112, -.32 - i * .11), par=g) for i, l in enumerate((.5, .62, .4))]

def aides():
    g = empty(rot=(0, 0, 0))
    for i, (dx, dy) in enumerate([(0, 0), (.05, -.03), (-.04, .02), (.03, .03), (-.02, -.02)]): tranche(.82, .17, 'or', g, (-.34 + dx, dy, -.86 + i * .19)); tore(.75, .018, 'or', (-.34 + dx, dy, -.86 + i * .19 + .085), par=g)
    piece(.78, g, (.5, -.62, -.18), (-12, 10, 16))
def impots():
    g = empty(rot=(0, -4, -10)); feuille(1.75, 2.3, g, (-.18, .22, .06), (0, -5, 0), lignes=(.5, .8, .8, .62, .8, .35), tete='bleu')
    c = empty((.62, -.32, -.38), (-6, 6, -4), 1, g); box(1.02, .2, 1.45, 'noir', .1, par=c); box(.82, .04, .3, 'vert', .04, (0, -.1, .46), par=c)
    for i in range(4):
        for j in range(4): box(.155, .08, .15, 'touche2' if j == 3 else 'touche', .035, (-.315 + j * .21, -.11, .15 - i * .22), par=c)
def calcul():  # la calculette : elle a refait l'addition
    g = empty(rot=(0, -9, -14)); box(1.6, .3, 2.24, 'violet', .16, par=g); box(1.62, .2, 2.26, 'violetf', .1, (0, .06, 0), par=g); box(1.3, .05, .56, 'ecranv', .07, (0, -.15, .68), par=g)
    texte('600', .46, .02, 'encre', .003, (.24, -.185, .66), par=g, font=POLICE)
    for i in range(4):
        for j in range(4): box(.25, .15, .24, 'touche3' if (i, j) == (3, 3) else 'touche4' if j == 3 else 'touche', .06, (-.495 + j * .33, -.17, .16 - i * .33), par=g)
def voiture():
    g = empty(rot=(0, 0, -30)); body = 'rouge'
    box(2.75, 1.26, .56, body, .22, (0, 0, -.14), par=g); box(2.62, 1.3, .1, 'rougef', .05, (0, 0, -.3), par=g)
    pate(arrondi([(-.98, 0), (-.78, .56), (-.5, .74), (.3, .74), (.56, .56), (.92, 0)], .16), 1.1, body, .035, 7, (-.08, 0, .1), par=g)
    for y in (-1, 1):
        forme(arrondi([(-.74, .1), (-.58, .56), (-.14, .58), (-.14, .1)], .08), .03, 'vitre', .01, (-.08, y * .555, .1), par=g); forme(arrondi([(-.04, .1), (-.04, .58), (.26, .57), (.58, .1)], .08), .03, 'vitre', .01, (-.08, y * .555, .1), par=g)
        box(.16, .05, .035, 'argent', .015, (-.3, y * .64, .02), par=g); box(.16, .05, .035, 'argent', .015, (.36, y * .64, .02), par=g); ball(.09, body, (.62, y * .7, .28), (.8, 1, .8), g)
    forme(rect(.92, .4, .1), .03, 'vitre', .01, (.62, 0, .47), (0, 32, 90), g)
    for x in (-.82, .84):
        for y in (-.56, .56): cyl(.34, .24, 'gomme', .07, (x, y, -.42), (90, 0, 0), g); cyl(.2, .26, 'argent', .04, (x, y, -.42), (90, 0, 0), g); cyl(.07, .28, 'acier', .02, (x, y, -.42), (90, 0, 0), g); tore(.37, .035, 'rougef', (x, y * 1.1, -.4), (90, 0, 0), g)
    for y in (-.4, .4): cyl(.13, .08, 'argent', .02, (1.35, y, -.02), (0, 90, 0), g); ball(.115, 'phare', (1.38, y, -.02), (.5, 1, 1), g); box(.05, .2, .12, 'rougef', .03, (-1.37, y, .0), par=g)
    box(.08, 1.16, .1, 'argent', .04, (1.38, 0, -.32), par=g); box(.08, 1.16, .1, 'argent', .04, (-1.38, 0, -.32), par=g); box(.02, .42, .12, 'papier', .02, (1.43, 0, -.3), par=g)
def dette():
    g = empty(rot=(0, -7, -6)); enveloppe(g, fen=True); badge('!', 'badger', .46, g, (1.08, -.2, .72), (0, 0, 6))
def energie():
    g = empty(rot=(8, 12, 0)); P = [(0, 1.32), (.4, 1.26), (.76, 1.0), (.92, .62), (.9, .22), (.7, -.16), (.5, -.46), (.42, -.72), (.4, -.8), (0, -.8)]
    tour([(0, 1.32)] + arrondi(P, .34)[9:-9] + [(0, -.8)], 'ampoule', par=g)
    cyl(.42, .12, 'argent', .03, (0, 0, -.84), par=g)
    for i in range(4): tore(.385 - i * .012, .06, 'laiton', (0, 0, -.95 - i * .115), (2, 0, 0), g); cyl(.36, .12, 'laitonf', .01, (0, 0, -.95 - i * .115), par=g)
    cyl(.3, .14, 'noir', .05, (0, 0, -1.42), par=g, r2=None); cyl(.12, .1, 'argent', .03, (0, 0, -1.52), par=g)
def logement():
    g = empty(rot=(0, 0, -24)); box(1.9, 1.5, 1.24, 'mur', .03, (0, 0, -.38), par=g); box(2.02, 1.62, .12, 'pierre2', .03, (0, 0, -1.0), par=g)
    forme([(-.95, 0), (.95, 0), (0, .86)], 1.5, 'mur', .01, (0, 0, .23), par=g)
    a = math.degrees(math.atan2(.86, .95)); L = 1.5
    for sg in (-1, 1):
        r = empty((sg * .5, 0, .72), (0, sg * a, 0), 1, g); box(L, 1.86, .09, 'tuile', .03, par=r)
        for i in range(8): tube([(-L / 2 + .02, -.84 + i * .24, .055), (L / 2 - .02, -.84 + i * .24, .055)], .055, 'tuile', par=r, smooth=False)
    tube([(0, -.94, 1.2), (0, .94, 1.2)], .075, 'tuile', par=g, smooth=False); box(.32, .32, .7, 'brique', .02, (.52, .3, 1.08), par=g); box(.4, .4, .09, 'pierre2', .02, (.52, .3, 1.44), par=g)
    box(.44, .06, .78, 'vert', .03, (-.36, -.76, -.58), par=g); box(.54, .05, .86, 'cadre', .02, (-.36, -.75, -.55), par=g); ball(.035, 'laiton', (-.21, -.81, -.58), par=g); box(.66, .28, .1, 'pierre', .03, (-.36, -.86, -.98), par=g)
    def fen(x, y, z, w=.44, h=.5, s=False):
        e = empty((x, y, z), (0, 0, 90 if s else 0), 1, g); box(w + .1, .05, h + .1, 'cadre', .015, par=e); box(w, .06, h, 'lumiere', .01, (0, -.01, 0), par=e); box(.035, .08, h, 'cadre', .005, (0, -.012, 0), par=e); box(w, .08, .035, 'cadre', .005, (0, -.012, 0), par=e); box(w + .16, .14, .05, 'pierre', .01, (0, -.05, -h / 2 - .06), par=e)
    fen(.42, -.755, -.36); fen(0, -.755, .5, .3, .34); fen(.955, .05, -.36, s=True)
    for x, y, r in ((.55, -.98, .2), (.8, -.94, .16), (.98, -.78, .19), (-.92, -.86, .2)): ball(r, 'feuille', (x, y, -.96 + r * .7), par=g)
def banque():
    g = empty(rot=(0, 0, -22)); box(2.7, 1.8, .14, 'pierre2', .02, (0, 0, -1.08), par=g); box(2.52, 1.64, .14, 'pierre', .02, (0, 0, -.94), par=g); box(2.34, 1.48, .14, 'pierre', .02, (0, 0, -.8), par=g); box(1.9, .92, 1.2, 'pierre2', .02, (0, .16, -.14), par=g); box(.46, .06, .82, 'ombre', .02, (0, -.32, -.32), par=g); box(.36, .06, .72, 'laitonf', .02, (0, -.35, -.36), par=g)
    for x in (-.86, -.43, .43, .86): cyl(.125, 1.1, 'pierre', .01, (x, -.52, -.16), par=g, r2=.108); box(.32, .32, .08, 'pierre', .015, (x, -.52, .42), par=g); box(.32, .32, .08, 'pierre', .015, (x, -.52, -.7), par=g)
    box(2.24, 1.36, .2, 'pierre', .02, (0, -.04, .55), par=g); forme(arrondi([(-1.28, 0), (1.28, 0), (0, .72)], .04), 1.5, 'pierre', .03, (0, -.04, .66), par=g); forme(arrondi([(-.94, .07), (.94, .07), (0, .58)], .03), .04, 'pierre2', .01, (0, -.8, .67), par=g); piece(.17, g, (0, -.84, .9), ep=.05, bi=False, a='laiton')
def sante():
    g = empty(rot=(0, -8, -8)); P = []
    for i in range(96):
        t = i / 96 * 2 * math.pi; P.append((1.2 * math.sin(t) ** 3, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16 * 1.2 + .1))
    pate(P, .86, 'rouge', .035, 34, (-.08, 0, .1), par=g); tube([(-.72, 0, .14), (-.36, 0, .14), (-.2, 0, .46), (.02, 0, -.26), (.2, 0, .3), (.3, 0, .14), (.62, 0, .14)], .042, 'blancb', (-.08, -.44, .1), par=g, smooth=False)
    c = empty((.82, -.46, -.72), (0, 34, 0), 1, g)
    for sg, m in ((-1, 'blancb'), (1, 'bleu')): cyl(.2, .4, m, 0, (0, 0, sg * .2), par=c); ball(.2, m, (0, 0, sg * .4), par=c)
def telecom():
    g = empty(rot=(0, -8, -16)); box(1.26, .15, 2.45, 'noir', .1, par=g); box(1.3, .11, 2.49, 'acier', .1, (0, .01, 0), par=g); box(1.14, .03, 2.32, 'ecran', .09, (0, -.068, 0), par=g); box(.3, .02, .075, 'noir', .035, (0, -.088, 1.02), par=g)
    for i, (l, y) in enumerate(((.86, .5), (.86, .22))): box(l, .03, .2, 'ecran2', .05, (0, -.085, y), par=g)
    b = empty((.66, -.36, -.42), par=g); forme(arrondi([(-.66, -.36), (-.36, -.36), (-.42, -.66), (-.06, -.36), (.66, -.36), (.66, .4), (-.66, .4)], .2), .22, 'vertb', .08, par=b)
    for x in (-.28, 0, .28): ball(.08, 'blancb', (x, -.12, .02), (1, .6, 1), par=b)
def justice():
    g = empty(rot=(0, 0, -16)); cyl(.74, .16, 'bois', .05, (0, 0, -1.24), par=g); cyl(.52, .1, 'laiton', .03, (0, 0, -1.12), par=g)
    tour([(0, 1.02), (.05, 1.0), (.06, .8), (.09, .74), (.055, .66), (.055, -.5), (.1, -.62), (.07, -.7), (.16, -.98), (.3, -1.08), (0, -1.08)], 'laiton', par=g); ball(.13, 'laiton', (0, 0, 1.12), par=g)
    tube([(-1.08, 0, .7), (-.5, 0, .86), (0, 0, .8), (.5, 0, .86), (1.08, 0, .7)], .055, 'laiton', par=g)
    for x in (-1.06, 1.06):
        ball(.075, 'laiton', (x, 0, .7), par=g)
        for a in (90, 210, 330): tube([(x, 0, .68), (x + .44 * math.cos(math.radians(a)), .44 * math.sin(math.radians(a)), -.16)], .012, 'laitonf', par=g, smooth=False)
        tour([(0, -.32), (.2, -.31), (.4, -.24), (.5, -.14), (.52, -.14), (.42, -.27), (.2, -.35), (0, -.36)], 'laiton', (x, 0, 0), par=g)
def travail():
    g = empty(rot=(0, 0, -22)); box(2.45, .74, 1.62, 'cuir', .13, (0, 0, -.2), par=g); forme(arrondi([(-1.235, .62), (1.235, .62), (1.235, -.05), (.9, -.24), (-.9, -.24), (-1.235, -.05)], .12), .82, 'cuirf', .04, (0, 0, 0), par=g)
    for x in (-.72, .72): box(.2, .86, .78, 'cuir', .03, (x, 0, .22), par=g); box(.27, .06, .24, 'laiton', .03, (x, -.44, -.08), par=g); box(.13, .08, .1, 'laitonf', .02, (x, -.45, -.08), par=g)
    tube([(-.44, 0, .6), (-.42, 0, .92), (0, 0, 1.02), (.42, 0, .92), (.44, 0, .6)], .075, 'cuirf', par=g)
    for x in (-.44, .44): tore(.09, .028, 'laiton', (x, 0, .64), (90, 0, 0), g)
    tube([(-1.12, -.375, -.92), (1.12, -.375, -.92)], .01, 'manille', par=g, smooth=False)
def ecole():
    g = empty(rot=(0, 0, -18))
    for i, (m, dx, r, h) in enumerate((('lie', .06, 6, .34), ('vert', -.06, -5, .28))): z = -1.0 + i * .36; e = empty((dx, 0, z), (0, 0, r), 1, g); box(2.15, 1.55, h, m, .03, par=e); box(2.1, 1.5, h - .1, 'papier2', .01, (.05, -.05, 0), par=e); box(2.15, 1.55, .05, m, .015, (0, 0, h / 2 - .02), par=e); box(2.15, 1.55, .05, m, .015, (0, 0, -h / 2 + .02), par=e)
    cyl(.62, .5, 'marinef', .06, (0, 0, -.14), par=g); b = empty((0, 0, .2), (0, 0, 40), 1, g); box(1.75, 1.75, .09, 'marine', .03, par=b); cyl(.075, .06, 'laiton', .02, (0, 0, .07), par=b)
    tube([(0, 0, .28), (.62, -.42, .28), (.96, -.7, .2), (1.02, -.76, -.42)], .026, 'laiton', par=g); cyl(.06, .1, 'laiton', .02, (1.02, -.76, -.46), par=g); cyl(.12, .34, 'laiton', .02, (1.02, -.76, -.66), par=g, r2=.055)
def autre():
    g = empty(rot=(0, -7, -10)); feuille(1.8, 2.36, g, (.2, .16, -.04), (0, 9, 0), 'papier2', pli=0, lignes=()); feuille(1.8, 2.36, g)
    t = empty((-.55, -.06, 1.12), (0, 4, 0), 1, g); tube([(-.1, 0, -.26), (-.1, 0, .16), (0, 0, .27), (.1, 0, .16), (.1, 0, -.36), (0, 0, -.46), (-.17, 0, -.36), (-.17, 0, .1)], .022, 'acier', par=t)
def plie():
    g = empty(rot=(0, -7, -6)); enveloppe(g, 'papier', 'papier2'); badge('ok', 'badgev', .5, g, (.98, -.2, -.52), (0, 0, 6))
def pile():
    g = empty(rot=(0, 0, -20))
    for i, (m, dx, r) in enumerate((('kraft', .08, 5), ('papier', -.08, -5), ('kraft', .05, 3), ('papier', -.02, -2))): box(2.4, 1.6, .13, m, .04, (dx, 0, -.8 + i * .16), (0, 0, r), g)
    e = empty((0, 0, -.06), (-90, 0, 4), .94, g); enveloppe(e, 'papier', 'papier2'); badge('ok', 'badgev', .46, g, (1.0, -.86, .22), (-22, 0, 8))
def cloche():
    g = empty(rot=(0, 13, 0)); Q = arrondi([(0, .98), (.3, .94), (.52, .74), (.62, .36), (.66, -.12), (.78, -.46), (1.0, -.7), (1.0, -.8), (.9, -.82), (0, -.78)], .12); tour([(0, .98)] + Q[9:-9] + [(0, -.78)], 'or', par=g)
    tore(.82, .02, 'laitonf', (0, 0, -.55), par=g); tore(.635, .016, 'laitonf', (0, 0, .3), par=g)
    tour([(0, 1.86), (.13, 1.82), (.17, 1.68), (.1, 1.5), (.14, 1.2), (.12, 1.02), (0, 1.0)], 'bois', par=g); cyl(.17, .1, 'laiton', .03, (0, 0, 1.0), par=g); ball(.19, 'laitonf', (0, 0, -.86), par=g)
def _cal(tete, grille=True, dos=True):
    g = empty(rot=(0, -5, -14))
    if dos: box(2.06, .1, 2.02, 'papier2', .05, (.06, .26, -.14), (0, 4, 0), g)
    box(2.1, .3, 2.1, 'papier', .06, (0, 0, -.1), par=g); H = arc(1.0, .9, .05, 0, 90, 6) + arc(-1.0, .9, .05, 90, 180, 6); forme([(-1.055, .4), (1.055, .4)] + H, .33, tete, .015, par=g)
    for x in (-.7, -.35, 0, .35, .7): tube([(x, -.17, .74), (x, -.24, .9), (x, -.12, 1.1), (x, .06, 1.08), (x, .1, .9)], .03, 'acier', par=g); cyl(.06, .02, 'noir', .005, (x, -.166, .73), (90, 0, 0), g)
    if grille:
        for r in range(4):
            for c in range(5):
                if (r, c) not in ((0, 0), (3, 4), (3, 3)): box(.22, .02, .17, 'rouge' if (r, c) == (2, 2) else 'ligne', .03, (-.72 + c * .36, -.156, .1 - r * .29), par=g)
def calendrier(): _cal('rouge')
def jour(): _cal('encre', False)
def jourr(): _cal('rouge', False)
def dossier():
    g = empty(rot=(0, -4, -14)); forme(arrondi([(-1.25, -.9), (1.25, -.9), (1.25, .7), (-.1, .7), (-.3, .94), (-1.25, .94)], .08), .05, 'manille2', .015, (0, .16, 0), par=g)
    feuille(1.95, 1.75, g, (.08, .09, .22), (0, 4, 0), pli=0, lignes=(.4, .8, .7)); feuille(1.95, 1.75, g, (-.05, .02, .14), (0, -3, 0), pli=0, lignes=(.5, .8)); forme(arrondi([(-1.25, -.9), (1.25, -.9), (1.3, .46), (-1.3, .46)], .09), .05, 'manille', .015, (0, -.1, 0), (-8, 0, 0), g); box(.86, .02, .3, 'papier', .02, (-.56, -.2, -.42), (-8, 0, 0), g); box(.5, .02, .05, 'encre', .01, (-.62, -.215, -.42), (-8, 0, 0), g)
def bouclier(signe='ok'):  # émail violet bombé, cadre d'argent ; la coche et le « ! » suivent le galbe
    g = empty(rot=(0, -5, -6)); k = dict(galbe=.16, par=g); D = courbe((0, 1.2), (.2, 1.09), (.5, 1.0), (.8, .985), 20) + courbe((.8, .985), (.96, .975), (1.06, .88), (1.06, .72), 14) + courbe((1.06, .72), (1.06, .5), (1.06, .34), (1.06, .16), 10) + courbe((1.06, .16), (1.06, -.56), (.52, -1.0), (0, -1.27), 34)
    E = recul(D + [(0, -1.27)] + [(-x, y) for x, y in D[::-1]][:-1], 0, .1); bloc(E, .27, 'chrome', .02, trou=recul(E, .145, .1), it=9, **k); bloc(recul(E, .125, .1), .16, 'email', .02, it=2, **k)
    if signe == 'ok': bloc(trait([(-.46, .03), (-.1, -.33), (.5, .39)], .145), .2, 'blancn', -.13, it=7, **k)
    else: bloc(arrondi([(-.185, .64), (.185, .64), (.118, -.13), (-.118, -.13)], .1), .2, 'blancn', -.13, it=7, **k); bloc(rond(.16, 0, -.47), .2, 'blancn', -.13, it=7, **k)
def alerte(): bouclier('!')
def diamant():  # taille brillant : table, étoiles, bezels, couronne et culasse ; la lumière traverse vraiment la pierre
    g = empty(rot=(10, 0, 12)); me = bpy.data.meshes.new('d'); o = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); n = 8; p = 2 * math.pi / n
    V = lambda r, z, a: bm.verts.new((r * math.cos(a), r * math.sin(a), z)); F = bm.faces.new
    t = [V(.7, .72, i * p) for i in range(n)]; k = [V(1.01, .52, (i + .5) * p) for i in range(n)]; h = [V(1.26, .24, i * p / 2) for i in range(2 * n)]; b = [V(1.26, .18, i * p / 2) for i in range(2 * n)]; q = [V(.36, -.76, (i + .5) * p) for i in range(n)]; c = bm.verts.new((0, 0, -1.12)); F(t)
    for i in range(n):
        F((t[i], k[i], t[(i + 1) % n])); F((t[i], k[i - 1], h[2 * i], k[i])); F((c, q[i], b[2 * i], q[i - 1]))
        for u in (2 * i, 2 * i + 1): v = (u + 1) % (2 * n); F((k[i], h[u], h[v])); F((h[u], b[u], b[v], h[v])); F((b[u], q[i], b[v]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); me.materials.append(M['brillant']); o.parent = g; bpy.context.scene.cycles.max_bounces = 12
def couronne():
    g = empty(rot=(8, 0, -10)); n = 5; N = 180; me = bpy.data.meshes.new('k'); o = bpy.data.objects.new('k', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); L = []
    for i in range(N):
        t = i / N * n; u = abs((t % 1) - .5) * 2; h = -.1 + .95 * (u ** 1.25); a = i / N * 2 * math.pi; L.append((bm.verts.new((math.cos(a), math.sin(a), -.75)), bm.verts.new(((1 + .16 * u) * math.cos(a), (1 + .16 * u) * math.sin(a), h))))
    for i in range(N): j = (i + 1) % N; bm.faces.new((L[i][0], L[j][0], L[j][1], L[i][1]))
    bm.to_mesh(me); me.materials.append(M['or']); o.parent = g
    for q in me.polygons: q.use_smooth = True
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .1; b = o.modifiers.new('b', 'BEVEL'); b.width = .03; b.segments = 4; tore(1.0, .09, 'or', (0, 0, -.74), par=g); tore(1.0, .05, 'or', (0, 0, -.32), par=g)
    ball(.86, 'lie', (0, 0, -.5), (1, 1, .9), par=g)
    for i in range(n): a = i / n * 2 * math.pi; ball(.12, 'or', (1.17 * math.cos(a), 1.17 * math.sin(a), .93), par=g); a += math.pi / n; ball(.1, 'rouge' if i % 2 else 'vert', (1.07 * math.cos(a), 1.07 * math.sin(a), -.53), par=g)
def avion():
    g = empty(rot=(0, 0, 0))
    def aile(P, m): me = bpy.data.meshes.new('a'); me.from_pydata(P, [], [tuple(range(len(P)))]); o = bpy.data.objects.new('a', me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(M[m]); o.parent = g; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .03; s.offset = 0
    n, q = (1.35, -.2, .85), (-.62, .1, -.28); aile([n, (-1.35, -.25, .25), q], 'mauve'); aile([n, q, (-.5, .15, -1.05)], 'mauve2'); aile([n, (-.5, .15, -1.05), (-.12, -.1, -.32)], 'mauve2'); aile([n, (-.12, -.1, -.32), (.55, -.35, -.95)], 'mauve')
def sablier():
    g = empty(rot=(0, 12, 0))
    for z in (-1.2, 1.2): cyl(.88, .2, 'bois', .06, (0, 0, z), par=g); tore(.72, .035, 'laiton', (0, 0, z - math.copysign(.11, z)), par=g)
    tour([(0, 1.08), (.66, 1.08), (.66, .8), (.54, .38), (.08, .03), (.08, -.03), (.54, -.38), (.66, -.8), (.66, -1.08), (0, -1.08)], 'verre', par=g); tour([(0, .66), (.56, .64), (.48, .4), (.05, .04), (.035, -.6), (.12, -.62), (.54, -.95), (.58, -1.06), (0, -1.06)], 'sable', par=g)
    for a in (20, 160, 270): tour([(0, 1.1), (.075, 1.08), (.05, .9), (.085, .5), (.05, .1), (.05, -.1), (.085, -.5), (.05, -.9), (.075, -1.08), (0, -1.1)], 'bois', (.77 * math.cos(math.radians(a)), .77 * math.sin(math.radians(a)), 0), par=g)
def cadenas():
    g = empty(rot=(0, -4, -20)); tube([(-.5, 0, .1), (-.5, 0, .86), (0, 0, 1.3), (.5, 0, .86), (.5, 0, .1)], .14, 'acier', par=g); box(1.75, .7, 1.5, 'laiton', .16, (0, 0, -.5), par=g); box(1.5, .72, .04, 'laitonf', .01, (0, 0, .02), par=g); box(1.5, .72, .04, 'laitonf', .01, (0, 0, -1.02), par=g); cyl(.2, .06, 'laitonf', .02, (0, -.35, -.42), (90, 0, 0), g); cyl(.09, .1, 'noir', .02, (0, -.36, -.38), (90, 0, 0), g); box(.08, .1, .26, 'noir', .02, (0, -.36, -.54), par=g)
def perso():
    g = empty(rot=(0, 0, -10)); ball(.64, 'peau', (0, 0, .74), par=g); tour([(0, .02)] + [(r, z) for r, z in arrondi([(0, .02), (.75, -.02), (1.18, -.62), (1.2, -1.15), (0, -1.15)], .3)[9:-9]] + [(0, -1.15)], 'marine', par=g)
def installer():
    g = empty(rot=(0, -8, -16)); box(1.26, .15, 2.45, 'noir', .1, par=g); box(1.3, .11, 2.49, 'acier', .1, (0, .01, 0), par=g); box(1.14, .03, 2.32, 'ecran2', .09, (0, -.068, 0), par=g); box(.3, .02, .075, 'noir', .035, (0, -.088, 1.02), par=g)
    q = empty((0, -.12, .12), par=g); forme(rect(.86, .86, .24), .1, 'violet', .04, par=q); forme(arrondi([(-.18, -.26), (.2, -.26), (.2, .1), (.04, .26), (-.18, .26)], .04), .05, 'blancb', .015, (0, -.07, 0), par=q); box(.46, .03, .07, 'ligne', .03, (0, -.09, -.52), par=g)
def corbeille():
    g = empty(rot=(0, 0, -10)); cyl(.7, 1.75, 'acier', .05, (0, 0, -.35), par=g, r2=.92); tore(.93, .05, 'acier', (0, 0, .52), par=g); tore(.72, .04, 'acier', (0, 0, -1.2), par=g)
    for a in range(0, 360, 20): x, y = math.cos(math.radians(a)), math.sin(math.radians(a)); tube([(.72 * x, .72 * y, -1.1), (.92 * x, .92 * y, .45)], .02, 'argent', par=g, smooth=False)
    k = empty((.12, 0, .84), (0, -14, 0), 1, g); cyl(1.02, .08, 'acier', .03, par=k); cyl(.8, .16, 'acier', .06, (0, 0, .06), par=k); tube([(-.24, 0, .1), (-.24, 0, .32), (.24, 0, .32), (.24, 0, .1)], .05, 'noir', par=k)
def loupe():
    g = empty(rot=(0, 0, 0)); tore(.86, .1, 'laiton', (-.3, 0, .38), (90, 0, 0), g); cyl(.82, .06, 'cristal', .02, (-.3, 0, .38), (90, 0, 0), g); r = empty((-.3, 0, .38), (0, 45, 0), 1, g)
    cyl(.09, .3, 'laiton', .03, (0, 0, -1.06), par=r); tour([(0, -1.18), (.13, -1.18), (.12, -1.4), (.17, -1.8), (.16, -2.2), (.09, -2.36), (0, -2.38)], 'bois', par=r)
def camera():
    g = empty(rot=(0, 0, -20)); box(2.5, .74, 1.1, 'cuir', .12, (0, 0, -.22), par=g); box(2.52, .78, .36, 'argent', .1, (0, 0, .46), par=g); box(2.52, .78, .14, 'argent', .05, (0, 0, -.8), par=g); box(.86, .72, .36, 'argent', .09, (0, 0, .72), par=g); box(.5, .05, .2, 'vitre', .03, (0, -.36, .74), par=g)
    cyl(.24, .12, 'argent', .03, (.84, 0, .68), par=g); cyl(.17, .12, 'badger', .04, (.84, 0, .78), par=g); cyl(.21, .16, 'noir', .03, (-.84, 0, .7), par=g); box(.36, .05, .18, 'phare', .04, (.92, -.39, .47), par=g)
    cyl(.68, .3, 'argent', .05, (0, -.46, -.16), (90, 0, 0), g); cyl(.6, .34, 'noir', .05, (0, -.72, -.16), (90, 0, 0), g); tore(.5, .05, 'laiton', (0, -.89, -.16), (90, 0, 0), g); ball(.46, 'vitre', (0, -.8, -.16), (1, .36, 1), g); ball(.07, 'blancb', (-.16, -.95, .02), (1, .4, 1), g)
def lettres():
    g = empty(rot=(0, -6, -14)); box(2.5, .1, 1.62, 'kraft2', .05, (0, .12, -.34), par=g); feuille(2.12, 2.1, g, (0, .02, .36), (0, 2, 0), lignes=(.5, .85, .85, .7, .4)); forme(arrondi([(-1.25, -1.15), (1.25, -1.15), (1.25, .46), (0, -.42), (-1.25, .46)], .08), .06, 'kraft', .016, (0, -.1, 0), par=g)
    forme(arrondi([(-1.2, -1.13), (1.2, -1.13), (0, -.2)], .14), .03, 'kraft2', .01, (0, -.145, 0), par=g)
OBJETS = {f.__name__: f for f in (camera, lettres, aides, impots, calcul, voiture, dette, energie, logement, banque, sante, telecom, justice, travail, ecole, autre, plie, pile, cloche, calendrier, jour, jourr, dossier, bouclier, alerte, diamant, couronne, avion, sablier, cadenas, perso, installer, corbeille, loupe)}
