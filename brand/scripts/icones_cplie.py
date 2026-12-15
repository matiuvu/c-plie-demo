"""Icônes C-Plié (grille 24). Deux états :
- contour : trait 1.8, couleur du texte ;
- actif : forme pleine en dégradé violet, détails blancs, et le point menthe du logo.
Signature : le coin plié (« plié ») sur tout ce qui est papier."""
B, D = 'b', 'd'  # b = corps (rempli quand actif), d = détail (trait)
ICONS = {
 'accueil':   [(B,'M4 10.6 11 4.7a1.6 1.6 0 0 1 2 0l7 5.9v8.4a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z'),(D,'M9.8 20.5v-4.2a2.2 2.2 0 0 1 4.4 0v4.2')],
 'echeances': [(B,'M3.5 8a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v9.5a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3z'),(D,'M8 3v4M16 3v4M3.5 10h17'),(D,'M14.5 15h2')],
 'scanner':   [(D,'M3.5 8V6.5a3 3 0 0 1 3-3H8M16 3.5h1.5a3 3 0 0 1 3 3V8M20.5 16v1.5a3 3 0 0 1-3 3H16M8 20.5H6.5a3 3 0 0 1-3-3V16'),(B,'M8.5 8.5A1.5 1.5 0 0 1 10 7h3.2l2.3 2.3v6.2a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5z'),(D,'M13 7v2.5h2.5')],
 'courriers': [(D,'M9 3.5h6.8l3.7 3.7V15'),(B,'M4.5 8A1.5 1.5 0 0 1 6 6.5h6.6l3.9 3.9V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19z'),(D,'M12.5 6.5v4h4M7.8 14.3h5.4M7.8 17.3h3.4')],
 'profil':    [(B,'M12 12.2a3.9 3.9 0 1 0 0-7.8 3.9 3.9 0 0 0 0 7.8z'),(B,'M4.8 20.5a7.2 7.2 0 0 1 14.4 0z')],
 'cloche':    [(B,'M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.8H4.4z'),(D,'M10 20.8a2.1 2.1 0 0 0 4 0')],
 'appareil':  [(B,'M3.5 9A2.5 2.5 0 0 1 6 6.5h1.6l1.3-1.8a1.5 1.5 0 0 1 1.2-.7h3.8a1.5 1.5 0 0 1 1.2.7l1.3 1.8H18A2.5 2.5 0 0 1 20.5 9v8.5A2.5 2.5 0 0 1 18 20H6a2.5 2.5 0 0 1-2.5-2.5z'),(D,'M12 16.6a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6z')],
 'importer':  [(B,'M5.5 5A1.5 1.5 0 0 1 7 3.5h7l4.5 4.5v11.5A1.5 1.5 0 0 1 17 21H7a1.5 1.5 0 0 1-1.5-1.5z'),(D,'M14 3.5V8h4.5M12 17.5v-5.8M9.6 14l2.4-2.4 2.4 2.4')],
 'trouve':    [(B,'M11 19.5a7.5 7.5 0 1 0 0-15 7.5 7.5 0 0 0 0 15z'),(D,'M13.6 9.4a3.3 3.3 0 1 0 0 5.2M7.6 11.2h4.2M7.6 12.9h4.2'),(D,'M19.5 1.8v3.4M17.8 3.5h3.4')],
 'premium':   [(B,'M7.2 4h9.6a1.5 1.5 0 0 1 1.2.6l2.6 3.6a1.2 1.2 0 0 1-.1 1.5l-7.6 9.6a1.2 1.2 0 0 1-1.8 0L3.5 9.7a1.2 1.2 0 0 1-.1-1.5L6 4.6A1.5 1.5 0 0 1 7.2 4z'),(D,'M3.5 9h17M9.6 4 8.3 9l3.7 10.5L15.7 9l-1.3-5')],
 'envoyer':   [(B,'M20.4 3.6a.8.8 0 0 1 1 1l-6 15.6a.8.8 0 0 1-1.5 0l-2.6-6.5-6.5-2.6a.8.8 0 0 1 0-1.5z'),(D,'M21 3.9 11.3 13.7')],
 'protection':[(B,'M12 3.2l6.8 2.6a1 1 0 0 1 .7 1v4.8c0 4.4-3.1 7.9-7.5 9.4-4.4-1.5-7.5-5-7.5-9.4V6.8a1 1 0 0 1 .7-1z'),(D,'M8.8 12.1l2.2 2.2 4.3-4.5')],
 'plie':      [(B,'M6.5 3.5h11A1.5 1.5 0 0 1 19 5v9.6l-5.9 5.9H6.5A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1.5-1.5z'),(D,'M19 14.6h-4.4a1.5 1.5 0 0 0-1.5 1.5v4.4M8.6 10.2l2.2 2.2L15.2 8')],
 'alerte':    [(B,'M10.3 4.9a2 2 0 0 1 3.4 0l7.2 12.6a2 2 0 0 1-1.7 3H4.8a2 2 0 0 1-1.7-3z'),(D,'M12 10v4'),(D,'M12 17.2h.01')],
 'rechercher':[(B,'M10.8 17.6a6.8 6.8 0 1 0 0-13.6 6.8 6.8 0 0 0 0 13.6z'),(D,'M15.8 15.8l4.7 4.7')],
 'lettre':    [(B,'M3.5 7.5A2.5 2.5 0 0 1 6 5h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5z'),(D,'M4 7.2l7.1 5a1.6 1.6 0 0 0 1.8 0l7.1-5')],
}
RING = {'rechercher'}  # icônes qui restent en anneau quand actives
_n = [0]
def icon(name, size=24, mode='contour', w=1.8, dot=True, ink='currentColor'):
    """mode : contour | actif | blanc (sur fond violet)"""
    parts = ICONS[name]
    attrs = f'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="{w}"'
    if mode != 'actif':
        c = '#fff' if mode == 'blanc' else ink
        body = ''.join(f'<path d="{d}" stroke="{c}"/>' for _, d in parts)
        return f'<svg class="ci" width="{size}" height="{size}" viewBox="0 0 24 24" {attrs} aria-hidden="true">{body}</svg>'
    _n[0] += 1; g = f'cig{_n[0]}'
    defs = f'<defs><linearGradient id="{g}" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9C7BFF"/><stop offset="1" stop-color="#4A1BE0"/></linearGradient></defs>'
    body = ''
    for k, d in parts:
        if k == B: body += f'<path d="{d}" fill="url(#{g})" fill-opacity="{.22 if name in RING else 1}" stroke="url(#{g})"/>'
    for k, d in parts:
        if k == D:
            # un détail hors de la forme (ex. étincelle, page de derrière) reste en violet
            outside = name in RING or name in ('courriers',) and d.startswith('M9 3.5') or name == 'trouve' and d.startswith('M19.5') or name == 'scanner' and d.startswith('M3.5')
            body += f'<path d="{d}" stroke="{"url(#"+g+")" if outside else "#fff"}"/>'
    if dot and name != 'trouve': body += '<circle cx="19.6" cy="4.6" r="2.7" fill="#3EF0B0" stroke="var(--ring,#fff)" stroke-width="1.6"/>'
    return f'<svg class="ci on" width="{size}" height="{size}" viewBox="0 0 24 24" {attrs} aria-hidden="true">{defs}{body}</svg>'
