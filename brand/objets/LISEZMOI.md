# Atelier 3D C-Plié

Tout est fait maison avec Blender (gratuit) : aucun logo officiel, aucune image achetée, que des courriers **fictifs**.
Il faut Python 3.13 avec `pip install bpy pillow numpy shapely`, Node + Playwright (pour les lettres).

| Fichier | Rôle |
| --- | --- |
| `lib.py`, `lib2.py` | formes, matières naturelles, lumière de studio, ombre au sol. `trait` : un signe d'un seul morceau (coche, « ! ») ; `euro` ; `recul` : un contour rentré sans casse dans les angles ; `bloc` : un volume qui suit une surface bombée ; `degrade` : une matière en dégradé |
| `objets2.py` | un objet = une fonction (voiture, maison, pièces…) |
| `rendu2.py` | rend les objets : `OUT=o3 RES=512 SPP=160 TH=4 python rendu2.py [<nom>…]` |
| `scenes.py` | pose une lettre fictive à plat (photo à scanner) ou avec un objet (vignette « Exemple ») |
| `pli.py` | la lettre pliée en trois (bloc violet de l'accueil : `assets/lettre.webp`) |
| `web.py` | des rendus PNG aux images légères de l'appli (WebP) |

## Ajouter un objet
1. Écrire sa fonction dans `objets2.py` et l'ajouter à `OBJETS`.
2. `OUT=o3 RES=512 SPP=160 TH=4 python rendu2.py <nom>`
3. `python web.py objets o3 <nom>` puis, à la racine, `python3 prototype/build.py`.
4. Dans l'appli : `ob('voiture', 64)`. Au-delà de 104 px, il faut aussi la grande image (`assets/o/g/<nom>.webp`).

**Jamais deux barres posées l'une sur l'autre pour une coche** : la jointure se voit. Une bordure se fait avec `recul`, pas en décalant les points à la main.

## Changer un courrier d'exemple
1. Modifier `demo/src/<nom>.html` (données fictives, adresses en `.example`, aucun logo officiel). `data-z` = une trouvaille à surligner, `data-d` = une date.
2. `node demo/src/lettres.js lettres` : les lettres à plat, sans les dates, et leurs mesures.
3. `python scenes.py lettres fsc scan <nom>` (photo à scanner) et `python scenes.py lettres fca carte <nom>` (vignette).
4. `python web.py photos fsc <nom>` et `python web.py cartes fca <nom>`.
5. `python3 demo/src/geometrie.py lettres/mesures.json fsc` : écrit où sont la feuille, les trouvailles et les dates (`prototype/src/exemples.json`).
6. `python3 prototype/build.py`. Le texte de l'exemple est dans `prototype/src/js/55-exemples.js`.

Les dates ne sont pas dans la photo : l'appli les imprime le jour même, pour qu'un exemple ne soit jamais périmé.
