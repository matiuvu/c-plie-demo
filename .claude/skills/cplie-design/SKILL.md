---
name: cplie-design
description: Dessiner ou revoir un écran de C-Plié au niveau des grandes applis, avec notre propre style « Ton courrier, surligné » en violet et menthe. Donne ce que le fondateur aime et refuse, la méthode (chercher, choisir, photographier, critiquer), les couleurs et leur sens, l'échelle des tailles, les objets 3D, les effets. À utiliser pour tout changement visible (écran, carte, bouton, icône, animation, couleur, mise en page, espace) et chaque fois qu'il dit que ce n'est « pas pro », « trop simple », « fait par l'IA », « dessin animé », « trop d'informations » ou qu'il veut un effet « waouh ».
---

# Dessiner un écran de C-Plié

Charger aussi le skill `frontend-design` (conseils généraux d'Anthropic contre le design tout fait). S'ils se contredisent, les choix du fondateur gagnent : le violet et la menthe sont notre marque.

**Avant de toucher un écran, lire sa partie dans `references/ecrans.md`** : ce qui est validé, ce qui a été refusé et pourquoi. Redessiner un écran validé, ou ramener une idée refusée, est ce qui l'a le plus fâché.

**Avant de montrer une image, lire `references/qualite.md`** : le déroulé (peu d'écrans, vraie matière, critiques indépendantes) et les 12 contrôles.

> **28 déc. 2026 : le style décrit plus bas (« Ton courrier, surligné », nuit violette) est REFUSÉ** (« toujours trop IA, la qualité UI/UX n'est pas au rendez-vous »). Il reste sur la branche, pas en ligne. **Avant tout nouveau style : deux ou trois écrans en maquette (image), et rien n'est codé avant qu'il dise que c'est parfait.** Ce fichier sera réécrit d'après la maquette choisie.

## Ce qu'il aime, ce qu'il refuse

| Il aime | Il refuse |
| --- | --- |
| nos couleurs, violet et menthe, tenues et calmes (« on se démarque un peu, mais tout en restant pro ») | le noir ou le gris neutre avec un surligneur jaune (« on ressemble à toutes les autres applications ») |
| une page qu'on comprend tout seul, qui sert à quelque chose | un slogan malin qu'il faut deviner, un effet sans raison (« on voit que c'est pas des développeurs expérimentés », « on comprend pas tout ») |
| une scène qui montre l'idée (la lettre se plie, le détail se surligne) | un petit logo dans un cadre avec une phrase, une croix rouge et une phrase plate, une liste de texte |
| des objets en deux métaux, une couleur par objet | le jouet (« dessin animé »), l'objet trop réaliste seul, les icônes au trait, les carrés de couleur derrière |
| les cartes en métal **de la page de l'offre**, qu'on fait glisser, et la glissière | le métal, l'affiche et la machine à écrire répétés sur toutes les pages (« fait par l'IA », 27 déc. 2026) |
| des phrases courtes qui parlent de son courrier | les pages chargées (« trop d'informations »), le texte coupé, la même information deux fois |
| le niveau de finition des grandes applis | la copie d'une grande appli, et tout plat (« on a perdu tous nos effets waouh ») |

## L'idée qui tient tout : ton courrier, surligné

Ce qui rend C-Plié reconnaissable sans logo : **on part toujours de son vrai papier**, et on passe un coup de surligneur sur ce qui compte. Ça ne se copie pas avec une IA gratuite, et ça se comprend sans lire.

1. **Le papier d'abord.** La vraie lettre (ou le vrai message) en grand en haut de la page, un peu penchée, qui se fond dans la lumière violette. Papier à coins presque droits (3 à 5 px) ; l'interface, elle, est arrondie.
2. **Le surligneur a trois couleurs, chacune un sens**, les mêmes sur la lettre et dans notre phrase (`su(texte, 'l' | 'r' | 'm')`) :
   - **lavande** : ce qu'on te demande ;
   - **rose** : attention, une date, une menace, une arnaque ;
   - **menthe** : bon pour toi.
   Jamais pour décorer. Deux ou trois traits par écran.
3. **Une grande phrase simple** (`.ph`) qui dit tout : « La CAF te demande 487,32 €. Réponds avant le 2 février. » Pas un slogan, pas un titre mystérieux.
4. **Des lignes toutes pareilles** : l'objet, le titre, qui et avant quand, le montant à droite.
5. **Le bouton violet, son icône menthe** (`.btn`) : un seul par écran.
6. **La nuit violette, jamais neutre** : une seule lumière calme, violet vers menthe, en haut de la page (`--ciel`).
7. **Un seul moment fort par parcours** : la lettre qui se fait surligner, la glissière, la carte de l'offre, « C'est plié ».

Trois endroits en bas : **Accueil, Scanner, Papiers**. « À faire » (la cloche) et « Profil » (le rond) s'ouvrent par-dessus, avec un petit titre au milieu.

## La méthode

1. **Chercher** comment deux ou trois applis que les gens aiment règlent ce problème précis. On cherche une finition et une idée, jamais un écran à recopier.
2. **Choisir une seule chose** dont on doit se souvenir sur cet écran. Tout le reste se calme autour. L'écrire en une phrase avant de coder.
3. **Enlever** avant d'ajouter : quelle information est dite deux fois ? quelle carte n'est qu'un cadre autour d'un texte ? quel effet ne dit rien ?
4. **Construire** avec `css/10-elements.css` et l'échelle ci-dessous. Un nouvel écran n'invente ni taille ni élément.
5. **Photographier** (skill `cplie-photos`) et critiquer comme un inconnu qui n'a que trois secondes : est-ce que je comprends sans réfléchir ? Corriger jusqu'à ne plus rien trouver : le premier jet n'est jamais montré.
6. **Mesurer** : `node .claude/skills/cplie-design/scripts/style.js accueil resultat` compte les tailles, arrondis et espaces. Puis la vitesse (skill `cplie-vitesse`).
7. **Montrer** l'ancien et le nouveau côte à côte, avec une seule question.

## L'échelle

La régularité est ce qui sépare une appli finie d'une page bricolée. En dehors des dessins et de la page de l'offre :

- **une seule police**, partout : Schibsted Grotesk (`--f`, `brand/scripts/police-texte.py`), graisses **400**, **650**, **800** ;
- texte : **13** note, **14** texte secondaire, **16** texte courant, lignes et boutons ; le nom d'un onglet, 12 ;
- titres : **19** titre de partie, **24** titre de fenêtre, **26** la grande phrase d'un courrier, **28** titre de page ;
- espaces : **4, 8, 12, 16, 20, 28** ; marge de la page `--g` 20 ; arrondis : `--r` 20 pour les cartes, pilule pour les boutons, 3 à 5 pour le papier ;
- texte jamais sous 12 px ; contraste 4,5 au moins ; 40 px au moins sous le doigt (un bord invisible suffit : `::before{inset:-5px}`).

`--r` est l'arrondi de toute l'appli : ne jamais réutiliser ce nom pour autre chose. « Grand texte » agrandit toute la page (`zoom`), les `@media` ne le voient pas : écrire `.big …`.

## Les pièges « fait par l'IA » à chercher sur chaque photo

Un dégradé, une lueur ou un métal qui ne dit rien ; une petite étiquette au-dessus de chaque titre ; des blocs tous pareils empilés ; tout qui entre en glissant vers le haut ; des points médians partout (« A · B · C ») ; une phrase qui pourrait être celle de n'importe quelle appli ; trop de violet d'un coup (« ça fait mal à la tête »). Un mot coloré dans un titre n'est permis que s'il porte le surligneur et son sens.

## Un nouvel objet 3D

`brand/objets/LISEZMOI.md` donne la demande exacte et l'outil. Le comparer aux autres côte à côte, en clair et en sombre, avant de le montrer. `brand/objets/reserve/` en contient déjà de prêts. Un objet dit une catégorie, dans une ligne ou un outil ; un seul grand objet par page au plus.
