"""Les deux polices de la page de l'offre (js/20-offre.js, css/34-offre.css).
  affiche.woff2 : la coupe « affiche » de notre police de titres (Bricolage Grotesque, étroite et très grasse), pour les grandes phrases et les prix.
                  Le « f » d'origine a une barre plus basse que ses voisins et un crochet recourbé (refusé par le fondateur, voir police-titre.py) : celui-ci
                  reprend le fût du « l » et la barre du « t ».
  frappe.woff2  : une machine à écrire (Courier Prime, gras), pour la voix de ceux qui nous écrivent.
Les deux sont libres (licence OFL). Les fichiers de départ viennent de Google Fonts, limités aux lettres du français, de l'anglais et de l'espagnol :
  Bricolage+Grotesque:opsz,wdth,wght@96,75,800   et   Courier+Prime:wght@700
  python3 brand/scripts/police-affiche.py affiche-src.woff2 frappe-src.woff2 assets/fonts
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools import subset

def range_(src, dst, nom, lettres, traits):
    o = subset.Options(); o.hinting = False; o.layout_features = traits; o.name_IDs = [0, 1, 2, 4, 6, 13, 14]; o.notdef_outline = True; o.flavor = 'woff2'
    f = TTFont(src); s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in lettres]); s.subset(f)
    for n in f['name'].names:                                       # police modifiée : elle ne porte plus le nom d'origine
        if n.nameID in (1, 4): n.string = 'C-Plie ' + nom
        elif n.nameID == 6: n.string = 'CPlie' + nom
    if 'STAT' in f: del f['STAT']
    return f, dst + '/' + nom.lower() + '.woff2', o

A = ''.join(chr(c) for c in range(32, 127)); L = 'ÀÂÇÉÈÊÎÔÙŒÁÍÓÚÑàâäçéèêëîïôöùûüœæáíóúñ¿¡«»‘’“”…–—·×€−\u00a0\u202f'
f, d, o = range_(sys.argv[1], sys.argv[3], 'Affiche', A + L, ['kern', 'mark', 'ccmp', 'tnum'])
p = TTGlyphPen(None)                                                 # le « f » : fût de 151, barre de 406 à 528, comme le « t »
p.moveTo((50, 0)); p.lineTo((50, 406)); p.lineTo((4, 406)); p.lineTo((4, 528)); p.lineTo((50, 528)); p.lineTo((50, 536))
p.qCurveTo((50, 612), (92, 652)); p.qCurveTo((134, 692), (206, 692)); p.qCurveTo((250, 692), (280, 681))
p.lineTo((274, 566)); p.qCurveTo((256, 573), (238, 573)); p.qCurveTo((201, 573), (201, 538)); p.lineTo((201, 528)); p.lineTo((267, 528)); p.lineTo((267, 406)); p.lineTo((201, 406)); p.lineTo((201, 0)); p.closePath()
g = p.glyph(); g.recalcBounds(None); f['glyf']['f'] = g; f['hmtx']['f'] = (276, g.xMin)
subset.save_font(f, d, o); print(d, {c: round(f['hmtx'][f.getBestCmap()[ord(c)]][0] / 1000, 3) for c in '0123456789'})
f, d, o = range_(sys.argv[2], sys.argv[3], 'Frappe', ''.join(c for c in A + L if c not in '#$%&*<=>@[\\]^_`{|}~'), ['kern'])
subset.save_font(f, d, o); print(d)
