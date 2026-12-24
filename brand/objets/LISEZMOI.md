# Objets 3D C-Plié

30 objets faits maison avec Blender (gratuit). Aucun logo officiel, aucune image achetée.

- `lib.py` : lumière, caméra, matières, formes. `objets.py` : un objet = une fonction. `rendu.py` : rend les images. `planche.py` : les range dans `assets/objets.webp` et écrit `prototype/src/objets.json`.
- Ajouter un objet : écrire sa fonction dans `objets.py`, l'ajouter à `OBJETS`, puis
  1. `OUT=rendus RES=384 SPP=72 TH=4 python rendu.py <nom>` (Python 3.13 avec `pip install bpy pillow`, environ 5 s par objet) ;
  2. `python planche.py` puis, à la racine, `python3 prototype/build.py`.
- Dans l'appli : `ob('voiture', 64)`.
