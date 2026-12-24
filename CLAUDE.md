# C-Plié IA — consignes pour Claude Code

Lis ce fichier en entier avant de toucher au code. Ensuite lis `notes/HISTORIQUE.md` (ce que l'utilisateur a aimé ou rejeté) et `notes/FEUILLE-DE-ROUTE.md` (quoi faire ensuite).

## Qui tu aides et comment travailler avec lui

- Un entrepreneur français, **débutant complet** en code. Il a peu de mémoire, **aucun budget**, **pas d'ordinateur** : il fait tout depuis son **téléphone Android**.
- Il veut que tu sois **très autonome et franc**, et que tu agisses en expert de A à Z : produit, UI/UX, code, lancement, marketing TikTok.
- Il juge **sur son téléphone, avec des captures d'écran**. Teste toujours en largeur mobile (390×633 et 360×592).
- Il avance **étape par étape**. Une étape à la fois, puis tu lui montres le résultat.
- Parle-lui en français simple, avec des messages courts. Pas de jargon. Si une étape doit être faite par lui (réglage GitHub, paiement, compte), donne-lui les étapes exactes, bouton par bouton, sur téléphone.
- Il n'aime pas : ce qui est simpliste, ce qui fait « 2008 », les pages surchargées (« trop d'informations »), ce qui tourne uniquement autour de la CAF et des amendes.
- Il aime : le premium, le « waouh » en 30 secondes, l'agréable, l'addictif, l'intuitif, les animations soignées.

## Le produit

**C-Plié IA** (se lit « c'est plié »). Tu photographies **n'importe quel courrier administratif**. L'appli :

1. l'explique en mots simples ;
2. montre le montant, la date limite et le risque ;
3. propose des solutions ;
4. prépare la réponse (lettre, e-mail, pièces jointes).

- **Positionnement** : pour tous ceux qui détestent la paperasse. Ce n'est pas une appli « CAF » ou « amendes », ce ne sont que des exemples.
- **Modèle économique** : l'analyse est gratuite, les solutions et les lettres sont payantes.
  - **1,99 €** par courrier ; abonnement Premium **4,99 €/mois** (le fondateur hésite avec 6,99 € : prix à confirmer).
  - **Rien d'offert** (décision du 12 déc. 2026 : le gratuit baisse la conversion). Seule l'analyse reste gratuite.
  - La démo (courriers fictifs) montre la solution débloquée, avec un bouton « Voir la solution (démo gratuite) ».
  - **Stratégie validée avec son père (avocat) : la micro-entreprise se crée APRÈS les premières ventes** (« pas de vente, pas d'entreprise »). Ne plus la proposer comme première étape.
- **Ressort de vente** : on montre le danger (l'argent perdu, la majoration), puis la solution, qui est verrouillée derrière Premium. Le gain doit sauter aux yeux (« Tu allais payer 69 € de trop »).

## Règles non négociables

- **Aucun logo officiel** : pas de Marianne, pas de logo CAF, ANTAI ou impots.gouv. Les organismes sont représentés par leur nom et une couleur, avec la mention « C-Plié n'est pas affilié ».
- **Aucun faux avis, faux témoignage ou faux chiffre d'utilisateurs.**
- **Données de démo clairement marquées comme fictives.** Exemples utilisés : Inès Moreau, Arvel, Lumio Télécom, `contact@arvel.example`.
- **Ne jamais inventer un fait juridique.**
  - Chaque article de loi cité doit être vérifié sur Légifrance ou service-public.fr.
  - La liste déjà vérifiée est dans `notes/FAITS-JURIDIQUES.md`. Revérifie-la avant le lancement, car les textes changent.
- **Ne jamais publier les photos de vrais courriers de l'utilisateur** (données personnelles). Le dépôt doit être public pour GitHub Pages.
- **Ne pas ajouter de clé API ou de secret dans le dépôt.**

## Ce qui existe

- `index.html` (racine) : le prototype complet, en **un seul fichier**, généré. **Ne pas l'éditer à la main.**
- `prototype/src/` : les sources du prototype.
  - `app.js` : écrans, données de démo, lettres, paywall.
  - `prompts.js` : les consignes de l'IA (analyse, questions, solution). Copiées aussi dans `moteur/worker.js` par `build.py` (éditer `moteur/worker.src.js`, jamais `worker.js`).
  - `style.css`
  - `paper.css` : les courriers réalistes du scanner, écrits à l'échelle 1×.
  - `icons.json` : les icônes Lucide.
  - `shell.html` : la page autour du téléphone.
- `prototype/build.py` : assemble les sources en `index.html`. Lance `python3 prototype/build.py` après chaque modification.
- `brand/` : la recherche de logo.
  - `svg/` : les 4 icônes vectorielles.
  - `planches/` : les PNG de présentation.
  - `scripts/` : `icons.py` génère les SVG, `board.py` les planches, `shot.py` fait la capture avec Playwright.
  - `fonts/` : Bricolage Grotesque et Onest (licence OFL).
  - Si `brand/planches/` ou `index.html` manquent (version légère du zip), régénère-les :
    `python3 brand/scripts/board.py` (il faut Playwright et Chromium) et `python3 prototype/build.py`.
- `design/maquettes-canvas/` : les anciennes maquettes de design (landing, vitrine, écrans). C'est une référence seulement : ce sont des fichiers `.dc.html` d'un outil de design de Claude.
- `notes/` : l'historique, les faits juridiques vérifiés et la feuille de route.

### Architecture du prototype (vanilla JS, sans framework)

**Navigation et rendu**
- État global `S` (écran, pile, document en cours, solution choisie, profil, pièces jointes, premium…).
- Écrans dans `V.*` : `bienvenue`, `accueil`, `scan`, `analyse`, `resultat`, `solutions`, `reponse`, `regle`, calendrier, etc.
- `render(dir)`, `go(screen)`, `back()`, `rerender()`.
- `after()` lance les animations de l'écran affiché.
- Délégation d'événements par attributs : `data-go`, `data-act`, `data-open`, `data-sol`, `data-scan`, `data-law`, `data-edit`, `data-att`…
- `sheet(html)` / `closeSheet()` pour les panneaux du bas, `toast()` pour les notifications.

**Les 4 courriers d'exemple**
- `DOCS` contient `caf` (trop-perçu APL), `amende` (radar), `recouv` (mise en demeure avec 69 € de frais illégaux) et `impots` (avis d'impôt).
- `PAPER` contient les courriers en HTML et `SCANS` les données de l'analyse « rayons X ».

**Danger, solution et paiement**
- `FIND` / `findCard()` : la carte danger → solution.
- `paywall()` : le panneau d'abonnement.
- `unlocked()` vérifie le premium ou le courrier offert.

**Solutions et lettres**
- `SOLS` : 5 solutions CAF, 4 solutions dette.
- `CONTACT` : 3230 pour la CAF, 3039 (numéro national d'accès au droit) pour les dettes.
- `letterText()`, `mailSubject()`, `mailBody()`, `letterHTML()` : les lettres sont pré-remplies avec le profil, et les champs sont modifiables au toucher.

**Outils affichés selon le courrier**
- `LAWS` / `law()` / `lawSheet()` : les puces « article de loi » cliquables.
- Pour l'amende : `map3d()` / `mapInit()` (carte 3D animée du radar, « reconstitution »), `speedo()`, `pointsCard()`, `WHO` (qui conduisait), `telepayBox()` (numéro de télépaiement et clé à copier).

**Envoi**
- `sendSheet()` : bouton `mailto:` pré-rempli et pièces jointes.
- Le `mailto:` est bloqué dans la visionneuse claude.ai, mais il marche sur un vrai site.

## Comment tester

- `python3 prototype/build.py`, puis ouvre `index.html`.
- Avec Playwright, fais des captures en 390×633 et 360×592.
- Vérifie qu'aucun texte ne déborde ou ne se chevauche, et qu'il n'y a aucune erreur dans la console.
- Android impose une taille de police minimum (~8 px). D'où le ×3 de `paper.css`, à garder.

## Mise en ligne (GitHub Pages)

- Dépôt : `matiuvu/c-plie-demo`. Il doit être **public** : GitHub Pages gratuit ne marche pas sur un dépôt privé.
- Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
- URL attendue : `https://matiuvu.github.io/c-plie-demo/`.
- C'est là que l'utilisateur pourra tester pour de vrai l'ouverture de l'e-mail, l'import de PDF et la caméra.
- **Adresse principale (à donner à l'utilisateur) : `https://app.c-plie.workers.dev/`** — worker Cloudflare `app` (`moteur/site.js`) qui sert la copie GitHub Pages en ajoutant `Permissions-Policy: payment` (sans lui, Chrome Android n'affiche pas Google Pay dans le paiement intégré) et `Cache-Control: no-cache`. Domaine déclaré chez Stripe (test). Après un push sur `main`, la nouvelle version y apparaît dès que GitHub Pages est à jour.
- Paiement : Stripe **classique** dans l'appli (`ui_mode: elements`, Managed Payments désactivé) avec Express Checkout (Google Pay / Apple Pay en 1 toucher) + carte. C-Plié est vendeur officiel : statut et TVA à valider avant le réel.
- Moteur et paiements : worker Cloudflare `c-plie` (`moteur/worker.js`, généré). Déploiement par l'API Cloudflare (multipart, `keep_bindings`).
- **Statistiques** : page `/tableau` (source `prototype/src/tableau.html`, générée par `build.py`), compteurs dans la classe `Stats` du worker (`/hit`, `/stats`). `keep_bindings` doit contenir `secret_text`, `plain_text` **et `durable_object_namespace`**. Clé `STATS_KEY` dans Cloudflare, jamais dans le dépôt. Aucun identifiant de visiteur ni contenu de courrier. Liens suivis : `/v/<nom>` (redirigés par `moteur/site.js`).
- **Analyse rapide** (23 déc. 2026) : avec `v: 2`, le worker lance deux lectures en même temps (`fastPrompt` = comprendre, diffusé en direct ; `readPrompt` = recopier) réunies par `mergeRead`. L'animation du scanner démarre dès les trouvailles (`R.part`). `realPrompt` reste le chemin de secours. Mesuré : 9 à 23 s côté moteur contre 16 à 45 s. Le mode rapide payant de l'API est refusé par quota sur ce compte et coûte le double.
- **Suivi des affaires** : `affKey/affOf/dosHeads/affNow/affHist` dans `app.js`. Une affaire = les courriers qui partagent `aff`. L'IA reçoit un résumé des 12 dernières affaires (`affList`) et répond `suite` ; la personne peut séparer ou relier à la main. Tout est gardé sur le téléphone : si ce qui est gardé ou envoyé change, mettre à jour `confidentialite.html`.
- **Réponse gardée** : `REP_K` (`cplie-rep`), `repSave/openAnswer/ansState` dans `app.js` : analyse + questions + solution + lettre modifiée, 60 courriers au plus (photo : voir plus bas). « Réponse prête », la carte « Maintenant » et le bouton de la fiche ouvrent la réponse. Un courrier payé ne se repaie pas.
- **Animation du scanner** : les cases du bas restent vides et se remplissent une par une avec le surligneur (`land` dans `rxFind`). Ne pas les remplir à l'avance (demande de l'utilisateur).
- **Surligneur exact** (vrais courriers) : `textBlocks` découpe la page redressée en morceaux de lignes, `blockSheets` les numérote sur une planche, la route `/lignes` du worker les fait recopier (petit modèle rapide, ~2 s, en fond), `lnFind/lnBox` posent le surligneur sur les mots de `zones[].texte`. En cas d'échec : `rxSnap` (position estimée). Mesuré sur 4 photos fictives de travers, 2 passages : 30 bien placés sur 32, contre 23 à 26 avant.
- **Photos gardées** : seulement si la personne dit oui (`cplie-garde`, carte sur le résultat ou Profil), dans IndexedDB `cplie-docs` (`docKeep/docPages/docSheet`). Papier perdu : `openNoDoc` repart de la fiche.
- **Exemples essayés** : une fiche chacun dans `EX_K` (`cplie-ex`, id `ex-<nom>`), jamais comptés dans les gains ni envoyés à l'IA.
- **Verrou du paiement** : `entitled()` dans le worker. La route `step` (questions, solution) exige une preuve envoyée dans `pay` : `pid` (courrier payé, `pi_`/`cs_`, 30 appels au plus), `cus` (abonnement actif) ou `t` (compte abonné ou administrateur). Sinon `402 unpaid` et l'appli rouvre l'offre. Les courriers payés non utilisés sont dans `cplie-pids`.
- **Système de design** (24 déc. 2026) : `prototype/src/ui/zz-zsys.css`, chargé en dernier, est LA référence des éléments communs (en-têtes, barre du bas, boutons, étiquettes, titres de section, lignes, interrupteurs, fenêtres). Un nouvel écran réutilise ces éléments, il n'en invente pas. Polices : Bricolage Grotesque (titres, gros montants) et Onest (tout le reste). Tailles : 11 12 13 14 15 16 17 20 22 24 26 28 32 34 36 40 46 54. Rayons : 10 12 14 16 18 20 22 24, 99 = pilule. Carte violette = bouton blanc (`.btn.on-v`). Icône d'un courrier = son objet 3D (thème), jamais une initiale. Les 4 exemples restent toujours sur l'accueil, sans compte à rebours. Une lettre partie va dans « On attend leur réponse », pas dans « Réglés ».
- **Objets et cadres** (24 déc. 2026) : `prototype/src/ui/zz-zzob.css` (chargé après `zz-zsys.css`) + `ob(nom, taille)` (classe `.o3`) dans `app.js`. 30 objets 3D maison (`brand/objets`, Blender ; mode d'emploi dans son `LISEZMOI.md`) réunis dans `assets/objets.webp`. Trois cadres seulement : la **feuille au coin plié** = un courrier (`feuillet/feuilletX`), la **pochette** = un dossier (`.po`), le **carreau** = un réglage (`.be`). La couleur du coin dit l'état : violet en cours, orange bientôt, rouge urgent, menthe plié (`etatOf`). Titres jamais coupés avec « … » : `net()` coupe entre deux mots, `orgCourt()` raccourcit l'organisme. Une classe CSS doit être écrite en entier dans `app.js`, sinon `build.py` la retire.
- **Relance** (23 déc. 2026) : `relInfo/relSol/openRelance/relCard/relDue` dans `app.js`. Après l'envoi : `x.sentAt`, `x.wait` (champ `silence` de la solution : jours, action `relancer`/`recours`/`rien`, conseil), `x.rel` (relances parties). 1re relance écrite sur le téléphone (gratuite, sans ajout juridique) avec la copie exacte de la lettre (`rep.envoi`). Ensuite : l'IA prépare l'étape d'après. Le dossier de relance est rangé dans `rep.rel`, la réponse d'origine n'est jamais remplacée. Pas de notification : seulement l'appli et l'agenda (`relAgenda`).
- **Budget IA** : chaque appel est chiffré (table `cost`), plafond par jour réglable dans `/tableau` (5 $ par défaut). Au-delà, l'analyse gratuite répond `busy` ; ce qui est payé continue. 60 analyses par jour et par connexion (empreinte brouillée, effacée). Changer `PRICE` si le modèle change.
- **Comptes** : connexion Google (route `/auth` du worker, tables `user`/`ses` dans la classe `Stats`, instance `comptes`). Identifiant public Google dans `prototype/src/google-id.txt` (vide = comptes masqués) ET dans la variable Cloudflare `GOOGLE_ID`. L'e-mail administrateur est le secret Cloudflare `ADMIN_EMAIL` : **ne jamais l'écrire dans le dépôt** (public). Dès la première connexion de l'administrateur, l'ancien lien privé `STATS_KEY` est refusé.

## Priorité immédiate

Voir `notes/FEUILLE-DE-ROUTE.md`. En bref :

1. Mettre le site en ligne et lui donner le lien.
2. Logo choisi et intégré (« Ruban lumière » + nom en Syne dégradé). Prochaine étape : finitions du prototype (étape 2 de la feuille de route).
