---
name: cplie-moteur
description: Le moteur de C-Plié (analyse par l'IA, consignes, paiement Stripe, abonnements, limites, comptes, statistiques) et le fonctionnement de chaque fonction de l'appli. À utiliser pour toute modification de moteur/worker.src.js, prompts.js, 50-moteur.js, d'un prix, d'une formule, d'une limite, de la connexion ou de ce qui est gardé ou envoyé, et avant de toucher au suivi, à la relance, aux captures, aux arnaques, à « Vérifier un message » ou « Garder ou jeter ? ».
---

# Le moteur et les fonctions

`references/fonctions.md` décrit chaque fonction : noms dans le code, ce qui est gardé où, règles décidées. Lire la partie concernée avant de modifier.

## L'argent du fondateur d'abord

- **Aucun appel réel à l'IA** (routes `/`, `/lignes`, `step`) sans son accord écrit, avec le prix annoncé avant. Il a vu son crédit fondre à cause d'essais. Tout se teste avec `tests/moteur.mjs` et les réponses gardées.
- Ne pas écrire de coût interne ni de marge dans le dépôt : il est public.
- **Budget** : chaque appel est chiffré (table `cost`), plafond par jour réglable dans `/tableau` (5 $ par défaut). Au-delà, l'analyse gratuite répond `busy` ; ce qui est payé continue. 60 analyses par jour et par connexion (empreinte brouillée, effacée). Changer `PRICE` si le modèle change.

## Où écrire

- `moteur/worker.src.js` et `prototype/src/prompts.js` : les sources. `moteur/worker.js` est fabriqué par `build.py`, jamais à la main. `commun.js` est partagé entre l'appli et le moteur.
- Le moteur en service peut être plus ancien que celui du dossier : l'appli demande ce qu'il sait faire (`/pay/pk` → `{pk, an, n}`) et n'affiche que ça. Garder les deux compatibles dans les deux sens.
- Envoi sur Cloudflare : skill `cplie-en-ligne`, avec son accord.

## Le paiement

- Stripe **classique** dans l'appli (`ui_mode: elements`, Managed Payments désactivé), Express Checkout (Google Pay et Apple Pay en un toucher) et carte. En mode test jusqu'aux premières ventes ; la micro-entreprise se crée après.
- **Verrou** : `entitled()`. La route `step` (questions, solution) exige une preuve dans `pay` : `pid` (courrier payé, `pi_` ou `cs_`, 30 appels au plus), `cus` (abonnement actif) ou `t` (compte abonné ou administrateur). Sinon `402 unpaid` et l'appli rouvre l'offre. Les courriers payés non utilisés sont dans `cplie-pids`.
- **Trois façons de payer** : `u` un courrier (1,99 €), `m` Premium au mois (4,99 €), `y` Premium à l'année (39,99 €, payée une fois, sans renouvellement). Le moteur refuse un prix différent de celui affiché (`409 prix`) : personne ne paie autre chose que ce qu'il a vu.
- **Limite Premium** : dix courriers par mois. Un courrier = un numéro au hasard donné par l'appli ; rouvrir le même ne compte pas. Au-delà : `429 quota`, et l'appli l'explique (`moisPlein`).
- Les prix de l'appli viennent tous de `OF` (`19-formules.js`), ceux du moteur de `PRIX`. S'ils changent : aussi `conditions.html`, `tableau.html`, la FAQ (`mdFaq`) et les essais.
- Ajouter une formule : une ligne dans `OF`, ses mots dans `PW` (4 langues), sa matière dans `34-offre.css` et `OFW`, son dos dans `22-plaque.js`, le prix et les droits dans le moteur, **puis** seulement `pret: 1`.
- Ne jamais encaisser pour quelque chose qui n'existe pas encore.

## Ce qui touche aux personnes

Si ce qui est gardé, envoyé ou compté change : mettre à jour `confidentialite.html`, `conditions.html` et la FAQ le même jour. Aucun identifiant de visiteur ni contenu de courrier dans les statistiques. L'e-mail de l'administrateur et les clés restent dans Cloudflare.

## Les réponses de l'IA

- `forme` (courrier, e-mail, SMS), `arnaque`, `sens` (`payer`, `recevoir`, `info`), `gain`, `dates_cles`, `suite` : l'appli n'affiche que ce que l'analyse donne, et n'invente rien quand un champ manque.
- Une consigne modifiée : lancer `moteur`, `formes`, `resultat`, puis lui proposer **un** essai réel groupé, avec le prix.
- Une arnaque ne se vend pas : pièges et bons réflexes gratuits. Ne jamais conseiller de répondre à l'expéditeur ni promettre un remboursement.
