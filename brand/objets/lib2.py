"""Atelier 3D C-Plié (v2) : matières naturelles, lumière de studio neutre, ombre au sol. S'appuie sur les formes de lib.py."""
import bpy, math, os
from mathutils import Vector
from lib import *
from lib import M, rgb, _done, place, empty, box, cyl, ball, tore, forme, pate, tour, tube, texte, arrondi, arc, rect
POLICE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'police.ttf')

def area(loc, size, e, col='#FFFFFF', tgt=(0, 0, 0), sy=None):
    d = bpy.data.lights.new('a', 'AREA'); d.energy = e; d.size = size; d.color = rgb(col)[:3]
    if sy: d.shape = 'RECTANGLE'; d.size_y = sy
    o = bpy.data.objects.new('a', d); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def scene2(res=384, spp=96, cam=(2.7, -8.2, 4.1), lens=95):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.preferences.addon_enable(module='cycles')
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = spp; s.cycles.use_denoising = True; s.cycles.max_bounces = 8
    s.cycles.caustics_reflective = s.cycles.caustics_refractive = False; s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = res; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; n, l = w.node_tree.nodes, w.node_tree.links; bg = n['Background']
    tc = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); cr = n.new('ShaderNodeValToRGB'); mp = n.new('ShaderNodeMapRange'); mp.inputs[1].default_value = -1; mp.inputs[2].default_value = 1
    e = cr.color_ramp.elements; e[0].color = rgb('#8C8680'); e[1].color = rgb('#FFFFFF'); e[0].position = .3; e[1].position = .8
    l.new(tc.outputs['Generated'], sp.inputs[0]); l.new(sp.outputs[2], mp.inputs[0]); l.new(mp.outputs[0], cr.inputs[0]); l.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .5
    area((-3.9, -3.2, 5.4), 3.2, 330, '#FFF6EA'); area((4.8, -3.4, 2.6), 3, 48, '#EEF4FF'); area((.6, -8, 2.2), 5, 58, '#FFFFFF'); area((1.8, 4.2, 4.4), 2.6, 170, '#FFFFFF')
    c = bpy.data.cameras.new('c'); c.lens = lens; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o; o.location = cam; o.rotation_euler = (Vector((0, 0, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler(); return s

def nat(name, col, rough=.5, metal=0., coat=0., bump=0., ech=40., kind='noise', col2=None, sss=0., emit=0., mix=.5, trans=0., etire=(1, 1, 1)):
    """Matière naturelle : couleur + grain (relief) + deuxième teinte dans le grain."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; p = N['Principled BSDF']; I = p.inputs
    I['Base Color'].default_value = rgb(col); I['Roughness'].default_value = rough; I['Metallic'].default_value = metal; I['Coat Weight'].default_value = coat; I['Coat Roughness'].default_value = .08
    if sss: I['Subsurface Weight'].default_value = sss; I['Subsurface Radius'].default_value = (.3, .25, .2); I['Subsurface Scale'].default_value = .1
    if emit: I['Emission Color'].default_value = rgb(col); I['Emission Strength'].default_value = emit
    if trans: I['Transmission Weight'].default_value = trans; I['IOR'].default_value = 1.45
    if bump or col2:
        tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = etire; L.new(tc.outputs['Object'], mp.inputs[0])
        x = N.new({'noise': 'ShaderNodeTexNoise', 'cuir': 'ShaderNodeTexVoronoi', 'bois': 'ShaderNodeTexNoise'}[kind]); x.inputs['Scale'].default_value = ech; L.new(mp.outputs[0], x.inputs['Vector'])
        if kind != 'cuir': x.inputs['Detail'].default_value = 6
        f = x.outputs[0]
        if bump: b = N.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .02; L.new(f, b.inputs['Height']); L.new(b.outputs[0], I['Normal'])
        if col2:
            r = N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = rgb(col2); r.color_ramp.elements[1].color = rgb(col); r.color_ramp.elements[0].position = .5 - mix / 2; r.color_ramp.elements[1].position = .5 + mix / 2; L.new(f, r.inputs[0]); L.new(r.outputs[0], I['Base Color'])
    return m
def verre(name, col, a0=.12, a1=.75, rough=.03):  # verre fin sur fond transparent
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; n = t.nodes; p = n['Principled BSDF']; p.inputs['Base Color'].default_value = rgb(col); p.inputs['Roughness'].default_value = rough; p.inputs['Coat Weight'].default_value = 1
    a = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); f = n.new('ShaderNodeLayerWeight'); f.inputs[0].default_value = .35; r = n.new('ShaderNodeMapRange'); r.inputs[3].default_value = a0; r.inputs[4].default_value = a1
    t.links.new(f.outputs['Facing'], r.inputs[0]); t.links.new(r.outputs[0], x.inputs[0]); t.links.new(a.outputs[0], x.inputs[1]); t.links.new(p.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], n['Material Output'].inputs[0]); return m
def mats2():
    M.clear(); q = lambda n, *a, **k: M.__setitem__(n, nat(n, *a, **k))
    q('papier', '#FAF9F6', .62, bump=.05, ech=60, sss=.05); q('papier2', '#EDE8DE', .65, bump=.05, ech=60); q('ligne', '#C3C0C6', .6); q('encre', '#33303C', .5); q('bleu', '#2F5FA8', .5)
    q('kraft', '#D2A574', .72, bump=.16, ech=50, col2='#BE8D5B', mix=.7); q('kraft2', '#BC8B5A', .74, bump=.16, ech=50, col2='#A97A4B', mix=.7); q('manille', '#EBC98A', .66, bump=.1, ech=45, col2='#DFB871', mix=.8); q('manille2', '#D8AE66', .68, bump=.1, ech=45)
    q('laiton', '#E9B44C', .24, 1); q('laitonf', '#B57C22', .34, 1); q('or', '#F2BE4E', .2, 1); q('argent', '#DCDEE3', .22, 1); q('acier', '#B9BDC6', .3, 1); q('cuivre', '#C9784A', .28, 1)
    q('bois', '#7A4A2A', .42, coat=.35, bump=.08, ech=5, kind='bois', col2='#54301A', mix=.5, etire=(1, 1, 9)); q('boisx', '#7A4A2A', .42, coat=.35, bump=.08, ech=5, kind='bois', col2='#54301A', mix=.5, etire=(9, 1, 1))
    q('mur', '#F7ECDB', .8, bump=.12, ech=36); q('tuile', '#C4583A', .62, bump=.08, ech=30, col2='#A94428', mix=.8); q('brique', '#A8472F', .75, bump=.15, ech=30); q('vert', '#2F6F5A', .4, coat=.4); q('feuille', '#5E8F4E', .7, bump=.9, ech=9, col2='#3F6E37', mix=.6); q('lumiere', '#FFD98A', .3, emit=.55); q('cadre', '#FFFFFF', .5)
    q('rouge', '#D3262B', .22, coat=1); q('rougef', '#A5161D', .3, coat=.7); q('gomme', '#1D1D21', .68); q('vitre', '#25303C', .06, coat=1); q('phare', '#FFF6DC', .12, coat=1, emit=.25); q('noir', '#26262C', .3, coat=.5)
    q('cuir', '#96552F', .46, coat=.15, bump=.22, ech=26, kind='cuir'); q('cuirf', '#6E3A1E', .5, bump=.2, ech=26, kind='cuir'); q('marine', '#23355F', .62, bump=.08, ech=50); q('marinef', '#1A2748', .62); q('lie', '#8E2B34', .6, bump=.08, ech=50)
    q('pierre', '#ECE4D4', .85, bump=.22, ech=16, col2='#DDD2BD', mix=.9); q('pierre2', '#DCD1BB', .86, bump=.22, ech=16); q('ombre', '#4A4038', .8)
    q('badger', '#D21F3C', .26, coat=.9); q('badgev', '#168A5C', .26, coat=.9); q('blancb', '#FFFFFF', .4); q('ecran', '#4B8DF0', .16, coat=1, emit=.35); q('ecran2', '#F4F6FA', .2, coat=1, emit=.2); q('touche', '#F1EFEA', .5); q('touche2', '#E8772E', .45); q('touche3', '#25C98C', .4, coat=.4); q('touche4', '#CFC0FF', .45); q('ecranv', '#CDEFDD', .3, coat=.6); q('bulle', '#FFFFFF', .36, coat=.3); q('vertb', '#34B46F', .32, coat=.5)
    q('sable', '#E7C48A', .9, bump=.3, ech=90); q('peau', '#E3C7A6', .55, sss=.1); q('lin', '#CFC8BC', .8, bump=.2, ech=60); q('violet', '#6A3BF0', .28, coat=.8); q('violetf', '#4A20C4', .32, coat=.7); q('ampoule', '#FFD372', .16, coat=1, sss=.25, emit=.22); q('filament', '#FFB545', .4, emit=4)
    M['verre'] = verre('verre', '#EAF2F6'); M['cristal'] = verre('cristal', '#BFDDF2', .5, .97, .02)
    q('mauve', '#C9BBFA', .56, bump=.05, ech=60, sss=.05); q('mauve2', '#A995EE', .58, bump=.05, ech=60)
    q('chrome', '#F4F1FF', .24, .92, 1); q('blancn', '#FFFFFF', .34, 0, .6); degrade('email', '#7B3CFF', '#3205C8', .26, .3)
    m = M['brillant'] = nat('brillant', '#EEEAFF', 0, trans=1); m.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value = 2

def sol():
    """Ombre au sol douce, posée sous le point le plus bas."""
    dg = bpy.context.evaluated_depsgraph_get(); dg.update(); z = 9
    for o in bpy.context.scene.objects:
        if o.type in ('MESH', 'CURVE', 'FONT'):
            e = o.evaluated_get(dg); me = e.to_mesh(); st = max(1, len(me.vertices) // 1500); z = min([z] + [(e.matrix_world @ v.co).z for v in list(me.vertices)[::st]]); e.to_mesh_clear()
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, z)); p = bpy.context.object; p.name = 'sol'; p.is_shadow_catcher = True; return p

# ---------- Formes d'une seule pièce (bouclier, coches, euro) ----------
def courbe(a, b, c, d, n=26):  # courbe de Bézier, sans son dernier point
    return [((1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * b[0] + 3 * (1 - t) * t * t * c[0] + t ** 3 * d[0], (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * b[1] + 3 * (1 - t) * t * t * c[1] + t ** 3 * d[1]) for t in (i / n for i in range(n))]
def rond(r, x=0, y=0, n=36): return [(x + r * math.cos(i / n * 2 * math.pi), y + r * math.sin(i / n * 2 * math.pi)) for i in range(n)]
def recul(P, d, r=.05):  # le même contour, rentré de d partout, angles adoucis de r
    from shapely.geometry import Polygon
    return list(Polygon(P).buffer(-d - r, quad_segs=24).buffer(r, quad_segs=24).simplify(.0015).exterior.coords)[:-1]
def trait(P, r, n=18):  # une ligne brisée épaisse, d'un seul tenant : bouts ronds, coude net (coche)
    P = [Vector(p) for p in P]; U = [(P[i + 1] - P[i]).normalized() for i in range(len(P) - 1)]; W = [Vector((-u.y, u.x)) for u in U]; G, D = [], []
    for i in range(1, len(P) - 1): m = (W[i - 1] + W[i]).normalized(); h = r / m.dot(W[i]); G.append(P[i] + m * h); D.append(P[i] - m * h)
    bout = lambda c, a0: [c + Vector((math.cos(a0 + math.pi * i / n), math.sin(a0 + math.pi * i / n))) * r for i in range(n + 1)]
    return [tuple(p) for p in D + bout(P[-1], math.atan2(-W[-1].y, -W[-1].x)) + G[::-1] + bout(P[0], math.atan2(W[0].y, W[0].x))]
def euro(k=1.):  # le signe €, dessiné au trait : un arc et deux barres
    from shapely.geometry import LineString; from shapely.ops import unary_union
    A = LineString([(.06 + .56 * math.cos(math.radians(t)), .6 * math.sin(math.radians(t))) for t in range(48, 313, 6)]).buffer(.115, cap_style='flat', quad_segs=16)
    B = [LineString([(-.72, y), (.3 - .06 * (y < 0), y)]).buffer(.075, cap_style='flat') for y in (.15, -.15)]
    return [(x * k, y * k) for x, y in unary_union([A, *B]).buffer(-.02).buffer(.035, quad_segs=8).buffer(-.015).exterior.coords[:-1]]
def bloc(pts, ep, m, y=0., par=None, trou=None, galbe=0., vox=.016, it=5):
    """Une silhouette épaissie en un seul volume, aux arêtes adoucies ; galbe : elle épouse un bouclier bombé."""
    import bmesh, numpy as np
    cu = bpy.data.curves.new('b', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = ep / 2; mesh = lambda o: bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    for P in [pts] + ([trou] if trou else []):
        s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
        for q, (a, b) in zip(s.points, P): q.co = (a, b, 0, 1)
    c = bpy.data.objects.new('c', cu); bpy.context.scene.collection.objects.link(c); me = mesh(c); bpy.data.objects.remove(c)
    o = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
    r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; l = o.modifiers.new('l', 'SMOOTH'); l.factor = .5; l.iterations = it; me = mesh(o); bpy.data.objects.remove(o)
    V = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', V); V = V.reshape(-1, 3); x, z, h = V.T.copy(); V[:, 1] = -h + y + galbe * (x * x * 1.15 + z * z * .42); V[:, 2] = z; me.vertices.foreach_set('co', V.reshape(-1))
    me.materials.clear(); me.materials.append(M[m]); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update(); o = bpy.data.objects.new('b', me); bpy.context.scene.collection.objects.link(o); o.parent = par; return o
def degrade(name, haut, bas, rough=.28, metal=.55, coat=1., z0=-1.25, z1=1.15):
    """Émail en dégradé : clair en haut à gauche, profond en bas à droite."""
    m = nat(name, haut, rough, metal, coat); t = m.node_tree; N, L = t.nodes, t.links; tc = N.new('ShaderNodeTexCoord'); sp = N.new('ShaderNodeSeparateXYZ'); a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = -.45
    r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs[1].default_value = z0; r.inputs[2].default_value = z1; c = N.new('ShaderNodeValToRGB'); c.color_ramp.elements[0].color = rgb(bas); c.color_ramp.elements[1].color = rgb(haut)
    L.new(tc.outputs['Object'], sp.inputs[0]); L.new(sp.outputs[0], a.inputs[0]); L.new(sp.outputs[2], a.inputs[2]); L.new(a.outputs[0], r.inputs[0]); L.new(r.outputs[0], c.inputs[0]); L.new(c.outputs[0], N['Principled BSDF'].inputs['Base Color']); M[name] = m; return m
