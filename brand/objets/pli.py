"""La lettre qui se plie toute seule (image de l'accueil et film de l'arrivée).
   python pli.py <mesures> <sortie> <nom de la lettre> <images>…   images : t de 0 (ouverte) à 1 (pliée en trois), ou « film:N »
   RES=600 SPP=48 TH=4 ; sortie : PNG transparents, le fond et l'ombre se posent après."""
import sys, os, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, lib2; from lib2 import *; from mathutils import Vector
SRC, OUT, NOM = sys.argv[1:4]; IMG = sys.argv[4:]; RES = int(os.environ.get('RES', 600)); SPP = int(os.environ.get('SPP', 48)); os.makedirs(OUT, exist_ok=True)
W, H = 2.1, 2.97; NX, NY = 24, 240
ease = lambda x: (lambda t: t * t * (3 - 2 * t))(max(0., min(1., x)))
def profil(bas, haut):
    """Coupe de la feuille : le tiers du milieu ne bouge pas, le bas puis le haut se rabattent vers l'avant (vers -y)."""
    P = [None] * (NY + 1); m = NY // 2; P[m] = (0., 0.); d = H / NY; l1, l2 = .055, .12   # largeur du pli : le haut passe par-dessus le bas
    for sens, ang, larg in ((1, bas, l1), (-1, haut, l2)):
        y = z = 0.
        for i in range(1, m + 1):
            s = i * d; a = ang * ease((s - (H / 6 - larg / 2)) / larg); z += -sens * math.cos(a) * d; y += -math.sin(a) * d
            P[m + sens * i] = (y, z)
    return P
def feuille3(bas, haut):
    P = profil(bas, haut); me = bpy.data.meshes.new('f'); V = []
    for j, (y, z) in enumerate(P):
        for i in range(NX + 1): u = i / NX; V.append(((u - .5) * W, y - .035 * math.cos((u - .5) * math.pi) * (1 - .8 * max(bas, haut) / math.pi), z))
    F = [(j * (NX + 1) + i, (j + 1) * (NX + 1) + i, (j + 1) * (NX + 1) + i + 1, j * (NX + 1) + i + 1) for j in range(NY) for i in range(NX)]; me.from_pydata(V, [], F); uv = me.uv_layers.new(name='u')
    for p in me.polygons:
        p.use_smooth = True
        for li in p.loop_indices: k = me.loops[li].vertex_index; uv.data[li].uv = ((k % (NX + 1)) / NX, 1 - (k // (NX + 1)) / NY)
    o = bpy.data.objects.new('f', me); bpy.context.scene.collection.objects.link(o); return o
def matiere():
    m = bpy.data.materials.new('l'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; p = N['Principled BSDF']; tx = N.new('ShaderNodeTexImage'); tx.image = bpy.data.images.load(f'{SRC}/{NOM}.png'); tx.interpolation = 'Cubic'
    g = N.new('ShaderNodeNewGeometry'); mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs[7].default_value = rgb('#FBFAF7'); L.new(g.outputs['Backfacing'], mx.inputs[0]); L.new(tx.outputs[0], mx.inputs[6]); L.new(mx.outputs[2], p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = .6; p.inputs['Specular IOR Level'].default_value = .25; p.inputs['Subsurface Weight'].default_value = .06; p.inputs['Subsurface Radius'].default_value = (.05, .05, .05); return m
def coche(par):
    """La pastille verte « plié », posée sur la lettre fermée."""
    g = empty((0, -.21, -.02), (0, 0, 0), 1, par); cyl(.36, .06, 'badgev', .025, rot=(90, 0, 0), par=g); tube([(-.155, 0, .01), (-.045, 0, -.11), (.165, 0, .12)], .042, 'blancb', (0, -.05, 0), par=g, smooth=False); ball(.042, 'blancb', (-.045, -.05, -.11), par=g); return g
def pose(t):  # le bas se rabat d'abord, puis le haut
    return ease(t / .58) * math.pi * .985, ease((t - .36) / .64) * math.pi * .975
def image(f, t, tour=0., badge=0., ang=None, cam=(0, -11.2, 1.1), lens=92, rot=None, tgt=(0, 0, 0)):
    s = lib2.scene2(RES, SPP); lib2.mats2(); v = bpy.data.materials['badgev'].node_tree.nodes['Principled BSDF']; v.inputs['Base Color'].default_value = rgb('#12A866'); s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .03; s.cycles.max_bounces = 5
    for o in [o for o in s.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    area((-3.6, -4.4, 6.4), 1.7, float(os.environ.get('SO', 300)), '#FFFAF2'); area((5.2, -4.6, .2), 3.4, 46, '#E4DCFF'); area((0, 4.5, 3.4), 3, 60, '#C9B8FF')
    s.world.node_tree.nodes['Background'].inputs[1].default_value = .42
    s.camera.data.lens = lens; s.camera.location = cam; s.camera.rotation_euler = (Vector(tgt) - s.camera.location).to_track_quat('-Z', 'Y').to_euler()
    g = empty((0, 0, 0), rot or (-16 + 5 * tour, 11 - 3 * tour, -27 + 9 * tour)); a, b = [math.radians(v) for v in ang] if ang else pose(t); o = feuille3(a, b); o.data.materials.append(matiere()); o.parent = g
    if badge > 0: c = coche(g); c.scale = (badge,) * 3
    s.render.filepath = f; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('TH', 4)); bpy.ops.render.render(write_still=True)
for k in IMG:
    if k.startswith('film:'):   # film:N[:de[:à[:pas]]] — la lettre se plie en trois, se tourne vers nous, la coche se pose
        n, deb, fin, pas = [int(x) for x in (k[5:] + ':0:99999:1').split(':')[:4]] if k.count(':') < 4 else [int(x) for x in k[5:].split(':')]
        for i in range(deb, min(n, fin), pas):
            f = f'{OUT}/{i:03d}.png'; u = i / (n - 1)
            if os.path.exists(f): continue
            e = ease(u / .94); q = max(0, min(1, (u - .80) / .17)); mel = lambda x, y: x + (y - x) * e
            image(f, max(0., min(1., u / .80)), badge=(1 + .20 * math.sin(q * math.pi)) * ease(q * 1.3), rot=(mel(-14, -9), mel(15, -9), mel(-17, -7)), lens=mel(88, 132), cam=(0, -11.2, 1.1)); print('image', i, flush=True)
    elif ':' in k: v = [float(x) for x in k.split(':')]; image(f'{OUT}/pose-{k.replace(":", "_")}.png', 0, ang=v[:2], rot=v[2:5], lens=v[5] if len(v) > 5 else 92, cam=(0, -11.2, v[6] if len(v) > 6 else 1.1)); print('ok', k, flush=True)   # poses : bas:haut:rx:ry:rz[:objectif[:hauteur]]
    else: image(f'{OUT}/pli-{k}.png', float(k), .5); print('ok', k, flush=True)
