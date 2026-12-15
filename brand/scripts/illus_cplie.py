"""Illustrations C-Plié (200×160). Violet, lavande, menthe ; coin plié ; petites étincelles."""
SPK = lambda x, y, s=1, c='#3EF0B0': f'<g transform="translate({x} {y}) scale({s})"><path d="M0-7C.6-2.4 2.4-.6 7 0 2.4.6.6 2.4 0 7-.6 2.4-2.4.6-7 0-2.4-.6-.6-2.4 0-7z" fill="{c}"/></g>'
DEFS = '''<defs>
<linearGradient id="{p}v" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9C7BFF"/><stop offset="1" stop-color="#4A1BE0"/></linearGradient>
<linearGradient id="{p}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#EEE9FF"/></linearGradient>
<linearGradient id="{p}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7DF7CB"/><stop offset="1" stop-color="#14C98C"/></linearGradient>
<linearGradient id="{p}o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#FFB020"/></linearGradient>
<radialGradient id="{p}h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#B9A3FF" stop-opacity=".45"/><stop offset="1" stop-color="#B9A3FF" stop-opacity="0"/></radialGradient>
<filter id="{p}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#2A0E9E" flood-opacity=".28"/></filter>
</defs>'''
def wrap(p, body, w=200, h=160):
    return f'<svg class="cil" viewBox="0 0 {w} {h}" width="{w}" height="{h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{DEFS.format(p=p)}{body}</svg>'

def boite(p='ib'):  # aucun courrier : enveloppe ouverte, lettre qui sort
    return wrap(p, f'''<ellipse cx="100" cy="82" rx="88" ry="70" fill="url(#{p}h)"/>
<ellipse cx="100" cy="146" rx="54" ry="6" fill="#2A0E9E" opacity=".12"/>
<g filter="url(#{p}s)">
<path d="M48 70h104v62a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8z" fill="#5B2EF5"/>
<g class="il-up"><path d="M62 30a6 6 0 0 1 6-6h50l20 20v62H62z" fill="url(#{p}l)"/>
<path d="M118 24v14a6 6 0 0 0 6 6h14z" fill="#D9CFFF"/>
<rect x="72" y="36" width="30" height="6" rx="3" fill="#B9A3FF"/><rect x="72" y="52" width="54" height="4" rx="2" fill="#E2DBFA"/>
<rect x="72" y="61" width="44" height="4" rx="2" fill="#E2DBFA"/><rect x="72" y="72" width="34" height="8" rx="4" fill="url(#{p}o)"/></g>
<path d="M48 76l52 34 52-34v56a8 8 0 0 1-8 8H56a8 8 0 0 1-8-8z" fill="url(#{p}v)"/>
<path d="M48 140l40-34M152 140l-40-34" stroke="#fff" stroke-opacity=".18" stroke-width="2"/></g>
<g class="il-tw">{SPK(160,40,1.3)}{SPK(38,58,.9,'#B9A3FF')}{SPK(150,92,.7,'#FFC94A')}</g>''')

def calme(p='ic'):  # rien à surveiller : calendrier + coche
    cells = ''.join(f'<rect x="{62+c*17}" y="{78+r*15}" width="10" height="7" rx="3.5" fill="#E2DBFA"/>' for r in range(3) for c in range(5) if not (r == 1 and c == 3))
    return wrap(p, f'''<ellipse cx="100" cy="82" rx="88" ry="70" fill="url(#{p}h)"/>
<ellipse cx="100" cy="146" rx="52" ry="6" fill="#2A0E9E" opacity=".12"/>
<g filter="url(#{p}s)" transform="rotate(-5 100 90)"><rect x="50" y="36" width="100" height="100" rx="16" fill="url(#{p}l)"/>
<path d="M50 52a16 16 0 0 1 16-16h68a16 16 0 0 1 16 16v14H50z" fill="url(#{p}v)"/>
<rect x="72" y="28" width="7" height="16" rx="3.5" fill="#3A16C9"/><rect x="121" y="28" width="7" height="16" rx="3.5" fill="#3A16C9"/>
{cells}<circle cx="117" cy="96.5" r="10" fill="none" stroke="url(#{p}m)" stroke-width="3"/></g>
<g class="il-pop"><circle cx="146" cy="124" r="17" fill="url(#{p}m)"/><path d="M138.5 124.5l5 5 9.5-10" fill="none" stroke="#063B2A" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="il-tw">{SPK(40,50,1.1,'#B9A3FF')}{SPK(166,52,.9)}</g>''')

def plie(p='ip'):  # tout est plié : avion en papier + traînée
    return wrap(p, f'''<ellipse cx="100" cy="82" rx="88" ry="70" fill="url(#{p}h)"/>
<path class="il-tr" d="M22 128c30-4 44-30 70-34" fill="none" stroke="#B9A3FF" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"/>
<g class="il-fly" filter="url(#{p}s)">
<path d="M90 92 168 40l-36 78-16-20z" fill="url(#{p}v)"/>
<path d="M90 92l78-52-52 58z" fill="#C9B8FF"/><path d="M116 98l52-58-36 78z" fill="#7E55FF"/>
<path d="M116 98l-6 22 6-4z" fill="#3A16C9"/></g>
<circle cx="48" cy="52" r="9" fill="#fff" opacity=".9"/><circle cx="60" cy="50" r="12" fill="#fff" opacity=".9"/><circle cx="72" cy="54" r="8" fill="#fff" opacity=".9"/>
<g class="il-tw">{SPK(170,96,1.2)}{SPK(140,26,.8,'#FFC94A')}{SPK(36,96,.8,'#B9A3FF')}</g>''')

def tresor(p='it'):  # trouvé pour toi : pièces + étincelles
    return wrap(p, f'''<ellipse cx="100" cy="82" rx="88" ry="70" fill="url(#{p}h)"/>
<ellipse cx="100" cy="142" rx="50" ry="6" fill="#2A0E9E" opacity=".12"/>
<g filter="url(#{p}s)">
<ellipse cx="82" cy="126" rx="30" ry="9" fill="#C77700"/><rect x="52" y="112" width="60" height="14" fill="#E39500"/><ellipse cx="82" cy="112" rx="30" ry="9" fill="url(#{p}o)"/>
<ellipse cx="82" cy="104" rx="30" ry="9" fill="#C77700"/><rect x="52" y="90" width="60" height="14" fill="#E39500"/><ellipse cx="82" cy="90" rx="30" ry="9" fill="url(#{p}o)"/>
<g class="il-up"><circle cx="122" cy="68" r="30" fill="url(#{p}v)"/><circle cx="122" cy="68" r="23" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
<path d="M131 58a11 11 0 1 0 0 20M110 65h14M110 71h14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g></g>
<g class="il-tw">{SPK(160,34,1.3)}{SPK(48,64,.9,'#B9A3FF')}{SPK(164,104,.8,'#FFC94A')}</g>''')

ALL = {'aucun-courrier': boite, 'rien-a-surveiller': calme, 'tout-est-plie': plie, 'trouve-pour-toi': tresor}
CSS = '''.cil .il-up{animation:ilUp 4s ease-in-out infinite}.cil .il-fly{animation:ilFly 4s ease-in-out infinite;transform-origin:130px 80px}
.cil .il-tw path{transform-box:fill-box;transform-origin:center;animation:ilTw 2.6s ease-in-out infinite}.cil .il-tw g:nth-child(2) path{animation-delay:.8s}.cil .il-tw g:nth-child(3) path{animation-delay:1.6s}
.cil .il-pop{transform-box:fill-box;transform-origin:center;animation:ilPop 3s cubic-bezier(.34,1.56,.64,1) infinite}
.cil .il-tr{animation:ilTr 1.4s linear infinite}
@keyframes ilUp{50%{transform:translateY(-6px)}}@keyframes ilFly{50%{transform:translate(4px,-7px) rotate(-3deg)}}
@keyframes ilTw{0%,100%{transform:scale(.6);opacity:.5}50%{transform:scale(1.15);opacity:1}}
@keyframes ilPop{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}@keyframes ilTr{to{stroke-dashoffset:-22}}'''
