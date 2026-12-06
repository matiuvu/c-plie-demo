# Feuille de route

Avance une étape à la fois. Montre chaque résultat à l'utilisateur en capture mobile avant de passer à la suite.

## Étape 0 — Mettre la démo en ligne : FAIT le 6 déc. 2026

Le dépôt est public et le site est en ligne sur https://matiuvu.github.io/c-plie-demo/. Chaque push sur `main` le met à jour en 1 à 2 minutes. Reste à recueillir les retours de l'utilisateur sur les tests ci-dessous.

1. Lance `python3 prototype/build.py`, puis commit et push sur `main`.
2. Active GitHub Pages : Settings → Pages → branche `main`, dossier `/ (root)`.
   - Si le dépôt est privé, explique à l'utilisateur comment le passer en public depuis Chrome sur son téléphone : Settings → tout en bas → Change visibility.
3. Donne-lui le lien `https://matiuvu.github.io/c-plie-demo/` et une liste de tests à faire sur son téléphone :
   - ouvrir l'e-mail pré-rempli ;
   - importer une photo ou un PDF en pièce jointe ;
   - toucher le bouton « Ouvrir Maps » ;
   - copier le numéro de télépaiement.

## Étape 1 — Le logo : FAIT le 6 déc. 2026 (« Ruban lumière » + nom en dégradé Syne, voir HISTORIQUE)

1. Montre-lui les 4 planches de `brand/planches/` et fais-le choisir. Recommandation : 01 Le Pli.
2. Intègre le logo choisi :
   - `brandIcon()` et `logo()` dans `app.js` (écran d'accueil et en-tête) ;
   - favicon et `apple-touch-icon` (PNG 180 px) ;
   - icônes PWA 192 et 512 px.
3. Mot-symbole : « C-Plié » en Bricolage Grotesque, avec la pastille « IA ».

## Étape 2 — Finitions du prototype

- **Page d'accueil**
  - Rester proche de la v14 (qu'il a choisie), mais plus premium.
  - Une seule promesse forte, peu de texte, un bouton principal.
- **Plus d'exemples de courriers** : impôts (reste à payer), France Travail, ameli, loyer ou bailleur, énergie. Ils montrent que l'appli sert pour toute la paperasse.
- **Vérifier tout le parcours** en 360 px de large.

## Étape 3 — La vraie appli (MVP)

Choix conseillé pour un débutant sans budget : une **PWA**.
- C'est un site installable depuis le navigateur, sans store au début.
- Elle peut être hébergée gratuitement.

**Lecture des courriers**
- Un modèle d'IA qui lit les images (photo ou PDF) extrait :
  - l'organisme et le type de courrier ;
  - les montants et les dates ;
  - les références.
- Des modules « experts » par catégorie de courrier : règles vérifiées, solutions et modèles de lettres.

**Clé d'API**
- Elle doit rester **côté serveur** (fonction serverless), jamais dans le site.
- Le coût par analyse est à chiffrer, puisque l'analyse est gratuite pour l'utilisateur.

**Tests**
- Sur de vrais courriers **anonymisés**.
- Mesurer le taux de bonnes lectures avant de lancer.

**Paiement**
- Stripe (abonnement 4,99 €/mois et paiement unique 1,99 €).
- Il faut un statut légal (micro-entreprise par exemple).

**Données personnelles (RGPD)**
- Ce sont des documents administratifs, donc des données sensibles.
- Hébergement en Europe, suppression facile, consentement, politique de confidentialité.

**Juridique**
- Voir `FAITS-JURIDIQUES.md`, partie « Risque ».
- Faire valider le positionnement par un professionnel avant de faire payer.

## Étape 4 — Lancement et TikTok (vidéos sans visage)

- Formats :
  - enregistrements d'écran de la démo ;
  - accroches « danger » (« Ce courrier allait te coûter 69 € de trop ») ;
  - vidéos générées par IA autorisées.
- Interdit : faux témoignages, faux avis, faux chiffres, logos officiels.
- Prévoir une page de lancement avec liste d'attente.
