"""La police des titres : Bricolage Grotesque, avec un « f » redessiné.
Le « f » d'origine a un crochet recourbé et une barre plus basse que les autres lettres : il sautait aux yeux dans « vérifie » ou « suffit »
(retour du fondateur, 25 déc. 2026). Celui-ci reprend les mesures de ses voisins : le fût du « l », la barre du « t ».
  python brand/scripts/police-titre.py assets/fonts/titre.woff2        (remplace le « f » dans le fichier donné ; à refaire si la police est regénérée)
"""
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
f = TTFont(sys.argv[1]); p = TTGlyphPen(None)
p.moveTo((106, 0)); p.lineTo((106, 410)); p.lineTo((20, 410)); p.lineTo((22, 525)); p.lineTo((106, 525)); p.lineTo((106, 545))
p.qCurveTo((106, 632), (176, 722), (282, 722)); p.qCurveTo((328, 722), (362, 714), (380, 706))   # le dos, puis le bout du crochet
p.lineTo((375, 589)); p.qCurveTo((358, 597), (329, 603), (309, 603)); p.qCurveTo((280, 603), (247, 574), (247, 541))
p.lineTo((247, 525)); p.lineTo((362, 525)); p.lineTo((362, 410)); p.lineTo((247, 410)); p.lineTo((247, 0)); p.closePath()
g = p.glyph(); g.recalcBounds(None); f['glyf']['f'] = g; f['hmtx']['f'] = (403, g.xMin)
for n in f['name'].names:                                                                         # police modifiée : elle ne porte plus le nom d'origine
    if n.nameID in (1, 4, 16): n.string = 'C-Plie Titre'
    elif n.nameID == 6: n.string = 'CPlieTitre-Bold'
f.flavor = 'woff2'; f.save(sys.argv[2] if len(sys.argv) > 2 else sys.argv[1]); print('f redessiné')
