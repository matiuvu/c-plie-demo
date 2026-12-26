"""La police du logo réduite aux lettres de « C-Plié » (728 octets au lieu de 13,7 Ko) : écrite dans la page, le logo est juste dès le premier affichage.
   python3 brand/scripts/police-logo.py   (pip install fonttools brotli)   → brand/fonts/logo.woff2"""
import io
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
R = Path(__file__).resolve().parents[2]; f = TTFont(R / 'assets/syne-800.woff2')
for t in f['cmap'].tables:  # le tiret insécable (« C‑Plié » ne se coupe jamais) a le même dessin que le tiret
    if 0x2D in t.cmap: t.cmap[0x2010] = t.cmap[0x2011] = t.cmap[0x2D]
o = subset.Options(); o.layout_features = ['kern', 'liga', 'calt', 'mark', 'ccmp']; o.hinting = False; o.name_IDs = []; o.notdef_outline = False; o.drop_tables += ['DSIG', 'STAT']
s = subset.Subsetter(o); s.populate(text='C-Plié\u2010\u2011'); s.subset(f); f.flavor = 'woff2'; b = io.BytesIO(); f.save(b)
(R / 'brand/fonts/logo.woff2').write_bytes(b.getvalue()); print(len(b.getvalue()), 'octets')
