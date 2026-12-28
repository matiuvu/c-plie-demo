import bpy, math, sys, json
P = json.load(open(sys.argv[1])); out = P['out']; W, H = P['w'], P['h']; k = P.get('k', 2)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
u = 1 / 100
def rr(sp, x, y, w, h, r, sens=1, n=14):
    pts = []
    for cx, cy, a0 in ((x+w-r, y+r, -90), (x+w-r, y+h-r, 0), (x+r, y+h-r, 90), (x+r, y+r, 180)):
        for i in range(n+1):
            a = math.radians(a0 + 90*i/n); pts.append((cx + r*math.cos(a), cy + r*math.sin(a)))
    if sens < 0: pts.reverse()
    sp.points.add(len(pts)-1); sp.use_cyclic_u = True
    for p, (a, b) in zip(sp.points, pts): p.co = ((a - W/2)*u, (H/2 - b)*u, 0, 1)
def plaque(nom, formes, ep, bis, z, mat):
    c = bpy.data.curves.new(nom, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = ep; c.bevel_depth = bis; c.bevel_resolution = 8; c.offset = -bis
    for i, f in enumerate(formes): rr(c.splines.new('POLY'), *f, sens=1 if i == 0 else -1)
    o = bpy.data.objects.new(nom, c); sc.collection.objects.link(o); o.location.z = z; c.materials.append(mat); return o
def metal(nom, col, rug, brosse=(3, 420), force=.12, aniso=0, coat=.0, grain=1):
    m = bpy.data.materials.new(nom); m.use_nodes = True; N = m.node_tree.nodes; L = m.node_tree.links; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Metallic'].default_value = 1; b.inputs['Roughness'].default_value = rug; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .08
    t = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); n = N.new('ShaderNodeTexNoise'); mp.inputs['Scale'].default_value = (brosse[0], brosse[1], 1); n.inputs['Scale'].default_value = 1; n.inputs['Detail'].default_value = 4
    L.new(t.outputs['Object'], mp.inputs['Vector']); L.new(mp.outputs['Vector'], n.inputs['Vector'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = force; bp.inputs['Distance'].default_value = .01; L.new(n.outputs['Fac'], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
    r = N.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = rug*.82; r.inputs['To Max'].default_value = rug*1.22; L.new(n.outputs['Fac'], r.inputs['Value']); L.new(r.outputs['Result'], b.inputs['Roughness'])
    if aniso:
        b.inputs['Anisotropic'].default_value = aniso; g = N.new('ShaderNodeTangent'); g.direction_type = 'RADIAL'; g.axis = 'Z'; L.new(g.outputs['Tangent'], b.inputs['Tangent'])
    return m
def verre(nom, col, rug=.12):
    m = bpy.data.materials.new(nom); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rug; b.inputs['Specular IOR Level'].default_value = .22; return m
def lampe(x, y, z, sx, sy, e, col=(1, 1, 1), vise=(0, 0, 0)):
    from mathutils import Vector
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size = sx; l.size_y = sy; l.energy = e; l.color = col
    o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = (x, y, z); o.rotation_euler = (Vector(vise) - o.location).to_track_quat('-Z', 'Y').to_euler(); return o
for p in P['pieces']:
    m = metal(p['nom'], p['col'], p.get('rug', .3), tuple(p.get('brosse', (3, 420))), p.get('force', .12), p.get('aniso', 0), p.get('coat', 0)) if p['mat'] == 'metal' else verre(p['nom'], p['col'], p.get('rug', .12))
    plaque(p['nom'], [tuple(f) for f in p['formes']], p.get('ep', .05), p.get('bis', .014), p.get('z', 0), m)
for l in P['lampes']: lampe(*l)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (*P.get('ciel', (.10, .07, .22)), 1); w.node_tree.nodes['Background'].inputs[1].default_value = P.get('ciel_f', .6)
c = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); sc.camera = co; M = P.get('marge', 6)
d = P.get('dist', 9); co.location = (0, 0, d); c.sensor_fit = 'HORIZONTAL'; c.angle = 2*math.atan((W + 2*M)*u/2/(d - .06))
r = sc.render; r.engine = 'CYCLES'; r.film_transparent = True; r.resolution_x = int((W+2*M)*k); r.resolution_y = int((H+2*M)*k); r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.filepath = out
cy = sc.cycles; cy.device = 'CPU'; cy.samples = P.get('ech', 48); cy.use_denoising = True; r.threads_mode = 'FIXED'; r.threads = P.get('fils', 2)
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
bpy.ops.render.render(write_still=True)
