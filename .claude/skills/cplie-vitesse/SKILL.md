---
name: cplie-vitesse
description: Mesurer si C-Plié reste rapide sur un téléphone lent (première visite en 4G lente, changement d'écran, défilement), comparer avec la version en ligne, et trouver ce qui ralentit. À utiliser après tout ajout d'effet, d'animation, d'image, de police ou de style commun, avant une mise en ligne qui touche au design, et dès que quelqu'un dit que l'appli rame, saccade, est lente ou met du temps à s'ouvrir.
---

# Garder l'appli rapide

Le public vient de TikTok, sur des téléphones moyens et une 4G faible. Une appli belle mais lente a déjà été refusée (« ça rame »). La vitesse fait partie du design.

```bash
python3 prototype/build.py
node .claude/skills/cplie-vitesse/scripts/vitesse.js premiere      # première visite, 20 s
node .claude/skills/cplie-vitesse/scripts/vitesse.js usage         # changer d'écran et défiler, 55 s
node .claude/skills/cplie-vitesse/scripts/vitesse.js usage --n 5   # quand un chiffre paraît douteux (à lancer en arrière-plan)
node .claude/skills/cplie-vitesse/scripts/bloque.js                # QUI bloque la première visite : les fonctions, en clair
node .claude/skills/cplie-vitesse/scripts/bloque.js "startDemoReal('saisie')"   # la même chose pour un geste
```

L'outil compare le dossier avec la version en ligne (`--avant <commit>` pour une autre), en alternant, et dit si une limite est dépassée. Le téléphone simulé est six fois plus lent que ce serveur : comparer deux versions entre elles, ne pas annoncer ces chiffres comme ceux d'un vrai téléphone.

- **Une seule mesure ne prouve rien** : elle bouge de 50 ms d'une fois à l'autre. Avant de conclure, refaire avec `--n 5`.
- **Jamais deux mesures à la fois**, ni pendant des essais ou une construction : elles se gênent et les chiffres sont faux.

## Limites

Titre de la première page visible avant 1,1 s et appli prête avant 4,2 s en 4G lente ; un changement d'écran sous 160 ms ; 60 images par seconde au défilement (55 au moins) ; rien ne bouge quand la page est au repos.

## Ce qui ralentit, déjà vécu ici

| Cause | Remède |
| --- | --- |
| Changer une classe tout en haut de la page (`html`, `body`, l'écran qui part) : tout le style est recalculé | poser la classe sur l'élément concerné ; pas d'`inert` sur l'écran qui part |
| Sélecteurs larges : `:has()` sur un grand bloc, `[class^=…]`, `*` | une classe précise |
| `filter: blur`, `backdrop-filter`, grande ombre animée | une image ou un dégradé déjà flou, qu'on déplace |
| Animer `width`, `height`, `top`, `box-shadow`, `background-position` | seulement `transform` et `opacity` |
| Animation infinie au repos, `will-change` partout | l'arrêter à la fin ; `will-change` seulement pendant le mouvement |
| Tout fabriquer d'un coup à l'ouverture (mode d'emploi : 1,2 s) | poser d'abord ce qui se voit, le reste un par un (`modePose`) |
| Stripe (4,5 Mo) à l'ouverture | jamais : seulement au scan, sur un courrier à traiter ou à l'offre (`walSoon`, `payWarm`) |
| Polices qui changent la taille du texte | polices `Attente` et `Logo`, mêmes largeurs |
| `toLocaleString`, `toLocaleDateString`, `Intl` : 10 ms par outil créé, 70 ms la première fois (27 déc. 2026) | un nombre : `nbFR`, `fmtE`, `ofEur` ; une date : `fmtS`, `jISO`, `jFR`. Jamais dans un compteur animé |
| Un texte encore invisible qui demande une police : elle se charge aussitôt et retarde le code | poser sa police quand l'appli est prête (« C'est plié », dans `heroJoue`) |
| Lire une taille (`innerHeight`, `offsetTop`) dans une boucle qui change des classes | la lire une fois, avant la boucle |
| Un long calcul (redresser une photo) | rendre la main toutes les 14 ms (`rxWarp`) |
| Images lourdes | WebP ou AVIF à la taille affichée × 3 au plus, `loading="lazy"` sous la première page |

Pour trouver la cause : `bloque.js` d'abord. Si aucune fonction ne ressort, un enregistrement `Tracing` de Chromium (`devtools.timeline`) pendant le geste, puis lire quelle ligne est longue : « Recalculate Style » (trop de style touché), « Layout » (tailles lues après une écriture), « Paint » (ombres, flous), « Evaluate Script ».

## Règles à garder

- `index.html` contient la page de bienvenue écrite d'avance (`prototype/arrivee.js`) : elle s'affiche avant le code. Après une modification de cette page, lancer l'essai `arrivee`.
- Tout effet s'éteint si la personne demande moins d'animations (`RM()`).
- Un effet se paie une fois : à l'arrivée ou quand on le voit (`data-vu`), pas en continu.
- Si un effet coûte plus de 20 ms par image sur le téléphone simulé, le refaire plus simple avant de le montrer.

## Comment l'appli s'ouvre

- **La page de bienvenue est écrite d'avance** dans `index.html` (`prototype/arrivee.js`, repères `__ARRIVEE__` et `__CRIT__` dans `shell.html`) : elle s'affiche avant l'arrivée du code, puis le code la reprend sans la redessiner (`reprend`, `ARR`, `TOT`, `PRET`). Un bouton touché trop tôt est gardé et joué dès que le code est là. Les polices `Attente` et `Logo` évitent que le texte saute. Essai : `node tests/arrivee.js <adresse> <dossier>`.
- **Mémoire bloquée** (réglage de confidentialité, page dans un cadre) : `localStorage` devient une mémoire qui dure le temps de la visite (début de `shell.html`), et `navigator.serviceWorker` se lit par `SERV`, jamais directement : dans certains navigateurs, le simple fait de le lire arrêtait toute l'appli. Vérifié par `tests/arrivee.js`.
- L'appli s'ouvre depuis le téléphone (`sw.js`), et la page demande tout de suite s'il y a une version plus récente (`NEUF` dans `shell.html`, la suite dans `js/95-depart.js`). Le nom des fichiers change avec leur contenu.
  - **Le fondateur a vu deux fois une ancienne version** (25 et 26 déc. 2026) : il touchait un exemple avant l'arrivée de la nouvelle. Depuis, à l'ouverture et au retour dans l'appli, « Je me mets à jour » (2 à 3 s, 7 s au plus) puis la nouvelle s'ouvre au même endroit. Si le réseau est trop lent, elle se pose plus tard (changement d'onglet, appli quittée des yeux, accueil au repos). Jamais pendant un scan, un vrai résultat ou une lettre (`rienAPerdre`). Essai : `node tests/maj.js`.
  - **Lien de secours : `https://app.c-plie.workers.dev/maj`** (`src/maj.html`) : oublie l'ancienne version, garde les courriers. Profil montre la date de la version, avec « Vérifier ».
