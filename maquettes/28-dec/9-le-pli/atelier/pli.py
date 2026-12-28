"""La lettre pliee en trois (vue de cote, elle dessine un C). Papier blanc devant, satin de couleur derriere.
Usage : python pli.py '{"out":"a.png","haut":60,"bas":100,...}'   ou   python pli.py liste.json (plusieurs images, une seule scene)"""
import json
import math
import sys

import bpy
from mathutils import Vector

A = '/tmp/claude-0/s/058074136069/scratchpad/'
P = json.loads(sys.argv[1]) if sys.argv[1].startswith('{') else json.load(open(sys.argv[1]))
if isinstance(P, dict):
    P = [P]
DEF = dict(haut=70, bas=110, rx=0, ry=0, rz=0, x=0, y=0, z=0, zoom=1, w=720, h=800, ech=64, bombe=5, dos='#6B2BF5', lettre=A + 'pliage/lettre2.png', cam=0, expo=0, mur=1, nu=0)

W, H = 2.0, 2.828
L = H / 3


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in c)


bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
sc.cycles.device = 'CPU'
sc.cycles.use_denoising = True
sc.cycles.use_adaptive_sampling = True
sc.cycles.adaptive_threshold = .02
sc.cycles.max_bounces = 6
sc.cycles.caustics_reflective = sc.cycles.caustics_refractive = False
sc.render.use_persistent_data = True
sc.view_settings.view_transform = 'Khronos PBR Neutral'


def noeuds(nom):
    m = bpy.data.materials.new(nom)
    m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']


def grain(n, l, b, ech, force, dist):
    """le grain du papier : un relief minuscule"""
    t = n.new('ShaderNodeTexNoise')
    t.inputs['Scale'].default_value = ech
    t.inputs['Detail'].default_value = 6
    u = n.new('ShaderNodeBump')
    u.inputs['Strength'].default_value = force
    u.inputs['Distance'].default_value = dist
    l.new(t.outputs['Fac'], u.inputs['Height'])
    l.new(u.outputs['Normal'], b.inputs['Normal'])


def papier(img):
    m, n, l, b = noeuds('face')
    t = n.new('ShaderNodeTexImage')
    t.image = bpy.data.images.load(img)
    t.interpolation = 'Cubic'
    l.new(t.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = .62
    b.inputs['Specular IOR Level'].default_value = .32
    b.inputs['Subsurface Weight'].default_value = .12
    b.inputs['Subsurface Radius'].default_value = (.05, .04, .05)
    grain(n, l, b, 260, .09, .004)
    return m


def satin(c, marque=None):
    m, n, l, b = noeuds('dos')
    b.inputs['Base Color'].default_value = (*srgb(c), 1)
    b.inputs['Roughness'].default_value = .43
    b.inputs['Sheen Weight'].default_value = .25
    b.inputs['Sheen Roughness'].default_value = .4
    b.inputs['Coat Weight'].default_value = .07
    b.inputs['Coat Roughness'].default_value = .3
    grain(n, l, b, 420, .06, .003)
    if marque:  # le symbole frappe a chaud, en argent
        t = n.new('ShaderNodeTexImage')
        t.image = bpy.data.images.load(marque)
        for entree, a, z in (('Base Color', (*srgb(c), 1), (.93, .92, .97, 1)), ):
            x = n.new('ShaderNodeMix')
            x.data_type = 'RGBA'
            x.inputs[6].default_value, x.inputs[7].default_value = a, z
            l.new(t.outputs['Alpha'], x.inputs[0])
            l.new(x.outputs[2], b.inputs[entree])
        for entree, a, z in (('Metallic', 0, .55), ('Roughness', .43, .22)):
            x = n.new('ShaderNodeMapRange')
            x.inputs['To Min'].default_value, x.inputs['To Max'].default_value = a, z
            l.new(t.outputs['Alpha'], x.inputs['Value'])
            l.new(x.outputs[0], b.inputs[entree])
    return m


def tranche():
    m, n, l, b = noeuds('tranche')
    b.inputs['Base Color'].default_value = (*srgb('#EDE8FF'), 1)
    b.inputs['Roughness'].default_value = .5
    return m


def feuille(p, mats):
    """une bande de papier : des pans (longueur, angle) du bas vers le haut, relies par des plis"""
    NS, NX = 420, 24
    segs = p.get('segs') or [[L, -p['bas']], [L, 0], [L, p['haut']]]
    ancre = p.get('ancre', 1)
    larg = p.get('larg', W)
    plis = p.get('plis') or [.05] * (len(segs) - 2) + [.095]
    bornes = [0]
    for q in segs:
        bornes.append(bornes[-1] + q[0])
    HT = bornes[-1]
    ds = HT / NS

    def theta(s):
        t = math.radians(segs[0][1])
        for c in range(1, len(segs)):
            r = plis[c - 1]
            k = min(1, max(0, (s - bornes[c] + r) / (2 * r)))
            k = k * k * (3 - 2 * k)
            t += math.radians(segs[c][1] - segs[c - 1][1]) * k
        for c in range(len(segs)):  # chaque pan est un peu bombe, comme du vrai papier
            if c != ancre and bornes[c] <= s <= bornes[c + 1]:
                u = (s - bornes[c]) / segs[c][0]
                f = p['bombe'] * (1 if abs(segs[c][1]) < 150 else .3)
                t += math.radians(f) * math.sin(u * math.pi) * (1 if c < ancre else -1)
        return t

    prof, y, z = [(0, 0)], 0, 0
    for i in range(NS):
        t = theta((i + .5) * ds)
        y += math.cos(t) * ds
        z += math.sin(t) * ds
        prof.append((y, z))
    m = prof[round((bornes[ancre] + bornes[ancre + 1]) / 2 / ds)]
    v, f, uv = [], [], []
    for (y, z) in prof:
        for j in range(NX + 1):
            x = (j / NX - .5) * larg
            v.append((x, y - m[0], z - m[1] + .010 * math.sin(3.1 * x + 1.7 * y)))
    for i in range(NS):
        for j in range(NX):
            a = i * (NX + 1) + j
            f.append((a, a + 1, a + NX + 2, a + NX + 1))
    me = bpy.data.meshes.new('f')
    me.from_pydata(v, [], f)
    lay = me.uv_layers.new()
    for poly in me.polygons:
        poly.use_smooth = True
        for li in poly.loop_indices:
            k = me.loops[li].vertex_index
            lay.data[li].uv = ((k % (NX + 1)) / NX, (k // (NX + 1)) / NS)
    o = bpy.data.objects.new('f', me)
    bpy.context.collection.objects.link(o)
    for q in mats:
        me.materials.append(q)
    d = o.modifiers.new('s', 'SOLIDIFY')
    d.thickness = .011
    d.offset = -1
    d.material_offset = 1
    d.material_offset_rim = 2
    e = o.modifiers.new('e', 'EDGE_SPLIT')
    e.split_angle = math.radians(35)
    return o


def aire(nom, loc, vise, e, sx, sy, c='#FFFFFF'):
    bpy.ops.object.light_add(type='AREA', location=loc)
    o = bpy.context.object
    o.name = nom
    o.data.shape = 'RECTANGLE'
    o.data.size, o.data.size_y = sx, sy
    o.data.energy = e
    o.data.color = srgb(c)
    o.rotation_euler = (Vector(vise) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


# le studio : un mur sombre juste derriere, une grande fenetre en haut a gauche, un filet a droite
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -1.15))
mur = bpy.context.object
mm, n, l, b = noeuds('mur')
b.inputs['Base Color'].default_value = (*srgb('#16161A'), 1)
b.inputs['Roughness'].default_value = .7
grain(n, l, b, 60, .05, .01)
mur.data.materials.append(mm)
aire('cle', (-3.4, 4.6, 5.2), (0, .1, 0), 760, 2.2, 2.2, '#FFFAF4')
aire('filet', (4.4, 1.6, 1.4), (0, 0, 0), 150, .6, 4.5, '#EDE8FF')
aire('bas', (.6, -3.6, 5.5), (0, -.4, 0), 150, 4.5, 1.6, '#F6F2FF')
w = bpy.data.worlds.new('w')
sc.world = w
w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (*srgb('#2C2B33'), 1)
w.node_tree.nodes['Background'].inputs[1].default_value = .22

bpy.ops.object.camera_add(location=(0, 0, 12))
cam = bpy.context.object
sc.camera = cam
cam.data.lens = 85
cam.data.sensor_width = 36
cam.data.sensor_fit = 'HORIZONTAL'

cache = {}
LUM = {k: bpy.data.objects[k].data.energy for k in ('cle', 'filet', 'bas')}
BAS = tuple(bpy.data.objects['bas'].location)
for p in P:
    p = {**DEF, **p}
    cle = (p['lettre'], p['dos'], p.get('marque'))
    if cle not in cache:
        cache[cle] = [papier(p['lettre']), satin(p['dos'], p.get('marque')), tranche()]
    o = feuille(p, cache[cle])
    o.rotation_mode = 'ZYX'
    o.rotation_euler = [math.radians(p[k]) for k in ('rx', 'ry', 'rz')]
    o.location = (p['x'], p['y'], p['z'])
    o.scale = [p.get('ech3', 1)] * 3
    mur.hide_render = not p['mur']
    sc.render.film_transparent = not p['mur']
    # la largeur vue a la distance de la feuille : 2.5 unites pour zoom 1
    dist = p.get('dist', 12)
    cam.data.lens = 36 * dist / (2.5 / p['zoom'])
    cam.location = (0, 0, dist)
    for nom, e in LUM.items():
        bpy.data.objects[nom].data.energy = e * p.get('l_' + nom, 1)
    bpy.data.objects['bas'].location = p.get('bas_pos', BAS)
    bpy.data.objects['bas'].rotation_euler = (Vector((0, .3, 0)) - bpy.data.objects['bas'].location).to_track_quat('-Z', 'Y').to_euler()
    bpy.data.objects['cle'].location = p.get('cle', (-3.4, 4.6, 5.2))
    bpy.data.objects['cle'].rotation_euler = (Vector((0, .1, 0)) - bpy.data.objects['cle'].location).to_track_quat('-Z', 'Y').to_euler()
    sc.view_settings.exposure = p['expo']
    sc.cycles.samples = p['ech']
    sc.render.resolution_x, sc.render.resolution_y = p['w'], p['h']
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGB' if p['mur'] else 'RGBA'
    sc.render.filepath = p['out']
    bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(o, do_unlink=True)
