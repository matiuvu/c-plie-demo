import math, os

from pathlib import Path
OUT = str(Path(__file__).resolve().parent.parent / 'svg')
os.makedirs(OUT, exist_ok=True)


def f(v):
    return ('%.2f' % v).rstrip('0').rstrip('.')


def squircle(cx=50, cy=50, r=50, n=5, steps=240):
    pts = []
    for i in range(steps):
        t = 2 * math.pi * i / steps
        c, s = math.cos(t), math.sin(t)
        x = cx + r * math.copysign(abs(c) ** (2 / n), c)
        y = cy + r * math.copysign(abs(s) ** (2 / n), s)
        pts.append((x, y))
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts) + ' Z'


def poly(pts):
    return 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in pts) + ' Z'


def sub(a, b): return (a[0] - b[0], a[1] - b[1])
def add(a, b): return (a[0] + b[0], a[1] + b[1])
def mul(a, k): return (a[0] * k, a[1] * k)


def norm(v):
    l = math.hypot(*v)
    return (v[0] / l, v[1] / l)


def inter(p, d, q, e):
    # p + t d = q + s e
    den = d[0] * e[1] - d[1] * e[0]
    t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den
    return add(p, mul(d, t))


SQ = squircle()
SQ_IN = squircle(50, 50, 49.4)

TILE_DEFS = '''
<linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#9A7DFF"/><stop offset=".45" stop-color="#5E3BF0"/><stop offset="1" stop-color="#2A1290"/>
</linearGradient>
<radialGradient id="thl" cx="28" cy="10" r="70" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset=".55" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
</radialGradient>
<radialGradient id="tsh" cx="70" cy="112" r="60" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#12053F" stop-opacity=".55"/><stop offset="1" stop-color="#12053F" stop-opacity="0"/>
</radialGradient>
<linearGradient id="rim" x1="0" y1="0" x2=".6" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/>
</linearGradient>
<clipPath id="clip"><path d="''' + SQ + '''"/></clipPath>
'''


def tile(fill='url(#tg)', hl=True):
    s = f'<path d="{SQ}" fill="{fill}"/>'
    if hl:
        s += f'<path d="{SQ}" fill="url(#thl)"/><path d="{SQ}" fill="url(#tsh)"/>'
    return s


RIM = f'<path d="{SQ_IN}" fill="none" stroke="url(#rim)" stroke-width=".7"/>'


def svg(body, defs):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1024" height="1024"><defs>{TILE_DEFS}{defs}</defs>{body}</svg>'


# ---------------------------------------------------------------- 1. Le Pli
def le_pli():
    A, B, C = (21, 50.5), (40, 69), (80, 27.5)
    h = 8
    d1, d2 = norm(sub(B, A)), norm(sub(C, B))
    n1, n2 = (-d1[1], d1[0]), (-d2[1], d2[0])
    Mp = inter(add(A, mul(n1, h)), d1, add(B, mul(n2, h)), d2)
    Mm = inter(add(A, mul(n1, -h)), d1, add(B, mul(n2, -h)), d2)
    a1, a2 = add(A, mul(n1, h)), add(A, mul(n1, -h))
    c1, c2 = add(C, mul(n2, h)), add(C, mul(n2, -h))
    short = [a1, Mp, Mm, a2]
    long_ = [Mp, c1, c2, Mm]
    up = Mm if Mm[1] < Mp[1] else Mp
    lo = Mp if up is Mm else Mm
    cu, cl = (c2, c1) if up is Mm else (c1, c2)
    defs = f"""
<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.8"/></filter>
<filter id="sh2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.3"/></filter>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
<linearGradient id="sa" gradientUnits="userSpaceOnUse" x1="{f(A[0])}" y1="{f(A[1])}" x2="{f(B[0])}" y2="{f(B[1])}">
  <stop offset="0" stop-color="#D8CEFF"/><stop offset=".7" stop-color="#A893FF"/><stop offset="1" stop-color="#8C73FA"/></linearGradient>
<linearGradient id="la" gradientUnits="userSpaceOnUse" x1="{f(up[0])}" y1="{f(up[1])}" x2="{f(lo[0])}" y2="{f(lo[1])}">
  <stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#F7F4FF"/><stop offset="1" stop-color="#DCD3FF"/></linearGradient>
<linearGradient id="lalong" gradientUnits="userSpaceOnUse" x1="{f(B[0])}" y1="{f(B[1])}" x2="{f(C[0])}" y2="{f(C[1])}">
  <stop offset="0" stop-color="#B9A8FF" stop-opacity=".45"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="sheet" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset="1" stop-color="#fff" stop-opacity=".10"/></linearGradient>
<clipPath id="shortclip"><path d="{poly(short)}"/></clipPath>
"""
    sheet = """
<g transform="rotate(-10 44 44)">
  <path d="M26 15 H57 L68 26 V71 Q68 74 65 74 H26 Q23 74 23 71 V18 Q23 15 26 15 Z" fill="url(#sheet)" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>
  <path d="M57 15 V23 Q57 26 60 26 H68 Z" fill="#fff" fill-opacity=".5"/>
  <rect x="29" y="24" width="18" height="2.4" rx="1.2" fill="#fff" fill-opacity=".45"/>
  <rect x="29" y="30.5" width="27" height="2.4" rx="1.2" fill="#fff" fill-opacity=".28"/>
  <rect x="29" y="37" width="22" height="2.4" rx="1.2" fill="#fff" fill-opacity=".2"/>
</g>"""
    body = f"""
{tile()}
<g clip-path="url(#clip)">
  <circle cx="54" cy="56" r="26" fill="#C3ACFF" opacity=".35" filter="url(#glow)"/>
  {sheet}
  <g transform="translate(2 4.2)" opacity=".6" filter="url(#sh)"><path d="{poly(short)}" fill="#150660"/><path d="{poly(long_)}" fill="#150660"/></g>
  <path d="{poly(short)}" fill="url(#sa)"/>
  <g clip-path="url(#shortclip)"><path d="{poly(long_)}" transform="translate(-1.6 1.6)" fill="#2B1590" opacity=".5" filter="url(#sh2)"/></g>
  <path d="{poly(long_)}" fill="url(#la)"/>
  <path d="{poly(long_)}" fill="url(#lalong)"/>
  <path d="M{f(up[0])} {f(up[1])} L{f(cu[0])} {f(cu[1])}" stroke="#fff" stroke-width=".7" stroke-linecap="round"/>
  <path d="M{f(a2[0])} {f(a2[1])} L{f(Mm[0])} {f(Mm[1])}" stroke="#fff" stroke-opacity=".55" stroke-width=".5"/>
  <path d="M{f(Mp[0])} {f(Mp[1])} L{f(Mm[0])} {f(Mm[1])}" stroke="#7A60F0" stroke-opacity=".45" stroke-width=".4"/>
  <g transform="translate(82 18)"><path d="M0 -5.2 C.5 -1 1 -.5 5.2 0 C1 .5 .5 1 0 5.2 C-.5 1 -1 .5 -5.2 0 C-1 -.5 -.5 -1 0 -5.2Z" fill="#fff"/></g>
  <g transform="translate(74.5 11) scale(.45)" opacity=".75"><path d="M0 -5.2 C.5 -1 1 -.5 5.2 0 C1 .5 .5 1 0 5.2 C-.5 1 -1 .5 -5.2 0 C-1 -.5 -.5 -1 0 -5.2Z" fill="#fff"/></g>
</g>
{RIM}"""
    return svg(body, defs)


# ---------------------------------------------------------- 2. Verre liquide
def ring_path(cx, cy, ro, ri, a0, a1, large=1):
    # thick arc from a0 to a1 (degrees, screen angles, going the long way through the left), round caps
    def P(r, a):
        return (cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a)))
    rc = (ro - ri) / 2
    o0, o1, i0, i1 = P(ro, a0), P(ro, a1), P(ri, a0), P(ri, a1)
    return (f'M{f(o0[0])} {f(o0[1])} A{f(ro)} {f(ro)} 0 {large} 1 {f(o1[0])} {f(o1[1])} '
            f'A{f(rc)} {f(rc)} 0 0 1 {f(i1[0])} {f(i1[1])} '
            f'A{f(ri)} {f(ri)} 0 {large} 0 {f(i0[0])} {f(i0[1])} '
            f'A{f(rc)} {f(rc)} 0 0 1 {f(o0[0])} {f(o0[1])} Z')


def verre():
    cx, cy, ro, ri = 46, 51, 30, 16
    R = ring_path(cx, cy, ro, ri, 38, -38)
    defs = f'''
<linearGradient id="dk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1D1450"/><stop offset="1" stop-color="#07051A"/></linearGradient>
<filter id="b10" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="b4" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="b1" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation=".8"/></filter>
<filter id="boost"><feColorMatrix type="saturate" values="1.6"/><feComponentTransfer><feFuncR type="linear" slope="1.35" intercept=".08"/><feFuncG type="linear" slope="1.35" intercept=".08"/><feFuncB type="linear" slope="1.35" intercept=".1"/></feComponentTransfer></filter>
<clipPath id="ring"><path d="{R}"/></clipPath>
<linearGradient id="grim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".15"/><stop offset=".8" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
<linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset="1" stop-color="#fff" stop-opacity=".08"/></linearGradient>
<linearGradient id="mint" gradientUnits="userSpaceOnUse" x1="36" y1="60" x2="82" y2="22"><stop offset="0" stop-color="#9DFFE0"/><stop offset=".55" stop-color="#3DEBB0"/><stop offset="1" stop-color="#17C08A"/></linearGradient>
'''
    blobs = '''
  <circle cx="26" cy="26" r="24" fill="#7B4DFF"/>
  <circle cx="80" cy="78" r="26" fill="#18C99A" opacity=".85"/>
  <circle cx="82" cy="20" r="17" fill="#3B6BFF"/>
  <circle cx="20" cy="86" r="16" fill="#C04DFF" opacity=".7"/>'''
    chk = 'M35 52 L45 62 L79 24'
    body = f'''
<path d="{SQ}" fill="url(#dk)"/>
<g clip-path="url(#clip)">
  <g filter="url(#b10)">{blobs}</g>
  <g transform="translate(2 4)" filter="url(#b4)" opacity=".55"><path d="{R}" fill="#05030F"/></g>
  <g clip-path="url(#ring)"><g filter="url(#boost)"><g filter="url(#b10)" transform="translate(-4 -3) scale(1.04)">{blobs}</g></g></g>
  <path d="{R}" fill="url(#gfill)"/>
  <path d="{R}" fill="none" stroke="url(#grim)" stroke-width=".9"/>
  <path d="{ring_path(cx, cy, ro - 2.4, ro - 4, 188, 262, 0)}" fill="#fff" opacity=".55" filter="url(#b1)"/>
  <path d="{chk}" fill="none" stroke="#2EF0B0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity=".55" filter="url(#b4)"/>
  <path d="{chk}" fill="none" stroke="#04140F" stroke-opacity=".35" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" transform="translate(1 2.5)" filter="url(#b1)"/>
  <path d="{chk}" fill="none" stroke="url(#mint)" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M37.5 51.5 L45 59" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M47 57.5 L76.5 24.5" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>
</g>
<path d="{SQ_IN}" fill="none" stroke="url(#rim)" stroke-width=".7" opacity=".7"/>'''
    return svg(body, defs)


# ---------------------------------------------------------------- 3. Le Sceau
def sceau():
    cx, cy = 50, 50
    lines = []
    for k in range(18):
        ph = k * 2 * math.pi / 18
        pts = []
        for i in range(721):
            t = 2 * math.pi * i / 720
            r = 40 + 3.2 * math.sin(14 * t + ph) + 1.6 * math.sin(5 * t - ph * 2)
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
        lines.append(f'<path d="{poly(pts)}"/>')
    inner = []
    for k in range(12):
        ph = k * 2 * math.pi / 12
        pts = []
        for i in range(721):
            t = 2 * math.pi * i / 720
            r = 31.5 + 1.6 * math.sin(20 * t + ph)
            pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
        inner.append(f'<path d="{poly(pts)}"/>')
    # scalloped medallion edge
    med = []
    for i in range(721):
        t = 2 * math.pi * i / 720
        r = 27 + 1.1 * math.cos(32 * t)
        med.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    MED = poly(med)
    defs = f'''
<filter id="ms" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.4"/></filter>
<filter id="b06" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".6"/></filter>
<radialGradient id="pearl" cx="40" cy="36" r="34" gradientUnits="userSpaceOnUse">
  <stop offset="0" stop-color="#FFFFFF"/><stop offset=".55" stop-color="#EEE9FF"/><stop offset="1" stop-color="#BCAEFF"/></radialGradient>
<linearGradient id="bev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6E55E8" stop-opacity=".7"/></linearGradient>
<linearGradient id="vchk" gradientUnits="userSpaceOnUse" x1="38" y1="40" x2="62" y2="62"><stop offset="0" stop-color="#7A5BFF"/><stop offset="1" stop-color="#3A1BC2"/></linearGradient>
<path id="txt" d="M50 28.4 A21.6 21.6 0 1 1 49.99 28.4"/>
'''
    body = f'''
{tile()}
<g clip-path="url(#clip)">
  <g fill="none" stroke="#D6CCFF" stroke-opacity=".22" stroke-width=".22">{''.join(lines)}</g>
  <g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".18">{''.join(inner)}</g>
  <path d="{MED}" fill="#14055C" opacity=".6" transform="translate(1.2 3.2)" filter="url(#ms)"/>
  <path d="{MED}" fill="url(#pearl)"/>
  <path d="{MED}" fill="none" stroke="url(#bev)" stroke-width=".8"/>
  <circle cx="50" cy="50" r="23.6" fill="none" stroke="#5B3BE8" stroke-opacity=".35" stroke-width=".35"/>
  <circle cx="50" cy="50" r="19.2" fill="none" stroke="#5B3BE8" stroke-opacity=".35" stroke-width=".35"/>
  <text font-family="Inter, sans-serif" font-size="2.6" font-weight="700" letter-spacing=".62" fill="#5B3BE8" fill-opacity=".75"><textPath href="#txt">C'EST PLIÉ · DOSSIER RÉGLÉ · C'EST PLIÉ · DOSSIER RÉGLÉ ·</textPath></text>
  <circle cx="50" cy="50" r="17.6" fill="#F7F4FF"/>
  <circle cx="50" cy="50" r="17.6" fill="none" stroke="#C9BDFF" stroke-width=".5"/>
  <path d="M41.5 50.5 L47.5 56.5 L59.5 43" fill="none" stroke="#fff" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 .7)"/>
  <path d="M41.5 50.5 L47.5 56.5 L59.5 43" fill="none" stroke="#2A1290" stroke-opacity=".35" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round" transform="translate(.3 -.5)" filter="url(#b06)"/>
  <path d="M41.5 50.5 L47.5 56.5 L59.5 43" fill="none" stroke="url(#vchk)" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
</g>
{RIM}'''
    return svg(body, defs)


# ----------------------------------------------------------------- 4. L'Envol
def envol():
    defs = '''
<filter id="ps" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="tglow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.2"/></filter>
<linearGradient id="trail" gradientUnits="userSpaceOnUse" x1="66" y1="74" x2="58" y2="26">
  <stop offset="0" stop-color="#fff" stop-opacity=".05"/><stop offset=".55" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity=".95"/></linearGradient>
<linearGradient id="w1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E7E1FF"/></linearGradient>
<linearGradient id="w2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFC4FF"/><stop offset="1" stop-color="#9E88FF"/></linearGradient>
<linearGradient id="mint2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9DFFE0"/><stop offset="1" stop-color="#2EE5A6"/></linearGradient>
'''
    # C trail: arc from bottom-right around the left to plane at top right
    trail = 'M70 72 C58 82 32 80 24 62 C17 46 27 27 50 31'
    body = f'''
{tile()}
<g clip-path="url(#clip)">
  <path d="{trail}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="7" stroke-linecap="round" filter="url(#tglow)"/>
  <path d="{trail}" fill="none" stroke="url(#trail)" stroke-width="3" stroke-linecap="round" stroke-dasharray="0.1 5.4"/>
  <path d="{trail}" fill="none" stroke="url(#trail)" stroke-width="1.4" stroke-linecap="round"/>
  <g transform="translate(2 5)" opacity=".5" filter="url(#ps)"><path d="M46 30 L84 14 L62 50 Z" fill="#160866"/></g>
  <path d="M46 30 L84 14 L57 35 Z" fill="url(#w1)"/>
  <path d="M57 35 L84 14 L62 50 Z" fill="url(#w2)"/>
  <path d="M57 35 L62 50 L56.5 42.5 Z" fill="#7559F0"/>
  <path d="M46 30 L84 14" stroke="#fff" stroke-width=".6" stroke-linecap="round"/>
  <path d="M57 35 L84 14" stroke="#8D76FF" stroke-opacity=".55" stroke-width=".4"/>
  <circle cx="70" cy="72" r="3.4" fill="url(#mint2)"/>
  <circle cx="70" cy="72" r="6" fill="#3DEBB0" opacity=".25"/>
  <circle cx="22" cy="20" r=".9" fill="#fff" opacity=".8"/><circle cx="84" cy="34" r=".7" fill="#fff" opacity=".7"/><circle cx="80" cy="84" r=".6" fill="#fff" opacity=".6"/>
</g>
{RIM}'''
    return svg(body, defs)


ICONS = {'1-le-pli': le_pli, '2-verre': verre, '3-sceau': sceau, '4-envol': envol}
for k, fn in ICONS.items():
    open(f'{OUT}/{k}.svg', 'w').write(fn())
print('ok')
