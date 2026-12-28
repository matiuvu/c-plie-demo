# Le niveau attendu, en mesures

Écrit le 28 déc. 2026, après « la qualité est médiocre […] tu n'es pas du tout perfectionniste ». Neuf maquettes ont été refusées en une journée. Ces règles viennent de mesures sur les écrans des applis qu'il a choisies (Revolut, Flighty, Sumeria) et d'un audit de notre version en ligne.

## Le déroulé

1. **Peu d'écrans, finis.** Trois au plus. Un écran moyen ne se montre pas.
2. **La matière d'abord.** Ce qui fait cher n'est pas un effet CSS : c'est un vrai objet, une seule grande lumière douce, un vrai contenu. Le métal et le verre dessinés en CSS, ou en 3D temps réel sans vraie lumière, ont été jugés « médiocres ». Calculer l'image dans Blender (Cycles), en suite d'images si elle doit bouger sous le doigt.
3. **Des critiques avant lui.** Deux agents qui n'ont pas participé : un directeur artistique dur, et une personne qui découvre l'appli et lit mal le français. Corriger, puis les relancer, jusqu'à ce qu'il ne reste que des détails.
4. **Lui montrer ensuite**, avec une seule question.

## Les 12 contrôles, sur la photo de chaque écran

1. Image floutée : un seul point domine.
2. Cinq tailles de texte au plus : 44, 26, 17, 15, 13.
3. Un chiffre géant ou un objet, jamais les deux au même niveau.
4. Fond neutre, pas violet ; la couleur vive tient dans l'objet et l'action.
5. Un seul aplat violet à toucher par écran.
6. L'objet est clair (la clarté médiane des cartes Revolut et Sumeria est de 41 sur 100, celle de la maquette 8 était de 11).
7. Deux alignements à gauche au plus.
8. L'espace au-dessus d'un titre vaut au moins deux fois celui du dessous.
9. Contraste 4,5 au moins.
10. Rien de coupé, même à moitié derrière la barre du bas ; 48 px sous le doigt.
11. Pas de halo, de texte en dégradé, de bord lumineux, de carte dans une carte.
12. Logo caché, on reconnaît C-Plié. Rien ne casse en 360×592.

## Le mouvement

Réponse dès que le doigt touche ; l'objet suit le doigt un pour un, puis repart avec sa vitesse, sans rebond ; appui 100 à 160 ms ; interface 150 à 250 ms ; feuille 500 ms. Seulement `transform` et `opacity`. Une seule scène marquante par parcours.
