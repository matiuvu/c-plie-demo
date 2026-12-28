"""La police de toute l'appli (27 déc. 2026) : Schibsted Grotesk, dessinée pour des journaux, donc faite pour être lue sur un petit écran. Une seule police, du texte aux titres.
Deux fichiers : texte.woff2 (français, anglais, espagnol…) et texte-ext.woff2 (polonais, roumain, turc… chargé seulement si une lettre le demande).
On ajoute trois signes qui lui manquent et dont l'appli se sert partout : le tiret qui ne coupe pas la ligne, l'espace fine des milliers (« 1 248 ») et l'espace fine simple.
L'espacement entre les lettres (kern) est gardé, mais le même à toutes les graisses : 24 Ko au lieu de 41, sans différence visible.
  python3 brand/scripts/police-texte.py
"""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
R = Path(__file__).resolve().parents[2]
LATIN = [*range(0x20, 0x7F), 0xA0, 0xA1, 0xA3, 0xA7, 0xA9, 0xAA, 0xAB, 0xB0, 0xB2, 0xB7, 0xBA, 0xBB, 0xBD, 0xBF, *range(0xC0, 0x100), 0x152, 0x153, 0x2009, 0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026, 0x202F, 0x2039, 0x203A, 0x20AC, 0x2116, *range(0x2190, 0x2194), 0x2212]
EXT = [*range(0x100, 0x152), *range(0x154, 0x250), *range(0x2C6, 0x2E0), *range(0x300, 0x330), *range(0x1E00, 0x1F00), *range(0x20A0, 0x20AC), *range(0x20AD, 0x20C1), 0x2122]


def kern_fixe(f, seuil=12):  # l'espacement ne change plus avec la graisse, et les réglages invisibles (moins de 0,6 % d'une lettre) partent
    def v(r):
        if r is None: return
        for a in ('XAdvDevice', 'XPlaDevice', 'YAdvDevice', 'YPlaDevice'):
            if hasattr(r, a): delattr(r, a)
        if abs(getattr(r, 'XAdvance', 0)) < seuil and getattr(r, 'XAdvance', 0): r.XAdvance = 0
    for l in f['GPOS'].table.LookupList.Lookup:
        for st in l.SubTable:
            st = st.ExtSubTable if st.LookupType == 9 else st
            if st.LookupType != 2: continue
            st.ValueFormat1 &= ~0xF0; st.ValueFormat2 &= ~0xF0
            for r in ([r for p in st.PairSet for r in p.PairValueRecord] if st.Format == 1 else [c for k in st.Class1Record for c in k.Class2Record]): v(getattr(r, 'Value1', None)); v(getattr(r, 'Value2', None))


def fait(sortie, unicodes, signes=False):
    f = TTFont(R / 'brand/fonts/schibsted-grotesk.ttf'); kern_fixe(f)
    if signes:
        g, h, v = f['glyf'], f['hmtx'], f['gvar'].variations
        for nom, code in (('fine', 0x202F), ('fine2', 0x2009)):
            f.getGlyphOrder().append(nom); g.glyphs[nom] = g[f.getBestCmap()[0x20]]; h[nom] = (round(.17 * f['head'].unitsPerEm), 0); v[nom] = []
        f['maxp'].numGlyphs = len(f.getGlyphOrder()); f.setGlyphOrder(f.getGlyphOrder())
        del f['HVAR']  # les largeurs se lisent alors dans les lettres elles-mêmes : cette table ne connaît pas les signes ajoutés
        for t in f['cmap'].tables:
            if t.isUnicode(): t.cmap.update({0x202F: 'fine', 0x2009: 'fine2', 0x2010: t.cmap[0x2D], 0x2011: t.cmap[0x2D]})
    o = subset.Options(); o.flavor = 'woff2'; o.hinting = False; o.layout_features = ['kern', 'ccmp', 'locl', 'mark']; o.name_IDs = [0, 1, 2]; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(unicodes=unicodes); s.subset(f); f.flavor = 'woff2'; f.save(R / 'assets/fonts' / sortie)
    print(sortie, round((R / 'assets/fonts' / sortie).stat().st_size / 1024, 1), 'Ko,', len(f.getBestCmap()), 'signes')


fait('texte.woff2', LATIN, True)
fait('texte-ext.woff2', EXT)
