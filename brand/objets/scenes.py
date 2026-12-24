"""Photos de la démo : la lettre FICTIVE posée à plat (photo à scanner) et la même lettre avec un objet (vignettes de l'accueil).
   python scenes.py <mesures> <sortie> scan|carte <nom>…   — <mesures> = dossier créé par demo/src/lettres.js"""
import sys, os, json, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, lib2, objets2; from lib2 import *; from mathutils import Vector, noise
from bpy_extras.object_utils import world_to_camera_view as w2c
SRC, OUT, MODE = sys.argv[1:4]; NOMS = sys.argv[4:]; SPP = int(os.environ.get('SPP', 96)); K = float(os.environ.get('K', 1)); os.makedirs(OUT, exist_ok=True); MES = json.load(open(SRC + '/mesures.json'))
W, H = 2.1, 2.97   # feuille A4 (décimètres)
def relief(u, v, g, plis=.030, onde=.016, coin=.05):  # u, v de 0 à 1 (haut-gauche) : deux plis de courrier + ondulation + coin qui se lève
    t = v * 3; k = int(min(2, t)); f = t - k; tri = (f if k % 2 == 0 else 1 - f); tri = tri * tri * (3 - 2 * tri) * .35 + tri * .65
    z = plis * tri + onde * noise.noise(Vector((u * 1.7 + g, v * 2.1, g))) + .004 * noise.noise(Vector((u * 9, v * 11, g))); c = max(0, (u - .55) / .45) * max(0, (v - .62) / .38); return z + coin * c * c + .02
def papier(nom, g=0., **k):
    nx, ny = 90, 130; me = bpy.data.meshes.new('p'); V = [((i / nx - .5) * W, (.5 - j / ny) * H, relief(i / nx, j / ny, g, **k)) for j in range(ny + 1) for i in range(nx + 1)]; F = [(j * (nx + 1) + i, (j + 1) * (nx + 1) + i, (j + 1) * (nx + 1) + i + 1, j * (nx + 1) + i + 1) for j in range(ny) for i in range(nx)]
    me.from_pydata(V, [], F); uv = me.uv_layers.new(name='u')
    for p in me.polygons:
        p.use_smooth = True
        for li in p.loop_indices: vi = me.loops[li].vertex_index; uv.data[li].uv = ((vi % (nx + 1)) / nx, 1 - (vi // (nx + 1)) / ny)
    m = bpy.data.materials.new('l'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; p = N['Principled BSDF']; tx = N.new('ShaderNodeTexImage'); tx.image = bpy.data.images.load(f'{SRC}/{nom}.png'); tx.interpolation = 'Cubic'
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = 1; mx.inputs[7].default_value = rgb('#FBF9F4'); L.new(tx.outputs[0], mx.inputs[6]); L.new(mx.outputs[2], p.inputs['Base Color']); p.inputs['Roughness'].default_value = .62; p.inputs['Specular IOR Level'].default_value = .3
    ns = N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 420; b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .06; b.inputs['Distance'].default_value = .004; L.new(ns.outputs[0], b.inputs['Height']); L.new(b.outputs[0], p.inputs['Normal'])
    me.materials.append(m); o = bpy.data.objects.new('lettre', me); bpy.context.scene.collection.objects.link(o); return o
def base(res, lens, cam, tgt, fond, monde=.55, trans='Standard'):
    s = lib2.scene2(100, SPP); lib2.mats2(); s.render.film_transparent = False; s.render.resolution_x, s.render.resolution_y = int(res[0] * K), int(res[1] * K); s.view_settings.view_transform = trans; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .02
    for o in [o for o in s.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    bg = s.world.node_tree.nodes['Background']; [s.world.node_tree.links.remove(l) for l in list(bg.inputs[0].links)]; bg.inputs[0].default_value = rgb('#EEF1F6'); bg.inputs[1].default_value = monde
    c = s.camera; c.data.lens = lens; c.data.sensor_width = 36; c.data.sensor_fit = 'VERTICAL' if res[1] > res[0] else 'HORIZONTAL'; c.location = cam; c.rotation_euler = (Vector(tgt) - Vector(cam)).to_track_quat('-Z', 'Y').to_euler()
    bpy.ops.mesh.primitive_plane_add(size=60); p = bpy.context.object; p.data.materials.append(fond()); return s
def soleil(rot, e, ang=6, col='#FFF3E2'):
    d = bpy.data.lights.new('s', 'SUN'); d.energy = e; d.angle = math.radians(ang); d.color = rgb(col)[:3]; o = bpy.data.objects.new('s', d); o.rotation_euler = [math.radians(a) for a in rot]; bpy.context.scene.collection.objects.link(o); return o
def rendre(s, f): s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGB'; s.render.filepath = f; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('TH', 4)); bpy.ops.render.render(write_still=True)
def bois(c1, c2, name='tb'):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; p = N['Principled BSDF']; tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.1, .11, 1); L.new(tc.outputs['Object'], mp.inputs[0])
    a = N.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = 5.5; a.inputs['Detail'].default_value = 9; a.inputs['Roughness'].default_value = .62; a.inputs['Distortion'].default_value = .7; L.new(mp.outputs[0], a.inputs['Vector']); r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = rgb(c2); r.color_ramp.elements[1].color = rgb(c1); r.color_ramp.elements[0].position = .32; r.color_ramp.elements[1].position = .7; L.new(a.outputs[0], r.inputs[0])
    f = N.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 70; m2 = N.new('ShaderNodeMapping'); m2.inputs['Scale'].default_value = (1, .03, 1); L.new(tc.outputs['Object'], m2.inputs[0]); L.new(m2.outputs[0], f.inputs['Vector']); mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'; mx.inputs[0].default_value = .22; L.new(r.outputs[0], mx.inputs[6]); L.new(f.outputs[0], mx.inputs[7]); L.new(mx.outputs[2], p.inputs['Base Color']); p.inputs['Roughness'].default_value = .5; p.inputs['Coat Weight'].default_value = .12
    b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .12; b.inputs['Distance'].default_value = .01; L.new(f.outputs[0], b.inputs['Height']); L.new(b.outputs[0], p.inputs['Normal']); return m
SCAN = dict(  # fond, rotation de la feuille, décalage, accessoire
    saisie=(('#6B4A34', '#4A3122'), -2.2, 1.0), recouv=(('#C9A67C', '#AE8759'), 1.8, 2.0), caf=(('#D8D2C6', '#C9C2B4'), -1.4, 3.0), amende=(('#5A5F66', '#4A4E55'), 2.4, 4.0), impots=(('#B98D62', '#99704A'), -2.6, 5.0))
def stylo(loc, rot, m1='marine', m2='laiton'):
    g = empty(loc, rot); cyl(.045, 1.05, m1, .01, rot=(0, 90, 0), par=g); cyl(.047, .06, m2, .005, (.1, 0, 0), (0, 90, 0), g); cyl(.03, .18, m2, .004, (-.6, 0, 0), (0, 90, 0), g, r2=.045); box(.42, .02, .025, m2, .008, (.32, 0, .055), par=g); cyl(.045, .05, m2, .01, (.54, 0, 0), (0, 90, 0), g)
def tasse(loc):
    g = empty(loc); tour([(0, .02), (.3, .02), (.36, .1), (.4, .8), (.375, .8), (.335, .12), (0, .1)], 'blancb', par=g); cyl(.372, .02, 'boisx', .001, (0, 0, .7), par=g); tube([(.38, 0, .62), (.6, 0, .6), (.62, 0, .3), (.37, 0, .24)], .035, 'blancb', par=g)
def scan(n):
    (c1, c2), rot, g = SCAN[n]; s = base((1200, 1600), 46, (.02, -.95, 6.6), (.0, -.03, 0), lambda: bois(c1, c2), .46); o = papier(n, g); o.rotation_euler = (0, 0, math.radians(rot)); soleil((58, -30, 0), 4.3, 7, '#FFF9F0')
    if n == 'recouv': stylo((1.36, -1.0, .05), (0, 0, 74))
    if n == 'amende': tasse((-1.62, 1.86, 0))
    if n == 'impots': stylo((-1.33, .7, .05), (0, 0, 96), 'noir', 'argent')
    if n == 'saisie': stylo((1.38, .9, .05), (0, 0, 82), 'noir', 'laiton')
    if n == 'caf': tasse((1.7, 1.8, 0))
    # zones : on projette vraiment les points de la feuille dans la photo
    bpy.context.view_layer.update(); cam = s.camera
    def P(x, y): u, v = x / 794, y / 1123; q = o.matrix_world @ Vector(((u - .5) * W, (.5 - v) * H, relief(u, v, g))); c = w2c(s, cam, q); return c.x * 100, (1 - c.y) * 100
    z = {}
    for k, (x, y, w, h) in MES[n]['z'].items():
        L = [P(x + w * i / 8, y + d) for i in range(9) for d in (0, h)]; xs, ys = [a for a, _ in L], [b for _, b in L]; z[k] = [round(min(xs), 2), round(min(ys), 2), round(max(xs) - min(xs), 2), round(max(ys) - min(ys), 2)]
    d = []
    for f in MES[n]['d']:  # repère local : origine sur la ligne de base, vecteurs pour 100 px CSS
        a, b, c = P(f['x'], f['y']), P(f['x'] + 100, f['y']), P(f['x'], f['y'] + 100); d.append(dict(k=f['k'], s=f['s'], b=f['b'], c=f['c'], w=f['w'], o=[round(v, 3) for v in a], u=[round(b[0] - a[0], 3), round(b[1] - a[1], 3)], v=[round(c[0] - a[0], 3), round(c[1] - a[1], 3)]))
    json.dump(dict(quad=[[round(v, 2) for v in P(*p)] for p in ((0, 0), (794, 0), (794, 1123), (0, 1123))], z=z, d=d), open(f'{OUT}/{n}.json', 'w')); rendre(s, f'{OUT}/{n}.png')
def uni(col): return nat('fond', col, .9, bump=.05, ech=14)
CARTE = dict(  # fond, objet, échelle, position, rotation, feuille (x, y, rot)
    amende=('#B9CBD8', 'voiture', .42, (.42, -.42, 0), 24, (-.12, .3, 13)), caf=('#E9D3BE', 'logement', .5, (.5, -.36, 0), 6, (-.18, .3, -12)), recouv=('#CFD8C6', 'telecom', .44, (.62, -.3, 0), 4, (-.16, .28, 11)), impots=('#EBDDB4', 'aides', .44, (.52, -.46, 0), 0, (-.14, .3, -10)), saisie=('#DDC7C4', 'dette', .5, (.42, -.44, 0), 8, (-.12, .34, 12)))
def carte(n):
    f, ob, k, pos, r, (lx, ly, lr) = CARTE[n]; s = base((900, 900), 96, (.25, -5.6, 5.0), (.08, -.1, .2), lambda: uni(f), float(os.environ.get('MO', .4)), os.environ.get('VT', 'Standard')); o = papier(n, SCAN[n][2], plis=.06, onde=.03, coin=.16); o.location = (lx, ly, 0); o.rotation_euler = (0, 0, math.radians(lr)); av = set(s.objects); soleil((50, -34, 14), float(os.environ.get('SO', 2.6)), 4)
    objets2.OBJETS[ob](); bpy.context.view_layer.update(); neufs = [x for x in s.objects if x not in av and x.parent is None and x.type != 'LIGHT']; e = empty((0, 0, 0), (0, 0, r), k)
    for x in neufs: x.parent = e
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); z = 9
    for x in s.objects:
        if x not in av and x.type in ('MESH', 'CURVE', 'FONT'): ev = x.evaluated_get(dg); me = ev.to_mesh(); z = min([z] + [(ev.matrix_world @ v.co).z for v in me.vertices]); ev.to_mesh_clear()
    e.location = (pos[0], pos[1], -z + .075); area((3.4, -4.2, 3.2), 3, 18, '#FFFFFF')
    if os.environ.get('VT') == 'AgX': s.view_settings.look = 'AgX - Medium High Contrast'; s.view_settings.exposure = float(os.environ.get('EX', .5))
    rendre(s, f'{OUT}/{n}.png')
for n in NOMS: (scan if MODE == 'scan' else carte)(n); print('ok', n, flush=True)
