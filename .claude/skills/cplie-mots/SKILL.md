---
name: cplie-mots
description: Écrire les mots de C-Plié, c'est-à-dire les phrases d'accroche, boutons, page de l'offre, notifications, questions du mode d'emploi, messages d'erreur, textes pour TikTok. Des phrases courtes, percutantes et vraies, qui collent au courrier de la personne, en quatre langues, sans rien promettre d'interdit. À utiliser pour tout texte visible, nouveau ou modifié, même un seul bouton, et quand il dit qu'une phrase n'est « pas accrocheuse », « pas adaptée » ou « ne donne pas envie ».
---

# Les mots de C-Plié

C-Plié parle comme un ami qui s'y connaît : il tutoie, il est calme, il est de ton côté. Les gens arrivent stressés par un courrier : une phrase doit enlever du poids, pas en ajouter.

## Trouver une accroche

1. **Partir de ce que la personne a sous les yeux** : son courrier, son montant, l'heure qu'il est. « Saisie : 1 248 €. On se défend. » marche. « Maman a failli se faire avoir » a été refusé : beau, mais pas pour la bonne personne.
2. **Deux temps** : ce qu'ils disent, puis ce que je fais. Trois à cinq mots chacun.
3. **Un verbe, pas un adjectif** : « Je le réécris », jamais « une solution innovante ».
4. En écrire dix, en garder une. Si une autre appli pourrait la dire, la jeter.
5. La lire à voix haute. Si on ne la dirait pas à un copain, la refaire.

Exemples validés ou en place : « Tes courriers administratifs, enfin compris. », « C'est plié. », « Ils écrivent. Je réponds. », « Elle répond. Moi, je termine. » (contre une IA gratuite), « Nous n'avons rien reçu. » / « Si. Voici la preuve. » (le dossier de preuves), « Dors. Je gère. » (la nuit).

## Ce qui est interdit, et pourquoi

| Jamais | Parce que |
| --- | --- |
| promettre un résultat, « l'amende disparaît », « rien ne passe » | c'est faux, et la loi punit la promesse trompeuse |
| faux avis, faux nombre d'utilisateurs, faux compte à rebours, fausse promo | interdit ; le compte à rebours est la vraie date du courrier |
| « Ta réponse est prête » avant le paiement | l'IA l'écrit après : « Je prépare ta réponse » |
| « c'est sûr » pour un message vérifié | on dit « Pas de piège connu » |
| « Ils te réclament » si l'argent revient à la personne | arrivé sur une feuille d'impôts, corrigé : « C'est à toi » |
| le nom d'une autre IA ou d'une marque | dire « une IA gratuite », sans la moquer |
| un article de loi non vérifié | `notes/FAITS-JURIDIQUES.md` d'abord, Légifrance ou service-public.fr ensuite |
| « tu as droit à… », « tu vas récupérer… » sans condition | dire « tu peux demander », « jusqu'à » |

Une limite (dix courriers par mois), un prix, un renouvellement se lisent **avant** de payer, sous le bouton. Le bouton de paiement montre le montant entier.

## Écrire pour un petit écran

- Une phrase, une idée. Un bouton = un verbe et ce qui se passe (« Activer ma carte · 4,99 €/mois »).
- Le même mot du début à la fin : si le bouton dit « Débloquer », la suite dit « débloqué ».
- Une erreur dit quoi faire (« La photo est floue. Reprends-la près d'une fenêtre. »), sans s'excuser.
- Un titre tient entier, sans « … ». Couper au milieu d'une négation ou d'une date change le sens (`net`, `sansSi`).
- Tester la phrase la plus longue sur 320 px (skill `cplie-photos`).

Un nom d'organisme dans une phrase : `orgAvec(nom, 'à')` ou `orgAvec(nom, 'de')` (`30-memoire.js`), qui écrit « à la CAF », « du Cabinet Varenne », « de l'Agence… ». Jamais « de » collé au nom.

## Les quatre langues

Tout texte de l'offre existe en français, anglais, arabe et espagnol. Traduire l'effet, pas les mots ; l'arabe s'écrit de droite à gauche. `21-phrases.js` choisit la phrase selon le courrier, `PW` et `AF` portent celles de l'offre. Les autres langues de l'appli passent par `i18n.js`.

## TikTok

La vidéo ouvre sur le courrier, pas sur l'appli : trois secondes, un vrai problème (« J'ai failli payer ça »), puis le geste. Ce qui a été beaucoup vu en France : l'amende, l'huissier, le faux courrier, la dette trop vieille. Liens à donner : `https://app.c-plie.workers.dev/verif` et `/garder`, avec `?s=<nom>` pour savoir d'où viennent les visites. Courriers inventés seulement.
