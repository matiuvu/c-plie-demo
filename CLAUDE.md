# C-Plié IA — consignes pour Claude Code

Lis ce fichier en entier avant de toucher au code. Ensuite lis « Où on en est » dans `notes/FEUILLE-DE-ROUTE.md`, et la fin de `notes/HISTORIQUE.md` (ce que l'utilisateur a aimé ou rejeté).

## Avant de travailler, charge le skill du sujet

Le détail de chaque sujet est dans `.claude/skills/`, avec des outils déjà prêts : ils évitent de refaire à chaque session ce qui a déjà été fait, et de ramener une idée qu'il a refusée. **Charge le skill avant de modifier, pas après.**

| Tu vas… | Skill |
| --- | --- |
| changer ce qui se voit : écran, carte, bouton, objet, animation | `cplie-design`, avec `frontend-design` |
| écrire ou changer un texte, même un bouton ; préparer TikTok | `cplie-mots` |
| toucher au moteur, à l'IA, au paiement, aux limites, à ce qui est gardé, ou à une fonction existante | `cplie-moteur` |
| voir un écran comme lui, ou préparer une image à lui envoyer | `cplie-photos` |
| vérifier que rien n'est cassé | `cplie-essais` |
| vérifier que l'appli reste rapide | `cplie-vitesse` |
| enregistrer, mettre en ligne, vérifier le vrai site, revenir en arrière | `cplie-en-ligne` |

Quand une décision est prise avec lui, l'écrire tout de suite dans le skill concerné (une ligne, la date, la raison), et ce qu'il a dit dans `notes/HISTORIQUE.md`.

## Qui tu aides et comment travailler avec lui

- Un entrepreneur français, **débutant complet** en code. Il a peu de mémoire, **aucun budget**, **pas d'ordinateur** : il fait tout depuis son **téléphone Android**.
- Il veut que tu sois **très autonome et franc**, et que tu agisses en expert de A à Z : produit, UI/UX, code, lancement, marketing TikTok.
- Il juge **sur son téléphone, avec des captures d'écran** : 360×648, en **mode sombre**. Teste là d'abord, puis en 390×633 et 360×592.
- **Des maquettes d'abord, toujours** (28 déc. 2026). Pour tout changement de design : deux ou trois écrans dessinés en image, il corrige, et **rien n'est codé dans l'appli avant qu'il dise que la maquette est parfaite**. Il a vu son quota partir dans un style complet qu'il a refusé. Peu d'écrans, peu d'outils, des messages courts.
- Il avance **étape par étape**. Une étape à la fois, puis tu lui montres le résultat.
- Parle-lui en français simple, avec des messages courts. Pas de jargon. Si une étape doit être faite par lui (réglage GitHub, paiement, compte), donne-lui les étapes exactes, bouton par bouton, sur téléphone.
- Il n'aime pas : ce qui est simpliste, ce qui fait « 2008 », les pages surchargées (« trop d'informations »), ce qui tourne uniquement autour de la CAF et des amendes.
- Il aime : le premium, le « waouh » en 30 secondes, l'agréable, l'addictif, l'intuitif, les animations soignées.
- **Simplifier ne veut pas dire éteindre.** Une refonte propre mais sans effets a été refusée (24 déc. 2026) : « on a perdu tout nos effet wahwe ». Avant de remplacer un écran qu'il aimait, montre-lui le nouveau à côté de l'ancien.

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
  - La démo (courriers fictifs) montre la solution débloquée, sans payer. **Elle passe quand même par la page de l'offre** (demande du fondateur, 26 déc. 2026 : « je peux pas voir la page de paiement après le glissement ») : vraies cartes, vrais prix, et le bouton « Continuer la démo · Rien à payer » (`ofVa` dans `20-offre.js`). Jamais de paiement, de Stripe chargé ni d'abonnement activé par un exemple.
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
- **Ne jamais dépenser son crédit IA pour des essais.** Il l'a vu fondre à cause des tests et a bloqué la limite lui-même (24 déc. 2026). Tous les essais se font avec les réponses gardées dans `tests/` et le verrou `tests/sans-ia.js`. Un appel réel (routes `/`, `/lignes`, `step`) demande son accord avant, avec le prix annoncé.

## Ce qui existe

- **Fichiers générés, à ne jamais éditer à la main** : `index.html`, `sw.js`, `assets/app.<empreinte>.css|js`, `assets/langues.<empreinte>.js`, `moteur/worker.js`, `tableau.html`, `confidentialite.html`, `conditions.html`, `maj.html`, `verif.html`, `garder.html`. Ils sortent de `python3 prototype/build.py` (à lancer après chaque modification).
- `prototype/src/` : les sources.
  - `js/*.js` : l'appli, un fichier par sujet, assemblés dans l'ordre des noms en **un seul script** (vanilla JS, sans framework). Repères : `05-gestes`, `06-effets` (reflets, inclinaison, lettre qui se lit), `10-bienvenue`, `11-mode` (le mode d'emploi, en bas de la bienvenue), `12-camera`, `19-formules` (les formules et leurs cartes), `20-offre` (offre, paiement, « C'est plié »), `30-memoire` (courriers gardés, relances), `31-surligne` (la lettre en haut de page et le surligneur), `32-fiche`, `33-preuves` (« Mon dossier de preuves »), `34-accueil`, `36-onglets` (À faire, Mes papiers), `38-profil`, `50-moteur` (appel de l'IA), `52-forme` (courrier, e-mail, SMS ou arnaque), `54-verif` (« Vérifier un message »), `55-exemples`, `56-garder` (« Garder ou jeter ? »), `60-resultat`, `62-scanner`, `70-dossier` (questions, solution, lettre), `80-noyau` (écrans, fenêtres, gestes), `90-compte`, `95-depart`.
  - `css/*.css` : les styles, un fichier par écran. `00-base.css` = couleurs, tailles, espaces ; `10-elements.css` = éléments communs ; `12-effets.css` = les mouvements ; `14-surligneur.css` = le surligneur (écrit par `brand/scripts/surligneur.py`) ; `31-lettre.css` = la page d'un courrier.
  - `commun.js` : fonctions partagées avec le moteur. `prompts.js` : les consignes de l'IA (moteur seulement ; éditer `moteur/worker.src.js`, jamais `worker.js`).
  - `i18n.js` : 40 langues, dans un fichier à part, chargé seulement si besoin. `icons.json` : icônes Lucide. `exemples.json` : généré par `demo/src/geometrie.py`.
  - `shell.html` : la page. `verif.html` et `garder.html` : les liens courts `/verif` et `/garder`. `sw.js` : ouverture instantanée et hors ligne. `legal.html` : le cadre des pages Confidentialité et Conditions.
- `prototype/arrivee.js` : lancé par `build.py`, écrit la page de bienvenue d'avance dans `index.html` (voir Vitesse).
- `demo/` : les 5 courriers **fictifs** (`saisie`, `recouv`, `caf`, `amende`, `impots`). Sources dans `demo/src/`.
- `tests/` : les essais sans IA (verrou, réponses gardées de courriers inventés, parcours rejoué, inscription, offre, SMS et arnaques, « Vérifier un message », « Garder ou jeter ? », dossier de preuves, page d'arrivée, moteur). Mode d'emploi dans son `LISEZMOI.md`.
- `brand/objets/` : les objets de l'appli (planches découpées par `metal.py`, les anciennes par `canva.py`) et l'atelier Blender (photos d'exemple, lettre pliée de l'accueil). Mode d'emploi dans son `LISEZMOI.md`.
- `brand/` : la recherche de logo (`svg/`, `planches/`, `scripts/`, `fonts/`). `scripts/partage.js` dessine l'image qui s'affiche quand on partage un lien (`assets/partage*.jpg`) et les icônes des raccourcis.
- `design/maquettes-canvas/` et `maquettes/` : anciennes maquettes, référence seulement.
- `notes/` : l'historique, les faits juridiques vérifiés et la feuille de route.
- `.claude/skills/` : les consignes par sujet et leurs outils (`scripts/`). `cplie-photos/scripts/base.js` est la base commune : site servi en local, faux téléphone, verrou contre l'IA, contrôle des textes et des boutons.

### Architecture

- État global `S` (écran, pile, thème, premium, courrier réel `S.real`, courrier ouvert `S.dosId`…).
- Trois endroits en bas : Accueil, Scanner, Papiers. « À faire » (la cloche) et « Profil » (le rond) s'ouvrent par-dessus.
- Écrans dans `V.*` : `bienvenue`, `accueil`, `scan`, `lecture`, `reel` (résultat), `dossier` (questions puis solution), `fiche`, `preuves` (le dossier de preuves), `calendrier` (À faire), `historique` (Mes papiers), `profil`, `lot`, `verif` et `verdict` (« Vérifier un message »), `garder` (« Garder ou jeter ? »).
- **Le lien ouvre toujours la page de bienvenue** (demande du fondateur, 24 déc. 2026), même pour quelqu'un déjà venu : son bouton du haut devient alors « Mes courriers ». `DIRECTE` (`shell.html`, calculé avant le premier affichage) donne les cas où l'appli s'ouvre tout droit : appli installée, page rechargée, retour de paiement, `?app` dans l'adresse (rappels d'agenda, essais), `?scan` (raccourci de l'icône), `?suite` (la personne arrive du navigateur de TikTok ou d'Instagram, voir Comptes) ou `?verif` et `?garder` (les deux outils gratuits, même à la première visite).
- `render(dir)`, `go(screen)`, `back()`, `rerender()`. `after()` lance ce qui dépend de l'écran affiché.
- Un seul écouteur de clics : `data-go`, `data-act`, `data-dosact`, `data-dos`, `data-tab`…
- `sheet(html)` / `closeSheet()` pour les fenêtres du bas, `toast()` pour les petits messages.
- Une classe CSS doit être écrite **en entier** dans le JS, sinon `build.py` retire son style.
- Un nom global n'existe qu'une fois dans tout `prototype/src/js` (un seul script), et une classe CSS trop courte ou trop générale finit par toucher un autre écran.
- Pas de `(?<=` ni de `(?<!` dans le code : les iPhone d'avant 2023 ne les lisent pas et la page reste vide.
- Animer seulement `transform` et `opacity`, rien qui tourne au repos, tout éteint si la personne demande moins d'animations (`RM()`).

### La boucle de travail

1. Modifier les sources, puis `python3 prototype/build.py`.
2. `node .claude/skills/cplie-photos/scripts/photo.js <dossier> '<scène>'`, et **regarder l'image**.
3. `node .claude/skills/cplie-essais/scripts/essais.mjs <essais concernés>`.
4. Commit, push sur la branche de travail (sauvegarde). `main` = le vrai site : seulement avec son accord, à chaque fois.

- **Adresse à lui donner : `https://app.c-plie.workers.dev/`**. Secours s'il voit une ancienne version : `https://app.c-plie.workers.dev/maj`.

## Priorité immédiate

**En ligne** (`main`, `da388c0`, 26 déc. 2026 au soir) : objets en deux métaux, page de l'offre (3e version), page de bienvenue instantanée, résultat plus clair, « Vérifier un message », « Garder ou jeter ? ».

**Sur la branche de travail, pas encore en ligne** : le nouveau style « **Ton courrier, surligné** » sur toute l'appli (27 et 28 déc. 2026 : la vraie lettre en haut, le surligneur sur ce qui compte, une grande phrase simple, **nos couleurs violet et menthe**, une seule police), les quatre formules et l'année sur la page de l'offre, le dos des cartes en métal gravé, les phrases selon le courrier, le dossier de preuves, la correction de « Ils te réclament » sur un remboursement, et un moteur qui sait encaisser l'année (essayé sans argent réel, pas encore envoyé sur Cloudflare).

**Refusé le 28 déc. 2026** : le style « Ton courrier, surligné » en violet nuit, construit sur toute l'appli (« elle fait toujours trop IA, la qualité UI/UX n'est pas au rendez-vous »). Ne pas le mettre en ligne. On repart de maquettes.

**Refusés le 27 déc. 2026** : l'affiche, les étiquettes à la machine et le métal sur toutes les pages (« ça fait encore IA, on comprend pas tout ») ; le noir et le surligneur jaune (« garde nos codes couleur »).

Dans l'ordre :

1. **Son avis sur le nouveau style** (et son choix du violet, 1 « nuit » ou 2 « vif »), l'ancien et le nouveau côte à côte, puis la mise en ligne avec son accord.
2. **Devenir irremplaçable** (la question de ses deux amis : « pourquoi payer si une IA gratuite le fait ? ») : le dossier de preuves est fait (27 déc. 2026, pas en ligne) ; l'envoi sans imprimante est maintenant un choix visible ; restent les rappels sur le téléphone avant la date limite.
3. Ses choix sur les prix (Premium 4,99 ou 6,99 €, Famille, Assistant), puis la mise en ligne et l'envoi du moteur, chacun avec son accord.
4. **Un vrai essai de l'IA** avec les nouvelles consignes, seulement avec son accord et le prix annoncé.
5. Avant de vendre : relecture juridique par son père, contact de l'éditeur, nom de domaine. Puis TikTok, avec `/verif` et `/garder`.

Le détail est dans `notes/FEUILLE-DE-ROUTE.md`, « Où on en est ».
