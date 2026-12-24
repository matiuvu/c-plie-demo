from lib import *

def feuille(w=1.7, h=2.2, par=None, loc=(0, 0, 0), rot=(0, 0, 0), m='blanc', pli=.42, lignes=((.62, 0), (.8, 1), (.8, 1), (.5, 1)), tete='violet'):
    """Feuille épaisse au coin plié : la signature de la marque."""
    g = empty(loc, rot, 1, par); x, y = w / 2, h / 2
    forme(arrondi([(-x, -y), (x, -y), (x, y - pli), (x - pli, y), (-x, y)], .1), .13, m, .045, par=g)
    forme(arrondi([(x - pli - .015, y - .015), (x - .015, y - pli - .015), (x - pli + .02, y - pli + .02)], .07), .1, 'lilas', .035, (0, -.05, 0), par=g)
    z = y - .42
    for i, (l, k) in enumerate(lignes):
        L = w * .74 * l; box(L, .05, .15 if not k else .1, tete if not k else 'ligne', .05, (-w * .37 + L / 2, -.075, z), par=g); z -= .4 if not k else .31
    return g
def piece(r=.62, par=None, loc=(0, 0, 0), rot=(0, 0, 0), m='menthe', f='menthef', signe='€', ep=.2):
    g = empty(loc, rot, 1, par); cyl(r, ep, m, .05, rot=(90, 0, 0), par=g); tore(r * .8, .028, f, (0, -ep / 2, 0), (90, 0, 0), g)
    if signe: texte(signe, r * 1.25, .09, 'blanc', .02, (0, -ep / 2 - .01, 0), par=g, font=POLICE)
    return g
def badge(signe, m='menthe', r=.48, par=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    g = empty(loc, rot, 1, par); cyl(r, .24, m, .08, rot=(90, 0, 0), par=g)
    if signe == 'ok': tube([(-.22, 0, .0), (-.06, 0, -.17), (.24, 0, .17)], .06, 'papier', (0, -.15, 0), par=g, smooth=False); ball(.06, 'papier', (-.06, -.15, -.17), par=g)
    if signe == '!': box(.12, .1, .3, 'papier', .055, (0, -.15, .08), par=g); ball(.075, 'papier', (0, -.15, -.2), par=g)
    return g
import os
POLICE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'police.ttf')

def aides():
    g = empty(rot=(0, 0, 0))
    for i, (dx, dy) in enumerate([(0, 0), (.05, -.03), (-.04, .02)]): cyl(.82, .26, 'menthe', .06, (-.32 + dx, dy, -.8 + i * .29), par=g); tore(.825, .02, 'menthef', (-.32 + dx, dy, -.8 + i * .29), par=g)
    piece(.72, g, (.42, -.5, .38), (0, 14, 18))
def dette():
    g = empty(rot=(0, -6, 0)); enveloppe(g); badge('!', 'corail', .5, g, (1.05, -.3, .72), (0, 0, 8))
def enveloppe(g, m='violet', r='lilas', w=2.5, h=1.7):
    box(w, .34, h, m, .13, par=g)
    forme(arrondi([(-w / 2 + .1, h / 2 - .06), (w / 2 - .1, h / 2 - .06), (0, -.12)], .2), .12, r, .05, (0, -.2, 0), par=g)
def logement():
    g = empty(rot=(0, 0, -8)); box(1.7, 1.5, 1.35, 'blanc', .1, (0, 0, -.42), par=g)
    P = [(-1.22, .0), (0, 1.1), (1.22, 0), (1.05, -.2), (0, .74), (-1.05, -.2)]
    forme(arrondi(P, .1), 1.86, 'violet', .06, (0, 0, .2), par=g)
    forme(arrondi([(-.86, 0), (.86, 0), (0, .8)], .05), 1.4, 'blanc', .03, (0, 0, .18), par=g)
    box(.46, .12, .8, 'menthe', .05, (-.3, -.77, -.68), par=g); ball(.045, 'papier', (-.15, -.86, -.68), par=g); box(.44, .1, .44, 'or_', .06, (.4, -.76, -.42), par=g); box(.3, .3, .6, 'corail', .06, (.62, .1, .85), par=g)
def voiture():
    g = empty(rot=(0, 0, -28)); box(2.7, 1.3, .62, 'violet', .24, (0, 0, -.12), par=g)
    forme(arrondi([(-.95, 0), (-.62, .68), (.42, .68), (.86, 0)], .2), 1.12, 'violet', .1, (-.06, 0, .12), par=g)
    forme(arrondi([(-.74, .06), (-.52, .52), (-.1, .52), (-.1, .06)], .1), 1.18, 'vitre', .03, (-.06, 0, .12), par=g); forme(arrondi([(.02, .06), (.02, .52), (.34, .52), (.62, .06)], .1), 1.18, 'vitre', .03, (-.06, 0, .12), par=g)
    for x in (-.82, .82):
        for y in (-.6, .6): cyl(.36, .26, 'encre', .08, (x, y, -.44), (90, 0, 0), g); cyl(.17, .3, 'chrome', .04, (x, y, -.44), (90, 0, 0), g)
    box(.12, .3, .2, 'or_', .05, (1.33, -.38, -.06), par=g); box(.12, .3, .2, 'or_', .05, (1.33, .38, -.06), par=g); box(.1, .26, .18, 'corail', .04, (-1.33, -.4, -.02), par=g)

def impots():
    g = empty(rot=(0, -7, -4)); w, h = .92, 1.25; z = [(-w + i * (2 * w / 8), -h + (.2 if i % 2 else 0)) for i in range(9)]; P = arrondi([*z, (w, h), (-w, h)], .07)
    forme(P, .13, 'violet', .05, (.2, .2, .02), (0, 8, 0), g); forme(P, .15, 'blanc', .05, par=g)
    for L, y, m, t in ((.8, .85, 'violet', .17), (1.3, .46, 'ligne', .11), (1.3, .15, 'ligne', .11), (.9, -.16, 'ligne', .11)): box(L, .05, t, m, .05, (-.65 + L / 2, -.09, y), par=g)
    piece(.55, g, (.72, -.3, -.6), (0, 8, 10))
def energie():
    g = empty(rot=(0, 6, 14)); pate([(.34, 1.4), (-.86, -.2), (-.14, -.2), (-.36, -1.4), (.9, .32), (.16, .32)], .62, 'or_', .03, 16, par=g)
def banque():
    g = empty(rot=(0, 0, -16)); box(2.5, 1.5, .26, 'lilas', .08, (0, 0, -1.02), par=g); box(2.15, 1.3, .2, 'blanc', .06, (0, 0, -.82), par=g); box(1.75, .9, 1.1, 'nuit', .05, (0, .12, -.2), par=g)
    for x in (-.78, -.26, .26, .78): cyl(.155, 1.05, 'blanc', .03, (x, -.42, -.2), par=g)
    box(2.2, 1.35, .22, 'blanc', .07, (0, 0, .42), par=g); forme(arrondi([(-1.3, 0), (1.3, 0), (0, .82)], .12), 1.45, 'violet', .08, (0, 0, .52), par=g); piece(.25, g, (0, -.78, .8), ep=.12, signe='')
def sante():
    g = empty(rot=(0, -8, -10)); P = []
    for i in range(96):
        t = i / 96 * 2 * math.pi; P.append((1.25 * math.sin(t) ** 3, (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t)) / 16 * 1.25 + .1))
    pate(P, .95, 'corail', .035, 34, par=g); k = .17; L = .44
    forme(arrondi([(-k, -L), (k, -L), (k, -k), (L, -k), (L, k), (k, k), (k, L), (-k, L), (-k, k), (-L, k), (-L, -k), (-k, -k)], .07), .2, 'papier', .05, (0, -.47, .16), par=g)
def telecom():
    g = empty(rot=(0, -9, -14)); box(1.3, .24, 2.4, 'violet', .2, par=g); box(1.1, .08, 2.12, 'nuit', .13, (0, -.11, 0), par=g); box(.34, .05, .07, 'violet', .03, (0, -.16, .92), par=g)
    box(.78, .05, .16, 'lilas', .06, (0, -.165, .45), par=g); box(.78, .05, .16, 'lilas', .06, (0, -.165, .14), par=g); box(.5, .05, .16, 'violet', .06, (-.14, -.165, -.17), par=g)
    b = empty((.72, -.42, .5), par=g); forme(arrondi([(-.6, -.4), (-.32, -.4), (-.36, -.7), (-.02, -.4), (.6, -.4), (.6, .4), (-.6, .4)], .17), .26, 'menthe', .09, par=b)
    for x in (-.27, 0, .27): ball(.085, 'papier', (x, -.15, 0), par=b)
def justice():
    g = empty(rot=(0, 0, -14)); cyl(.7, .2, 'lilas', .07, (0, 0, -1.2), par=g); cyl(.46, .2, 'violet', .06, (0, 0, -1.02), par=g); cyl(.12, 2.1, 'violet', .02, (0, 0, 0), par=g); ball(.23, 'or_', (0, 0, 1.12), par=g)
    tube([(-1.05, 0, .74), (-.4, 0, .9), (0, 0, .84), (.4, 0, .9), (1.05, 0, .74)], .11, 'violet', par=g)
    for x in (-1.03, 1.03):
        for d in (-.42, .42): tube([(x, 0, .7), (x + d, 0, -.12)], .035, 'lilas', par=g, smooth=False)
        cyl(.26, .3, 'or_', .08, (x, 0, -.26), par=g, r2=.6)
def travail():
    g = empty(rot=(0, -4, -14)); tube([(-.42, 0, .5), (-.42, 0, .98), (.42, 0, .98), (.42, 0, .5)], .1, 'nuit', par=g); box(2.4, .85, 1.65, 'violet', .24, (0, 0, -.2), par=g); box(2.46, .9, .13, 'lilas', .05, (0, 0, -.12), par=g); box(.42, .2, .42, 'or_', .09, (0, -.42, -.14), par=g)
def ecole():
    g = empty(rot=(0, 0, 6)); cyl(.68, .72, 'violet', .1, (0, 0, -.35), par=g); b = empty((0, 0, .16), (0, 0, 45), 1, g); box(1.85, 1.85, .16, 'violet', .06, par=b); cyl(.12, .1, 'or_', .03, (0, 0, .12), par=b)
    tube([(0, 0, .3), (.7, -.35, .32), (1.08, -.5, .1), (1.1, -.52, -.55)], .04, 'or_', par=g); cyl(.14, .42, 'or_', .04, (1.1, -.52, -.75), par=g, r2=.06)
def autre():
    g = empty(rot=(0, -8, -8)); box(1.75, .12, 2.3, 'violet', .1, (.24, .2, -.06), (0, 8, 0), g); feuille(1.8, 2.35, g)
def plie():
    g = empty(rot=(0, -6, -4)); enveloppe(g, 'lilas', 'blanc'); badge('ok', 'menthe', .56, g, (.98, -.32, -.5), (0, 0, 8))
def cloche():
    g = empty(rot=(0, 14, 0)); P = [(.02, 1.12), (.32, 1.06), (.56, .82), (.66, .4), (.7, -.1), (.82, -.42), (1.05, -.66), (1.04, -.8), (.9, -.84), (0, -.84)]
    import bmesh
    me = bpy.data.meshes.new('c'); o = bpy.data.objects.new('c', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); Q = arrondi([(0, 1.14), *P[1:-1], (0, -.84)], .12)[9:-9]; Q = [(0, 1.12)] + Q + [(0, -.84)]
    v = [bm.verts.new((x, 0, z)) for x, z in Q]; e = [bm.edges.new((v[i], v[i + 1])) for i in range(len(v) - 1)]; bmesh.ops.spin(bm, geom=v + e, axis=(0, 0, 1), cent=(0, 0, 0), angle=2 * math.pi, steps=72); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); _d(o, 'or_', g)
    tore(.2, .07, 'orf', (0, 0, 1.24), (90, 0, 0), g); ball(.27, 'corail', (0, 0, -.98), par=g)
def pile():
    g = empty(rot=(0, 0, -16))
    for i, (m, dx, r) in enumerate((('violet', .1, 5), ('lilas', -.08, -4), ('violet', .04, 3))): box(2.5, 1.75, .3, m, .1, (dx, 0, -.75 + i * .42), (0, 0, r), g); box(2.3, 1.6, .16, 'papier', .04, (dx + .02, -.1, -.75 + i * .42), (0, 0, r), g)
    e = empty((.0, -.1, .62), (-62, 0, 6), .86, g); enveloppe(e, 'lilas', 'blanc'); badge('ok', 'menthe', .56, g, (1.0, -.85, .62), (0, 0, 8))
def corbeille():
    g = empty(rot=(0, 0, -10)); cyl(.72, 1.75, 'violet', .1, (0, 0, -.35), par=g, r2=.95)
    for a in range(0, 360, 30): x, y = math.cos(math.radians(a)), math.sin(math.radians(a)); tube([(.76 * x, .76 * y, -.95), (.95 * x, .95 * y, .3)], .05, 'lilas', par=g, smooth=False)
    k = empty((.1, 0, .82), (0, -14, 0), 1, g); cyl(1.08, .2, 'lilas', .09, par=k); tube([(-.3, 0, .1), (-.3, 0, .36), (.3, 0, .36), (.3, 0, .1)], .085, 'lilas', par=k)
def _d(o, m, g):
    o.data.materials.append(M[m]); o.parent = g
    for p in o.data.polygons: p.use_smooth = True
def calendrier():
    g = empty(rot=(0, -7, -12)); box(2.1, .42, 2.05, 'blanc', .22, (0, 0, -.1), par=g); H = arc(.83, .68, .24, 0, 90, 10) + arc(-.83, .68, .24, 90, 180, 10); forme([(-1.07, .3), (1.07, .3)] + H, .48, 'corail', .07, par=g)
    for x in (-.52, .52): tube([(x, -.02, .78), (x, -.02, 1.2)], .09, 'lilas', par=g, smooth=False)
    for r in range(3):
        for c in range(4):
            if (r, c) != (2, 3): box(.3, .06, .25, 'violet' if (r, c) == (1, 2) else 'ligne', .06, (-.63 + c * .42, -.22, .02 - r * .35), par=g)
def _jour(m):
    g = empty(rot=(0, 0, 0)); box(1.98, .34, 2.0, 'lilas', .24, (.1, .3, -.2), (0, 7, 0), g); box(2.1, .36, 2.1, 'blanc', .24, (0, 0, -.1), par=g); H = arc(.8, .68, .27, 0, 90, 10) + arc(-.8, .68, .27, 90, 180, 10); forme([(-1.07, .24), (1.07, .24)] + H, .42, m, .08, par=g)
    for x in (-.52, .52): tube([(x, -.02, .8), (x, -.02, 1.18)], .09, 'lilas', par=g, smooth=False)
def jour(): _jour('violet')
def jourr(): _jour('corail')
def lune():
    g = empty(rot=(0, -20, -12)); pate(arc(0, 0, 1.15, 52, 308, 70) + arc(.64, 0, .9, 274, 86, 50), .72, 'lilas', .035, 10, par=g); etoile(.44, 'or_', g, (.7, -.1, .3)); etoile(.24, 'or_', g, (1.12, -.1, -.38))
def etoile(r, m, g, loc, n=5, k=.55):
    pate([(r * (1 if i % 2 == 0 else k) * math.sin(i * math.pi / n), r * (1 if i % 2 == 0 else k) * math.cos(i * math.pi / n)) for i in range(2 * n)], r * .7, m, r * .05, 6, loc, par=g)
def lettres():
    g = empty(rot=(0, -4, -14)); texte('A', 2.5, .55, 'violet', .09, (-.5, 0, .12), par=g, font=POLICE); texte('a', 1.9, .5, 'menthe', .08, (.88, -.12, -.12), par=g, font=POLICE)
def dossier():
    g = empty(rot=(0, -4, -10)); forme(arrondi([(-1.25, -.9), (1.25, -.9), (1.25, .72), (-.1, .72), (-.36, .98), (-1.25, .98)], .14), .16, 'violet', .06, (0, .2, 0), par=g)
    box(1.9, .07, 1.5, 'papier', .05, (.06, .07, .3), (0, 5, 0), g); box(1.9, .07, 1.5, 'blanc', .05, (-.06, .0, .2), (0, -3, 0), g); forme(arrondi([(-1.25, -.9), (1.25, -.9), (1.36, .4), (-1.36, .4)], .16), .2, 'violet', .08, (0, -.2, 0), (-9, 0, 0), g); box(.7, .06, .14, 'lilas', .05, (-.6, -.36, -.55), (-9, 0, 0), g)
def bouclier():
    g = empty(rot=(0, -6, -14)); P = arrondi([(0, 1.3), (.5, 1.08), (1.08, .98), (1.08, .1), (.72, -.72), (0, -1.3), (-.72, -.72), (-1.08, .1), (-1.08, .98), (-.5, 1.08)], .3); forme(P, .5, 'violet', .16, par=g); forme([(x * .74, y * .74) for x, y in P], .1, 'lilas', .04, (0, -.27, 0), par=g)
    tube([(-.36, 0, .02), (-.08, 0, -.28), (.42, 0, .34)], .105, 'menthe', (0, -.38, 0), par=g, smooth=False); ball(.105, 'menthe', (-.08, -.38, -.28), par=g)
def rejouer():
    g = empty(rot=(0, -8, -14)); tube([(x, 0, y) for x, y in arc(0, 0, .9, 58, 350, 40)], .24, 'violet', par=g); x, y = arc(0, 0, .9, 56, 57, 1)[0]
    pate([(-.52, -.06), (.52, -.06), (0, .6)], .46, 'menthe', .05, 8, (x, 0, y), (0, 142, 0), g)
def diamant():
    g = empty(rot=(0, 0, 12)); import bmesh
    me = bpy.data.meshes.new('d'); o = bpy.data.objects.new('d', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); n = 8
    R = lambda r, z, d=0: [bm.verts.new((r * math.cos((i + d) * 2 * math.pi / n), r * math.sin((i + d) * 2 * math.pi / n), z)) for i in range(n)]
    a, b, c = R(.72, .82, .5), R(1.25, .3), bm.verts.new((0, 0, -1.2)); bm.faces.new(a)
    for i in range(n): j = (i + 1) % n; bm.faces.new((a[i], b[i], b[j])); bm.faces.new((a[i], b[j], a[j])); bm.faces.new((b[i], c, b[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); me.materials.append(M['gemme']); o.parent = g; b = o.modifiers.new('b', 'BEVEL'); b.width = .025; b.segments = 3
    etoile4(.3, 'or_', g, (.95, -.5, .95)); etoile4(.17, 'menthe', g, (-1.0, -.5, .75))
def etoile4(r, m, g, loc): forme([(r * (abs(math.cos(t)) ** 3) * math.copysign(1, math.cos(t)), r * (abs(math.sin(t)) ** 3) * math.copysign(1, math.sin(t))) for t in [i / 64 * 2 * math.pi for i in range(64)]], r * .3, m, .01, loc, par=g)
def couronne():
    g = empty(rot=(8, 0, -10)); n = 5; import bmesh; N = 180; me = bpy.data.meshes.new('k'); o = bpy.data.objects.new('k', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); L = []
    for i in range(N):
        t = i / N * n; u = abs((t % 1) - .5) * 2; h = -.1 + .95 * (u ** 1.25); a = i / N * 2 * math.pi; r = 1.0; L.append((bm.verts.new((r * math.cos(a), r * math.sin(a), -.75)), bm.verts.new(((r + .16 * u) * math.cos(a), (r + .16 * u) * math.sin(a), h))))
    for i in range(N): j = (i + 1) % N; bm.faces.new((L[i][0], L[j][0], L[j][1], L[i][1]))
    bm.to_mesh(me); _d(o, 'or_', g); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .16; b = o.modifiers.new('b', 'BEVEL'); b.width = .05; b.segments = 4; tore(1.0, .13, 'orf', (0, 0, -.72), par=g)
    for i in range(n): a = i / n * 2 * math.pi; ball(.17, 'corail' if i % 2 else 'violet', (1.18 * math.cos(a), 1.18 * math.sin(a), .95), par=g); a += math.pi / n; ball(.12, 'menthe', (1.06 * math.cos(a), 1.06 * math.sin(a), -.38), par=g)
def installer():
    g = empty(rot=(0, -8, -14)); box(1.36, .24, 2.4, 'violet', .2, par=g); box(1.14, .08, 2.12, 'nuit', .13, (0, -.11, 0), par=g); forme(arrondi([(-.17, .72), (.17, .72), (.17, .02), (.46, .02), (0, -.5), (-.46, .02), (-.17, .02)], .07), .3, 'menthe', .08, (0, -.32, .05), par=g); box(.8, .12, .14, 'menthe', .06, (0, -.22, -.72), par=g)
def avion():
    g = empty(rot=(0, 0, 0)); import bmesh
    def aile(P, m): me = bpy.data.meshes.new('a'); me.from_pydata(P, [], [tuple(range(len(P)))]); o = bpy.data.objects.new('a', me); bpy.context.scene.collection.objects.link(o); o.data.materials.append(M[m]); o.parent = g; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .07; s.offset = 0; b = o.modifiers.new('b', 'BEVEL'); b.width = .03; b.segments = 3
    n, q = (1.35, -.2, .85), (-.62, .1, -.28); aile([n, (-1.35, -.25, .25), q], 'violet'); aile([n, q, (-.5, .15, -1.05)], 'nuit'); aile([n, (-.5, .15, -1.05), (-.12, -.1, -.32)], 'lilas'); aile([n, (-.12, -.1, -.32), (.55, -.35, -.95)], 'violet')
def sablier():
    g = empty(rot=(0, 14, 0))
    for z in (-1.18, 1.18): cyl(.9, .24, 'violet', .1, (0, 0, z), par=g)
    tour([(0, 1.06), (.7, 1.06), (.7, .8), (.55, .38), (.1, .03), (.1, -.03), (.55, -.38), (.7, -.8), (.7, -1.06), (0, -1.06)], 'bulle', par=g)
    tour([(0, .72), (.6, .7), (.5, .4), (.06, .04), (.05, -.6), (.12, -.62), (.58, -.95), (.6, -1.05), (0, -1.05)], 'or_', par=g)
    for a in (20, 160, 270): cyl(.085, 2.2, 'lilas', .02, (.78 * math.cos(math.radians(a)), .78 * math.sin(math.radians(a)), 0), par=g)
def cadenas():
    g = empty(rot=(0, -5, -16)); tube([(-.52, 0, .1), (-.52, 0, .85), (0, 0, 1.32), (.52, 0, .85), (.52, 0, .1)], .17, 'lilas', par=g); box(1.8, .85, 1.5, 'violet', .28, (0, 0, -.5), par=g); ball(.2, 'or_', (0, -.4, -.4), (1, .5, 1), g); box(.15, .14, .42, 'or_', .06, (0, -.42, -.66), par=g)
def perso():
    g = empty(rot=(0, 0, -10)); ball(.68, 'lilas', (0, 0, .72), par=g); tour([(0, .02)] + [(r, z) for r, z in arrondi([(0, .02), (.75, -.02), (1.2, -.62), (1.22, -1.15), (0, -1.15)], .3)[9:-9]] + [(0, -1.15)], 'violet', par=g)
OBJETS = {f.__name__: f for f in (aides, impots, voiture, dette, energie, logement, banque, sante, telecom, justice, travail, ecole, autre, plie, cloche, calendrier, lune, lettres, dossier, bouclier, rejouer, diamant, couronne, installer, avion, sablier, cadenas, perso, pile, corbeille, jour, jourr)}
