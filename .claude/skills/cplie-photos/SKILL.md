---
name: cplie-photos
description: Voir un écran de C-Plié comme sur le téléphone du fondateur (360×648, mode sombre), sans IA et sans réseau, avec un contrôle automatique des textes trop petits, coupés ou trop pâles et des boutons trop petits pour un doigt. Fabrique aussi l'image « Avant / Maintenant » à lui envoyer. À utiliser dès qu'un écran, un style, un mot ou une animation change, dès qu'il envoie une capture ou dit qu'il « ne voit pas » quelque chose, et avant de lui montrer un résultat, même si personne ne parle de photo.
---

# Photographier l'appli

Le fondateur juge sur son téléphone, par captures. Regarder la même chose que lui avant de lui parler évite l'erreur la plus fréquente de ce projet : annoncer « c'est fait » alors qu'un mot est coupé, qu'un objet cache un texte, ou que l'écran n'est visible qu'en payant.

## Prendre des photos

```bash
node .claude/skills/cplie-photos/scripts/photo.js <dossier> '{"nom":"accueil","courriers":1}'
```

Rien à préparer : l'outil sert le site, trouve Playwright, met le verrou contre les appels à l'IA et coupe Stripe et Google. Deux photos en deux secondes. Il écrit les images, un `planche.png` avec tout côte à côte, et la liste des défauts. Construire d'abord (`python3 prototype/build.py`), sinon on photographie l'ancienne version. Pour essayer un autre dossier : `CPLIE=/chemin node …`.

Une scène (ou une liste de scènes) :

| Clé | Effet |
| --- | --- |
| `nom` | le nom du fichier |
| `tailles`, `themes` | `["360x648"]` et `["sombre"]` d'office ; ajouter `"390x633"`, `"360x592"`, `"320x568"`, `"clair"` |
| `page` | `"?app"` d'office (l'accueil) ; `""` = la page de bienvenue ; `"verif"`, `"garder"` |
| `courriers` | `1` = six courriers inventés déjà rangés dans l'appli |
| `reponse` | ouvre le résultat d'un courrier gardé : `saisie`, `caf`, `amende`, `impots`, `mail`, `sms`, `faux-sms`, `rendez-vous` |
| `etape` | avec `reponse` : `"question"` = la première question, `"solution"` = la lettre prête (seulement `mail`, `sms`, `rendez-vous`, `faux-sms`) |
| `lang`, `compte`, `plus` | langue, nom de la personne connectée, champs à changer dans la réponse |
| `grand`, `calme` | « Grand texte » ; téléphone réglé sur moins d'animations |
| `memoire`, `js` | valeurs à poser dans la mémoire du téléphone ; code à jouer avant tout |
| `fais` | les gestes, dans l'ordre |

Les gestes : `touche <sélecteur>` ou `touche =texte`, `va <écran>`, `vois <sélecteur>` (fait défiler), `ecris <sélecteur> | <texte>`, `attends <ms>`, `js <code>`, `photo <nom>`, `page <nom>` (toute la hauteur, coupée en colonnes de la taille du téléphone). Sans geste `photo`, une seule image à la fin.

Recettes qui marchent :

```bash
# la page de l'offre, formule par formule
'{"nom":"offre","reponse":"saisie","fais":["js S.after=\"dossier\";sheet(paywall(),\"pw\")","attends 5200","photo","js document.querySelector(\".of-o [data-p=a]\").click()","attends 1500","photo assistant"]}'
# une question du mode d'emploi, sur deux tailles
'{"nom":"faq","page":"","tailles":["360x648","320x568"],"fais":["js modeVa()","attends 1800","js modePose(scr(), 99)","touche =Pourquoi pas une IA","attends 3000","photo"]}'
# toutes les petites fenêtres (langues, cloche, connexion, menu d'un courrier, La Poste, plusieurs courriers…) : à revoir dès qu'un style commun change
photo.js <dossier> .claude/skills/cplie-photos/scenes/fenetres.json
# les quatre onglets
'[{"nom":"accueil","courriers":1},{"nom":"afaire","courriers":1,"fais":["va calendrier"]},{"nom":"papiers","courriers":1,"fais":["va historique"]},{"nom":"profil","courriers":1,"fais":["va profil"]}]'
```

## Lire le résultat

1. **Ouvrir l'image et la regarder.** La machine ne voit pas un objet posé sur un mot, une phrase molle, une couleur fausse, un vide mal placé. C'est arrivé plusieurs fois.
2. Lire la liste : « texte de 11 px », « coupé », « sort de l'écran », « texte pâle », « bouton de 28 px pour le doigt », « image cassée ». Corriger la source, jamais le contrôle, sauf si c'est vraiment un dessin (un courrier en miniature, un logo) : l'ajouter alors à `PAPIER` dans `base.js`, avec la raison.
3. Avant de montrer un écran : 360×648, 390×633, 360×592 en sombre, 360×648 en clair, puis 320×568 et « Grand texte ». Une animation se photographie aussi en route (`attends 200`, `photo`), parce qu'il fait des captures pendant qu'elle joue.

## L'image pour lui

```bash
node .claude/skills/cplie-photos/scripts/planche.js envoi/offre.png '{"titre":"La page de l'\''offre","sous":"Une phrase simple.","cases":[{"i":"avant.png","t":"Avant"},{"i":"apres.png","t":"Maintenant","k":"n"}]}'
```

- Deux ou trois écrans par image, pas plus : il la regarde en petit sur son téléphone.
- Avant de remplacer un écran qu'il aimait, le nouveau à côté de l'ancien. L'ancien se reprend avec `git worktree add <dossier> origin/main`, puis `CPLIE=<dossier>`.
- Jamais une image d'essai ratée ou de travail en cours : il l'a mal pris.
- Jamais une photo d'un vrai courrier, ni dans le dépôt ni dans une image.
