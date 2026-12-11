"""Assemble le prototype en UN seul fichier : index.html à la racine du dépôt.

Usage : python3 prototype/build.py

- src/app.js   : toute la logique (écrans, données de démo, lettres)
- src/style.css: tous les styles
- src/paper.css: les "vrais" courriers du scanner, écrits à l'échelle 1x.
  Ils sont multipliés par 3 ici puis réduits par transform: scale(1/3),
  parce que la WebView Android impose une taille de police minimum (~8px)
  qui faisait se chevaucher le texte des courriers miniatures.
- src/prompts.js: les consignes de l'IA (aussi copiées dans moteur/worker.js)
- src/icons.json: chemins SVG des icônes Lucide, injectés à la place de __ICONS__
- src/shell.html: la page autour du téléphone
"""
import json
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent / 'src'
ROOT = Path(__file__).resolve().parent.parent

icons = json.loads((SRC / 'icons.json').read_text())
prompts = (SRC / 'prompts.js').read_text()
js = (SRC / 'app.js').read_text().replace('__ICONS__', json.dumps(icons)).replace('/*PROMPTS*/', prompts)
# Traductions de l'interface (41 langues), injectées juste après les dictionnaires de app.js
js = js.replace('/*I18N*/', (SRC / 'i18n.js').read_text() if (SRC / 'i18n.js').exists() else '')

import base64
FONTS = ROOT / 'brand' / 'fonts'
fontcss = ''.join(
    "@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%s;font-display:swap}\n"
    % (fam, base64.b64encode((FONTS / f).read_bytes()).decode(), w)
    for fam, f, w in [('Bricolage Grotesque', 'bricolage-grotesque-latin-wght-normal.woff2', '200 800'),
                      ('Onest', 'onest-latin-wght-normal.woff2', '100 900')] if (FONTS / f).exists())
css = fontcss + (SRC / 'style.css').read_text()
pc = (SRC / 'paper.css').read_text()
pc = re.sub(r'(-?\d*\.?\d+)px', lambda m: ('%g' % round(float(m.group(1)) * 3, 2)) + 'px', pc)
# Retouches design par zone d'écran (un fichier par zone, chargé après style.css)
for f in sorted((SRC / 'ui').glob('*.css')) if (SRC / 'ui').is_dir() else []:
    css += '\n/* ' + f.name + ' */\n' + f.read_text()
css += ('\n' + pc + '\n.hx-paper>.pa{transform:scale(.33333);transform-origin:0 0}\n'
        '.pa-box{width:690px!important;height:888px!important}\n')

shell = (SRC / 'shell.html').read_text()
out = ROOT / 'index.html'
out.write_text(shell.replace('/*CSS*/', css).replace('/*JS*/', js))
print(f'OK -> {out} ({out.stat().st_size // 1024} Ko)')

# Le moteur du site public reçoit exactement les mêmes consignes que l'appli.
w = ROOT / 'moteur' / 'worker.js'
w.write_text((ROOT / 'moteur' / 'worker.src.js').read_text().replace('/*PROMPTS*/', prompts))
print(f'OK -> {w}')
