import re
D = '/tmp/claude-0/s/058074136069/scratchpad/pliage/'
P = lambda f, s='fill': re.sub(r'.*?<path', '<path', open(f'{D}../lux/dl/phosphor/assets/{s}/{f}.svg').read(), count=1, flags=re.S).replace('</svg>', '')
ic = lambda f, s='fill': f'<svg viewBox="0 0 256 256" aria-hidden="true">{P(f, s)}</svg>'
C1, C2 = 'M23.11 60.86 A29 29 0 0 1 71.55 30.60 L60.77 38.85 A15.5 15.5 0 0 0 34.84 46.78 Z', 'M70.15 70.86 A29 29 0 0 1 23.11 60.86 L34.84 46.78 A15.5 15.5 0 0 0 61.52 60.37 Z'
LOGO = f'<svg viewBox="17 17 66 66" aria-hidden="true"><path fill="#7C52F6" d="{C2}"/><path fill="#F4F3F7" d="{C1}"/><circle cx="77.5" cy="74" r="5" fill="#4DF0B4"/></svg>'
bande = lambda t, fin, a, cl='', x='': f'<button class="bande {cl}" data-a="{a}"{x}><span>{t}</span><span>{fin}</span></button>'
rang = lambda i, t, p, m, c1='', c2='': f'<button class="rang"><img src="i/v-{i}.webp" alt=""><span><span class="l">{t}</span><p class="{c1}">{p}</p></span><b class="{c2}">{m}</b></button>'
trait = lambda d: f'<svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="{d}"/></svg>'
pb = lambda eux, moi, d: f'<li><span class="eux">{eux}{trait(d)}</span><span class="l">{moi}</span></li>'
choix = lambda i, t, p, m='': f'<button class="choix" data-a="envoyer">{ic(i + "-fill")}<span><span class="l">{t}</span><p>{p}</p></span><b class="n">{m}</b></button>'
N = '\u202f'; E = '\u00a0'
APP = f'''<div class="app" lang="fr">
<div class="mur"></div>
<div class="scene"><canvas width="540" height="972" role="img" aria-label="La lettre du Cabinet Varenne, pliée en trois"></canvas></div>
<div class="acc">
 <div class="tete"><span class="logo">{LOGO}C-Plié</span><button class="rond" aria-label="Mon profil"><span class="moi">{ic('user-fill')}</span></button></div>
 <div class="prise" role="button" tabindex="0" aria-label="Ouvrir la lettre"></div>
 <div class="qui"><div><h1>1{E}248{E}€ réclamés</h1><p>Cabinet Varenne, reçu le 3 déc.</p></div><button class="p2" data-a="ouvrir">Ouvrir</button></div>
 <div class="liste">{rang('voiture', 'Amende', 'À payer avant samedi', f'45{E}€', 'tard')}{rang('facture', 'Lumio Télécom', 'Prix en hausse', f'+5{E}€/mois')}{rang('coche', 'Impôts', "C'est plié", f'+214{E}€', '', 'gagne')}</div>
</div>
<nav class="barre"><button class="o ici">{ic('house-fill')}Accueil</button>{bande('Scanner', ic('camera-fill'), 'scanner')}<button class="o">{ic('folder-fill')}Papiers</button></nav>
<div class="res">
 <div class="papier"></div>
 <div class="tete"><button class="rond" data-a="retour" aria-label="Retour">{ic('caret-left-bold', 'bold')}</button><span class="titre"><span class="l t-a">Cabinet Varenne</span><span class="t-b"><span class="l">Ta réponse</span><span class="n">Tu refuses de payer, la loi à l'appui</span></span></span><button class="rond" aria-label="Écouter">{ic('speaker-high-fill')}</button></div>
 <div class="clair"><div><p>Ils te réclament</p><p class="chiffre" style="color:inherit">1{E}248{E}€</p><p class="l trouve">3 problèmes dans leur lettre</p></div>
  <ul class="pbs">{pb('Facture du 14 février 2023', 'Sans doute trop vieille', 'M0 19 C1.2 16.2 1.6 16.2 2.5 19.0 S4.0 21.5 5.0 19.1 C6.2 16.3 6.6 16.3 7.5 19.0 S9.0 21.4 10.0 19.1 C11.2 15.6 11.6 15.6 12.5 19.2 S14.0 22.1 15.0 19.2 C16.2 16.2 16.6 16.2 17.5 19.2 S19.0 21.5 20.0 19.1 C21.2 16.3 21.6 16.3 22.5 19.0 S24.0 21.4 25.0 19.1 C26.2 15.6 26.6 15.6 27.5 19.2 S29.0 22.1 30.0 19.2 C31.2 15.7 31.6 15.7 32.5 19.1 S34.0 22.0 35.0 19.1 C36.2 15.8 36.6 15.8 37.5 19.2 S39.0 21.8 40.0 19.3 C41.2 15.6 41.6 15.6 42.5 19.0 S44.0 22.0 45.0 19.2 C46.2 15.8 46.6 15.8 47.5 19.2 S49.0 21.8 50.0 19.1 C51.2 16.0 51.6 16.0 52.5 19.0 S54.0 21.7 55.0 19.3 C56.2 15.6 56.6 15.6 57.5 19.2 S59.0 22.0 60.0 19.1 C61.2 15.6 61.6 15.6 62.5 19.2 S64.0 22.0 65.0 19.3 C66.2 15.6 66.6 15.6 67.5 19.2 S69.0 22.0 70.0 19.1 C71.2 15.9 71.6 15.9 72.5 19.1 S74.0 21.8 75.0 19.0 C76.2 16.1 76.6 16.1 77.5 19.2 S79.0 21.5 80.0 19.0 C81.2 16.4 81.6 16.4 82.5 19.2 S84.0 21.3 85.0 19.1 C86.2 15.9 86.6 15.9 87.5 19.1 S89.0 21.7 90.0 19.1 C91.2 15.5 91.6 15.5 92.5 19.1 S94.0 22.1 95.0 19.1 C96.2 16.2 96.6 16.2 97.5 19.2 S99.0 21.5 100.0 19.1')}{pb(f'Frais ajoutés{E}: 107,30{E}€', "Ce n'est pas à toi de payer", 'M0 19 C1.6 16.1 2.0 16.1 3.1 19.2 S5.0 21.6 6.2 19.1 C7.8 15.9 8.2 15.9 9.4 19.3 S11.2 21.7 12.5 19.0 C14.1 16.4 14.5 16.4 15.6 19.1 S17.5 21.3 18.8 19.2 C20.3 15.9 20.8 15.9 21.9 19.1 S23.8 21.8 25.0 19.1 C26.6 16.3 27.0 16.3 28.1 19.1 S30.0 21.4 31.2 19.0 C32.8 15.8 33.2 15.8 34.4 19.3 S36.2 21.9 37.5 19.3 C39.1 15.7 39.5 15.7 40.6 19.3 S42.5 21.9 43.8 19.0 C45.3 16.2 45.8 16.2 46.9 19.3 S48.8 21.5 50.0 19.2 C51.6 16.0 52.0 16.0 53.1 19.3 S55.0 21.6 56.2 19.2 C57.8 15.7 58.2 15.7 59.4 19.1 S61.2 22.0 62.5 19.1 C64.1 16.0 64.5 16.0 65.6 19.0 S67.5 21.7 68.8 19.1 C70.3 15.5 70.8 15.5 71.9 19.1 S73.8 22.1 75.0 19.0 C76.6 16.4 77.0 16.4 78.1 19.1 S80.0 21.3 81.2 19.2 C82.8 16.1 83.2 16.1 84.4 19.1 S86.2 21.6 87.5 19.0 C89.1 15.5 89.5 15.5 90.6 19.1 S92.5 22.1 93.8 19.1 C95.3 16.4 95.8 16.4 96.9 19.0 S98.8 21.3 100.0 19.1')}{pb('Dernier avis avant saisie', 'Pas de saisie sans un juge', 'M0 19 C1.4 15.8 1.8 15.8 2.8 19.0 S4.4 21.8 5.6 19.0 C6.9 16.0 7.3 16.0 8.3 19.1 S10.0 21.7 11.1 19.3 C12.5 16.3 12.9 16.3 13.9 19.2 S15.6 21.4 16.7 19.2 C18.1 16.0 18.4 16.0 19.4 19.3 S21.1 21.6 22.2 19.1 C23.6 16.2 24.0 16.2 25.0 19.1 S26.7 21.5 27.8 19.0 C29.2 16.0 29.6 16.0 30.6 19.1 S32.2 21.6 33.3 19.3 C34.7 15.6 35.1 15.6 36.1 19.1 S37.8 22.0 38.9 19.0 C40.3 16.2 40.7 16.2 41.7 19.1 S43.3 21.5 44.4 19.1 C45.8 16.2 46.2 16.2 47.2 19.3 S48.9 21.5 50.0 19.0 C51.4 16.4 51.8 16.4 52.8 19.3 S54.4 21.3 55.6 19.2 C56.9 15.5 57.3 15.5 58.3 19.1 S60.0 22.1 61.1 19.3 C62.5 15.8 62.9 15.8 63.9 19.2 S65.6 21.8 66.7 19.2 C68.1 16.0 68.4 16.0 69.4 19.0 S71.1 21.7 72.2 19.1 C73.6 15.6 74.0 15.6 75.0 19.3 S76.7 22.0 77.8 19.3 C79.2 16.1 79.6 16.1 80.6 19.2 S82.2 21.6 83.3 19.2 C84.7 15.8 85.1 15.8 86.1 19.2 S87.8 21.8 88.9 19.2 C90.3 15.8 90.7 15.8 91.7 19.2 S93.3 21.8 94.4 19.1 C95.8 15.6 96.2 15.6 97.2 19.3 S98.9 22.1 100.0 19.0')}</ul></div>
 <div class="rep" role="button" tabindex="0" aria-label="Sortir ma réponse"><img src="i/reponse.webp" alt="" draggable="false"></div>
 <div class="rabat"><i></i><div class="in"><p>C-Plié écrit la lettre pour toi</p>{bande('Préparer ma réponse', f'1,99{E}€', 'preparer', 'b')}</div></div>
 <div class="faisceau"></div>
</div>
<div class="env">{bande("Envoyer ma lettre", ic('paper-plane-tilt-fill'), 'choisir')}</div>
<div class="voile" data-a="fermer"></div>
<div class="feuille" role="dialog" aria-label="Comment envoyer"><i class="poignee"></i><h2>Tu l'envoies comment{E}?</h2>
{choix('stamp', 'En recommandé', "La Poste s'en occupe", 'Conseillé')}{choix('envelope-simple', 'Par e-mail', 'Gratuit, tout de suite')}{choix('printer', "Je l'imprime", 'Je la poste moi-même')}<p class="n">Le recommandé se paie à La Poste, à part.</p></div>
<div class="fin"><h2>C'est plié de ton côté.</h2><p>Ta lettre est partie. À eux de répondre{E}: rien reçu le 27 janvier{E}? Je te préviens.</p>{bande("Revenir à l'accueil", ic('house-fill'), 'retour')}</div>
</div>'''
TOUCHER = lambda: bande('Toucher la maquette', ic('hand-tap-fill'), 'x', 'app-b', ' data-ouvre')
PAGE = f'''<main class="pr">
<div class="une"><canvas width="540" height="972" role="img" aria-label="Une lettre pliée en trois s'ouvre"></canvas>
<h1>Le pli</h1><p>Ma proposition pour C-Plié. C'est une maquette : l'appli n'a pas changé.</p>{TOUCHER()}<p class="suite">Plus bas : ce qui ne va pas, l'idée, les règles</p></div>
<section><h2>Ce qui ne va pas aujourd'hui</h2>
<div class="cas"><h3>Toujours le même bloc violet</h3><p>Scanner, gagner, trier, s'abonner{E}: tout se ressemble, donc rien ne ressort.</p><img src="i/a-blocs.webp" width="1392" height="594" alt="Quatre pages de l'appli avec le même bloc violet"></div>
<div class="cas"><h3>Quatre choses crient en même temps</h3><p>On ne sait pas quoi lire en premier, ni quoi faire.</p><img class="demi" src="i/a-quatre.webp" width="720" height="880" alt="La page d'un courrier avec quatre gros textes"></div>
<div class="cas"><h3>Des objets qui ne vont pas ensemble</h3><p>Jolis un par un. Côte à côte, ça fait jouet.</p><img src="i/a-objets.webp" width="1164" height="220" alt="Cinq objets de styles différents"></div>
<div class="cas"><h3>Aucune règle</h3><p>Compté sur 14 pages de l'appli. Sur l'accueil de Revolut, il y a 4 tailles de texte.</p><div class="nb"><b>37</b><p>tailles de texte</p><b>25</b><p>arrondis différents</p><b>53</b><p>dégradés</p></div></div>
<div class="garde"><h3>Ce que je garde</h3><p>Le scanner animé, la lettre qui se plie, les cartes en métal qu'on fait glisser, le violet et la menthe.</p></div></section>
<section><h2>L'idée{E}: la lettre est l'appli</h2><p style="margin-top:8px">Un courrier arrive plié en trois. Vu de côté, il dessine un C{E}: notre logo.</p>
<div class="cote"><img src="i/g-c.webp" width="640" height="640" alt="La lettre vue de côté, en forme de C">{LOGO}</div>
<div class="etat"><img src="i/g-ferme.webp" width="520" height="420" alt=""><div><h3>Violet, fermée</h3><p>À ouvrir</p></div></div>
<div class="etat"><img src="i/g-ouvre.webp" width="520" height="520" alt=""><div><h3>Ouverte</h3><p>Je t'explique, je réponds</p></div></div>
<div class="etat"><img src="i/g-plie.webp" width="520" height="420" alt=""><div><h3>Menthe, repliée</h3><p>C'est plié</p></div></div></section>
<section><h2>Les règles, partout les mêmes</h2>
<ul class="coul"><li style="background:#24232B">Nuit<span style="color:#ABA8B8">le fond, calme</span></li><li style="background:#F6F4F2;color:#1A1622">Papier<span style="color:#625D6E">ce qu'on lit</span></li><li style="background:#6438EE;color:#fff">Violet<span>ce qu'on touche</span></li><li style="background:#4DF0B4;color:#0D2A20">Menthe<span>c'est réglé</span></li><li style="background:#FFB648;color:#2F1D00">Orange<span>ça presse</span></li></ul>
<div class="cas"><h3>Cinq tailles de texte, pas une de plus</h3><ul class="txt"><li style="font-size:44px;line-height:48px;font-weight:600;letter-spacing:-.035em">1{E}248{E}€<span>le chiffre</span></li><li style="font-size:26px;line-height:31px;font-weight:600;letter-spacing:-.022em">C'est plié<span>le titre</span></li><li style="font-size:17px;line-height:22px;font-weight:600;letter-spacing:-.012em">Pas de saisie sans un juge<span>la ligne</span></li><li>Reçu le 3 décembre<span>le texte</span></li><li style="font-size:13px;line-height:18px;font-weight:500">Accueil<span>la note</span></li></ul></div>
<div class="cas"><h3>Le bouton se plie sous le doigt</h3><p>Essaie : c'est notre geste à nous.</p><div style="margin-top:14px">{bande('Appuie ici', f'1,99{E}€', 'x')}</div></div></section>
<section><h2>Et les autres pages</h2><ul class="pages"><li><h3>Offre</h3><p>Les cartes en métal restent, tu glisses toujours à gauche et à droite.</p></li><li><h3>Scanner</h3><p>Ton animation reste. La lumière passe sur la vraie lettre.</p></li><li><h3>Papiers</h3><p>Des lettres pliées, rangées. Violet à faire, menthe réglé.</p></li><li><h3>Profil</h3><p>Une simple liste, sans blocs.</p></li></ul>
<div style="margin-top:40px">{TOUCHER()}</div><p style="margin-top:16px">Tant que tu ne me dis pas «{E}parfait{E}», je ne touche pas à l'appli.</p></section>
</main>'''
SORT = f'<button class="sort" data-ferme aria-label="Fermer la maquette">Maquette{ic("x-bold", "bold")}</button>'
JS = """(() => {
const s = document.querySelector('.sur'), u = document.querySelector('.une canvas'), c = u.getContext('2d'), I = [];
let la = false, vue = false;
const f = n => { const i = I[n]; i && i.complete && i.naturalWidth && c.drawImage(i, 0, 0, 540, 972); };
PLI.pret.then(() => { for (let n = 0; n < 25; n++) I.push(PLI.image(n)); f(0); const t0 = performance.now(), rm = matchMedia('(prefers-reduced-motion:reduce)').matches; if (rm) return f(9); (function pas(t) { const k = Math.min(1, Math.max(0, (t - t0 - 350) / 1000)); f(Math.round((1 - Math.pow(1 - k, 3)) * 9)); if (k < 1) requestAnimationFrame(pas); else addEventListener('scroll', () => { if (scrollY < innerHeight && !la) f(9 + Math.round(Math.min(1, scrollY / (innerHeight * .7)) * 15)); }, {passive: true}); })(t0); });
const ouvre = () => { la = true; s.classList.add('la'); document.documentElement.style.overflow = 'hidden'; try { history.pushState({m: 1}, ''); } catch (e) {} PLI.pret.then(() => { PLI.taille(); if (!vue) { vue = true; PLI.arrive(); } }); };
const ferme = () => { la = false; s.classList.remove('la'); document.documentElement.style.overflow = ''; };
document.addEventListener('click', e => { if (e.target.closest('[data-ouvre]')) ouvre(); if (e.target.closest('[data-ferme]')) { ferme(); try { history.state && history.state.m && history.back(); } catch (e) {} } });
addEventListener('popstate', () => la && ferme());
})();"""
TETE = '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
if __name__ == '__main__':
    open(D + 'page/appli.html', 'w', encoding='utf-8').write(f'''{TETE}<title>Le pli</title><link rel="stylesheet" href="pli.css"><style>html,body{{height:100%;margin:0;background:#131217;overflow:hidden}}</style></head><body>{APP}<script src="pli.js"></script><script>PLI.pret.then(()=>PLI.arrive())</script></body></html>''')
    open(D + 'page/index.html', 'w', encoding='utf-8').write(f'''{TETE}<title>C-Plié : le pli</title><meta name="claude:search" content="Audit de l'appli C-Plié et proposition de direction artistique « Le pli », avec une maquette à toucher (courriers fictifs)."><link rel="stylesheet" href="pli.css"><link rel="stylesheet" href="pres.css"></head><body>{PAGE}<div class="sur" role="dialog" aria-label="Maquette">{APP.replace('<div class="acc">', '<div class="acc">' + SORT, 1)}</div><script src="pli.js"></script><script>{JS}</script></body></html>''')
