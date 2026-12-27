---
name: cplie-essais
description: Lancer les essais automatiques de C-Plié en parallèle et sans jamais appeler l'IA payante, lire leurs défauts, et en écrire un nouveau. À utiliser après toute modification du code, du style, des textes ou du moteur, avant chaque enregistrement et chaque mise en ligne, et quand quelque chose « marchait avant ».
---

# Les essais

Chaque analyse réelle coûte de l'argent au fondateur ; des essais ont déjà vidé son crédit. Ici, tout est rejoué avec des réponses gardées (`tests/reponses/`, courriers inventés) et un verrou (`tests/sans-ia.js`) coupe le moteur.

```bash
python3 prototype/build.py
node .claude/skills/cplie-essais/scripts/essais.mjs 1/2     # puis 2/2 : environ 100 s chacun
node .claude/skills/cplie-essais/scripts/essais.mjs offre demo   # seulement ceux-là
node .claude/skills/cplie-essais/scripts/essais.mjs --liste      # la liste et les durées
node .claude/skills/cplie-essais/scripts/essais.mjs maj          # toujours seul : il mesure des temps
```

L'outil sert le site lui-même, lance jusqu'à quatre essais à la fois et n'écrit que ce qui ne va pas. Les journaux complets et les captures sont dans le dossier `SORTIE=…`. Ce que vérifie chaque essai est écrit dans `tests/LISEZMOI.md`.

## Lesquels lancer

| Ce qui a changé | Essais |
| --- | --- |
| page de l'offre, cartes, phrases, prix | `offre demo glissiere moteur` |
| page du résultat, titres, dates | `resultat rejoue formes demo` |
| scanner, appareil photo, attente | `attente capture rejoue` |
| accueil, papiers, profil, fiche | `rejoue garder verif compte preuves` |
| ce qui part, la lettre en PDF, le dossier de preuves | `preuves rejoue` |
| page de bienvenue, polices, `shell.html` | `arrivee`, puis `maj` seul |
| `sw.js`, mise à jour | `maj` seul |
| moteur, paiement, consignes de l'IA | `moteur compte formes offre` |
| `commun.js`, `80-noyau.js`, éléments communs, avant une mise en ligne | les deux moitiés, puis `maj` |

## Pièges connus

- **Ne pas reconstruire pendant que des essais tournent** : `build.py` efface les fichiers qu'ils sont en train de lire.
- **Un défaut qui disparaît quand l'essai est lancé seul** vient presque toujours d'une durée fixe trop courte quand la machine est chargée. Corriger l'essai : attendre un état (`waitForFunction`), pas des millisecondes. Ne jamais l'ignorer ni le sauter.
- **Mesurer une chose animée** : finir d'abord les animations (`getAnimations().forEach(a => a.finish())`), sinon on mesure l'élan.
- Les refus de `m.stripe.com` et `r.stripe.com` et les réponses 503 du moteur sont normaux.
- Un nom global n'existe qu'une fois : tous les fichiers de `prototype/src/js` deviennent un seul script. Contrôle : `cat prototype/src/js/*.js | grep -oE "^(const|let|function|async function) +[A-Za-z_$][A-Za-z0-9_$]*" | awk '{print $NF}' | sort | uniq -d` doit être vide.

## Écrire un essai

Partir de l'essai le plus proche. Ce qui compte :

1. Une vérification = une phrase que le fondateur comprendrait (« rien à payer avec un exemple »), pas le nom d'une classe.
2. Jouer comme lui : toucher, glisser, revenir en arrière, sur 360×648 en sombre, puis 320×568, « Grand texte », arabe (de droite à gauche).
3. Vérifier d'abord que l'essai échoue sans la correction. Un essai qui n'a jamais échoué ne prouve rien.
4. Moins d'une minute ; sinon le couper en parts (`1/3`, `2/3`…) et déclarer chaque part dans la table `T` de `essais.mjs`.
5. Aucune donnée réelle : Inès Moreau, Arvel, Lumio Télécom, Cabinet Varenne, `@exemple.example`.
