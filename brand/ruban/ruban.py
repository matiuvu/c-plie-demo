"""Logo « Le Ruban » : un C fait d'une bande de papier pliée une fois (le pli = C-Plié).
Génère svg/icone.svg, svg/symbole.svg et les PNG d'icônes d'appli."""
import math
from pathlib import Path
HERE = Path(__file__).resolve().parent

CX, CY, R, r = 50, 50, 29, 15.5     # centre, rayon ext., rayon int.
A_END1, A_END2 = 42, 318            # extrémités (degrés, sens horaire écran, 0 = droite)
CREASE_O, CREASE_I = 158, 192       # pli en biais : point extérieur / intérieur

def P(a, rad):
    t = math.radians(a); return f'{CX + rad * math.cos(t):.2f} {CY + rad * math.sin(t):.2f}'

def seg(a_out0, a_out1, a_in1, a_in0):
    """bande : arc ext. a_out0→a_out1 (horaire), puis int. a_in1→a_in0 (anti-horaire)."""
    lo = 1 if (a_out1 - a_out0) % 360 > 180 else 0
    li = 1 if (a_in1 - a_in0) % 360 > 180 else 0
    return (f'M{P(a_out0, R)} A{R} {R} 0 {lo} 1 {P(a_out1, R)} L{P(a_in1, r)} '
            f'A{r} {r} 0 {li} 0 {P(a_in0, r)} Z')

BOTTOM = seg(A_END1 + 4, CREASE_O, CREASE_I, A_END1)     # partie basse (dos du papier)
TOP = seg(CREASE_O, A_END2, A_END2 - 4, CREASE_I)        # partie haute (devant)

DEFS = '''
<linearGradient id="top" x1="0.15" y1="0" x2="0.85" y2="0.75"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#D8CCFF"/></linearGradient>
<linearGradient id="bot" x1="0" y1="0.4" x2="0.9" y2="1"><stop offset="0" stop-color="#5B2EF0"/><stop offset="1" stop-color="#9C7BFF"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#140A45" stop-opacity=".55"/><stop offset=".45" stop-color="#140A45" stop-opacity="0"/></linearGradient>
<radialGradient id="bg" cx="30%" cy="18%" r="95%"><stop offset="0" stop-color="#2E1F7A"/><stop offset=".55" stop-color="#130C3A"/><stop offset="1" stop-color="#07051A"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#7B5CFF" stop-opacity=".55"/><stop offset="1" stop-color="#7B5CFF" stop-opacity="0"/></radialGradient>
<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2.2" stdDeviation="2.2" flood-color="#05021A" flood-opacity=".6"/></filter>'''

def mark(pfx=''):
    d = DEFS.replace('id="', f'id="{pfx}')
    u = lambda k: f'url(#{pfx}{k})'
    crease = f'M{P(CREASE_O, R)} L{P(CREASE_I, r)}'
    body = (f'<g transform="translate(2.5 0)"><g filter="{u("ds")}"><path d="{BOTTOM}" fill="{u("bot")}"/>'
            f'<path d="{BOTTOM}" fill="{u("sh")}"/>'
            f'<path d="{TOP}" fill="{u("top")}"/>'
            f'<path d="{crease}" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".9"/></g>'
            f'<circle cx="77.5" cy="74" r="4.4" fill="#3EF0B0"/><circle cx="76.4" cy="72.8" r="1.5" fill="#fff" opacity=".55"/></g>')
    return d, body

def icon(pfx='', rx=23):
    d, body = mark(pfx); u = lambda k: f'url(#{pfx}{k})'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>{d}</defs>'
            f'<rect width="100" height="100" rx="{rx}" fill="{u("bg")}"/>'
            f'<circle cx="50" cy="50" r="40" fill="{u("glow")}"/>'
            f'<rect width="100" height="100" rx="{rx}" fill="{u("rim")}"/>'
            f'<rect x=".5" y=".5" width="99" height="99" rx="{rx - .5}" fill="none" stroke="#fff" stroke-opacity=".09"/>'
            f'{body}</svg>')

def symbol(pfx=''):
    d, body = mark(pfx)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="16 14 72 72"><defs>{d}</defs>{body}</svg>'

if __name__ == '__main__':
    (HERE / 'svg').mkdir(exist_ok=True)
    (HERE / 'svg' / 'icone.svg').write_text(icon())
    (HERE / 'svg' / 'icone-carree.svg').write_text(icon(rx=0))
    (HERE / 'svg' / 'symbole.svg').write_text(symbol())
    print('svg ok')
