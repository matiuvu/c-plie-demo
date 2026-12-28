# Feuille de route

Avance une étape à la fois. Montre chaque résultat à l'utilisateur en capture mobile avant de passer à la suite.

## Où on en est (28 déc. 2026)

**REFUSÉE (28 déc. 2026, le soir) : direction 9 « Le pli »** (sources : `maquettes/28-dec/9-le-pli/`). Les maquettes 1 à 9 sont refusées. **EN COURS : on repart de l'appli en ligne** (son choix, 28 déc. 2026), un écran à la fois, maquette avant / après, en commençant par l'accueil. Pas de nouvelle direction, pas de lettre au centre, rien de vide. Rien n'est codé dans l'appli tant qu'il n'a pas dit « parfait ». Règles de qualité : `.claude/skills/cplie-design/references/qualite.md`.

FAIT : moteur IA, paiement (mode test), comptes Google, tableau de bord, suivi des affaires, relances, photos gardées, style « Nuit violette » avec les effets, vitesse, essais sans IA (`tests/`), mode d'emploi, e-mail entier par capture d'écran, objets Canva, compte demandé au moment d'analyser, courrier / e-mail / SMS / arnaque.
FAIT le 26 déc. 2026 en son absence, à sa demande (en ligne le même jour à 20 h, avec son accord) : objets en deux métaux, page de l'offre (3e version, avec seulement ce qui se vend), page de bienvenue instantanée, résultat plus clair, « Vérifier un message » (`/verif`), « Garder ou jeter ? » (`/garder`), image d'aperçu des liens, raccourcis de l'icône. Version d'avant : `d62f170`.
CORRIGÉ le 26 déc. 2026, le soir (en ligne dès que `main` contient ce commit, avec son accord) : avec un exemple, la glissière sautait la page de l'offre ; elle s'ouvre maintenant à chaque fois, avec un bouton gratuit pour continuer. Essai : `tests/demo.js`.

REFUSÉ le 28 déc. 2026 : le style « Ton courrier, surligné » en violet nuit, construit sur toute l'appli (branche de travail). Ne pas le mettre en ligne. EN COURS : **des maquettes d'abord**. Trois directions refusées (Clair, Violet, Nuit), la quatrième (« Tes vrais papiers », `maquettes/28-dec/4-papier/`) : **style aimé**, organisation à revoir. Trois organisations (5, 6, 7, `maquettes/28-dec/5-6-7-structures/`) : refusées, « change de direction ». Huit vraies applis envoyées pour qu'il montre du doigt son goût ; ne rien redessiner avant sa réponse. Rien n'est codé avant son « c'est parfait ». Restent prêts et indépendants du style : les quatre formules et l'année, le dos des cartes, les phrases selon le courrier, la question « Pourquoi pas une IA gratuite ? », la correction de « Ils te réclament » sur un remboursement.
Le moteur qui encaisse l'année et compte les courriers du mois est prêt (`node tests/moteur.mjs` : tout bon ; jamais essayé avec le vrai Stripe de test, il faut d'abord l'envoyer, avec son accord).
PRÊT aussi, pas en ligne : **« Mon dossier de preuves »** (27 déc. 2026, `33-preuves.js`, essai `tests/preuves.js`) : leur courrier, la réponse telle qu'elle est partie, le reçu, la relance, dans un seul PDF fait sur le téléphone. Première des fonctions qui répondent à « pourquoi pas une IA gratuite ? ».
ENSUITE : « Je te préviens » (un rappel sur le téléphone avant la date limite et pour la relance : il faut envoyer le moteur, donc son accord), puis le lien direct vers le bon site officiel. L'envoi sans imprimante est maintenant un choix visible sur la page de la réponse.

À SAVOIR : il a bloqué lui-même la limite d'IA du jour (24 déc. 2026) pour protéger son crédit. Tant qu'elle est bloquée, un vrai courrier n'est pas analysé (« l'analyse gratuite est à sa limite du jour ») ; les exemples marchent. C'est son choix : ne pas insister, le rappeler seulement avant un lancement ou un essai par sa famille.

À FAIRE, dans l'ordre :
0. FAIT le 25 déc. 2026 à 18 h 36 UTC, avec son accord : moteur plus rapide envoyé (`c-plie`), liaisons gardées, refus sans compte et sans paiement vérifiés. Retour en arrière : `git show c9618a6:moteur/worker.js`. Même SMS rescanné à 18 h 38 UTC : 11,4 s contre 18,9 s (un seul essai de chaque côté, avec l'ancienne appli encore sur son téléphone : à confirmer). Si ça ne suffit pas : `RAPIDE` = `oui` (double du prix, son accord).
1. FAIT le 25 déc. 2026, avec son accord : nouveau moteur (`c-plie`) et site (`app`) envoyés sur Cloudflare, liaisons gardées, compte exigé vérifié en ligne. **Reste** : un essai avec la vraie IA (un SMS, un e-mail, une arnaque), avec son accord et le prix annoncé. Retour en arrière : `git show 30e4cf4:moteur/worker.js`.
2. Son avis sur les objets et sur les étapes 4 et 5. Ses essais sur son téléphone : ouvrir le lien depuis TikTok (« Ouvrir dans Chrome » n'est pas prouvé dans TikTok, « Copier le lien » marche partout), et la capture défilante dans sa boîte mail.
3. EN COURS (25 déc. 2026) : dossier PDF de 9 questions remis au fondateur pour son père (gardé hors du dépôt, qui est public). Attendre les réponses avant de changer l'offre ou les conditions de vente. Avant de vendre : relecture juridique par son père, identité et contact de l'éditeur, nom de domaine, puis passage de Stripe en réel après les premières ventes. Trois points à lui montrer : le **compte obligatoire** (les autorités européennes de protection des données ont publié des recommandations sur les sites de vente qui forcent à créer un compte : voir `FAITS-JURIDIQUES.md`) ; la phrase « Ta réponse est prête » s'affiche avant que l'IA écrive la lettre (elle l'écrit après le paiement et les questions) ; et un courrier où il n'y a « rien à faire » propose quand même une solution payante.
3 bis. **Les formules et la nouvelle page de paiement** (26 déc. 2026) : la page (3e version, plein écran) est prête depuis le 26 déc. 2026 (`js/19-formules.js`, `js/20-offre.js`, essai : `tests/offre.js`). Elle ne montre que ce qui se vend déjà : Ce courrier 1,99 € et Premium 4,99 €/mois. Les autres formules attendent son choix et leurs prix ; il les voit dans la page d'essai privée.
   - Prix proposés : Ce courrier 1,99 € ; Premium 6,99 €/mois ou 39,99 €/an, 10 courriers par mois ; Famille 11,99 €/mois ou 69,99 €/an, 20 courriers par mois, toi et 6 proches ; deuxième offre : l'année Premium à 29,99 €, une fois, 24 h. Assistant 19,99 €/mois ou 129,99 €/an, 20 courriers par mois : montré dans l'essai, à fabriquer et à vendre seulement après l'avis de son père. **Rien n'est décidé tant qu'il n'a pas dit oui.** Pourquoi 6,99 : avec 4,99 €/mois, la même année ne fait que 33 % de remise ; avec 6,99, elle est « pliée en deux » (52 %).
   - L'année : un paiement unique qui ouvre 12 mois (`/pay`, `/pay/wallet`, `/pay/check`, `entitled()` dans le moteur, prix de test chez Stripe), puis `pwHow`, `walMake` et `payFinish` côté appli.
   - La deuxième offre : une par compte, début et fin gardés par le moteur, prix refusé après 24 heures. Aujourd'hui elle n'est gardée que sur le téléphone (essai).
   - La limite par mois : comptée par le moteur en courriers réglés (jamais en « crédits »), avec le nombre restant dans Profil. À la limite : 1,99 € le courrier en plus, ou Famille. Ne jamais bloquer une date limite proche sans solution.
   - L'analyse gratuite : aujourd'hui 60 par jour et par connexion. Proposé : 3 par mois et par compte sans abonnement (à confirmer). C'est elle qui coûte le plus.
   - Famille : une personne sur chaque courrier, un filtre, la lettre à son nom, puis `confidentialite.html`.
   - Partout où un prix est écrit : `premCard()` (38-profil), `mdFaq` (11-mode), `GUI.priceU`, `conditions.html`, `PW` en 4 langues, `CLAUDE.md`.
   - Le calcul de rentabilité : prix, moins Stripe (https://stripe.com/fr/pricing), moins les cotisations (https://www.autoentrepreneur.urssaf.fr/portail/accueil/sinformer-sur-le-statut/lessentiel-du-statut.html), moins l'IA (`/tableau`, « Ce que l'IA te coûte »). Le refaire avec les vrais chiffres. Ne pas écrire les marges ici : le dépôt est public.
   - Idée à lui proposer plus tard : « satisfait ou remboursé » (sa décision, à valider avec son père).
3 ter. **Les objets « deux métaux »** (26 déc. 2026) : prêts, son avis attendu. S'il préfère les anciens : `git revert ddb3726`, le reste n'en dépend pas.
3 quater. **« Vérifier un message »** : au prochain envoi du moteur, le compteur `verif` s'allumera tout seul dans `/tableau`. Idées pour la suite : reconnaître un message depuis une capture d'écran sans IA (lecture sur le téléphone, à étudier : le poids du lecteur), une page « les arnaques du moment » tenue à jour avec ses sources.
3 quinquies. **« Garder ou jeter ? »** : relire la fiche officielle avant le lancement, puis une fois par an (date en bas de la page). Idées pour la suite : prévenir quand un papier gardé dans C-Plié peut être jeté ; une vidéo TikTok « le papier que tout le monde jette trop tôt ».
4. **Transférer un mail à C-Plié** (il trouve l'idée « très intéressante », 25 déc. 2026). La meilleure méthode : le mail entier, ses images et ses pièces jointes, sans capture.
   - Pour la personne : dans sa boîte mail, « Transférer » vers son adresse C-Plié (une adresse secrète, à elle, donnée par l'appli). Quelques secondes après, le mail l'attend dans C-Plié, elle touche « Analyser ».
   - Ce qu'il faut : un **nom de domaine** (environ 8 à 10 € par an pour un .fr, à acheter chez un vendeur français puis à relier à Cloudflare). La réception (Cloudflare Email Routing) est comprise dans l'offre gratuite, 25 Mo par message, mais elle exige un domaine géré par Cloudflare.
   - Comment : le moteur reçoit le mail et le garde sans l'ouvrir ; le téléphone vient le chercher, le découpe et l'affiche ; puis le mail est effacé du serveur (24 h au plus). Ouvrir le mail sur le téléphone évite aussi la limite de calcul de l'offre gratuite.
   - Avant de l'allumer : son accord pour envoyer le moteur, `confidentialite.html` à jour (le mail passe par notre serveur), une limite de mails par jour et par adresse.
   - Écarté : se connecter à Gmail (contrôle de Google long et payant), un service tout fait sans domaine (512 Ko par message sur l'offre gratuite de CloudMailin : trop petit pour une pièce jointe), la copie du texte (il manque des images).
   Et l'inscription par code reçu par e-mail (il faut un service d'envoi).
5. Lancement TikTok (`?pub=1`).

Petits plus à faire au prochain déploiement du moteur :
- `prompts.js`, champ `gain.phrase` : demander POURQUOI l'argent n'est pas dû, sans répéter le montant (il est déjà écrit en grand juste au-dessus).
- `moteur/site.js` (worker `app`) : FAIT le 25 déc. 2026 (images et polices gardées en mémoire, fichiers gardés chez Cloudflare).

## AVANT LA COMMERCIALISATION DE LA V1 (liste du 12 déc. 2026, par ordre)

Prototype : FAIT (design, démo, caméra testée OK sur le téléphone du fondateur le 12 déc.).

1. **Statut d'entreprise** : micro-entreprise (gratuit, en ligne, guichet INPI). **Décision du fondateur et de son père (avocat) : on la crée APRÈS les premières ventes**, pas avant. Ne pas la remettre en première étape.
2. **Brancher l'IA sur le site** : FAIT le 22 déc. 2026 (ENGINE_URL = worker `c-plie`, analyse en direct). Abus limités le 23 déc. 2026 : solution refusée sans paiement vérifié chez Stripe, budget IA par jour, 60 analyses par jour et par connexion. Ancienne note : compte Anthropic (clé API, payant à l'usage) + compte Cloudflare gratuit (moteur/worker.js), ENGINE_URL dans app.js. Clé jamais dans le dépôt. Limiter les abus (nombre d'analyses par appareil/compte).
3. **Comptes + vrai paiement** : connexion par e-mail (lien magique), Stripe (1,99 € / abonnement 4,99 ou 6,99 €), base gratuite (Cloudflare D1/KV). Le serveur vérifie le paiement avant de donner la solution.
4. **Juridique (le plus gros risque)** : avocat sur la loi de 1971 (consultation juridique) ; CGU/CGV, mentions légales, politique de confidentialité RGPD (photos = données personnelles, parfois sensibles ; sous-traitant IA hors UE) ; droit de rétractation de l'abonnement ; revérifier notes/FAITS-JURIDIQUES.md sur Légifrance.
5. **Qualité de l'IA** : banc d'essai sur 30 à 50 vrais courriers variés (jamais publiés), taux d'erreurs, corrections du prompt ; relecture des langues rares par des natifs ; test sur iPhone.
6. **Hébergement** : dépôt privé (le code et les prompts sont visibles aujourd'hui) + Cloudflare Pages ; nom de domaine (ex. c-plie.fr, ~10 €/an).
7. **Mesure + support** : statistiques respectueuses du RGPD (taux scan → paiement), adresse e-mail de support.
8. **Lancement** : compte TikTok, vidéos avec le mode pub (?pub=1), page de présentation.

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

## Étape 3 — La vraie appli (MVP) : DÉMARRÉE le 6 déc. 2026

Point fait avec l'utilisateur : la démo ne lit aucun courrier (tout est préparé à la main). Il a validé de passer au « moteur ».

### Exigence ajoutée : toutes les langues (demande de l'utilisateur)

Beaucoup d'étrangers utiliseront l'appli.
- **Comprendre** : l'utilisateur peut écrire ses questions dans sa langue ou en français approximatif. Le modèle d'IA le gère nativement : ne jamais corriger ni juger son français.
- **Expliquer** : le résumé, les risques et les solutions sont donnés dans la langue choisie par l'utilisateur (simple paramètre envoyé à l'IA).
- **Répondre à l'administration** : la lettre reste **en français** (c'est la langue de l'administration), avec une traduction affichée à côté pour que l'utilisateur comprenne ce qu'il envoie.
- **Interface** : traduire les textes de l'appli. Langues prioritaires (à confirmer avec des chiffres INSEE avant de figer) : français, arabe, anglais, espagnol, portugais, turc, roumain, ukrainien/russe, chinois, dari/pachto. L'arabe et le dari s'écrivent de droite à gauche (mise en page RTL).
- Choix de la langue au 1er lancement (détectée automatiquement depuis le téléphone, modifiable).

### Où on en est (7 déc. 2026)
1. FAIT : scanner réel (caméra, photos, PDF, plusieurs pages), langues, banc d'essai.
2. FAIT : « Régler ce courrier » (questions → solution → lettre prête). À VALIDER : relancer le banc sur PLIE-001 à 010, répondre aux questions selon « Situation réelle » du corrigé, comparer.
3. À FAIRE (ordre) : détecteur d'arnaques → scan de plusieurs courriers d'un coup → « Partager → C-Plié » (PWA share target + écran d'explication) → connexion boîte mail (plus tard : audit Google, RGPD).
4. Bloqué par l'utilisateur : clé Anthropic + Worker Cloudflare (`moteur/INSTALLER.md`), puis mettre l'adresse dans `ENGINE_URL`.

### Plan technique du moteur

- Hébergement gratuit : **Cloudflare Workers** (fonction serveur), déployée depuis GitHub par une GitHub Action. La clé d'API est un **secret GitHub**, jamais dans le code.
- IA : API Claude d'Anthropic, lecture de la photo ou du PDF, réponse en JSON (organisme, type, montant, date limite, risque, résumé, langue).
- 1er test : photo → vraie explication, affichée dans la démo.

## Ancien plan de l'étape 3 (toujours valable)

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

## Statistiques (FAIT le 23 déc. 2026)
- Compteurs anonymes dans le Worker `c-plie` (Durable Object `Stats`, clé secrète `STATS_KEY`), page `/tableau`, liens suivis `/v/<nom>`.
- À faire avant le lancement public : décrire ces compteurs dans la politique de confidentialité (provenance gardée 30 jours sur le téléphone, aucun identifiant), ajouter un moyen de les refuser, et faire vérifier par l'avocat si l'exemption de consentement « mesure d'audience » de la CNIL s'applique.

## Pages légales (23 déc. 2026)
- `/confidentialite` et `/conditions` en ligne (sources `prototype/src/confidentialite.html`, `conditions.html`), refus des statistiques possible. Avant les ventes réelles : identité de l'éditeur, adresse de contact, conditions de vente (rétractation, médiateur…), relecture par son père avocat.
