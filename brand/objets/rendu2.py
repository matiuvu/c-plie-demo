import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, lib2, objets2, lib
def fondu(f):
    """L'ombre au sol est allégée et s'efface avant le bord de l'image (jamais de coupure nette)."""
    import numpy as np; from PIL import Image
    a = np.asarray(Image.open(f).convert('RGBA')).astype(float); h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w]; d = np.minimum.reduce([x, y, w - 1 - x, h - 1 - y]) / w
    t = np.clip(d / .16, 0, 1); k = t * t * (3 - 2 * t); lum = a[..., :3].max(-1); ombre = np.clip(1 - lum / 60, 0, 1) * (a[..., 3] < 235); a[..., 3] *= 1 - ombre * (1 - .62 * k); Image.fromarray(a.clip(0, 255).astype('uint8')).save(f)
out = os.environ.get('OUT', '/tmp/objets'); res = int(os.environ.get('RES', 384)); spp = int(os.environ.get('SPP', 96)); os.makedirs(out, exist_ok=True)
for n in sys.argv[1:] or objets2.OBJETS:
    s = lib2.scene2(res, spp); lib2.mats2(); objets2.OBJETS[n](); lib.cadre(1.12); lib2.sol(); s.render.filepath = f'{out}/{n}.png'; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('TH', 4)); bpy.ops.render.render(write_still=True); fondu(s.render.filepath); print('ok', n, flush=True)
