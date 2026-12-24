import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, lib, objets
out = os.environ.get('OUT', '/tmp/objets'); res = int(os.environ.get('RES', 360)); spp = int(os.environ.get('SPP', 96)); os.makedirs(out, exist_ok=True)
for n in sys.argv[1:] or objets.OBJETS:
    s = lib.scene(res, spp); lib.mats(); objets.OBJETS[n](); lib.cadre(); s.render.filepath = f'{out}/{n}.png'; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('TH', 4)); bpy.ops.render.render(write_still=True); print('ok', n, flush=True)
