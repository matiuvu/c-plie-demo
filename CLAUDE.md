# C-Plié IA — consignes pour Claude Code

Lis ce fichier en entier avant de toucher au code. Ensuite lis `notes/HISTORIQUE.md` (ce que l'utilisateur a aimé ou rejeté) et `notes/FEUILLE-DE-ROUTE.md` (quoi faire ensuite).

## Qui tu aides et comment travailler avec lui

- Un entrepreneur français, **débutant complet** en code. Il a peu de mémoire, **aucun budget**, **pas d'ordinateur** : il fait tout depuis son **téléphone Android**.
- Il veut que tu sois **très autonome et franc**, et que tu agisses en expert de A à Z : produit, UI/UX, code, lancement, marketing TikTok.
- Il juge **sur son téléphone, avec des captures d'écran** : 360×648, en **mode sombre**. Teste là d'abord, puis en 390×633 et 360×592.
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
  - `js/*.js` : l'appli, un fichier par sujet, assemblés dans l'ordre des noms en **un seul script** (vanilla JS, sans framework). Repères : `05-gestes`, `06-effets` (reflets, inclinaison, lettre qui se lit, jauge), `10-bienvenue`, `11-mode` (le mode d'emploi, en bas de la bienvenue), `12-camera`, `19-formules` (les formules et leurs cartes), `20-offre` (offre, paiement, « C'est plié »), `30-memoire` (courriers gardés, relances), `32-fiche`, `34-accueil`, `36-onglets` (À faire, Mes papiers), `38-profil`, `50-moteur` (appel de l'IA), `52-forme` (courrier, e-mail, SMS ou arnaque), `54-verif` (« Vérifier un message »), `55-exemples`, `56-garder` (« Garder ou jeter ? »), `60-resultat`, `62-scanner`, `70-dossier` (questions, solution, lettre), `80-noyau` (écrans, fenêtres, gestes), `90-compte`, `95-depart`.
  - `css/*.css` : les styles, un fichier par écran. `00-base.css` = couleurs, tailles, espaces ; `10-elements.css` = éléments communs ; `12-effets.css` = les mouvements.
  - `commun.js` : fonctions partagées avec le moteur. `prompts.js` : les consignes de l'IA (moteur seulement ; éditer `moteur/worker.src.js`, jamais `worker.js`).
  - `i18n.js` : 40 langues, dans un fichier à part, chargé seulement si besoin. `icons.json` : icônes Lucide. `exemples.json` : généré par `demo/src/geometrie.py`.
  - `shell.html` : la page. `verif.html` et `garder.html` : les liens courts `/verif` et `/garder`. `sw.js` : ouverture instantanée et hors ligne. `legal.html` : le cadre des pages Confidentialité et Conditions.
- `prototype/arrivee.js` : lancé par `build.py`, écrit la page de bienvenue d'avance dans `index.html` (voir Vitesse).
- `demo/` : les 5 courriers **fictifs** (`saisie`, `recouv`, `caf`, `amende`, `impots`). Sources dans `demo/src/`.
- `tests/` : les essais sans IA (verrou, réponses gardées de courriers inventés, parcours rejoué, inscription, offre, SMS et arnaques, « Vérifier un message », « Garder ou jeter ? », page d'arrivée, moteur). Mode d'emploi dans son `LISEZMOI.md`.
- `brand/objets/` : les objets de l'appli (planches découpées par `metal.py`, les anciennes par `canva.py`) et l'atelier Blender (photos d'exemple, lettre pliée de l'accueil). Mode d'emploi dans son `LISEZMOI.md`.
- `brand/` : la recherche de logo (`svg/`, `planches/`, `scripts/`, `fonts/`). `scripts/partage.js` dessine l'image qui s'affiche quand on partage un lien (`assets/partage*.jpg`) et les icônes des raccourcis.
- `design/maquettes-canvas/` et `maquettes/` : anciennes maquettes, référence seulement.
- `notes/` : l'historique, les faits juridiques vérifiés et la feuille de route.

### Architecture

- État global `S` (écran, pile, thème, premium, courrier réel `S.real`, courrier ouvert `S.dosId`…).
- Écrans dans `V.*` : `bienvenue`, `accueil`, `scan`, `lecture`, `reel` (résultat), `dossier` (questions puis solution), `fiche`, `calendrier` (À faire), `historique` (Mes papiers), `profil`, `lot`, `verif` et `verdict` (« Vérifier un message »), `garder` (« Garder ou jeter ? »).
- **Le lien ouvre toujours la page de bienvenue** (demande du fondateur, 24 déc. 2026), même pour quelqu'un déjà venu : son bouton du haut devient alors « Mes courriers ». `DIRECTE` (`shell.html`, calculé avant le premier affichage) donne les cas où l'appli s'ouvre tout droit : appli installée, page rechargée, retour de paiement, `?app` dans l'adresse (rappels d'agenda, essais), `?scan` (raccourci de l'icône), `?suite` (la personne arrive du navigateur de TikTok ou d'Instagram, voir Comptes) ou `?verif` et `?garder` (les deux outils gratuits, même à la première visite).
- **Mode d'emploi** (demande du fondateur, 24 déc. 2026 ; `js/11-mode.js`, `css/42-mode.css`) : une feuille en bas de la bienvenue, qui dépasse toujours de 48 px (`--pk`). On l'ouvre en touchant sa barre ou en faisant défiler, depuis Profil (« Mode d'emploi ») et depuis Importer (« Un e-mail ou un SMS »).
  - **Tout ce qu'il dit doit rester vrai.** Si une façon de scanner change, changer aussi `mdPas` (les étapes écrites) et `mdFilm` (le petit film du téléphone). « Partager vers C-Plié » n'existe que sur Chrome Android avec l'appli installée ; ailleurs il montre Scanner puis Importer.
  - **Un e-mail = une capture d'écran défilante** (25 déc. 2026), jamais du texte sélectionné : le fondateur a essayé, il manquait du texte et toutes les images. Secours : imprimer le mail en PDF. Les boutons changent selon le téléphone (`SAMSUNG`, `ANDRO`, iPhone).
  - **La double flèche vient du téléphone, juste après la capture, pas de la boîte mail** : il la cherchait dans son mail. Le texte (`mdPas`) et la bulle du film (`.md-bu`) le disent tous les deux.
  - **« Je vérifie »** : un faux SMS démonté sous ses yeux (`mdPiege`), puis cinq cases « Je traque aussi » (`mdTraque`, un papier et ce que C-Plié y trouve). Refusé : une croix rouge et une phrase plate.
  - **« Je prépare ta réponse »** (`mdReponse`) reprend le principe de « Je vérifie » : la réponse touchée s'envole dans la lettre, trois phrases sont nommées, puis « Réponse prête ». **« Et je te suis »** : le chemin d'un courrier (`mdChemin`) et « Je ne lâche rien » (`mdVeille`). Refusé avant : de petits logos dans des cadres, sans scène.
  - **Les questions** (`mdFaq`) : un objet 3D, la question, une réponse courte toujours visible, le détail à l'ouverture. Elles reprennent `confidentialite.html` et `conditions.html` : si l'un change, changer l'autre.
  - Écran étroit ou « Grand texte » : `@container me` à la fin de `42-mode.css`, pas `@media` (qui ignore « Grand texte »).
  - Les chapitres (`MD_CH`) se posent un par un après l'ouverture (`modePose`), sinon la page s'ouvre en 1,2 s au lieu de 0,7 s.
- `render(dir)`, `go(screen)`, `back()`, `rerender()`. `after()` lance ce qui dépend de l'écran affiché.
- Un seul écouteur de clics : `data-go`, `data-act`, `data-dosact`, `data-dos`, `data-tab`…
- `sheet(html)` / `closeSheet()` pour les fenêtres du bas, `toast()` pour les petits messages.
- Une classe CSS doit être écrite **en entier** dans le JS, sinon `build.py` retire son style.

### Le style « Nuit violette » (24 déc. 2026)

Règle du fondateur : « juste un design pro qui fait pas IA », **avec** l'effet waouh. S'inspirer du niveau de finition des grandes applis, **ne copier aucune** (Airbnb a été refusé). Deux excès déjà refusés : trop d'effets partout (« trop IA »), et tout plat (« plus de waouh »).

- **Le décor** : un ciel violet et menthe en haut de chaque écran (`--ciel`), sur un fond nuit violette (sombre) ou lavande très claire (clair). Des cartes sans contour, un rayon (`--r` 24), une marge (`--g` 16). Aucun gris neutre en mode sombre.
- **Deux polices** : **Bricolage Grotesque** (`--ft`) pour les titres et les montants, **Figtree** (`--f`) pour le texte. Le « f » de Bricolage lui déplaisait : `assets/fonts/titre.woff2` est notre version, avec un « f » redessiné (`brand/scripts/police-titre.py`). Ne pas la remplacer par l'originale.
- **Une matière forte : le violet métallisé** (`--mt`), un bloc par écran, plus le bouton principal (`.btn.mt`). Un reflet passe à l'arrivée, puis suit l'inclinaison du téléphone (`${reflet}`).
- **Un moment fort par écran** : la lettre de l'accueil se fait lire, la jauge d'À faire se remplit, les pochettes de Papiers, la révélation du gain (nuit, lueur menthe, ondes, pièces), les questions qui se disent mot après mot, la lettre verrouillée qui s'écrit.
- La couleur sert à dire un état : menthe = gagné ou plié, orange = bientôt, rouge = urgent, violet = lien ou action. Pas de fond de couleur par thème.
- **Les objets 3D** (`ob('voiture', 64)`, dans `assets/o/`) forment une seule famille : **deux métaux par objet** (26 déc. 2026, son avis attendu ; retour en arrière : `git revert ddb3726`) : un métal de couleur vive et satiné, un platine clair pour le reste ; l'or seulement pour l'argent. Formes exactes, peu de détails, arêtes nettes, une seule lumière blanche. C'est la finition des grandes applis de banque, et celle de ses cartes et de sa glissière. Posés directement sur la carte, jamais dans un carré de couleur. Un courrier = l'objet de son thème (`CATS` dans `36-onglets.js`), jamais une initiale.
  - Outil : `brand/objets/metal.py` (planches `metal-N.avif`). La demande exacte à redonner pour un nouvel objet est dans `brand/objets/LISEZMOI.md`. Prêts mais pas encore dans l'appli : `brand/objets/reserve/` (famille, sonnette, casque, pour les offres Famille et Assistant).
  - Remplacée : l'ancienne famille en émail satiné (planches Canva, `canva.py`). Son avis : « ils font trop dessin animé, pas pro ».
  - Refusés : les icônes au trait, les objets faits à la main dans Blender (« finitions mal faites »), le diamant pour l'abonnement (« exagéré »), la boîte aux lettres, la voiture rouge, une voiture réaliste seule au milieu d'objets jouets (« ça colle pas avec le reste »), tout violet (« fait mal à la tête »).
  - Choisis : l'abonnement = une carte de membre à son logo dans une enveloppe (`premium`), l'envoi = l'avion en métal dégradé violet et bleu (`envoi`), une couleur par objet.
  - Un nouvel objet se compare aux autres côte à côte, en clair et en sombre, avant de le lui montrer.
- **La glissière « Débloquer ma solution »** (demande du fondateur, 25 déc. 2026 ; `deverrou` dans `60-resultat.js`, gestes dans `05-gestes.js`, style dans `30-resultat.css`) : on glisse vers la droite comme pour déverrouiller un téléphone. Un simple toucher ou un geste arrêté en route suffit : elle finit seule et ouvre l'offre, avec un exemple aussi. Elle n'ouvre que l'offre, jamais un paiement direct. Droit aux questions seulement si c'est déjà payé ou compris dans Premium, et la glissière l'écrit alors à la place du prix ; sur le téléphone du fondateur (`cplie-moi`), la page se montre toujours, même avec Premium. C'est une pièce de métal (60 px) : rainure anodisée, liseré clair en haut, logement gravé au bout, prix sur la deuxième ligne. **Le rond est un médaillon à son logo** (son idée et son choix, 25 déc. 2026 ; `medaillon` dans `40-marque.js`) : émail nuit cerclé d'aluminium, le C du logo, et le point menthe devenu une flèche menthe qui sort par l'ouverture du C. Elle avance quand on tient le bouton ; au bout, un cadenas ouvert menthe. **En clair : violet nuit ; en sombre : platine avec une traînée violette** (son choix parmi trois), car le violet nuit s'y confondait avec la page. Refusées avant : toute violette (« trop simple, trop gros »), clé et cadenas brillants (« fait enfant et fait par l'IA »), versions plates (« finitions trop simples »). Autres essais gardés dans `brand/glissiere/`.
- **La page de l'offre** (3e version, 26 déc. 2026, son avis attendu ; `19-formules.js`, `20-offre.js`, `css/34-offre.css`) : une affiche plein écran, toujours sombre. Une carte en métal par formule, qu'on fait glisser du doigt (validé : « j'aime bien les cartes métalliques » et le glissement) ; touchée, elle se retourne et montre ses cinq avantages. Premium est violet, Famille platine en éventail, Assistant nuit et menthe, un seul courrier est une enveloppe timbrée. Tout suit la carte du milieu : la phrase, le ciel, la matière des lettres, la conversation, les prix, le bouton.
  - **L'ordre est celui d'une vente** : 1. l'enjeu en grand, une seule fois par courrier (« Si tu attends 180 € », puis « Aujourd'hui 45 € », `pwEnjeu` : le montant vient de `enjeu`, jamais une date inexacte ; un toucher le passe), et il reste ensuite dans la pastille du haut ; 2. la grande phrase (« Ils écrivent. Je réponds. ») ; 3. la carte et sa conversation (« Votre colis est bloqué », « Arnaque. Ne clique pas. ») ; 4. une phrase d'avantages ; 5. deux prix, l'année choisie d'avance, le prix de base barré et la remise ; 6. un seul bouton.
  - **La phrase a trois voix** (`AF`) : eux = la machine à écrire sur une bande de papier (police `Frappe`), toi = l'affiche blanche (police `Affiche`, tirée de Bricolage), moi = le métal de la carte. Ces deux polices ne servent que sur cette page (`brand/scripts/police-affiche.py`).
  - **On ne vend pas un nombre de lettres** (sa demande, 26 déc. 2026 : dix courriers, « ça paraît pas beaucoup ») : on vend ce que C-Plié fait (arnaques, erreurs, oublis). La limite par mois reste sous le bouton, parce qu'elle doit se lire avant de payer (`notes/FAITS-JURIDIQUES.md`).
  - Elle est dessinée pour 360 × 640, puis agrandie ou réduite d'un bloc (`ofTaille`, propriété `zoom`).
  - **La deuxième offre** (`ofRetient`) : si on ferme avec la croix sans payer, « Allez. Je plie le prix. » (l'année à 29,99 €), une seule fois, 24 heures. Ensuite le prix revient vraiment à 39,99 €. Jamais pour une arnaque.
  - **Que du vrai** : le compte à rebours est la date limite du courrier, le prix barré est douze fois le prix au mois, les 24 heures sont tenues. Jamais de faux compte à rebours, de fausse promo, de faux avis ni de renouvellement caché (sanctions dans `notes/FAITS-JURIDIQUES.md`). Ne jamais laisser croire que l'amende disparaît, ni promettre « rien ne passe ». **Jamais d'offre au bouton « retour » du téléphone** : Google sanctionne les sites qui le font.
  - **Une formule s'affiche seulement si elle se vend pour de vrai** : `pret` dans `OF`. L'année, Famille, Assistant et la deuxième offre n'apparaissent que dans un essai (`S.essai = 1`), où le bouton ne paie rien.
  - Ajouter une formule : une ligne dans `OF`, ses mots dans `PW` (4 langues), sa matière et son ciel dans `34-offre.css` et `OFW`, puis le prix chez Stripe et les droits dans le moteur **avant** `pret: 1`.
- **Avant le paiement, on écrit « Je prépare ta réponse »**, jamais « Ta réponse est prête » : l'IA l'écrit après.
- **La page du résultat** (26 déc. 2026) : `enjeu()` (`60-resultat.js`) réunit le montant, la date limite, un trait par jour qui reste, la marche rouge (« + 135 € si tu ne fais rien ») et les autres dates qui comptent (`dates_cles`). Rien n'y est inventé : ce que l'analyse ne donne pas n'est pas affiché.
  - **L'ordre** : ce que la personne peut gagner en euros (la grande carte violette), l'enjeu, l'explication, les solutions, la réponse verrouillée. S'il n'y a que du temps à gagner, l'enjeu passe devant et le temps tient en une ligne (`.gn-s`).
  - **Chaque information une seule fois** : une date déjà passée se dit dans l'enjeu (barrée dans la liste, ou « Passée »), plus dans un pavé à part. « En clair » = une idée par ligne (`phrases`). Les solutions = les titres, le détail en touchant.
  - **Ne jamais couper une phrase de l'IA au hasard** : « Si tu ne fais rien dans les 45 jours, l'amende devient… », sans son début, disait le contraire (`sansSi`).
  - Pas de `(?<=` ni de `(?<!` dans le code : les iPhone d'avant 2023 ne les lisent pas et la page reste vide.
- Une phrase, une action. Noms d'organismes courts (`orgCourt`), titres jamais coupés par « … » (`net` : un titre qui tient n'est pas touché, un titre raccourci ne s'arrête ni au milieu d'une date ou d'un montant, ni au milieu d'une négation). Rien en double sur un même écran.
- Un nouvel écran réutilise `css/10-elements.css`, il n'invente pas d'élément.
- **Outils d'effets** : classe `fx` (posée par `after()` à l'arrivée seulement), `data-penche` (l'objet suit l'inclinaison), `${reflet}`, `data-vu` (s'anime quand on le voit : à moitié visible, ou quand il remplit 40 % de l'écran ; le poser sur la partie utile, jamais sur une carte haute, sinon son contenu reste caché), `data-monte` (le montant monte), `mots(t)` (titre mot après mot). Tous s'éteignent si la personne demande moins d'animations (`RM()`).
- **Validé, ne pas changer** : la page de bienvenue (fond nuit, la lettre se déplie, s'explique, se plie, quatre courriers) et son texte choisi par le fondateur (« Tes courriers administratifs, enfin compris. Une photo suffit. Je vérifie, je t'explique et je prépare ta réponse. »), l'écran photo et son ouverture depuis le bouton touché, l'animation du scanner (détails un par un avec le surligneur), « C'est plié » (le papier se plie en enveloppe, `css/54-plie.css`), la lettre A4 réaliste, le bouton métallisé et ses mots « clé en main », le bonjour et le bloc « Scanner un courrier » de l'accueil.

### Vitesse (à garder)

- Mesuré sur un téléphone 6 fois plus lent que ce serveur : 60 images par seconde en faisant défiler, aucune animation qui tourne au repos. Réseau 4G lent : le titre s'affiche en 0,9 s (contre 2,3 s avant le 26 déc. 2026) ; passer d'un écran à l'autre : 70 à 120 ms, ouvrir un résultat : 100 ms (contre 150). Une seule mesure ne prouve rien (elle bouge de 50 ms d'une fois à l'autre) : comparer deux versions en alternance, plusieurs fois.
- **La page de bienvenue est écrite d'avance** dans `index.html` (`prototype/arrivee.js`, repères `__ARRIVEE__` et `__CRIT__` dans `shell.html`) : elle s'affiche avant l'arrivée du code, puis le code la reprend sans la redessiner (`reprend`, `ARR`, `TOT`, `PRET`). Un bouton touché trop tôt est gardé et joué dès que le code est là. Les polices `Attente` et `Logo` évitent que le texte saute. Essai : `node tests/arrivee.js <adresse> <dossier>`.
- **Mémoire bloquée** (réglage de confidentialité, page dans un cadre) : `localStorage` devient une mémoire qui dure le temps de la visite (début de `shell.html`), et `navigator.serviceWorker` se lit par `SERV`, jamais directement : dans certains navigateurs, le simple fait de le lire arrêtait toute l'appli. Vérifié par `tests/arrivee.js`.
- **Changer d'écran** : pas d'`inert` ni de classe sur l'écran qui part (tout le style serait recalculé) ; `.nl` sur `<html>` pour les langues à l'écriture non latine.
- L'appli s'ouvre depuis le téléphone (`sw.js`), et la page demande tout de suite s'il y a une version plus récente (`NEUF` dans `shell.html`, la suite dans `js/95-depart.js`). Le nom des fichiers change avec leur contenu.
  - **Le fondateur a vu deux fois une ancienne version** (25 et 26 déc. 2026) : il touchait un exemple avant l'arrivée de la nouvelle. Depuis, à l'ouverture et au retour dans l'appli, « Je me mets à jour » (2 à 3 s, 7 s au plus) puis la nouvelle s'ouvre au même endroit. Si le réseau est trop lent, elle se pose plus tard (changement d'onglet, appli quittée des yeux, accueil au repos). Jamais pendant un scan, un vrai résultat ou une lettre (`rienAPerdre`). Essai : `node tests/maj.js`.
  - **Lien de secours : `https://app.c-plie.workers.dev/maj`** (`src/maj.html`) : oublie l'ancienne version, garde les courriers. Profil montre la date de la version, avec « Vérifier ».
- Stripe pèse 4,5 Mo : il ne se charge **jamais** à l'ouverture, seulement au scan, sur un courrier à traiter ou à l'offre (`walSoon`, `payWarm`).
- Animer seulement `transform` et `opacity` (exceptions courtes : l'ouverture de l'appareil photo en `clip-path`, la jauge). Pas de `filter: blur`, pas d'animation infinie : tout s'arrête quand plus rien ne bouge.
- Après avoir ajouté des effets, remesurer : ils ne doivent rien coûter au défilement (60 images par seconde) ni à l'ouverture.

### Les exemples

- Un exemple n'est **jamais périmé** : les dates sont recalculées et imprimées sur la photo le jour même (`xDates`, `redate`, `xPhoto` dans `55-exemples.js`). Ne jamais écrire une date en dur sur la photo.
- Le surligneur tombe juste parce que les zones sont mesurées dans le rendu 3D (`exemples.json`).

## Comment tester

- `python3 prototype/build.py`, puis `python3 -m http.server 8765` à la racine et `http://localhost:8765/` (page de bienvenue) ou `http://localhost:8765/?app` (accueil, si on est déjà entré une fois).
- **D'abord le verrou** (voir `tests/LISEZMOI.md`) : `export NODE_PATH=$(npm root -g) NODE_OPTIONS="-r $PWD/tests/sans-ia.js"`. Puis `node tests/rejoue.js <dossier>` rejoue tout le parcours avec de vraies réponses gardées, sans rien dépenser. `node tests/compte.js` (inscription), `node tests/formes.js` (SMS, e-mail, arnaque), `node tests/capture.js` (longues captures), `node tests/resultat.js` (la page du résultat), `node tests/moteur.mjs` (le moteur, tout est imité).
- Avec Playwright, fais des captures en 360×648, 390×633 et 360×592, en clair et en sombre.
- Vérifie qu'aucun texte ne déborde, ne se chevauche ou n'est coupé, et qu'il n'y a aucune erreur dans la console. Refais-le en 320×568 et en « Grand texte » (`cplie-big` = 1) : un contrôle automatique ne voit pas un objet posé sur un mot, il faut regarder.
- Taille minimum d'un texte : 12 px (sauf la pastille de la cloche et les mini-étiquettes du scanner, 11 px).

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
- **Suivi des affaires** : `affKey/affOf/dosHeads` (`30-memoire.js`), `affNow/suivi/affParti` (`32-fiche.js`). Une affaire = les courriers qui partagent `aff`. L'IA reçoit un résumé des 12 dernières affaires (`affList`) et répond `suite` ; la personne peut séparer ou relier à la main. Tout est gardé sur le téléphone : si ce qui est gardé ou envoyé change, mettre à jour `confidentialite.html`. La fiche montre l'avancée comme le suivi d'un colis (Lu, Réponse, Envoi, Plié) : `affNow(x)` donne l'étape, la phrase et le bouton ; l'accueil et la fiche s'en servent, pour ne jamais dire deux choses différentes. `affParti` est le seul endroit où une réponse devient « partie ».
- **Réponse gardée** : `REP_K` (`cplie-rep`), `repSave/openAnswer/ansState` dans `30-memoire.js` : analyse + questions + solution + lettre modifiée, 60 courriers au plus (photo : voir plus bas). « Réponse prête », la carte « Maintenant » et le bouton de la fiche ouvrent la réponse. Un courrier payé ne se repaie pas.
- **Captures longues (e-mails)** (25 déc. 2026) : toute image passe par `feuilles` (`50-moteur.js`). Une photo reste une page. Une capture (`estCapture`) est coupée par `tranches` en pages de 900 px de large, dans un vide, jamais dans une ligne ou une image (`coupeOu`). Réduite en une seule page, jusqu'à 3 mots sur 10 étaient illisibles (petit texte, mesuré avec un lecteur automatique). Ces pages sont `plein` : pas de coins à chercher, le scanner les copie telles quelles (`rxPlein`) et le surligneur lit aussi le texte clair sur fond noir (`fondNoir`, classe `nuit`). `enOrdre` remet plusieurs captures dans l'ordre. Essai : `node tests/capture.js`.
- **Animation du scanner** : les cases du bas restent vides et se remplissent une par une avec le surligneur (`land` dans `rxFind`). Ne pas les remplir à l'avance (demande de l'utilisateur).
- **L'attente du scanner** (25 déc. 2026, `rxVeille`) : pendant que l'IA réfléchit, la feuille ne bouge pas, une ligne de scan la parcourt et le texte s'allume derrière elle. Refusé : l'image qui monte et descend toute seule. `lectureTot` surligne déjà qui écrit et le montant dès que la recopie est arrivée, avant l'analyse. Essai : `node tests/attente.js`.
- **Moteur, réglages de vitesse** : `m: 1` = la recopie part au fil de l'eau (appli récente) ; variable Cloudflare `RAPIDE` = `oui` : même modèle en vitesse rapide, au double du prix (éteint par défaut, accord du fondateur nécessaire).
- **Surligneur exact** (vrais courriers) : `textBlocks` découpe la page redressée en morceaux de lignes, `blockSheets` les numérote sur une planche, la route `/lignes` du worker les fait recopier (petit modèle rapide, ~2 s, en fond), `lnFind/lnBox` posent le surligneur sur les mots de `zones[].texte`. En cas d'échec : `rxSnap` (position estimée). Mesuré sur 4 photos fictives de travers, 2 passages : 30 bien placés sur 32, contre 23 à 26 avant.
- **Photos gardées** : seulement si la personne dit oui (`cplie-garde`, carte sur le résultat ou Profil), dans IndexedDB `cplie-docs` (`docKeep/docPages/docSheet`). Papier perdu : `openNoDoc` repart de la fiche.
- **Courrier, e-mail, SMS ou arnaque** (25 déc. 2026, `52-forme.js`) : l'appli dit au moteur comment l'image est arrivée (`src` : photo, capture, PDF, texte), l'IA répond `forme` et `arnaque`, et la personne peut corriger (« Tu l'as reçu comment ? »). Les mots suivent partout (`fo(x, i)` : « ce SMS », « ton e-mail »…) et la solution aussi (`PAR_FORME` et `ARNAQUE` dans `prompts.js`) : on ne répond pas à un SMS par une lettre. Si `forme` manque (ancienne analyse), `formePose` la déduit une seule fois.
  - **Une arnaque ne se vend pas** : l'écran rouge « Ne paie pas » donne tout gratuitement (pièges, bons réflexes), sans gain ni date limite. Seule la personne qui a déjà payé ou donné sa carte peut demander la lettre, **à sa banque**, après « Appelle d'abord ta banque ».
  - Ne jamais promettre le remboursement, ne jamais conseiller de répondre à l'expéditeur. Sources dans `notes/FAITS-JURIDIQUES.md`.
- **Exemples essayés** : une fiche chacun dans `EX_K` (`cplie-ex`, id `ex-<nom>`), jamais comptés dans les gains ni envoyés à l'IA.
- **Verrou du paiement** : `entitled()` dans le worker. La route `step` (questions, solution) exige une preuve envoyée dans `pay` : `pid` (courrier payé, `pi_`/`cs_`, 30 appels au plus), `cus` (abonnement actif) ou `t` (compte abonné ou administrateur). Sinon `402 unpaid` et l'appli rouvre l'offre. Les courriers payés non utilisés sont dans `cplie-pids`.
- **Relance** (23 déc. 2026) : `relInfo/relSol/openRelance/relDue` dans `30-memoire.js`. Après l'envoi : `x.sentAt`, `x.wait` (champ `silence` de la solution : jours, action `relancer`/`recours`/`rien`, conseil), `x.rel` (relances parties). 1re relance écrite sur le téléphone (gratuite, sans ajout juridique) avec la copie exacte de la lettre (`rep.envoi`). Ensuite : l'IA prépare l'étape d'après. Le dossier de relance est rangé dans `rep.rel`, la réponse d'origine n'est jamais remplacée. Pas de notification : seulement l'appli et l'agenda (`relAgenda`).
- **Budget IA** : chaque appel est chiffré (table `cost`), plafond par jour réglable dans `/tableau` (5 $ par défaut). Au-delà, l'analyse gratuite répond `busy` ; ce qui est payé continue. 60 analyses par jour et par connexion (empreinte brouillée, effacée). Changer `PRICE` si le modèle change.
- **« Vérifier un message »** (26 déc. 2026 ; `54-verif.js`, `css/44-verif.css`, essai : `tests/verif.js`) : on colle un SMS, un e-mail ou un lien, une ligne le lit, surligne les pièges, puis le verdict tombe. Gratuit, sans compte, **sans IA** (des règles écrites à la main, `vfLit`), donc zéro dépense : c'est la porte d'entrée pour TikTok (`https://app.c-plie.workers.dev/verif`, avec `?s=<nom>` pour suivre une vidéo).
  - **Le message ne quitte jamais le téléphone** : ni envoyé, ni gardé. « Prévenir mes proches » remplace le lien piégé par « [lien] ».
  - **Jamais « c'est sûr »** : quatre verdicts seulement, « Arnaque probable », « Méfie-toi », « Un code secret », « Pas de piège connu ». Un message normal dit faux ou une arnaque ratée : ajouter le cas dans `tests/messages.js`, puis corriger la règle.
  - Une phrase « X n'envoie jamais… » n'existe que si une page officielle le dit (`notes/FAITS-JURIDIQUES.md`). Pour une banque ou une marque, ne jamais donner d'adresse à ouvrir.
  - Portes : accueil, Importer, mode d'emploi, « Partager » un SMS vers C-Plié, raccourci de l'icône, `/verif`. Rien ne s'y vend.
- **« Garder ou jeter ? »** (26 déc. 2026 ; `56-garder.js`, `css/46-garder.css`, essai : `tests/garder.js`) : combien de temps garder chaque papier. En haut, une destructrice en platine avale une vieille facture (« Avant le 26 déc. 2021 ? Tu peux jeter. »), puis une recherche et la liste, la durée écrite à droite : rien à ouvrir pour savoir. Gratuit, sans compte, **sans IA**, rien n'est envoyé. Deuxième porte d'entrée pour TikTok : `https://app.c-plie.workers.dev/garder`.
  - **Seulement les durées de la fiche officielle** F19134 de service-public.gouv.fr, recopiées dans `notes/FAITS-JURIDIQUES.md`. Un papier absent de la fiche n'est pas dans la liste : ne rien deviner. Toujours dire « durées minimales ». La date de relecture est écrite en bas de la page : la changer quand on relit la fiche (à faire avant le lancement, puis une fois par an).
  - Portes : Mes papiers, `/garder`, et la fiche d'un courrier **plié** (« Garde-le jusqu'au 4 nov. 2031 », `gjLigne`). Jamais sur un courrier encore à traiter, ni pour une arnaque. Si le papier n'est pas reconnu à coup sûr, la fiche dit seulement « Garder ou jeter ? ».
- **Un compte pour analyser** (demande du fondateur, 25 déc. 2026) : la photo se prend sans compte, l'inscription s'ouvre au moment d'analyser (`avecCompte`, `authSheet`), et l'analyse part toute seule après. Les photos survivent à la connexion (`scanGarde`, `scanRend`). Les exemples restent ouverts. Google refuse la connexion dans le navigateur de TikTok, d'Instagram, de Facebook et de Snapchat : `ailleurs()` propose Chrome **avant** la photo. Côté moteur, `/` et `/lignes` répondent `401 compte` sans compte (`COMPTE=non` dans Cloudflare rouvre à tous).
- **Comptes** : connexion Google (route `/auth` du worker, tables `user`/`ses` dans la classe `Stats`, instance `comptes`). Identifiant public Google dans `prototype/src/google-id.txt` (vide = comptes masqués) ET dans la variable Cloudflare `GOOGLE_ID`. L'e-mail administrateur est le secret Cloudflare `ADMIN_EMAIL` : **ne jamais l'écrire dans le dépôt** (public). Dès la première connexion de l'administrateur, l'ancien lien privé `STATS_KEY` est refusé.

## Priorité immédiate

En ligne depuis le 26 déc. 2026 (20 h, avec son accord), fait à sa demande pendant son absence (« continue à avancer seul ») : objets en deux métaux, page de l'offre (3e version), page de bienvenue instantanée, résultat plus clair, « Vérifier un message », « Garder ou jeter ? ». Chaque mise en ligne suivante (`main`) demande son accord. La suite est dans `notes/FEUILLE-DE-ROUTE.md`, « Où on en est ». En bref :

1. **Recueillir son avis** sur tout ça, écran par écran. S'il veut revenir en arrière : la version d'avant est `d62f170`.
2. Ses choix sur les prix et les formules (année, Famille, Assistant), puis les fabriquer. Rien de tout ça ne se vend encore.
3. **Un vrai essai de l'IA** avec les nouvelles consignes (moteur envoyé le 25 déc. 2026, jamais essayé avec la vraie IA) : seulement avec son accord et le prix annoncé.
4. Avant de vendre : relecture juridique par son père, contact de l'éditeur, nom de domaine.
5. Lancement TikTok, avec les liens `/verif` et `/garder`.
