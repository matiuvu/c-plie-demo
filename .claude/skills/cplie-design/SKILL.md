---
name: cplie-design
description: Dessiner ou revoir un écran de C-Plié au niveau des grandes applis, avec notre propre style « Nuit violette ». Donne ce que le fondateur aime et refuse, la méthode (chercher, choisir, photographier, critiquer), l'échelle des tailles, les matières, les objets 3D, les effets. À utiliser pour tout changement visible (écran, carte, bouton, icône, animation, couleur, mise en page, espace) et chaque fois qu'il dit que ce n'est « pas pro », « trop simple », « fait par l'IA », « dessin animé », « trop d'informations » ou qu'il veut un effet « waouh ».
---

# Dessiner un écran de C-Plié

Charger aussi le skill `frontend-design` (conseils généraux d'Anthropic contre le design tout fait). S'ils se contredisent, les choix du fondateur gagnent : le violet et le métal sont notre marque.

**Avant de toucher un écran, lire sa partie dans `references/ecrans.md`** : ce qui est validé, ce qui a été refusé et pourquoi. Redessiner un écran validé, ou ramener une idée refusée, est ce qui l'a le plus fâché.

## Ce qu'il aime, ce qu'il refuse

| Il aime | Il refuse |
| --- | --- |
| le métal brossé, les reflets qui suivent la main, les cartes qu'on fait glisser | le plat (« trop simple »), et l'inverse, les effets partout (« trop IA ») |
| une scène qui montre l'idée (la lettre se plie, l'erreur est entourée) | un petit logo dans un cadre avec une phrase, une croix rouge et une phrase plate, une liste de texte |
| des objets en deux métaux, une couleur par objet | le jouet (« dessin animé »), l'objet trop réaliste seul, les icônes au trait, les carrés de couleur derrière |
| des phrases courtes qui parlent de son courrier | les pages chargées (« trop d'informations »), le texte coupé, la même information deux fois |
| le niveau de finition des grandes applis | la copie d'une grande appli |

## L'idée qui tient tout : les trois voix

Ce qui rend C-Plié reconnaissable sans logo, sur chaque écran :

- **eux** (l'administration) : la machine à écrire sur une bande de papier ;
- **toi** : l'affiche, blanche et large ;
- **moi** (C-Plié) : le métal violet, le pli, la menthe quand c'est gagné.

Un écran fort dit qui parle. Les deux polices d'affiche sont lourdes : une seule phrase par écran, jamais dans une liste.

## La méthode

1. **Chercher** comment deux ou trois applis que les gens aiment règlent ce problème précis. On cherche une finition et une idée, jamais un écran à recopier.
2. **Choisir une seule chose** dont on doit se souvenir sur cet écran. Tout le reste se calme autour. L'écrire en une phrase avant de coder.
3. **Enlever** avant d'ajouter : quelle information est dite deux fois ? quelle carte n'est qu'un cadre autour d'un texte ?
4. **Construire** avec `css/10-elements.css` et l'échelle ci-dessous. Un nouvel écran n'invente ni taille ni élément.
5. **Photographier** (skill `cplie-photos`) et critiquer comme un inconnu qui n'a que trois secondes. Corriger jusqu'à ne plus rien trouver : le premier jet n'est jamais montré.
6. **Mesurer** : `node .claude/skills/cplie-design/scripts/style.js accueil resultat` compte les tailles, arrondis et espaces. Puis la vitesse (skill `cplie-vitesse`).
7. **Montrer** l'ancien et le nouveau côte à côte, avec une seule question.

## L'échelle

La régularité est ce qui sépare une appli finie d'une page bricolée. En dehors des dessins et de l'affiche :

- texte (Figtree) : **13** note, **14** texte secondaire, **16** texte courant, lignes et boutons ; graisses **400** et **600** ;
- titres (Bricolage 700) : **20** titre de bloc, **26** titre de page ou de courrier, **32** grand titre, **44** chiffre qui compte ;
- espaces : **4, 8, 12, 16, 24, 32** ; arrondis : **28** la grande carte, **22** les cartes, **14** les petites pièces, pilule pour les boutons ;
- texte jamais sous 12 px ; contraste 4,5 au moins ; 40 px au moins sous le doigt (un bord invisible suffit : `::before{inset:-5px}`).

## Les pièges « fait par l'IA » à chercher sur chaque photo

Un seul mot coloré dans un titre ; une petite étiquette au-dessus de chaque titre ; des blocs tous pareils empilés ; un dégradé qui ne sert à rien ; tout qui entre en glissant vers le haut ; des points médians partout (« A · B · C ») ; une phrase qui pourrait être celle de n'importe quelle appli. Ici s'ajoute : trop de violet (« ça fait mal à la tête »). La couleur dit un état : menthe gagné, orange bientôt, rouge urgent.

## Un nouvel objet 3D

`brand/objets/LISEZMOI.md` donne la demande exacte et l'outil. Le comparer aux autres côte à côte, en clair et en sombre, avant de le montrer. `brand/objets/reserve/` en contient déjà de prêts.
