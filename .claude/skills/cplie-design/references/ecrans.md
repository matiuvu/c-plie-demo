# Les écrans de C-Plié : ce qui est décidé

Une décision par ligne, avec sa date et sa raison. Ce qui est « validé » ne se change pas sans son accord ; ce qui est « refusé » ne revient pas.

- [Le style général](#le-style-nuit-violette)
- [La page de l'offre](#la-page-de-loffre)
- [Le dos des cartes](#le-dos-des-cartes)
- [La page du résultat](#la-page-du-résultat)
- [Le mode d'emploi](#le-mode-demploi)
- [Le scanner et les exemples](#le-scanner-et-les-exemples)

## Le style « Nuit violette »

Règle du fondateur : « juste un design pro qui fait pas IA », **avec** l'effet waouh. S'inspirer du niveau de finition des grandes applis, **ne copier aucune** (Airbnb a été refusé). Deux excès déjà refusés : trop d'effets partout (« trop IA »), et tout plat (« plus de waouh »).

- **Le décor** : un ciel violet et menthe en haut de chaque écran (`--ciel`), sur un fond nuit violette (sombre) ou lavande très claire (clair). Des cartes sans contour, un rayon (`--r` 24), une marge (`--g` 16). Aucun gris neutre en mode sombre.
- **Quatre polices, un rôle chacune** (27 déc. 2026, le même style partout) : **Affiche** (`--fa`, tirée de Bricolage, `brand/scripts/police-affiche.py`) pour les titres et les chiffres ; **Frappe** (`--fm`) pour ce que l'administration écrit ; **Figtree** (`--f`) pour le texte ; **Bricolage** (`--ft`) pour les petits titres de bloc. Le « f » de Bricolage lui déplaisait : `assets/fonts/titre.woff2` est notre version, avec un « f » redessiné (`brand/scripts/police-titre.py`). Ne pas la remplacer par l'originale.
- **Une matière forte : le métal brossé** (`.metal`, `css/12-effets.css`), une carte par vue, le coin haut droit plié. Cinq couleurs, chacune son sens : violet (ce que C-Plié fait gagner), nuit (outils, suivi), rouge (danger), orange (prudence), vert (l'argent vient vers toi). Un reflet passe à l'arrivée, puis suit l'inclinaison du téléphone (`${reflet}`). En arabe, le coin plié passe à gauche. `--mt` (violet plat) ne sert plus qu'aux petites pièces.
- **L'argent en jeu et « À gagner » sont toujours en violet**, jamais en nuit : la jauge d'À faire l'avait perdu dans la refonte (27 déc. 2026).
- **Pas de cadre autour d'un texte** (27 déc. 2026) : une carte est quelque chose qu'on touche, ou un chiffre. « En clair », les avertissements, le fil d'une affaire se lisent directement sur la page.
- **Un moment fort par écran** : la lettre de l'accueil se fait lire, la jauge d'À faire se remplit, les pochettes de Papiers, la révélation du gain (nuit, lueur menthe, ondes, pièces), les questions qui se disent mot après mot, la lettre verrouillée qui s'écrit.
- La couleur sert à dire un état : menthe = gagné ou plié, orange = bientôt, rouge = urgent, violet = lien ou action. Pas de fond de couleur par thème.
- **Les objets 3D** (`ob('voiture', 64)`, dans `assets/o/`) forment une seule famille : **deux métaux par objet** (26 déc. 2026, son avis attendu ; retour en arrière : `git revert ddb3726`) : un métal de couleur vive et satiné, un platine clair pour le reste ; l'or seulement pour l'argent. Formes exactes, peu de détails, arêtes nettes, une seule lumière blanche. C'est la finition des grandes applis de banque, et celle de ses cartes et de sa glissière. Posés directement sur la carte, jamais dans un carré de couleur. Un courrier = l'objet de son thème (`CATS` dans `36-onglets.js`), jamais une initiale.
  - Outil : `brand/objets/metal.py` (planches `metal-N.avif`). La demande exacte à redonner pour un nouvel objet est dans `brand/objets/LISEZMOI.md`. Prêts mais pas encore dans l'appli : `brand/objets/reserve/` (famille, sonnette, casque, pour les offres Famille et Assistant).
  - Remplacée : l'ancienne famille en émail satiné (planches Canva, `canva.py`). Son avis : « ils font trop dessin animé, pas pro ».
  - Refusés : les icônes au trait, les objets faits à la main dans Blender (« finitions mal faites »), le diamant pour l'abonnement (« exagéré »), la boîte aux lettres, la voiture rouge, une voiture réaliste seule au milieu d'objets jouets (« ça colle pas avec le reste »), tout violet (« fait mal à la tête »).
  - Choisis : l'abonnement = une carte de membre à son logo dans une enveloppe (`premium`), l'envoi = l'avion en métal dégradé violet et bleu (`envoi`), une couleur par objet.
  - Un nouvel objet se compare aux autres côte à côte, en clair et en sombre, avant de le lui montrer.
- **La glissière « Débloquer ma solution »** (demande du fondateur, 25 déc. 2026 ; `deverrou` dans `60-resultat.js`, gestes dans `05-gestes.js`, style dans `30-resultat.css`) : on glisse vers la droite comme pour déverrouiller un téléphone. Un simple toucher ou un geste arrêté en route suffit : elle finit seule et ouvre l'offre, avec un exemple aussi. Elle n'ouvre que l'offre, jamais un paiement direct. Droit aux questions seulement si c'est déjà payé ou compris dans Premium, et la glissière l'écrit alors à la place du prix ; sur le téléphone du fondateur (`cplie-moi`), la page se montre toujours, même avec Premium. C'est une pièce de métal (60 px) : rainure anodisée, liseré clair en haut, logement gravé au bout, prix sur la deuxième ligne. **Le rond est un médaillon à son logo** (son idée et son choix, 25 déc. 2026 ; `medaillon` dans `40-marque.js`) : émail nuit cerclé d'aluminium, le C du logo, et le point menthe devenu une flèche menthe qui sort par l'ouverture du C. Elle avance quand on tient le bouton ; au bout, un cadenas ouvert menthe. **En clair : violet nuit ; en sombre : platine avec une traînée violette** (son choix parmi trois), car le violet nuit s'y confondait avec la page. Refusées avant : toute violette (« trop simple, trop gros »), clé et cadenas brillants (« fait enfant et fait par l'IA »), versions plates (« finitions trop simples »). Autres essais gardés dans `brand/glissiere/`.
- **Avant le paiement, on écrit « Je prépare ta réponse »**, jamais « Ta réponse est prête » : l'IA l'écrit après.
- Une phrase, une action. Noms d'organismes courts (`orgCourt`), titres jamais coupés par « … » (`net` : un titre qui tient n'est pas touché, un titre raccourci ne s'arrête ni au milieu d'une date ou d'un montant, ni au milieu d'une négation). Rien en double sur un même écran.
- Un nouvel écran réutilise `css/10-elements.css`, il n'invente pas d'élément.
- **Outils d'effets** : classe `fx` (posée par `after()` à l'arrivée seulement), `data-penche` (l'objet suit l'inclinaison), `${reflet}`, `data-vu` (s'anime quand on le voit : à moitié visible, ou quand il remplit 40 % de l'écran ; le poser sur la partie utile, jamais sur une carte haute, sinon son contenu reste caché), `data-monte` (le montant monte), `mots(t)` (titre mot après mot). Tous s'éteignent si la personne demande moins d'animations (`RM()`).
- **Le 27 déc. 2026**, le titre de la bienvenue est passé en affiche et son bouton en platine, pour que la première page ressemble aux autres (mots, scène et animation inchangés, la lettre garde sa taille ; son avis attendu, l'ancienne à côté ; retour : `git show 7c84fea:prototype/src/css/40-bienvenue.css`).
- **Validé, ne pas changer** : la page de bienvenue (fond nuit, la lettre se déplie, s'explique, se plie, quatre courriers) et son texte choisi par le fondateur (« Tes courriers administratifs, enfin compris. Une photo suffit. Je vérifie, je t'explique et je prépare ta réponse. »), l'écran photo et son ouverture depuis le bouton touché, l'animation du scanner (détails un par un avec le surligneur), « C'est plié » (le papier se plie en enveloppe, `css/54-plie.css`), la lettre A4 réaliste, le bouton métallisé et ses mots « clé en main », le bonjour et le bloc « Scanner un courrier » de l'accueil.

## La page de l'offre

- **La page de l'offre** (3e version, 26 déc. 2026, son avis attendu ; `19-formules.js`, `20-offre.js`, `css/34-offre.css`) : une affiche plein écran, toujours sombre. Une carte en métal par formule, qu'on fait glisser du doigt (validé : « j'aime bien les cartes métalliques » et le glissement) ; touchée, elle se retourne et montre ses cinq avantages. Premium est violet, Famille platine en éventail, Assistant nuit et menthe, un seul courrier est une enveloppe timbrée. Tout suit la carte du milieu : la phrase, le ciel, la matière des lettres, la conversation, les prix, le bouton.
  - **L'ordre est celui d'une vente** : 1. l'enjeu en grand, une seule fois par courrier (« Si tu attends 180 € », puis « Aujourd'hui 45 € », `pwEnjeu` : le montant vient de `enjeu`, jamais une date inexacte ; un toucher le passe), et il reste ensuite dans la pastille du haut ; 2. la grande phrase (« Ils écrivent. Je réponds. ») ; 3. la carte et sa conversation (« Votre colis est bloqué », « Arnaque. Ne clique pas. ») ; 4. une phrase d'avantages ; 5. deux prix, l'année choisie d'avance, le prix de base barré et la remise ; 6. un seul bouton.
  - **La phrase a trois voix** (`AF`) : eux = la machine à écrire sur une bande de papier (police `Frappe`), toi = l'affiche blanche (police `Affiche`, tirée de Bricolage), moi = le métal de la carte. C'est de là que vient le style de tout le site (27 déc. 2026).
  - **On ne vend pas un nombre de lettres** (sa demande, 26 déc. 2026 : dix courriers, « ça paraît pas beaucoup ») : on vend ce que C-Plié fait (arnaques, erreurs, oublis). La limite par mois reste sous le bouton, parce qu'elle doit se lire avant de payer (`notes/FAITS-JURIDIQUES.md`).
  - Elle est dessinée pour 360 × 640, puis agrandie ou réduite d'un bloc (`ofTaille`, propriété `zoom`).
  - **La deuxième offre** (`ofRetient`) : si on ferme avec la croix sans payer, « Allez. Je plie le prix. » (l'année à 29,99 €), une seule fois, 24 heures. Ensuite le prix revient vraiment à 39,99 €. Jamais pour une arnaque.
  - **Que du vrai** : le compte à rebours est la date limite du courrier, le prix barré est douze fois le prix au mois, les 24 heures sont tenues. Jamais de faux compte à rebours, de fausse promo, de faux avis ni de renouvellement caché (sanctions dans `notes/FAITS-JURIDIQUES.md`). Ne jamais laisser croire que l'amende disparaît, ni promettre « rien ne passe ». **Jamais d'offre au bouton « retour » du téléphone** : Google sanctionne les sites qui le font.
  - La deuxième offre (29,99 €) n'existe encore que dans l'essai (`S.essai = 1`) : le moteur ne sait pas l'encaisser.
  - Ajouter une formule : une ligne dans `OF`, ses mots dans `PW` (4 langues), sa matière et son ciel dans `34-offre.css` et `OFW`, puis le prix chez Stripe et les droits dans le moteur **avant** `pret: 1`.
- **Les quatre cartes se voient toujours** (sa demande, 26 déc. 2026 : « il manque toutes les autres offres »). Une formule pas encore en vente porte le poinçon « Bientôt », montre son prix, et son bouton est « Préviens-moi » : rien à payer, l'envie est gardée sur le téléphone (`cplie-veut`) et comptée sans nom. Une carte ne se vend que si le moteur sait l'encaisser : `vend()` lit ce qu'il annonce (`cplie-vend`), donc l'année apparaît toute seule quand le moteur est à jour.
- **Les phrases suivent le courrier** (sa demande, 26 déc. 2026 ; `21-phrases.js`) : `phSit` lit l'analyse (saisie, amende, remboursement, SMS, arnaque, rendez-vous…) et choisit les mots, sans IA, dans quatre langues. Refusé : « Maman a failli se faire avoir », parce que la phrase ne parlait pas à la bonne personne. On ne demande jamais l'âge ni le sexe (`notes/FAITS-JURIDIQUES.md`) : le courrier en dit plus.
- **Ne jamais dire « Ils te réclament » quand l'argent revient à la personne** : `sens: recevoir` passe par `pwEnjeu` → « C'est à toi ».

## Le dos des cartes

Les trois petites conversations posées sur la carte Premium : la question du courrier, « Une IA gratuite suffit, non ? », puis « Nous n'avons rien reçu » / « Si. Voici la preuve. » (27 déc. 2026, `pv` dans `21-phrases.js` : c'est « Mon dossier de preuves », la réponse à ses deux amis ; l'arnaque au colis est déjà au dos).

Sa demande (26 déc. 2026) : « les infos au dos de la carte j'aime pas la simple liste du texte, fais quelque chose de pro ». `22-plaque.js`, `css/36-plaque.css` : une plaque gravée par formule, avec une scène qui montre l'avantage au lieu de le dire (la loupe trouve l'erreur, le rail d'une IA gratuite s'arrête à « Réponse » et celui de C-Plié va jusqu'à « C'est plié », la famille autour d'un dossier, la journée de l'assistant). Un avantage pas encore fabriqué porte « Bientôt ». Dire « une IA gratuite », jamais une marque.

## La page du résultat

- **La page du résultat** (26 déc. 2026) : `enjeu()` (`60-resultat.js`) réunit le montant, la date limite, un trait par jour qui reste, la marche rouge (« + 135 € si tu ne fais rien ») et les autres dates qui comptent (`dates_cles`). Rien n'y est inventé : ce que l'analyse ne donne pas n'est pas affiché.
  - **L'ordre** : ce que la personne peut gagner en euros (la grande carte violette), l'enjeu, l'explication, les solutions, la réponse verrouillée. S'il n'y a que du temps à gagner, l'enjeu passe devant. **De l'argent qui revient à la personne** (`recu`) : une carte verte « Tu vas recevoir 214 € », et pas de temps gagné à côté s'il est de quelques minutes (27 déc. 2026).
  - **En haut, qui parle** : l'expéditeur sur son étiquette, leur phrase exacte surlignée, puis notre titre en affiche. « DERNIER AVIS AVANT SAISIE », puis « Délai passé, mais pas de saisie sans juge » : leurs mots, puis les nôtres.
  - **Les solutions** : un objet devant chacune (`optObjets`), jamais deux fois le même, à la place de 1, 2, 3 : ce sont des choix, pas des étapes.
  - **Chaque information une seule fois** : une date déjà passée se dit dans l'enjeu (barrée dans la liste, ou « Passée »), plus dans un pavé à part. « En clair » = une idée par ligne (`phrases`). Les solutions = les titres, le détail en touchant.
  - **Ne jamais couper une phrase de l'IA au hasard** : « Si tu ne fais rien dans les 45 jours, l'amende devient… », sans son début, disait le contraire (`sansSi`).
  - Pas de `(?<=` ni de `(?<!` dans le code : les iPhone d'avant 2023 ne les lisent pas et la page reste vide.

## Mon dossier de preuves

- **Une seule idée** (27 déc. 2026, son avis attendu ; `33-preuves.js`, `css/28-preuves.css`) : la pochette de l'accueil, ouverte, avec ses **vraies pages** en éventail. Une feuille en pointillé montre ce qui manque ; quand la preuve arrive, elle tombe à sa place. Le même numéro sur la feuille, dans la liste et sur le tampon du PDF.
- La porte est sur la fiche, juste après le suivi : c'est au retour de La Poste qu'on a le reçu dans la main.
- L'écart entre les feuilles est une part de la largeur (`--e` en %), pour ne jamais sortir de la pochette, même en grand texte. L'aperçu du PDF suit la hauteur de l'écran : les deux boutons se voient sans défiler.
- Le PDF : noir sur blanc, une première page qui se comprend en dix secondes (qui, contre qui, combien, les pièces), un coin plié pour la marque. Pas de violet partout : il sera imprimé et lu par un conciliateur.

## Le mode d'emploi

- **Mode d'emploi** (demande du fondateur, 24 déc. 2026 ; `js/11-mode.js`, `css/42-mode.css`) : une feuille en bas de la bienvenue, qui dépasse toujours de 48 px (`--pk`). On l'ouvre en touchant sa barre ou en faisant défiler, depuis Profil (« Mode d'emploi ») et depuis Importer (« Un e-mail ou un SMS »).
  - **Tout ce qu'il dit doit rester vrai.** Si une façon de scanner change, changer aussi `mdPas` (les étapes écrites) et `mdFilm` (le petit film du téléphone). « Partager vers C-Plié » n'existe que sur Chrome Android avec l'appli installée ; ailleurs il montre Scanner puis Importer.
  - **Un e-mail = une capture d'écran défilante** (25 déc. 2026), jamais du texte sélectionné : le fondateur a essayé, il manquait du texte et toutes les images. Secours : imprimer le mail en PDF. Les boutons changent selon le téléphone (`SAMSUNG`, `ANDRO`, iPhone).
  - **La double flèche vient du téléphone, juste après la capture, pas de la boîte mail** : il la cherchait dans son mail. Le texte (`mdPas`) et la bulle du film (`.md-bu`) le disent tous les deux.
  - **« Je vérifie »** : un faux SMS démonté sous ses yeux (`mdPiege`), puis cinq cases « Je traque aussi » (`mdTraque`, un papier et ce que C-Plié y trouve). Refusé : une croix rouge et une phrase plate.
  - **« Je prépare ta réponse »** (`mdReponse`) reprend le principe de « Je vérifie » : la réponse touchée s'envole dans la lettre, trois phrases sont nommées, puis « Réponse prête ». **« Et je te suis »** : le chemin d'un courrier (`mdChemin`) et « Je ne lâche rien » (`mdVeille`). Refusé avant : de petits logos dans des cadres, sans scène.
  - **Les questions** (`mdFaq`) : un objet 3D, la question, une réponse courte toujours visible, le détail à l'ouverture. Elles reprennent `confidentialite.html` et `conditions.html` : si l'un change, changer l'autre.
  - Écran étroit ou « Grand texte » : `@container me` à la fin de `42-mode.css`, pas `@media` (qui ignore « Grand texte »).
  - Les chapitres (`MD_CH`) se posent un par un après l'ouverture (`modePose`), sinon la page s'ouvre en 1,2 s au lieu de 0,7 s.

## Le scanner et les exemples

- **Animation du scanner** : les cases du bas restent vides et se remplissent une par une avec le surligneur (`land` dans `rxFind`). Ne pas les remplir à l'avance (demande de l'utilisateur).
- **L'attente du scanner** (25 déc. 2026, `rxVeille`) : pendant que l'IA réfléchit, la feuille ne bouge pas, une ligne de scan la parcourt et le texte s'allume derrière elle. Refusé : l'image qui monte et descend toute seule. `lectureTot` surligne déjà qui écrit et le montant dès que la recopie est arrivée, avant l'analyse. Essai : `node tests/attente.js`.
- Un exemple n'est **jamais périmé** : les dates sont recalculées et imprimées sur la photo le jour même (`xDates`, `redate`, `xPhoto` dans `55-exemples.js`). Ne jamais écrire une date en dur sur la photo.
- Le surligneur tombe juste parce que les zones sont mesurées dans le rendu 3D (`exemples.json`).
