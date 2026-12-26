"""Assemble l'appli C-Plié.

Usage : python3 prototype/build.py

Entrées (prototype/src) :
- js/*.js      : le code de l'appli, assemblé dans l'ordre des noms en UN seul script classique (pas de framework)
- css/*.css    : les styles, dans l'ordre des noms
- commun.js    : deux fonctions partagées avec le moteur (moteur/worker.src.js)
- prompts.js   : les consignes de l'IA (moteur seulement)
- i18n.js      : les 41 langues, dans un fichier à part, chargé seulement si besoin
- icons.json   : icônes Lucide ; seules celles qui servent sont gardées
- shell.html   : la page ; sw.js : ouverture instantanée et hors ligne
- arrivee.js   : (à côté de ce fichier) écrit d'avance la page de bienvenue dans index.html, avec ses styles

Sorties (ne jamais les modifier à la main) :
- index.html, sw.js
- assets/app.<empreinte>.css / .js et assets/langues.<empreinte>.js : l'empreinte change avec le contenu, donc le
  téléphone garde ces fichiers pour toujours et ne retélécharge que ce qui a changé
- moteur/worker.js, tableau.html, confidentialite.html, conditions.html, maj.html (lien de secours),
  verif.html et garder.html (liens courts vers les deux outils gratuits)
"""
import base64
import hashlib
import json
import os
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'prototype' / 'src'
ASSETS = ROOT / 'assets'
FONTS = ROOT / 'brand' / 'fonts'
WEB = FONTS / 'web'  # polices allégées (tableau de bord et pages légales)
ESBUILD = 'esbuild@0.25.0'
lire = lambda *p: SRC.joinpath(*p).read_text()
h8 = lambda b: hashlib.sha256(b if isinstance(b, bytes) else b.encode()).hexdigest()[:8]


def empreinte(*motifs):
    """Empreinte d'un groupe d'images : elle change dès qu'une image change."""
    return h8(b''.join(f.name.encode() + f.read_bytes() for m in motifs for f in sorted(ROOT.glob(m))))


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


# ---------- Allègement du CSS (même rendu) : règles et animations qui ne servent nulle part ----------
DYN = re.compile(r'^(hit|p|r|s|f|l|c|xr-)\d+$')  # classes fabriquées par le code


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


def serre(code, sorte):
    """Réduit le code avec esbuild (téléchargé par npx). Absent ou hors ligne : le code reste tel quel, l'appli marche pareil."""
    for cmd in ([os.environ['ESBUILD']] if os.environ.get('ESBUILD') else ['npx', '--yes', ESBUILD],):
        try:
            r = subprocess.run(cmd + ['--minify', '--charset=utf8', '--legal-comments=none', '--target=chrome100,safari15.4', f'--loader={sorte}', '--log-level=error'], input=code, capture_output=True, text=True, timeout=120)
            if r.returncode == 0 and len(r.stdout) > len(code) * .3:
                return r.stdout.strip()
            print('  (esbuild :', r.stderr.strip()[:400], ')')
        except Exception as e:
            print('  (code non réduit :', str(e)[:120], ')')
    return code


def page_arrivee(icones):
    """La page de bienvenue écrite d'avance (arrivee.js). Sans Node : rien, l'appli l'écrit elle-même en arrivant."""
    try:
        r = subprocess.run(['node', str(ROOT / 'prototype' / 'arrivee.js')], input=icones, capture_output=True, text=True, timeout=60)
        if r.returncode == 0:
            return r.stdout
        print('  (page de bienvenue :', r.stderr.strip()[-300:], ')')
    except Exception as e:
        print('  (page de bienvenue non écrite :', str(e)[:120], ')')
    return ''


# ---------- Le code ----------
GID = lire('google-id.txt').strip()  # identifiant public Google (connexion), pas un secret
LOGOF = 'data:font/woff2;base64,' + base64.b64encode((FONTS / 'logo.woff2').read_bytes()).decode()  # les lettres du logo (brand/scripts/police-logo.py)
OBJV, DEMOV, ARRV, METV = empreinte('assets/o/*.webp', 'assets/o/g/*.webp'), empreinte('demo/*.webp', 'demo/*.json'), empreinte('assets/lettre.webp'), empreinte('assets/metal.webp')
js = '\n'.join(f.read_text() for f in sorted((SRC / 'js').glob('*.js')))
js = js.replace('/*COMMUN*/', lire('commun.js'))
icons = {k: v for k, v in json.loads(lire('icons.json')).items() if re.search(r"['\"`]" + re.escape(k) + r"['\"`]", js)}
langues = serre(lire('i18n.js'), 'js')
LANGUES = f'assets/langues.{h8(langues)}.js'
for k, v in {'__ICONS__': json.dumps(icons, ensure_ascii=False, separators=(',', ':')), '__OBJV__': OBJV, '__DEMOV__': DEMOV, '__ARRV__': ARRV, '__GID__': GID, '__GEO__': json.dumps(json.loads((SRC / 'exemples.json').read_text()), separators=(',', ':')), '__LANGUES__': LANGUES}.items():
    js = js.replace(k, v)
assert not re.search(r'__[A-Z]{3,}__', js), 'repère oublié : ' + str(re.findall(r'__[A-Z]{3,}__', js)[:3])
shell = lire('shell.html')
USED = set(re.findall(r'[\w-]+', js + shell + lire('i18n.js')))
USED_JS = set(re.findall(r'[\w-]+', js))
ARRIVEE = page_arrivee(json.dumps(icons, ensure_ascii=False))
css0 = '\n'.join(f.read_text() for f in sorted((SRC / 'css').glob('*.css'))).replace('__METV__', METV).replace('__LOGOF__', LOGOF)
css = serre(_min(_strip(css0)) if os.environ.get('NOPURGE') else _min(_kf(_purge(_strip(css0)))), 'css')
app = serre(js, 'js')
# Les styles de la page de bienvenue seulement, écrits dans la page : elle s'affiche sans attendre les autres
tout, tout_js = USED, USED_JS
USED, USED_JS = {c for m in re.findall(r'class="([^"]*)"', ARRIVEE + shell) for c in m.split()} | {'dark', 'big', 'on', 'tot', 'direct', 's-open', 's-scan', 's-clear', 's-first', 's-fold'}, set()
crit = '\n'.join((SRC / 'css' / f).read_text() for f in ('00-base.css', '10-elements.css', '40-bienvenue.css', '42-mode.css'))
crit = re.sub(r'@font-face\{font-family:(?:Caveat|Syne|Figtree;src:url\(fonts/figtree-ext)[^}]*\}', '', _strip(crit))
crit = serre(_min(_kf(_purge(crit))), 'css').replace('url(fonts/', 'url(assets/fonts/').replace('__LOGOF__', LOGOF) if ARRIVEE else 'body{margin:0}'
USED, USED_JS = tout, tout_js
assert 'url(' not in re.sub(r'url\("?(?:assets/|data:)', '', crit), 'adresse à corriger dans les styles de la bienvenue'
CSS, JS = f'assets/app.{h8(css)}.css', f'assets/app.{h8(app)}.js'

# Les fichiers de la version en ligne (origin/main) restent servis : quelqu'un peut encore avoir l'ancienne page ouverte
git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True).stdout
EMPREINTE = r'assets/(?:app|langues)\.[0-9a-f]{8}\.(?:css|js)'
garde = {CSS, JS, LANGUES}
try:
    reste = set(re.findall(EMPREINTE, (git('show', 'origin/main:index.html') + git('show', 'origin/main:sw.js')).decode())) - garde
    while reste:  # l'ancien code cite lui-même son fichier de langues
        f = reste.pop(); contenu = git('show', 'origin/main:' + f)
        if contenu:
            garde.add(f); (ROOT / f).write_bytes(contenu); reste |= set(re.findall(EMPREINTE, contenu.decode())) - garde
except OSError:
    pass
for f in list(ASSETS.glob('app.*.css')) + list(ASSETS.glob('app.*.js')) + list(ASSETS.glob('langues.*.js')):
    if f'assets/{f.name}' not in garde:
        f.unlink()
for nom, texte in ((CSS, css), (JS, app), (LANGUES, langues)):
    (ROOT / nom).write_text(texte)

page = shell
for k, v in {'__CSS__': CSS, '__JS__': JS, '__CRIT__': crit, '__ARRIVEE__': ARRIVEE}.items():
    page = page.replace(k, v)
page = re.sub(r'<!--.*?-->\n?', '', page, flags=re.S)
(ROOT / 'index.html').write_text(page)

# ---------- Ouverture instantanée et hors ligne ----------
coeur = ['./', CSS, JS, 'manifest.webmanifest', 'assets/fonts/figtree.woff2', 'assets/fonts/titre.woff2', 'assets/fonts/affiche.woff2', 'assets/fonts/frappe.woff2', 'assets/syne-800.woff2', 'assets/favicon.svg']
images = [f'assets/o/{f.name}?v={OBJV}' for f in sorted((ASSETS / 'o').glob('*.webp'))] + [f'demo/{f.name}?v={DEMOV}' for f in sorted((ROOT / 'demo').glob('carte-*.webp'))] + [f'assets/metal.webp?v={METV}']
sw = lire('sw.js').replace('__COEUR__', json.dumps(coeur)).replace('__IMAGES__', json.dumps(images)).replace('__IMGV__', h8(OBJV + DEMOV + METV))
sw = sw.replace('__VERSION__', h8(page + sw))
(ROOT / 'sw.js').write_text(sw)
print(f'Appli : page {len(page) / 1024:.1f} Ko, code {len(app) // 1024} Ko, styles {len(css0) // 1024} -> {len(css) // 1024} Ko, langues {len(langues) // 1024} Ko (à part), {len(icons)} icônes')

# ---------- Le moteur (worker Cloudflare) : consignes de l'IA + fonctions communes ----------
w = ROOT / 'moteur' / 'worker.js'
w.write_text((ROOT / 'moteur' / 'worker.src.js').read_text().replace('/*PROMPTS*/', lire('commun.js') + '\n' + lire('prompts.js')))

# ---------- Tableau de bord du fondateur et pages légales ----------
jk = base64.b64encode(webfont('plus-jakarta-sans-latin-wght-normal.woff2', (400, 800))).decode()
police = "@font-face{font-family:'Plus Jakarta Sans';src:url(data:font/woff2;base64,%s) format('woff2');font-weight:400 800;font-display:swap}" % jk
(ROOT / 'tableau.html').write_text(lire('tableau.html').replace('__GID__', GID).replace('/*FONTS*/', police))
for nom, titre in (('confidentialite', 'Confidentialité'), ('conditions', 'Conditions')):
    (ROOT / f'{nom}.html').write_text(lire('legal.html').replace('/*TITRE*/', titre).replace('/*FONTS*/', police).replace('/*CORPS*/', lire(f'{nom}.html')))
(ROOT / 'maj.html').write_text(lire('maj.html'))  # lien de secours : repart de la version en ligne
for nom in ('verif', 'garder'): (ROOT / f'{nom}.html').write_text(lire(f'{nom}.html'))  # liens courts vers les outils gratuits : « Vérifier un message », « Garder ou jeter ? »
print('OK :', CSS, JS)
