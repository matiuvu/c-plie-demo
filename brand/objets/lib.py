"""Atelier 3D C-Plié : matières, lumière et caméra communes à tous les objets (Blender/Cycles, module bpy).
   Un objet = une fonction dans objets.py. Rendu : python rendu.py [noms…]"""
import bpy, math
from mathutils import Vector

def rgb(h):  # hex sRGB -> linéaire
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) for x in c) + (1,)

def scene(res=360, spp=96):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = spp
    s.cycles.use_denoising = True; s.cycles.max_bounces = 6; s.cycles.caustics_reflective = False; s.cycles.caustics_refractive = False
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = res; s.render.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'; s.view_settings.exposure = 0
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    n = w.node_tree.nodes; l = w.node_tree.links; bg = n['Background']
    # ciel doux : clair en haut, violet en bas -> reflets colorés
    tc = n.new('ShaderNodeTexCoord'); sp = n.new('ShaderNodeSeparateXYZ'); cr = n.new('ShaderNodeValToRGB'); mp = n.new('ShaderNodeMapRange')
    mp.inputs[1].default_value = -1; mp.inputs[2].default_value = 1
    cr.color_ramp.elements[0].color = rgb('#8F78F0'); cr.color_ramp.elements[1].color = rgb('#FFFFFF'); cr.color_ramp.elements[0].position = .25; cr.color_ramp.elements[1].position = .85
    l.new(tc.outputs['Generated'], sp.inputs[0]); l.new(sp.outputs[2], mp.inputs[0]); l.new(mp.outputs[0], cr.inputs[0]); l.new(cr.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = .55
    def area(loc, size, e, col, tgt=(0, 0, 0)):
        d = bpy.data.lights.new('a', 'AREA'); d.energy = e; d.size = size; d.color = rgb(col)[:3]; o = bpy.data.objects.new('a', d); o.location = loc
        o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); s.collection.objects.link(o)
    area((-3.2, -4.2, 5), 3.2, 330, '#FFFFFF')            # principale, haut gauche
    area((4.4, -2.2, 2.2), 2.4, 110, '#C9B8FF')           # appoint violet
    area((1.2, -7, 1.6), 4, 170, '#FFFFFF')               # face : les blancs restent blancs
    area((2.6, 3.6, 3.4), 2.2, 320, '#8FF5D2')            # contre-jour menthe
    area((-3.8, 2.8, .6), 2.2, 220, '#A98BFF')            # contre-jour violet
    c = bpy.data.cameras.new('c'); c.type = 'PERSP'; c.lens = 95; o = bpy.data.objects.new('c', c); s.collection.objects.link(o); s.camera = o
    o.location = (2.35, -8.6, 3.5); o.rotation_euler = (Vector((0, 0, 0)) - o.location).to_track_quat('-Z', 'Y').to_euler()
    return s

M = {}
def mat(name, col, rough=.32, metal=0., coat=.6, sss=0., emit=0., col2=None, trans=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; p = t.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = rgb(col); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    p.inputs['Coat Weight'].default_value = coat; p.inputs['Coat Roughness'].default_value = .12
    if sss: p.inputs['Subsurface Weight'].default_value = sss; p.inputs['Subsurface Radius'].default_value = (.3, .2, .4); p.inputs['Subsurface Scale'].default_value = .12
    if emit: p.inputs['Emission Color'].default_value = rgb(col); p.inputs['Emission Strength'].default_value = emit
    if trans: p.inputs['Transmission Weight'].default_value = trans; p.inputs['IOR'].default_value = 1.45
    if col2:  # dégradé vertical dans l'objet
        g = t.nodes.new('ShaderNodeTexCoord'); x = t.nodes.new('ShaderNodeSeparateXYZ'); r = t.nodes.new('ShaderNodeValToRGB')
        r.color_ramp.elements[0].color = rgb(col2); r.color_ramp.elements[1].color = rgb(col); r.color_ramp.elements[0].position = .1; r.color_ramp.elements[1].position = .9
        t.links.new(g.outputs['Generated'], x.inputs[0]); t.links.new(x.outputs[2], r.inputs[0]); t.links.new(r.outputs[0], p.inputs['Base Color'])
    return m
def mats():
    M.clear(); M['bulle'] = bulle(); M.update(
        violet=mat('violet', '#A06CFF', .24, 0, .8, .1, col2='#5A1BF0'), nuit=mat('nuit', '#3A1AA8', .3, 0, .7, col2='#1E0B66'), lilas=mat('lilas', '#C9B6FF', .34, 0, .5, .15, col2='#9C7BFF'),
        blanc=mat('blanc', '#FFFFFF', .42, 0, .3, .1, col2='#EFEAFF'), papier=mat('papier', '#FFFFFF', .5, 0, .15), menthe=mat('menthe', '#5CF5C2', .26, 0, .8, .12, col2='#12C48B'), menthef=mat('menthef', '#12A878', .3, 0, .7),
        or_=mat('or', '#FFD25A', .24, 0, .9, .12, col2='#FF9B1F'), orf=mat('orf', '#F08A12', .3, 0, .7), corail=mat('corail', '#FF7D94', .26, 0, .8, .15, col2='#F0315C'), rose=mat('rose', '#FFC2CF', .35, 0, .5, .15),
        verre=mat('verre', '#D9CCFF', .06, 0, 1, trans=.55), gemme=mat('gemme', '#B79BFF', .05, 0, 1, trans=.35, col2='#6A2BFF'), encre=mat('encre', '#2B1C66', .4, 0, .4), ligne=mat('ligne', '#C8BBF5', .5, 0, .2), vitre=mat('vitre', '#F4EFFF', .08, 0, 1, col2='#C4B2FF'), chrome=mat('chrome', '#E9E3FF', .14, 1, .5))

def bulle():  # verre fin : presque transparent, bords lilas
    m = bpy.data.materials.new('bulle'); m.use_nodes = True; t = m.node_tree; n = t.nodes; p = n['Principled BSDF']; p.inputs['Base Color'].default_value = rgb('#D8CBFF'); p.inputs['Roughness'].default_value = .05; p.inputs['Coat Weight'].default_value = 1
    a = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); f = n.new('ShaderNodeLayerWeight'); f.inputs[0].default_value = .35; r = n.new('ShaderNodeMapRange'); r.inputs[3].default_value = .16; r.inputs[4].default_value = .8
    t.links.new(f.outputs['Facing'], r.inputs[0]); t.links.new(r.outputs[0], x.inputs[0]); t.links.new(a.outputs[0], x.inputs[1]); t.links.new(p.outputs[0], x.inputs[2]); t.links.new(x.outputs[0], n['Material Output'].inputs[0]); return m

def _done(o, m, bev=0., seg=5, smooth=True):
    bpy.context.view_layer.objects.active = o
    if m: o.data.materials.clear(); o.data.materials.append(M[m] if isinstance(m, str) else m)
    if bev:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
    if smooth and hasattr(o.data, 'polygons'):
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('w', 'WEIGHTED_NORMAL'); w.keep_sharp = False
    return o
def place(o, loc=(0, 0, 0), rot=(0, 0, 0), par=None):
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    if par: o.parent = par
    return o
def empty(loc=(0, 0, 0), rot=(0, 0, 0), sc=1, par=None):
    e = bpy.data.objects.new('e', None); bpy.context.scene.collection.objects.link(e); e.scale = (sc,) * 3; return place(e, loc, rot, par)
def box(sx, sy, sz, m, bev=.08, loc=(0, 0, 0), rot=(0, 0, 0), par=None):
    bpy.ops.mesh.primitive_cube_add(size=1); o = bpy.context.object; o.scale = (sx, sy, sz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); _done(o, m, min(bev, min(sx, sy, sz) * .49)); return place(o, loc, rot, par)
def cyl(r, h, m, bev=.05, loc=(0, 0, 0), rot=(0, 0, 0), par=None, v=72, r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r, radius2=r2, depth=h, vertices=v)
    o = bpy.context.object; _done(o, m, bev); return place(o, loc, rot, par)
def ball(r, m, loc=(0, 0, 0), sc=(1, 1, 1), par=None, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=48, ring_count=24); o = bpy.context.object; _done(o, m); o.scale = sc; return place(o, loc, rot, par)
def tore(R, r, m, loc=(0, 0, 0), rot=(0, 0, 0), par=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=72, minor_segments=24); o = bpy.context.object; _done(o, m); return place(o, loc, rot, par)
def forme(pts, ep, m, bev=.05, loc=(0, 0, 0), rot=(0, 0, 0), par=None, rnd=0, trous=()):
    """Silhouette (x,z) épaissie selon y. pts = points, ou courbe déjà échantillonnée. rnd = arrondi des angles."""
    cu = bpy.data.curves.new('f', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = max(0, ep / 2 - bev); cu.bevel_depth = bev; cu.bevel_resolution = 5; cu.offset = -bev
    for k, P in enumerate([pts, *trous]):
        P = arrondi(P, rnd) if rnd and k == 0 else P
        s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
        for q, (x, y) in zip(s.points, P): q.co = (x, y, 0, 1)
    o = bpy.data.objects.new('f', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(M[m] if isinstance(m, str) else m)
    e = empty(loc, rot, 1, par); o.parent = e; o.rotation_euler = (math.radians(90), 0, 0); return e
def pate(pts, ep, m, vox=.035, it=14, loc=(0, 0, 0), rot=(0, 0, 0), par=None):
    """Silhouette (x,z) épaissie puis lissée comme de la pâte à modeler (cœur, éclair, lune, étoile, flèche)."""
    P = pts; a = sum(P[i - 1][0] * P[i][1] - P[i][0] * P[i - 1][1] for i in range(len(P))); P = P if a > 0 else P[::-1]
    n = len(P); V = [(x, -ep / 2, z) for x, z in P] + [(x, ep / 2, z) for x, z in P]; F = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]
    me = bpy.data.meshes.new('p'); me.from_pydata(V, [], F); me.update(); o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o); me.materials.append(M[m])
    t = o.modifiers.new('t', 'TRIANGULATE'); r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; r.use_smooth_shade = True; l = o.modifiers.new('l', 'SMOOTH'); l.factor = .6; l.iterations = it
    return place(o, loc, rot, par)
def tour(prof, m, loc=(0, 0, 0), rot=(0, 0, 0), par=None, n=72):
    """Solide de révolution autour de z : prof = [(rayon, z)…] de haut en bas."""
    import bmesh
    me = bpy.data.meshes.new('v'); o = bpy.data.objects.new('v', me); bpy.context.scene.collection.objects.link(o); bm = bmesh.new(); v = [bm.verts.new((x, 0, z)) for x, z in prof]; e = [bm.edges.new((v[i], v[i + 1])) for i in range(len(v) - 1)]
    bmesh.ops.spin(bm, geom=v + e, axis=(0, 0, 1), cent=(0, 0, 0), angle=2 * math.pi, steps=n); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); me.materials.append(M[m])
    for q in me.polygons: q.use_smooth = True
    return place(o, loc, rot, par)
def tube(pts, r, m, loc=(0, 0, 0), rot=(0, 0, 0), par=None, cyc=False, smooth=True):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 8; cu.resolution_u = 16; cu.use_fill_caps = True
    s = cu.splines.new('NURBS' if smooth else 'POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = cyc
    if smooth: s.use_endpoint_u = True; s.order_u = 3
    for q, p in zip(s.points, pts): q.co = (*p, 1)
    o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(M[m]); place(o, loc, rot, par)
    if not cyc:
        for p in (pts[0], pts[-1]): ball(r, m, p, par=o)
    return o
def texte(t, size, ep, m, bev=.03, loc=(0, 0, 0), rot=(0, 0, 0), par=None, font=None):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = t; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.extrude = max(0, ep / 2 - bev); cu.bevel_depth = bev; cu.bevel_resolution = 4
    if font: cu.font = bpy.data.fonts.load(font)
    o = bpy.data.objects.new('x', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(M[m]); e = empty(loc, rot, 1, par); o.parent = e; o.rotation_euler = (math.radians(90), 0, 0); return e
def arrondi(P, r, n=8):
    out = []; N = len(P)
    for i in range(N):
        a, b, c = Vector(P[i - 1]), Vector(P[i]), Vector(P[(i + 1) % N]); u, v = (a - b), (c - b); d = min(r, u.length * .48, v.length * .48); p, q = b + u.normalized() * d, b + v.normalized() * d
        for k in range(n + 1):
            t = k / n; out.append(tuple((1 - t) ** 2 * p + 2 * t * (1 - t) * b + t * t * q))
    return out
def arc(cx, cy, r, a0, a1, n=32): return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def rect(w, h, r=.12): return arrondi([(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)], r)

def cadre(marge=1.06):
    """Recadre la caméra : l'objet remplit toujours l'image de la même façon."""
    from bpy_extras.object_utils import world_to_camera_view as w2c
    s = bpy.context.scene; cam = s.camera; dg = bpy.context.evaluated_depsgraph_get(); dg.update(); P = []
    for o in s.objects:
        if o.type in ('MESH', 'CURVE', 'FONT'):
            e = o.evaluated_get(dg); me = e.to_mesh(); st = max(1, len(me.vertices) // 1500); P += [e.matrix_world @ v.co for v in list(me.vertices)[::st]]; e.to_mesh_clear()
    for _ in range(3):
        q = [w2c(s, cam, p) for p in P]; x0, x1, y0, y1 = min(a.x for a in q), max(a.x for a in q), min(a.y for a in q), max(a.y for a in q); t = max(x1 - x0, y1 - y0) * marge
        cam.data.shift_x += (x0 + x1) / 2 - .5; cam.data.shift_y += (y0 + y1) / 2 - .5; cam.data.lens /= t; k = 1 / t; cam.data.shift_x *= k; cam.data.shift_y *= k
        dg.update()
