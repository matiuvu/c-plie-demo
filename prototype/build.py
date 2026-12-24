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
OBJ = (SRC / 'objets.json').read_text(); OBJV = json.loads(OBJ)  # objets 3D : assets/objets.webp (brand/objets)
js = (SRC / 'app.js').read_text().replace('__ICONS__', json.dumps(icons)).replace('__CI__', (SRC / 'ci.json').read_text()).replace('__IL__', (SRC / 'il.json').read_text()).replace('__PH__', (SRC / 'ph.json').read_text()).replace('__OBJ__', OBJ).replace('/*PROMPTS*/', prompts)
# Traductions de l'interface (41 langues), injectées juste après les dictionnaires de app.js
GID = (SRC / 'google-id.txt').read_text().strip()  # identifiant public Google (connexion), pas un secret
js = js.replace('__GID__', GID)
js = js.replace('/*I18N*/', (SRC / 'i18n.js').read_text() if (SRC / 'i18n.js').exists() else '')

import base64
FONTS = ROOT / 'brand' / 'fonts'
WEB = FONTS / 'web'  # polices allégées pour le web (générées une fois, gardées dans le dépôt)


def webfont(f, wght):
    """Police variable réduite aux graisses utilisées (wght), sans hinting. Repli : la police d'origine."""
    out = WEB / f
    if not out.exists():
        try:
            import io
            from fontTools.ttLib import TTFont
            from fontTools.varLib import instancer
            t = instancer.instantiateVariableFont(TTFont(FONTS / f), {'wght': wght})
            for tag in ('prep', 'fpgm', 'cvt ', 'hdmx', 'VDMX', 'LTSH'):
                if tag in t:
                    del t[tag]
            t.flavor = 'woff2'
            b = io.BytesIO(); t.save(b)
            WEB.mkdir(exist_ok=True); out.write_bytes(b.getvalue())
        except Exception as e:  # fontTools absent : on garde la police complète
            print('  (police non réduite :', f, e, ')')
            return (FONTS / f).read_bytes()
    return out.read_bytes()


# Graisses réellement utilisées dans le CSS : 400 à 800 (titres), 400 à 900 (texte)
fontcss = ''.join(
    "@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:%s;font-display:swap}\n"
    % (fam, base64.b64encode(webfont(f, w)).decode(), '%d %d' % w)
    for fam, f, w in [('Bricolage Grotesque', 'bricolage-grotesque-latin-wght-normal.woff2', (400, 800)),
                      ('Onest', 'onest-latin-wght-normal.woff2', (400, 900))] if (FONTS / f).exists())
# Chiffres en Onest (6 et 9 plus nets) partout : même nom de police, seulement pour les chiffres et le signe €
NUM = WEB / 'onest-chiffres.woff2'
if NUM.exists():
    fontcss += ''.join("@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:400 800;font-display:swap;unicode-range:U+0030-0039,U+20AC,U+0025}\n"
                       % (fam, base64.b64encode(NUM.read_bytes()).decode()) for fam in ('Bricolage Grotesque',))
css = fontcss + (SRC / 'style.css').read_text()
css += '\n.o3{background-image:url(assets/objets.webp?v=%s);background-size:%d%% %d%%}\n' % (OBJV['v'], OBJV['c'] * 100, OBJV['l'] * 100)
pc = (SRC / 'paper.css').read_text()
pc = re.sub(r'(-?\d*\.?\d+)px', lambda m: ('%g' % round(float(m.group(1)) * 3, 2)) + 'px', pc)
# Retouches design par zone d'écran (un fichier par zone, chargé après style.css)
for f in sorted((SRC / 'ui').glob('*.css')) if (SRC / 'ui').is_dir() else []:
    css += '\n/* ' + f.name + ' */\n' + f.read_text()
css += ('\n' + pc + '\n.hx-paper>.pa{transform:scale(.33333);transform-origin:0 0}\n'
        '.pa-box{width:690px!important;height:888px!important}\n')


# ---------- Allègement du CSS (même rendu) ----------
# 1) on retire les règles dont un sélecteur vise une classe qui n'existe nulle part dans le code
# 2) on retire les @keyframes jamais utilisés
# 3) on enlève commentaires et espaces inutiles (le texte des chaînes "..." reste intact)
USED = set(re.findall(r'[\w-]+', js + (SRC / 'shell.html').read_text() + Path(__file__).read_text()))
DYN = re.compile(r'^(hit|p|r|s|f|l|c|xr-)\d+$')  # classes fabriquées par le code (ex. 'hit' + k)


def _strip(c):  # commentaires hors chaînes
    out, i, n = [], 0, len(c)
    while i < n:
        ch = c[i]
        if ch in '"\'':
            j = i + 1
            while j < n and c[j] != ch:
                j += 2 if c[j] == '\\' else 1
            out.append(c[i:j + 1]); i = j + 1
        elif c.startswith('/*', i):
            j = c.find('*/', i + 2); i = n if j < 0 else j + 2
        else:
            out.append(ch); i += 1
    return ''.join(out)


def _blocks(c):  # découpe le niveau courant : [(prélude, corps ou None)]
    out, i, n, start = [], 0, len(c), 0
    while i < n:
        ch = c[i]
        if ch in '"\'':
            j = i + 1
            while j < n and c[j] != ch:
                j += 2 if c[j] == '\\' else 1
            i = j + 1; continue
        if ch == ';':
            out.append((c[start:i].strip(), None)); i += 1; start = i; continue
        if ch == '{':
            d, j = 1, i + 1
            while j < n and d:
                if c[j] in '"\'':
                    q = c[j]; j += 1
                    while j < n and c[j] != q:
                        j += 2 if c[j] == '\\' else 1
                elif c[j] == '{': d += 1
                elif c[j] == '}': d -= 1
                j += 1
            out.append((c[start:i].strip(), c[i + 1:j - 1])); i = j; start = i; continue
        i += 1
    if c[start:].strip():
        out.append((c[start:].strip(), None))
    return out


def _split(sel):  # virgules de premier niveau
    parts, d, cur = [], 0, ''
    for ch in sel:
        if ch in '([': d += 1
        elif ch in ')]': d -= 1
        if ch == ',' and not d:
            parts.append(cur); cur = ''
        else:
            cur += ch
    return parts + [cur]


def _dead(sel):  # une classe inconnue hors de :not()/:is()/[…] => le sélecteur ne peut rien viser
    flat, d = '', 0
    for ch in sel:
        if ch in '([': d += 1
        elif ch in ')]': d -= 1
        elif not d: flat += ch
    return any(c not in USED and not DYN.match(c) for c in re.findall(r'\.(-?[_a-zA-Z][\w-]*)', flat))


def _purge(c):
    out = []
    for pre, body in _blocks(c):
        if body is None:
            out.append(pre + ';')
        elif pre.startswith('@'):
            if re.match(r'@(media|supports|container|layer)\b', pre):
                inner = _purge(body)
                if inner.strip(): out.append(pre + '{' + inner + '}')
            else:
                out.append(pre + '{' + body + '}')
        else:
            keep = [s for s in _split(pre) if not _dead(s)]
            if keep: out.append(','.join(s.strip() for s in keep) + '{' + body + '}')
    return ''.join(out)


def _min(c):  # espaces inutiles, hors chaînes
    parts = re.split(r'("(?:[^"\\]|\\.)*"|\'(?:[^\'\\]|\\.)*\')', c)
    for k in range(0, len(parts), 2):
        t = re.sub(r'\s+', ' ', parts[k])
        t = re.sub(r'\s*([{};,>])\s*', r'\1', t)
        parts[k] = t.replace(';}', '}')
    return ''.join(parts)


def _kf(c):  # @keyframes jamais référencés (CSS ou JS)
    names = re.findall(r'@(?:-webkit-)?keyframes\s+([\w-]+)', c)
    rest = re.sub(r'@(?:-webkit-)?keyframes\s+[\w-]+', '', c)
    for nm in names:
        if not re.search(r'\b' + re.escape(nm) + r'\b', rest) and nm not in USED_JS:
            c = re.sub(r'@(?:-webkit-)?keyframes\s+' + re.escape(nm) + r'\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', c)
    return c


USED_JS = set(re.findall(r'[\w-]+', js))
_n0 = len(css)
css = _min(_strip(css)) if __import__("os").environ.get("NOPURGE") else _min(_kf(_purge(_strip(css))))
print(f'CSS : {_n0 // 1024} Ko -> {len(css) // 1024} Ko')
shell = (SRC / 'shell.html').read_text().replace('__OBJV__', OBJV['v'])
out = ROOT / 'index.html'
out.write_text(shell.replace('/*CSS*/', css).replace('/*JS*/', js))
print(f'OK -> {out} ({out.stat().st_size // 1024} Ko)')

# Le moteur du site public reçoit exactement les mêmes consignes que l'appli.
w = ROOT / 'moteur' / 'worker.js'
w.write_text((ROOT / 'moteur' / 'worker.src.js').read_text().replace('/*PROMPTS*/', prompts))
print(f'OK -> {w}')

# Tableau de bord du fondateur (/tableau) : page à part, sans donnée ni clé dedans.
jk = base64.b64encode(webfont('plus-jakarta-sans-latin-wght-normal.woff2', (400, 800))).decode()
t = ROOT / 'tableau.html'
t.write_text((SRC / 'tableau.html').read_text().replace('__GID__', GID).replace('/*FONTS*/', "@font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:400 800;font-display:swap}" % jk))
print(f'OK -> {t}')

# Pages légales
ff = "@font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:400 800;font-display:swap}" % jk
for nom, titre in (('confidentialite', 'Confidentialité'), ('conditions', 'Conditions')):
    (ROOT / f'{nom}.html').write_text((SRC / 'legal.html').read_text().replace('/*TITRE*/', titre).replace('/*FONTS*/', ff).replace('/*CORPS*/', (SRC / f'{nom}.html').read_text()))
