# Les objets de C-Plié

Deux ateliers, aucun logo officiel, que des courriers **fictifs** :
- **les objets de l'appli** (`assets/o/`) viennent de planches dessinées par une IA d'images (celle de Figma, avec le compte du fondateur), puis découpées par `metal.py`. Les précédentes, faites avec Canva (`canva.py`), sont gardées pour comparer ;
- **les photos d'exemple et la lettre pliée** sont faites avec Blender (gratuit).

## Les objets « deux métaux » (26 déc. 2026)

Le fondateur trouvait les anciens « trop dessin animé, pas pro ». Ceux-ci suivent la règle des grandes applis de banque : **deux métaux par objet**, une couleur vive et un platine clair, l'or seulement pour l'argent.

| Fichier | Rôle |
| --- | --- |
| `planches/metal-N.avif` | une planche de 6 objets (1536 × 1024, 3 colonnes, 2 rangées), fond gris uni |
| `planches/metal-forme-N.png` | la silhouette de chaque objet (blanc = objet) |
| `planches/metal-logo.webp` | le logo gravé dans la carte de l'abonnement |
| `metal.py` | quel objet dans quelle case, le bord au pixel près, les retouches, les deux tailles (208 et 512 px) |
| `reserve/` | prêts mais pas encore dans l'appli : `famille`, `sonnette`, `casque` |

`python metal.py` refait tout (40 s), `python metal.py voiture envoi` seulement ceux-là. Il faut `pip install numpy scipy "pillow>=11.3" opencv-python-headless pymatting`. Ensuite, à la racine : `python3 prototype/build.py`.

**Ajouter un objet**
1. Donner la demande ci-dessous à une IA d'images, en changeant seulement les couleurs et les six objets. Aucune donnée personnelle, aucun logo, aucune marque. Garder six objets par image : la lumière et la vue restent les mêmes que les autres.
2. Ranger l'image en `planches/metal-N.avif` (qualité 95, sans réduire la couleur : `subsampling='4:4:4'` ; le WebP abîme les bords).
3. Faire la silhouette `metal-forme-N.png` avec le modèle ISNet (paquet npm `@imgly/background-removal-node` 1.4.5, il tourne sur la machine).
4. Ajouter la ligne dans `PLANCHES`, lancer `metal.py`, regarder le bord agrandi six fois sur noir et sur blanc. S'il manque un morceau, ou s'il en reste un de trop : `INDICES`.
5. Le regarder **à côté des autres**, en clair et en sombre, sur le vrai écran.

La demande (en anglais, elle marche mieux) :

> One landscape image: a sheet of six separate objects on a strict grid of 3 columns and 2 rows, one object centred in each cell, same visual size, each filling about 78 percent of its cell, nothing touching or overlapping between cells.
> These are the interface icons of a premium finance app, modelled and rendered by a top 3D studio in Cinema 4D and Redshift. Precision-machined metal objects, like the finest parts of a luxury watch or a high-end camera.
> Materials: exactly two metals for every object. First, one satin anodised aluminium in the object's own single vivid colour. Second, very light satin platinum, clean and luminous, close to pearl white where the light falls, always the same, for the secondary parts and the inlays. Extremely fine brushed micro grooves, barely visible, follow the large surfaces. No plastic, no glass, no paper, no leather, no wood: everything is metal, even the paper sheets, which are thin platinum plates.
> Shapes: the real thing reduced to its few essential volumes, exact proportions, large clean parts, generous thickness, crisp edges finished with a very thin even chamfer. One or two true machined details per object: an engraved line, an inlaid plate, a hinge. Strong clean silhouette that stays readable at 40 pixels. Adult, exact, restrained. Not a toy, not a cartoon, no inflated or balloon shapes, no fussy tiny details.
> Light: high-key, bright and well exposed studio product photography. One very large soft white softbox from the upper left and a broad white fill on the right. On every surface the colour glides smoothly from a light luminous tint to a rich saturated shade of the same hue; the darkest parts stay clearly coloured. Neutral white light only: no coloured light, no rim light, no neon, no glow, no bloom, no sparkle, no white outline along the edges, no black areas.
> Colours: (une par objet). Vivid and luminous, so that each object stands out on a very dark violet background as well as on white.
> Camera: the same orthographic three-quarter view for all six, seen from about 30 degrees above, every object turned the same way with its front facing the lower left.
> Row 1: (trois objets). Row 2: (trois objets).
> Background: one perfectly flat, uniform medium grey (#8A8D9A) everywhere, no gradient, no floor, no cast shadow, no frame, no lines. No text, no letters, no numbers, no logos, no brands.

Couleurs de la famille : azur #2B8CFF, indigo #4A55FF, violet #7B45FF, émeraude #12B76A, corail #FF5344, framboise #F0386B, bordeaux #C92A55, or #E9B64A, tournesol #FFC31F, cuivre #F5802E, turquoise #12B5B0.

**Trop de violet** « fait mal à la tête » : `METAL` dans `metal.py` passe un objet violet dans un autre métal de la famille (fait pour le marteau, la loupe et le sablier).
**Droits** : relire les conditions de Figma sur les images faites avec son IA avant de vendre.

## Les anciens objets (Canva)

| Fichier | Rôle |
| --- | --- |
| `planches/planche-N.webp` | une planche de 9 objets (2048 px), fond uni |
| `planches/forme-N.png` | la silhouette de chaque objet (blanc = objet) |
| `canva.py` | la liste `PLANCHES` (quel objet dans quelle case, `-` = non gardé), le détourage au pixel près, les deux tailles (208 et 512 px) |

`python canva.py` refait tout, `python canva.py voiture envoi` seulement ceux-là. Il faut `pip install numpy scipy pillow opencv-python-headless`. Ensuite, à la racine : `python3 prototype/build.py`.

**Le style de la famille** : émail satiné, grosses formes simples, peu de détails, une couleur par objet, lumière douce, vue de trois quarts. Pas de photo-réalisme, pas de tout violet, pas de liseré.

**Ajouter un objet**
1. Dans Canva, demander une planche de 9 objets sur un fond uni gris moyen (le blanc et l'argent s'y découpent mieux), en décrivant le style ci-dessus. Aucune donnée personnelle dans la demande.
2. Poser l'image sur une page de 2048×2048 px, l'exporter en PNG, l'enregistrer en `planches/planche-N.webp`.
3. Faire la silhouette `forme-N.png`. La première version vient du modèle ISNet (paquet npm `@imgly/background-removal-node` 1.4.5, il tourne sur la machine), corrigée ensuite sur l'écart avec le fond.
4. Ajouter la ligne dans `PLANCHES` (et le numéro dans `GRIS` si le fond est gris), lancer `canva.py`.
5. Le regarder **à côté des autres**, en clair et en sombre, agrandi trois fois.
6. Dans l'appli : `ob('voiture', 64)`. Au-delà de 104 px, l'appli prend la grande image (`assets/o/g/`).

**Le bouton de la glissière** ne vient pas de Canva : c'est un médaillon dessiné dans `prototype/src/js/40-marque.js`. Ses essais sont dans `brand/glissiere/`.

**Retouches faites à la main** : le logo C-Plié posé sur la carte de membre (`premium`), une tache orange enlevée du passeport (`identite`).
**Droits** : d'après ses conditions, Canva laisse à la personne ce qu'elle crée avec son IA ([conditions](https://www.canva.com/policies/ai-product-terms/)). À relire avant de vendre.

## Les photos d'exemple et la lettre (Blender)
Il faut Python 3.13 avec `pip install bpy pillow numpy shapely`, Node + Playwright (pour les lettres).

| Fichier | Rôle |
| --- | --- |
| `lib.py`, `lib2.py` | formes, matières, lumière de studio, ombre au sol |
| `scenes.py` | pose une lettre fictive à plat (photo à scanner) ou seule, de près, sur fond transparent (vignette « Essaie avec un exemple » ; l'appli pose dessus l'objet du thème) |
| `pli.py` | la lettre pliée en trois (bloc violet de l'accueil : `assets/lettre.webp`) |
| `web.py` | des rendus PNG aux images légères de l'appli (WebP) |
| `objets2.py`, `rendu2.py` | les anciens objets, refusés pour l'appli (« finitions mal faites »), gardés pour mémoire |

## Changer un courrier d'exemple
1. Modifier `demo/src/<nom>.html` (données fictives, adresses en `.example`, aucun logo officiel). `data-z` = une trouvaille à surligner, `data-d` = une date.
2. `node demo/src/lettres.js lettres` : les lettres à plat, sans les dates, et leurs mesures.
3. `python scenes.py lettres fsc scan <nom>` (photo à scanner) et `SPP=36 K=.88 python scenes.py lettres fca carte <nom>` (vignette, 1 min 30 chacune).
4. `python web.py photos fsc <nom>` et `python web.py cartes fca <nom>`.
5. `python3 demo/src/geometrie.py lettres/mesures.json fsc` : écrit où sont la feuille, les trouvailles et les dates (`prototype/src/exemples.json`).
6. `python3 prototype/build.py`. Le texte de l'exemple est dans `prototype/src/js/55-exemples.js`.

Les dates ne sont pas dans la photo : l'appli les imprime le jour même, pour qu'un exemple ne soit jamais périmé.
