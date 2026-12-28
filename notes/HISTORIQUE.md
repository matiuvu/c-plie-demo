# Historique : ce qui a été fait, aimé, rejeté

Ce prototype a été construit avec Claude (claude.ai) les 5 et 6 décembre 2026, en environ 14 versions publiées.

- Dernière version publiée : v14, « retour à l'accueil d'origine ».
- Elle est visible dans l'appli Claude de l'utilisateur, à ce lien privé : https://claude.ai/artifact/La7PF5jZyT68ZhGoLPruG4

## Ce que l'utilisateur a demandé et validé

**Scanner « rayons X »**
- Une vraie animation, quitte à ce qu'elle dure plus longtemps.
- On y voit un courrier réaliste : vraie présentation d'amende, de lettre de Caf ou de mise en demeure, mais sans logo officiel. On écrit « Caf » tout court, pas « Caf du Rhône ».
- Après la démo, le scanner n'affiche plus de choix « CAF / amende / dette ». On scanne, puis l'appli reconnaît le document (étape « Document reconnu »).

**Lettres**
- Une lettre complète avec objet, destinataire, « Madame, Monsieur », références, et la loi citée quand elle s'applique.
- Le nom et l'adresse se modifient en touchant le champ.

**Solutions**
- Plusieurs vraies solutions par courrier : 5 pour la Caf, 4 pour une dette.
- L'amende ne doit pas se limiter à « payer ou contester » : il y a des outils pour qui conduisait, la vérification de l'avis et le télépaiement.

**Lois**
- Des puces « article de loi » cliquables, généralisées à tous les courriers.

**Amende**
- Carte 3D animée du lieu du radar et compteur de vitesse en haut, avec un bouton « Ouvrir Maps ».
- Permis et points perdus tout en bas.
- Numéro de télépaiement et clé dans 2 cases séparées, chacune avec un bouton « Copier ».

**Pièces jointes**
- Les preuves doivent pouvoir être vraiment importées (photo ou PDF).

**Contact humain**
- « Parler à un humain » seulement si on peut vraiment relier l'utilisateur à un service : 3230 pour la Caf, 3039 point-justice.

**E-mail**
- Un seul bouton qui ouvre l'appli e-mail avec tout pré-rempli (`mailto:`).
- Il ne marche pas dans la visionneuse claude.ai, d'où le besoin d'un vrai site.

**Paiement**
- Le paiement arrive juste après l'analyse. On montre d'abord le danger (argent perdu), puis la solution verrouillée, qui pousse vers Premium.

**Économies**
- Montrées de façon « waouh », mais réalistes. Il a rejeté « 1 h 30 gagnée », jugé trop élevé.

## Ce qu'il a rejeté

- **Toute la mise en avant CAF ou amendes** : l'appli est pour toute la paperasse.
- **Les pages d'accueil v11 (sombre), v12 (« La paperasse ») et v13 (claire, inspirée d'une maquette ChatGPT)** : « trop d'informations », « dégueulasse ».
  - Il a demandé de revenir à la page d'accueil du début (celle avec l'illustration `heroIllu`), c'est la v14 actuelle.
  - Leçon : une page d'accueil **simple, propre, premium**, avec une promesse claire et un seul bouton principal.
- **Le logo actuel** (`brandIcon()` dans `app.js` : tuile violette, document à coin plié, coche verte). Il ne l'aime pas.
- **Les premières propositions de logo plates et simples** : « on dirait des images de 2008 ».

## Logo : où on en est

Quatre pistes détaillées sont dans `brand/planches/` (style icônes 2026 : relief, verre, lumière) :

1. **Le Pli** : coche en papier plié sur un courrier translucide. C'est la recommandation de Claude : elle dit le nom en une image et reste lisible en petit.
2. **Verre liquide** : un C en verre traversé par une coche menthe lumineuse. C'est la plus « waouh », mais elle devient floue en tout petit.
3. **Le Sceau** : un tampon « C'est plié · dossier réglé » sur fond guilloché, façon billet de banque.
4. **L'Envol** : un avion en papier dont la traînée dessine un C. C'est la plus faible en petit.

**L'utilisateur n'a pas encore choisi.** Montre-lui les 4 planches et demande son choix (il peut aussi vouloir un mélange).

Pour l'intégration :
- Remplacer `brandIcon()` et `logo()` dans `app.js`.
- Ajouter le favicon, `apple-touch-icon` et le manifest PWA.
- Mot-symbole : « C-Plié » en Bricolage Grotesque 700, tiret en dégradé violet → menthe, pastille « IA » violette.
- L'appli utilise aujourd'hui Plus Jakarta Sans, chargée depuis Google Fonts.

## Couleurs actuelles de l'appli

- Violet principal : #5122EE et #6A3DFF.
- Fond sombre : #170C42 et #1B1340.
- Menthe ou vert pour le succès : #34D399 et #047857.
- Urgent : #C21740 sur fond #FFE4EA.
- Ambre : #9A5B00 sur fond #FFF1D6.

## Limites connues de la visionneuse claude.ai (pas du vrai web)

- Elle bloque `mailto:` ainsi que les liens Gmail et Outlook web.
- Le sélecteur de fichiers ne marche pas sur Android.
- Elle bloque les images distantes et le réseau.

Tout cela doit marcher sur GitHub Pages : à vérifier une fois en ligne.

## Retours de test sur le vrai site (6 déc. 2026, Android)

- Bloqué par l'abonnement : la mention « démo » était cachée en bas. Corrigé : bandeau vert « Démo gratuite » en haut du paywall.
- « Ouvrir Maps » : marche.
- Import de PDF : marche.
- Payer l'amende ouvrait le site direct, sans montrer le n° et la clé. Corrigé : un panneau avec n° + clé + « Copier » s'ouvre d'abord.
- Le déclencheur du scanner : le rendre « vraie caméra » l a cassé sur son téléphone (rien ne se passait). Il relance donc la démo comme avant. La vraie caméra passe par le bouton de gauche (icône appareil photo), puis « Prendre une photo ».
- Les pièces jointes ne partaient pas avec `mailto:` (impossible par nature). Corrigé : bouton principal « Envoyer avec les pièces » (partage Android, `navigator.share` avec fichiers), l'adresse est copiée. À re-tester.
- Il a vu « café » pendant l'animation Caf : sans doute l'effet de lettres au hasard sur « Caf ». Corrigé : cet effet ne touche plus que les chiffres.

## Logo : tour 2 (6 déc. 2026)

- Il n'aime vraiment aucune des 4 pistes du tour 1 (Pli, Verre, Sceau, Envol).
- Tour 2 : 6 directions très différentes dans `brand/round2/` (`board2.py` génère `C-Plie-logos-tour2.png`) : A La Page, B Le Trait, C Plio (mascotte), D L'Enveloppe, E Aurore IA, F Le Badge.
- Envoi avec pièces jointes : validé (passe par le menu « Partager » d'Android, étape inévitable sur un site).
- Il n'aime aucun logo du tour 2 non plus, et n'a pas de référence : il veut « classe, pro, qui attire ».
- Décision de Claude : **« Le Ruban »** (`brand/ruban/`). Un C en bande de papier pliée en deux (le « plié »), avec un point menthe (« c'est réglé, point final »), sur une tuile nuit violette. Il est intégré au site : `brandIcon()`, mot-symbole en Bricolage Grotesque, favicon, `apple-touch-icon`, manifest PWA (`assets/`, `manifest.webmanifest`). `ruban.py` génère les SVG, `png.js` les PNG, `planche.py` la planche. En attente de son avis.
- « Le Ruban » : « déjà mieux que les autres », mais il veut qu'on essaie mieux, et un nom « C-Plié » écrit de façon plus stylée.
- Tour 3 (`brand/tour3/tour3.py`) : icônes 1 Ruban lumière, 2 C. Éditorial (serif), 3 Origami ; écritures A minuscules « c-plié. », B duo de polices (« C- » + « Plié » en Instrument Serif italique), C large et espacé (Unbounded), D dégradé (Syne). Il doit répondre « chiffre + lettre ».
- **Choix final : « 1 + D »** (6 déc. 2026). Icône « Ruban lumière » (`lumiere()` dans `brand/ruban/ruban.py`) et nom « C-Plié » en Syne 800, dégradé violet → menthe (version foncée sur fond clair), pastille « IA ». Intégré : `brandIcon()`, `logo()`, favicon, `apple-touch-icon`, icônes PWA, police `assets/syne-800.woff2`. Planche : `brand/ruban/C-Plie-logo-final.png`.

## Étape 2 — Accueil plus premium (6 déc. 2026)

- Retiré la rangée de puces « CAF / Impôts / Ameli / Amendes » (trop centrée Caf, trop d'infos).
- Texte raccourci : « Une photo suffit. Je t'explique, je vérifie, et je prépare ta réponse. »
- L'illustration fait défiler 4 courriers fictifs (Caf, loyer, énergie, impôts) avec la carte « En clair » qui change, et des points indicateurs (`HERO`, `heroCycle()` dans `app.js`). Nouveaux badges `loyer` et `energie` dans `ORGS`.
- En attente de son avis.

## Moteur : vraie analyse dans l'appli Claude (6 déc. 2026)

- Pas de compte API pour l'instant (vérification d'identité Anthropic à faire plus tard). Il voulait un test « réaliste », dans l'appli, pas un prompt dans un chat.
- Solution : la page est publiée comme artefact claude.ai (« C-Plié IA — test réel », https://claude.ai/artifact/DDFPPXBCreQ6msZaGdJeU7, slug `62e37471-12a1-4415-bcc0-761641c527e0`) avec la capacité `sample` (images). Elle appelle Claude **avec le compte de l'utilisateur** : usage personnel de test, pas pour le public.
- Code : `SAMPLE`/`SAMPLE_IMG`, `startReal()`, `runReal()`, `realPrompt()`, écrans `V.lecture` et `V.reel`, 12 langues (`LANGS`, RTL pour arabe, dari, pachto). Sur GitHub Pages, `SAMPLE` est null : la démo reste inchangée.
- Limite : photos seulement (pas de PDF) pour la vraie analyse. Le sélecteur de fichiers de l'appli Claude Android ne marchait pas avant : à vérifier.
- Pour republier : `python3 prototype/build.py`, puis publish_files (index.html + assets/syne-800.woff2 + assets/favicon.svg) sur ce slug.

## Vrai scanner multi-pages (7 déc. 2026)
- Demande : « enlève les pages démo, fais vraiment marcher l'appareil photo, l'import de photos et de PDF, et plusieurs pages d'un coup ».
- Fait :
  - l'écran Scanner est réel : appareil photo en direct quand le navigateur le permet (GitHub Pages) ; sinon, le bouton rond ouvre le sélecteur du téléphone (appli Claude) ;
  - une photo par page, avec des vignettes numérotées qu'on peut retirer, puis « Analyser N » ;
  - l'import accepte plusieurs photos d'un coup et les PDF ; chaque page du PDF devient une image grâce à pdf.js 3.11.174 (`assets/pdf.min.js`, licence Apache dans `assets/LICENSE-pdfjs.txt`) ;
  - au maximum 20 pages, ou la limite donnée par `sample.limits().images.maxCount` ;
  - toutes les pages sont envoyées en une seule analyse ;
  - l'écran de lecture fait défiler les pages, puis fait apparaître l'organisme, le montant et la date trouvés ;
  - le badge « DÉMO » est masqué sur scan, lecture et réel.
- Sur GitHub Pages, il n'y a pas encore de moteur IA : « Analyser » l'explique et propose un exemple fictif.
- Artifact republié : version 1796616558-91ec.

## Premier vrai test et moteur public (7 déc. 2026)
- Test sur un vrai courrier Caf (demande d'acte de naissance) : l'analyse est **juste sur tous les points**. Le courrier, qui contient des données personnelles, n'est pas dans le dépôt.
- Retours de l'utilisateur :
  - il n'y a pas de solution ni de lettre après une vraie analyse ;
  - il préfère une petite bulle avec un drapeau pour la langue (c'est fait) ;
  - pour l'arabe, pas de drapeau de pays : un rond « ع », plus neutre ;
  - les 100 tests ne doivent pas donner les réponses à l'IA. Elle analyse et prépare les lettres, puis on compare avec ses réponses.
- Moteur public prêt (`moteur/worker.js` et le guide `moteur/INSTALLER.md`). Il faut que l'utilisateur crée la clé Anthropic et le Worker Cloudflare, puis donne l'adresse du moteur pour `ENGINE_URL`.
- Prochaines étapes :
  1. bouton « Préparer ma réponse » après une vraie analyse (lettre, e-mail, liste des pièces, derrière le paywall) ;
  2. banc d'essai pour les 100 PDF, avec export des résultats ; Claude compare ensuite avec les réponses de l'utilisateur.

## Banc d'essai dans l'appli (7 déc. 2026)
- L'utilisateur refuse les tests faits par Claude hors de l'appli : « je veux les tests par notre application ».
- Ajout d'un écran `banc`, accessible depuis Importer → Banc d'essai (seulement dans le lien Claude) :
  - on charge plusieurs PDF ou photos ; les photos sont regroupées par nom (`…-p1`, `…-p2`) ;
  - l'appli fait exactement le même calcul que pour un vrai utilisateur (pdf.js ou `shrink`, puis `realPrompt`, puis `sample.json`) ;
  - chaque résultat est enregistré dans la base de l'artifact : `tests/<id>-<pdf|photo>`, avec `resultat` en JSON texte, `erreur`, `ms` et `pages`.
- Capacités déclarées : `sample` (images), `db` (règle `tests` : lecture admin, écriture owner), `user`.
- Claude lit ces résultats avec `db_list` (collection `tests`), puis les compare au corrigé `tests/corrige-complet.xlsx`.

## « Régler ce courrier » : questions puis solution clé en main (7 déc. 2026)
- Analyse de l'utilisateur sur le 1er banc : « l'IA expose seulement les faits, elle ne propose aucune solution ». Il veut :
  - autant de questions que nécessaire (pas « 1 ou 2 ») pour comprendre la situation ;
  - puis la solution la plus efficace, pour que la personne n'ait presque rien à faire ;
  - du pro, pas du générique, en gardant l'effet « waouh ».
- Fait :
  - consignes de l'IA dans `prototype/src/prompts.js` (base de règles juridiques `REGLES`, `realPrompt`, `stepPrompt`). `build.py` les copie dans `index.html` ET dans `moteur/worker.js` (généré depuis `moteur/worker.src.js` : ne plus éditer `worker.js`) ;
  - l'analyse renvoie aussi `extraits` (lignes recopiées du courrier) et `premiere_question` (la 1re question arrive sans attente) ;
  - écran `dossier` : une question à la fois (boutons, « Je ne sais pas », « Répondre autrement », « Changer ma réponse »), puis « Ce que je te conseille » (verdict, gain, à payer, date), « Ton plan » (étapes avec liens officiels), pièces à cocher, « Ta lettre est prête » (modifiable au toucher, Copier / E-mail / Partager, traduction si autre langue), « Ensuite », « Attention » ;
  - banc d'essai : les questions, réponses et la solution sont enregistrées dans `tests/<id>-<src>` (champ `dossier`) ;
  - moteur public : accepte `{lang, step:{data, qa}}` pour les étapes (texte seul). Limite passée à 80 appels/heure/IP.
- Idées validées pour plus tard : scan de plusieurs courriers d'un coup ; détecteur d'arnaques partout ; « Partager → C-Plié » depuis Gmail AVEC une explication dans l'appli (beaucoup ne connaissent pas l'astuce) ; connexion de la boîte mail (brouillon prêt, l'utilisateur envoie lui-même).
- Demande de l'utilisateur : toujours proposer le paiement en plusieurs fois quand c'est possible, et laisser la personne choisir le nombre de mensualités jusqu'à la limite légale. Fait : règle ajoutée à `REGLES`, question avec `mensualites` {montant, min, max, conseil} → curseur dans l'appli (mois + montant par mois en direct). Max : 24 (juge, art. 1343-5 c. civ.), 84 (surendettement), 12 à l'amiable avec la mention « le créancier peut refuser ».
- Banc v2 (photos, 10 cas) : analyse 6 justes, 1 à moitié, 0 faux (voir `tests/lot-2/comparaison-appli-v2.md`). Une seule solution testée (003, excellente). Correctif : le banc ignore une page ajoutée deux fois.
- Retours de l'utilisateur sur les lettres (7 déc.) :
  - recommandé → boutons cohérents : PDF (généré sans bibliothèque, `letterPDF`), Imprimer, Partager le PDF ; astuce « lettre recommandée en ligne » de La Poste. E-mail → bouton E-mail en premier. Le bouton du bas suit le canal ;
  - les [cases à remplir] sont surlignées, « [date] » est remplie toute seule, et on prévient avant d'envoyer s'il reste des cases ;
  - l'IA choisissait trop le recommandé → ordre de préférence e-mail > espace en ligne > recommandé (seulement si exigé ou délai légal à gros enjeu) ;
  - « Madame, » jugé faux → « Madame, Monsieur, » par défaut, sauf lettre adressée nommément ;
  - 028 pension alimentaire : la lettre disait « ne vaut pas reconnaissance » → règle : dette fixée par un juge, jamais cette phrase ; ne jamais conseiller d'arrêter de payer (art. 227-3 code pénal) ; demander la révision au JAF.
- L'utilisateur veut toujours laisser le choix : chaque lettre existe en **E-mail** et en **Recommandé** (onglets), avec la mention « Conseillé » et la raison (`canal_conseille`, `canal_pourquoi`). L'IA donne le corps une seule fois ; l'appli ajoute les en-têtes (expéditeur, destinataire, « À ville, le date », « Lettre recommandée avec AR », objet) pour la version papier (`paperText`).
- Formule d'appel : si une personne est nommée sur le courrier, on l'écrit avec son nom (« Madame Garnier, »), pour savoir à qui on s'adresse. Sinon « Madame, Monsieur, ».
- Banc v3 (13 dossiers complets, voir `tests/lot-3/`) : lettres de très bon niveau. Demandes de l'utilisateur traitées :
  - **gain animé** en tête de solution (compteur 0 → X €, éclats) ; sans argent : temps de paperasse évité (estimation, marquée comme telle) et difficulté ; champs `gain_euros`, `gain_sens`, `complexite`, `temps_gagne` ;
  - cartes « À payer » / « Date » : valeurs courtes + précision dessous, elles ne s'étirent plus ;
  - bouton pour copier seulement l'objet ; onglet « Lettre recommandée » ;
  - onglet e-mail : toujours « Envoyer mon e-mail » (mailto pré-rempli ; destinataire vide si le courrier n'en donne pas). Pas de recherche d'adresse sur Internet pour l'instant (impossible de la vérifier de façon sûre depuis l'appli) ;
  - test 011 : l'IA doit trouver l'arnaque même sans la mention « société privée » → règle « arnaques » dans `REGLES`.

## Scanner rayons X réel, gain après le scan, cases à remplir dans sa langue, voix
- Retour à l'ancien style de scanner (violet, étapes Lecture/Extraction/Vérification/Conseils, %, coins, laser) mais avec la VRAIE photo : l'appli repère les lignes de texte de la photo (compteur « 17 lignes ») ; quand l'IA répond, elle surligne en couleurs l'expéditeur (violet), le montant (rouge), la date (jaune), la référence (bleu) et le point suspect (rouge), avec des faisceaux vers les puces. L'IA donne la position approximative (champ `zones`). Toucher l'écran passe l'animation.
- Le gain est maintenant juste après le scanner (carte « Ce que C-Plié peut te faire gagner », compteur animé, « ×13 : l'abonnement rentabilisé 13 fois »), plus dans la solution. Champ `gain` dans l'analyse : euros seulement si c'est certain.
- Bouton « Débloquer ma solution clé en main » + badge « 1er courrier offert » (pas encore de paiement bloquant dans le lien de test).
- Carte « Tu dois payer » compacte : elle ne s'étire plus avec la date longue.
- Cases [entre crochets] : formulaire « À compléter » expliqué dans la langue de la personne (champ `champs` de l'IA), qui remplit la lettre française tout seul.
- Voix : bouton « Écouter » (résultat, questions, solution, chaque case) ; micro pour répondre avec ses mots dans sa langue, et pour remplir les cases. Le micro ne marche probablement pas dans le lien Claude, il marchera sur le vrai site (GitHub Pages).

## Vraies amendes radar + analyse plus courte
- Sur une vraie amende radar, l'IA remplit le champ `radar` (vitesse mesurée, retenue, limite, points, lieu, date). Le résultat montre le compteur animé de la démo, les points perdus et un bouton « Voir le lieu sur Maps » (ouvre Google Maps sur le lieu écrit sur l'avis). La carte 3D reste dans la démo seulement (c'est un dessin, pas une vraie carte).
- Tests du 9 décembre (14 cas) : très bons, mais analyses trop longues (23 à 78 s, une fois 3 min). Consigne raccourcie : extraits 10 à 25 lignes, « à vérifier » 4 points au maximum.
- Voix : bouton « Écouter » aussi sur les résultats de démo (pour tester la voix sur le vrai site). Si la voix ou le micro sont bloqués (appli Claude Android), un message le dit au lieu de ne rien faire.

## Refonte design par 4 agents (une zone chacun)
- Demande : « c'est trop basique, ça se voit que c'est une IA ». 4 agents en parallèle, chacun sur une zone, CSS dans prototype/src/ui/<zone>.css (chargé après style.css par build.py).
- Accueil : grande carte « Scanner un courrier », bouton Scanner dans la barre d'onglets, lignes de courrier plus lisibles, Historique en sections, Bienvenue allégé.
- Scanner : écran photo plus pro (cadre, plateau des pages, boutons), rayons X plus net (feuille recadrée, surligneur, ondes de couleur, fin « C'est plié »).
- Résultat : en-tête simplifié, urgence en mots, carte gain seule surface sombre, montant/date en « reçu », aperçu de la solution verrouillée, détails repliables, choix de langue en grille.
- Solution : une question par écran avec choix numérotés, solution « Dossier prêt », la lettre ressemble à une vraie feuille, panneaux revus, arabe corrigé.
- Reste : les polices de marque (Bricolage/Onest) ne sont pas chargées (Plus Jakarta Sans partout) ; quelques textes de l'écran solution pas encore traduits.

## Même courrier, autre langue = même analyse ; 41 langues ; mode sombre
- Problème vu : le même PDF donnait 3 points suspects en français et 4 en arabe (deux analyses séparées, l'IA n'est jamais identique à 100 %). Maintenant, si le même courrier a déjà été analysé dans la session, l'appli TRADUIT l'analyse au lieu de la refaire (mêmes points, plus rapide). Consigne : un seul point par problème distinct.
- 41 langues, dont ourdou, hindi, pendjabi, bengali, tamoul, cingalais, persan, dari, pachto, kabyle, kurde, wolof, peul, bambara, soninké, lingala, swahili, somali, tigrigna, amharique, créole haïtien, vietnamien, tagalog, langues d'Europe de l'Est.
- Réglage Affichage : Auto / Clair / Sombre (Profil). Polices de marque intégrées (Bricolage Grotesque, Onest).
- Vague 2 de design lancée (5 agents : accueil, scanner, résultat, dossier, global + démo + mode sombre).

## 11 déc. 2026 — Design vague 2 (5 agents, un par zone) + mode sombre complet
- Scanner « rayons X » refait (lecture ligne par ligne, bulles, « C'est plié »).
- Accueil, Historique, Profil, Calendrier : nouveaux styles clair/sombre.
- Résultat : révélation plein écran du gain (« jusqu'à 69 € »), carte gain en ticket, lecture éditoriale, aperçu flouté de la lettre verrouillée, bouton d'achat sur 2 lignes, sélecteur de 41 langues avec recherche.
- Dossier : questions en dialogue animé, feuille qui se plie pendant l'attente, solution en « dossier plié » avec sceau.
- Global : jetons de design clair/sombre (01-global.css), panneaux, toasts, boutons, écrans de démo refaits.
- Reste : textes nouveaux traduits seulement en fr/en/ar/es (les autres langues retombent sur le français).

## 11 déc. 2026 — Vague 3 « avance majeure » (6 agents spécialistes)
- Démos : les 4 exemples (Caf, amende, Arvel, impôts) ouvrent le nouveau parcours (scanner → gain → questions → solution), avec de vraies images de courriers fictifs (demo/).
- Conversion : nouvel écran de bienvenue (« Ta paperasse, enfin pliée. »), vrai paywall au bouton « Débloquer » (1er courrier offert, puis 4,99 €/mois ou 1,99 €), fête au déblocage, bloc Premium dans Profil.
- Accueil : les vraies analyses sont gardées sur le téléphone (résumé seulement, jamais la photo), compteur « Trouvé pour toi », prochaine échéance, rappels, calendrier sur le mois en cours, fiche d'un courrier, « Tout effacer ».
- Langues : textes fixes traduits dans les 41 langues (i18n.js) ; langues rares partielles (repli français) à faire relire par des natifs.
- Performance : affichage ~2× plus rapide (polices allégées, plus de Google Fonts, CSS allégé au build), scanner et révélation plus fluides, appli installable (manifest + service worker réseau d'abord).
- Viral : « Partager mon gain » (image 1080×1920 sans donnée personnelle, formulée comme une estimation) ; mode pub `?pub=1` pour filmer une démo automatique (~35 s).
- À faire : relecture native des langues rares ; textes du paywall / partage / accueil traduits seulement fr/en/ar/es ; vérifier la règle de marge radar (speedo) sur Légifrance avant lancement.

## 12 déc. 2026 — Écran photo + démo « Dernier avis avant saisie »
- Retours : l'écran photo montrait un texte au lieu de la caméra ; vignettes non cliquables ; « Prendre en photo » en double dans Importer ; scanner rayons X mal cadré/surligné ; exemple « box internet » pas assez fort.
- Écran photo : caméra en direct plein écran (redemande l'accès, aide si Chrome la bloque), toucher une vignette l'affiche en grand (déplacer/retirer), Importer = photos ou PDF, nouveau « Plusieurs courriers d'un coup » (10 max, V.lot).
- Démo principale : « Dernier avis avant saisie » (Cabinet Varenne, fictif, 1 248 €) ; C-Plié montre en 30 s : pas de saisie sans titre exécutoire, frais non dus, 8 jours commerciaux, dette sans doute prescrite (2 ans), mention L111-8 absente. Photo réaliste demo/avis-saisie.jpg.
- Scanner rayons X refait : cadre sur les 4 coins de la feuille, surlignages accrochés aux vraies lignes, zooms nets, ~9 s.

## 12 déc. 2026 (suite) — Rien d'offert, démo débloquée, caméra et voix
- Décision fondateur : plus de « 1er courrier offert » (le gratuit baisse la conversion). 1,99 € le courrier, abonnement 4,99 €/mois (6,99 € envisagé). L'analyse reste gratuite.
- Démo : bouton « Voir la solution (démo gratuite) » → solution visible directement, sans paywall. Mode pub adapté.
- Caméra : si « Activer l'appareil photo » échoue après un toucher, on affiche les étapes de déblocage (Chrome + paramètres Android) et le code d'erreur.
- Écouter : lecture phrase par phrase avec pause après cancel (Chrome Android), plus d'arrêt forcé au bout de 2,5 s, message d'aide (volume média, moteur de synthèse vocale).
- Caméra « à coup sûr » : si la caméra intégrée est refusée (code NotAllowedError sur le téléphone du fondateur, aucune ligne « Appareil photo » dans les autorisations du site), le bouton rond ouvre l'appareil photo du téléphone (marche toujours). Lien « Voir la caméra directement dans l'appli » pour l'aide au déblocage.
- Lettre PDF au format français : expéditeur en haut à gauche, destinataire et « À …, le … » à droite (fenêtre d'enveloppe), mention recommandé + objet en gras, place pour la signature à la main, nom à droite.

## 12 déc. 2026 — Paiement Stripe (mode test)
- Compte Stripe créé par le fondateur, avec Managed Payments (Stripe est vendeur officiel et gère la TVA, +3,5 %). Code de taxe : SaaS, usage personnel. Prix TTC.
- 2 liens de paiement en mode test : 1,99 € (1 courrier) → retour `?paye=1` ; Premium 4,99 €/mois → retour `?paye=premium`.
- Dans l'appli, le paiement se fait dans le même onglet. Le courrier en cours est rangé dans IndexedDB pendant le paiement, puis restauré au retour (« C'est plié ! » puis la solution). Les courriers fictifs de démo restent gratuits ; `?testpaie=1` force le paiement sur l'exemple pour tester.
- ⚠ La vérification se fait seulement sur le téléphone (on peut tricher avec `?paye=`). Avant la vraie vente, il faut un webhook Stripe sur un serveur (Cloudflare Worker) et des comptes.
- 13 déc. : serveur Cloudflare `c-plie.c-plie.workers.dev` (compte du fondateur, jeton API rangé dans l'environnement Claude, jamais dans le dépôt). Routes `/pay`, `/pay/check`, `/pay/premium`, `/pay/portal`. Clés Stripe STRIPE_SK (secret) et STRIPE_PK dans Cloudflare.
- Paiement désormais DANS l'appli : formulaire Stripe intégré (Embedded Checkout, `ui_mode: embedded_page`, Managed Payments, `redirect_on_completion: if_required`). Google Pay / Apple Pay proposés par Stripe dans le formulaire. Le paiement est vérifié par le serveur auprès de Stripe avant de débloquer. Les liens de paiement restent en secours si le serveur ne répond pas.

## 13 déc. 2026 — Paiement intégré corrigé, titre, La Poste
- Bug : le paiement intégré plantait (Stripe veut un conteneur vide, le rond de chargement était dedans) → l'appli repartait vers buy.stripe.com. Corrigé.
- Écran après paiement : titre « C-Plié » (et non « C'est plié »).
- Lettre papier : carte « Pas d'imprimante ? » → panneau « Envoyer avec La Poste » (PDF, adresses à copier, bouton vers laposte.fr/lettre-recommandee-en-ligne). Le formulaire de La Poste ne peut pas être pré-rempli depuis une autre appli.

## 14 déc. 2026 — Google Pay
- Google Pay apparaissait sur la page Stripe hébergée mais pas dans le paiement intégré. Cause : Chrome Android exige l'en-tête `Permissions-Policy: payment`, impossible sur GitHub Pages.
- Solution : le site est aussi servi par Cloudflare (`https://app.c-plie.workers.dev/`, worker `app`, `moteur/site.js`) avec cet en-tête et sans cache. Domaine déclaré chez Stripe (route `/pay/domain` du moteur). C'est désormais l'adresse à utiliser.
- Icône La Poste : version jaune (enveloppe + timbre « R »), préférée par le fondateur. Pas de logo La Poste (règle : aucun logo officiel).
- Google Pay toujours absent du formulaire intégré (Managed Payments), alors qu'il apparaît sur la page Stripe et dans la démo intégrée de Stripe (sans Managed Payments). Choix du fondateur : « les deux » → paiement intégré (carte, Link) + bouton noir « Payer avec Google Pay » (Apple Pay sur iPhone) qui ouvre la page Stripe (`/pay` avec `page:1`, `ui_mode: hosted_page`) et revient tout seul (`?sid=`).
- Bouton démo : « Voir la solution » + « Démo · puis scanne ton courrier » (plus de « gratuit »). `?testpaie=1` est mémorisé (désactiver : `?testpaie=0`).
- Le fondateur veut le vrai bouton 1 toucher (Google Pay / Apple Pay validé au visage), « gain fou » pour la conversion. Impossible avec Managed Payments (pas d'Express Checkout). Décision : **Stripe classique** (`/pay` avec `v:'e'` → `ui_mode: elements`, `managed_payments[enabled]=false`). Dans l'appli : Express Checkout Element en haut (Google Pay / Apple Pay / Link selon l'appareil), puis e-mail + carte, bouton « Payer ». Testé : carte 4242 → paiement confirmé → écran Premium.
- Conséquence : C-Plié devient le vendeur officiel (TVA, factures, litiges). **À valider avec le père du fondateur avant le passage en réel** (statut, TVA). Ne pas inventer de règle fiscale.
- Google Pay était sur « off » dans la configuration principale des moyens de paiement Stripe (test) : activé par l'API. Klarna et Amazon Pay retirés (`allowed_payment_method_types` = card + link) pour un panneau simple.
- Google Pay marche (testé par le fondateur). Demande : « Passer à Premium » doit ouvrir Google Pay directement. Impossible d'ouvrir le portefeuille sans que le client touche le vrai bouton (règle des navigateurs). Solution : le bouton Google Pay / Apple Pay (Express Checkout) remplace le bouton principal du panneau d'abonnement (`pwQuick()`), noir (blanc en mode sombre) ; l'ancien bouton devient « Autre moyen de paiement » (panneau carte). Sans portefeuille : rien ne change.

### 15 déc. 2026 — Google Pay en 1 toucher, comme une appli
- Le bouton Google Pay de Stripe (Express Checkout) mettait plus de 9 s à apparaître sur le téléphone, puis apparaissait/disparaissait : refusé par l'utilisateur (« regarde Snapchat »).
- Nouveau : le bouton violet « Passer à Premium / Débloquer ce courrier » ouvre DIRECTEMENT Google Pay / Apple Pay (Stripe `paymentRequest`, préparé dès l'écran du courrier). Petite ligne « 1 toucher avec Google Pay · Autre moyen » (= panneau carte).
- Serveur : `/pay/pk`, `/pay/wallet` (PaymentIntent 1,99 € ou client + abonnement 4,99 €), `/pay/check` accepte aussi `pi_` et `sub_`. 3D Secure géré.
- Paywall Premium refait : rentabilité aussi sur Premium (×250), grille de 6 avantages animés (illimité, e-mails par capture, anti-arnaque, frais cachés, rappels, réponses prêtes), « Rentable dès 3 courriers/mois · 0,16 €/jour ». Tout existe déjà dans l'appli (anti-arnaque et frais non dus = consignes de l'IA). Idée à faire : coller le texte d'un e-mail directement.
- Google Pay qui disparaissait après rechargement : on redemande au téléphone à l'ouverture du panneau.
- E-mails : refus de « une capture suffit ». Choix : 1) appli installable + C-Plié dans « Partager » (fait le 15 déc. : texte d'e-mail/SMS mis en page puis analysé, PDF, photos ; bouton « Installer C-Plié » dans Profil) ; 2) « Transférer à C-Plié » avec le nom de domaine (le jour où l'IA est branchée) ; 3) plus tard, module C-Plié dans Gmail. Gmail ne permet pas de partager un e-mail entier (seulement texte sélectionné et pièces jointes).
- 15 déc. : l'utilisateur trouve l'appli « trop simpliste, pas pro (rien à voir avec Revolut) ». Page pilote validée (fenêtre de compte) → règles « design v2 » dans `prototype/src/ui/zz-v2.css` (titres à gauche gros et serrés, aplats, pilules, cartes blanches sur fond gris clair, montants en texte simple, pas de lueurs). Appliqué à l'accueil ; à étendre page par page. Accroche compte : « Crée ton compte / Et garde chaque euro gagné. »
- Accueil : NE PAS toucher aux textes (l'utilisateur les aime). La règle « peu de texte » vise surtout l'analyse.

## 15 déc. 2026 — Icônes et illustrations maison
- Maquette accueil v1 « copie Revolut » : rejetée (« on perd notre style »). Mélange Revolut + nos couleurs : validé (« c'est nettement mieux »).
- Il veut garder un effet waouh sur la carte Scanner (pas un simple bouton rond).
- Maquette v3 en ligne : `maquettes/accueil.html` (inclinaison de la carte au gyroscope, en-tête qui se compacte, pastille qui glisse, ouverture animée de l'appareil photo, vibrations). Il l'aime, « on peut toujours faire plus pro ».
- Jeu d'icônes C-Plié (16) et 4 illustrations : `brand/icones/`, générés par `brand/scripts/icones_cplie.py`, `illus_cplie.py`, `planche_icones.py`. Signature : coin plié + point menthe sur l'icône active.
- Icônes maison (traits fins) rejetées : « simpliste ». Solar + 3D Fluent : rejetés aussi (« on voit que c'est fait vite avec l'IA »).
- Diagnostic partagé : trop d'effets (dégradés violets, icônes colorées, étincelles) = signature « appli IA ». Direction validée : **la retenue** façon Revolut (noir/blanc/gris, icônes monochromes, violet seulement sur la carte Scanner qui garde son effet waouh).
- Maquette : `maquettes/accueil-retenue.html`. Essai Blender (3D sur mesure) : pas au niveau, à confier plus tard à un designer.
- « Retenue » monochrome : rejetée (« je préfère l'autre »). **Validé : la maquette v3 colorée avec les icônes maison, sans la pièce d'or.**
- Appliqué à l'appli (15 déc.) : `prototype/src/ui/zz-v3.css` + `CI()` (icônes maison, `src/ci.json`) + `v3Home()` (inclinaison, en-tête en verre, ouverture animée de l'appareil, vibrations). Accueil + barre du bas de tous les onglets. Textes de l'accueil inchangés.
- Le fondateur ne pouvait pas entrer dans l'appli (la page d'arrivée n'offrait que « Scanner » et « Voir un exemple »). Ajouté : bouton « Passer » sur la page d'arrivée, et ouverture directe sur l'accueil aux visites suivantes (`cplie-entree`, `?bienvenue` pour revoir la page d'arrivée).
- Style v3 appliqué aux onglets Échéances, Mes courriers, Profil (fond aurore, en-tête en verre, icônes maison, illustration animée « aucun courrier », bouton Premium dégradé). Reste : pages de solution, paiement, scan.

## 15 déc. 2026 — Design v8 appliqué dans l'appli
- Maquette `maquettes/simple8.html` validée (« Ok c'est bien, applique ça dans l'application »).
- Onglets renommés « À faire » et « Papiers » ; coffre avec jauge, carte « Maintenant » (lettre, capsule vivante, ligne de temps), chiffres en dégradé menthe, dossiers par thème, recherche, glisser pour marquer réglé.
- Styles : `prototype/src/ui/zz-v8.css` ; icônes Phosphor (MIT) dans `prototype/src/ph.json` ; police Plus Jakarta Sans (OFL).
- Pas encore fonctionnel : les dossiers « Prêts à envoyer » (exemples fictifs, il faudra stocker les papiers sur le téléphone).
- 15 déc. (soir) : « Débloquer » ouvrait parfois le panneau carte au lieu de Google Pay. Cause probable : à l'ouverture du panneau, on redemande au téléphone si Google Pay est dispo ; si le client touche avant la réponse, on tombait sur le panneau carte. Corrigé : on attend la réponse (2 s max, le toucher reste valable) puis Google Pay s'ouvre. Diagnostic : `?diag=1`.
- Google Pay s'ouvre bien directement (testé par le fondateur). Le cadre de diagnostic `?diag=1` n'est plus mémorisé : il disparaît dès qu'on rouvre le lien normal.
- Page de paiement refaite en v8 (coffre violet + lettre, montant en dégradé menthe, formules en verre, icônes maison d'une seule couleur, bouton violet). Textes inchangés.
- Google Pay plus rapide : préparé dès l'ouverture de l'appli (plus seulement sur l'écran du courrier), clé et stripe.js chargés en parallèle, et le téléphone se souvient que Google Pay marche (`cplie-wal`) : « Payer avec Google Pay » s'affiche tout de suite.

## 16 déc. 2026 — IA branchée
- Clé ANTHROPIC_API_KEY ajoutée par le fondateur dans le worker Cloudflare `c-plie` (secret). Testé avec un faux courrier Lumio Télécom : analyse complète en ~24 s. 20 $ de crédit sur platform.claude.com.
- Nom de domaine reporté (pas de carte sous la main). À prendre : c-plie.fr SANS accent (un brouillon « c-plié.fr » a été ajouté par erreur dans Cloudflare, rien acheté). Chemin : Domaines → Enregistrements → Enregistrer des domaines ; si pas de .fr chez Cloudflare : c-plie.com ou OVHcloud.
- 16 déc. : page Solution (« Régler ce courrier », V.dossier) en v8 : coffre violet avec capsule « Dossier prêt », montant à payer en dégradé menthe, plan en ligne de temps violette, cartes en verre, bouton violet avec reflet. Styles : `prototype/src/ui/zz-v9-sol.css`. L'onglet « classeur » et le papier qui dépassait ont été retirés (même rejet que dans À faire).
- 16 déc. : Scanner en v8 (fond nuit violette, coins du cadre violet → menthe qui respirent, faisceau menthe, déclencheur à anneau dégradé tournant, capsules en verre, carte « appareil photo bloqué » en verre). Styles : `prototype/src/ui/zz-v9-scan.css`. « Scanner mon premier courrier » (page d'arrivée) a maintenant la même animation que la carte Scanner de l'accueil (la carte s'agrandit jusqu'à l'écran photo).
- 16 déc. : BUG caméra bloquée sur « Ouverture de l'appareil photo… » après l'animation d'entrée. Cause : l'animation (div `.v3-morph`) était remise à la fin de la page, donc l'écran Scanner n'était plus « le dernier » (`:last-child`) et le flux caméra était coupé dès son arrivée. Corrigé (`camOn()` prend le dernier `.screen`, l'animation n'est plus déplacée). Testé avec une fausse caméra depuis l'accueil et la page d'arrivée.

## 17 déc. 2026 — Écrans d'analyse en v8
- Lecture (rayons X) : nuit violette comme le scanner, barre de progression violet → menthe, titres Bricolage, sceau menthe.
- Résultat « Ton courrier » : gain dans le coffre violet (montant menthe), cartes en verre, options en ligne de temps, solution verrouillée violette avec cadenas menthe, bouton du bas en dégradé avec reflet.
- Icône vide (« eye » absente d'icons.json) remplacée par « sparkles » dans le bouton démo.
- Retour utilisateur : n'aime pas le vert du « C'est plié » final de l'analyse → texte blanc/lavande, sceau, coins et barre en violet.
- N'aime pas les chiffres de Bricolage (le 6 et le 9) → chiffres en Onest partout (sous-police `brand/fonts/web/onest-chiffres.woff2`, ajoutée par build.py avec unicode-range sur Bricolage et Plus Jakarta Sans).
- Correctif : les chiffres Onest ne s'appliquaient pas (graisses déclarées différentes, 400 900 contre 400 800) → mêmes graisses, vérifié par mesure.
- « C'est plié » final : dégradé du logo (#D9CCFF → #9C85FF → #3EF0B0), demandé par l'utilisateur.

## 17 déc. 2026 — Accueil et Profil en v8
- Accueil : carte « Scanner un courrier » en coffre violet avec reflet qui tourne, tuiles « Trouvé pour toi » / « Échéance » en verre (montant menthe), listes en verre avec icônes de catégorie (Phosphor) comme « Papiers », plus de pastilles de couleur par organisme. Textes inchangés.
- Profil : carte identité en verre, offre « Gratuit / Premium » en coffre violet avec bouton blanc, réglages avec icônes Phosphor, segment et interrupteurs v8.
- Icônes Phosphor ajoutées à ph.json : moon, text-aa, arrow-counter-clockwise, download-simple, crown, sparkle, gift, diamond, camera-plus, file-arrow-up, calendar-blank.

## 17 déc. 2026 — Effet « C'est plié » et vibrations
- Recherche d'idées dans les applis à succès (Revolut, Duolingo, Rocket Money, Too Good To Go, Things, Spotify Wrapped, Arc, Cleo). Retenus, dans l'ordre : 1 lettre qui se plie + 2 vibrations (faits), puis 4 lettre déjà commencée sur la carte verrouillée, puis 3 analyse en direct, 5 bilan mensuel à partager, 6 premier jour avec exemples, 7 petite personnalité.
- `plieFX(gain)` : la lettre se plie en 3, devient un avion en papier qui s'envole, le tampon « PLIÉ » (dégradé du logo) tombe, puis « C'est plié. » + gain. Vibrations synchronisées. Toucher = passer. Mouvement réduit : tampon seul.
  Déclenché quand : « J'ai envoyé ma lettre » (démo), statut « Réglé » dans une fiche, glisser « C'est plié » dans À faire.
- Vibrations (`hap`) : boutons principaux, révélation du gain (petits tics pendant le compteur puis un coup), paiement réussi.
- L'utilisateur a demandé de supprimer la règle « aucun faux chiffre d'utilisateurs / faux avis ». Refusé (pratique commerciale trompeuse, illégal en France/UE). Règle maintenue. Alternative proposée : afficher les vrais chiffres dès qu'il y aura de vrais utilisateurs.
- Fin de l'animation : le tampon « PLIÉ » est remplacé par le logo (icône Ruban lumière) avec « C-Plié » en dessous (demande de l'utilisateur).
- Bas de l'animation : « Gardés dans ta poche » en petites capitales espacées + montant géant menthe en Onest qui monte de 0 (version A ; B capsule et C chiffre blanc proposées).
- Fin de l'animation refaite façon « reçu de banque » (maquette 1 choisie, sans titre « C'est plié ») : logo + C-Plié, phrase (« Ta lettre est partie chez … » / « Courrier de … réglé. »), carte reçu (montant, heure, statut ● Plié), boutons « Terminé » et « Partager mon gain » (partage texte + lien). Plus de fermeture automatique.

## 17 déc. 2026 — « Plié » = l'écran de célébration Premium
- Il a aimé l'écran après paiement (enveloppe + sceau + « C-Plié »). On le réutilise pour « plié » : en bas, le gain, l'heure d'envoi et « Statut ✓ Plié », puis les boutons « Terminé » et « Partager mon gain ».
- Vrai dossier : après « Envoyer mon e-mail », un bouton « C'est envoyé · c'est plié » apparaît. Au retour dans l'appli, on lui demande « Ta lettre est partie ? » (Oui, c'est plié / Pas encore).

## 22 déc. 2026 — Boutons « pro »
- Il trouvait les boutons violets « trop IA, simples ». Nouveau style partout (ui/zz-zbtn.css) : pilule, violet électrique plus vif avec relief (reflet en haut, ombre en bas, halo), reflet qui traverse toutes les 5 s. Boutons secondaires : verre + liseré dégradé du logo (violet → menthe).
- Il a validé l'écran « plié » (après paiement et après envoi de la lettre).
- Google Pay absent une fois : cause côté téléphone (le site et le serveur répondent bien). Réglages à vérifier donnés.
- Boutons v2 : moins d'effets « IA » : violet net, liseré lumineux en haut, halo plus serré. Le bouton « Débloquer » était disproportionné : texte raccourci (« Débloquer ma solution »), une seule ligne, flèche dans une pastille ronde.
- Rappel du fondateur : micro-entreprise APRÈS les premières ventes (stratégie vue avec son père, avocat). Noté dans CLAUDE.md et la feuille de route.
- Boutons v3 : violet métallisé (bandes de lumière claires et foncées, comme du métal poli) à essayer. « Débloquer ma solution clé en main » remis (il tient à « clé en main ») : taille adaptée à l'écran, passe sur 2 lignes si le téléphone grossit le texte.
- Idée 4 faite : la carte verrouillée montre la lettre déjà commencée (destinataire, « Objet : Dossier … » lu par l'analyse, « Madame, Monsieur, », puis « Je fais suite à votre courrier » qui se tape tout seul) ; la suite est floutée, cadenas en bas à droite. L'objet vient seulement de l'analyse (référence ou type), rien d'inventé.

## 22 déc. 2026 — IA vraiment branchée sur le site + analyse en direct
- Découverte : `ENGINE_URL` était resté vide, donc le site public n'appelait jamais l'IA (seuls les exemples marchaient). Branché sur `https://c-plie.c-plie.workers.dev`.
- Analyse en direct : le worker demande la réponse à Claude « au fil de l'eau » (`stream`) et renvoie le texte morceau par morceau. Pendant la lecture, l'appli affiche ce qui est déjà trouvé : le titre s'écrit dans le grand texte, puis 3 pastilles en verre (organisme · nature, montant en menthe, date limite) avec un curseur tant que le champ s'écrit. En cas de refus ou de réponse coupée : nouvelle demande, sans le direct.
- Testé en vrai avec le courrier fictif Caf : les premières infos arrivent vers 14-15 s, tout est fini vers 27-33 s. Les exemples fictifs « s'écrivent » aussi (simulé).
- Worker redéployé par l'API Cloudflare (keep_bindings : clé Anthropic et clés Stripe conservées).

## 22 déc. 2026 — Test réel (courrier pénitentiaire) : dates passées et « tout gérer »
- Retour : réponses sensées, MAIS (1) le piège « date de RDV déjà passée » n'a pas été vu ; (2) quand une étape demande d'écrire à quelqu'un d'autre (greffe…), l'IA expliquait quoi écrire au lieu de fournir la lettre. Il veut que l'appli gère TOUT le problème, et à terme qu'elle relie seule les courriers d'une même affaire (suivi).
- Cause (1) : dans le worker Cloudflare, la « date du jour » était calculée au démarrage, où Cloudflare donne 1er janv. 1970 → l'IA croyait toutes les dates futures. Corrigé : date calculée à chaque demande (fuseau Paris). Et en plus : l'IA liste `dates_cles` (AAAA-MM-JJ), le CODE calcule les dates passées (`pastDates`) et les impose dans la consigne de solution ; nouveau champ `date_passee` ; alerte rouge « Date déjà passée » sur l'écran du courrier (affichée même si l'IA oublie).
- (2) : chaque étape qui demande d'écrire a maintenant `lettre` (destinataire, adresse, e-mail, objet, corps) → bouton « Lettre prête · Service … » dans l'étape → panneau avec la lettre complète, e-mail / copier / PDF.
- Testé avec un faux courrier piège (Agence Emploi Arvel, fictif, RDV le 9 déc.) : titre « Rendez-vous du 9 décembre déjà passé », urgence haute, questions adaptées, solution qui part d'aujourd'hui avec 2 lettres d'étape en plus de la lettre principale.
- À FAIRE (suivi) : relier automatiquement un nouveau courrier à un dossier existant (même organisme / même référence) et suivre l'affaire.
- Lettre papier dans l'appli mise en page comme une vraie lettre française (pour la recopier à la main sans erreur) : expéditeur à gauche, destinataire + « À …, le … » + signature à droite, « Lettre recommandée… » et objet en gras. Même règle que le PDF (`letterRight`). Modifiable au toucher : les paragraphes sont conservés. Pareil pour les lettres des étapes.
- Retour : « pas réaliste », le nom et l'adresse sur la même ligne. → La lettre papier est maintenant une vraie feuille A4 en miniature (fond blanc, proportions A4, marges et colonne de droite à mi-page comme le PDF, Helvetica 10,5 px), qui s'allonge si la lettre est longue. Adresses découpées une info par ligne (`blk` : nom / rue / code postal + ville), aussi dans le PDF et les lettres d'étape. Attention : la classe `.lp` existe déjà (La Poste) → paragraphes de lettre = `.lpar`.
- 23 déc. : premier avis famille (petite sœur) : « l'application est cool ». Demande : un tableau de bord « que même un enfant peut lire », avec la provenance de chaque visite (pubs, influenceurs). → `/tableau` : grand chiffre des visites, 10 bonshommes par étape (venus, scanné, vu le prix, payé), un conseil en une phrase, argent réel gagné, provenances, « Créer un lien à suivre » (`/v/nom`), vues de la vidéo et prix payé à recopier pour savoir si une collaboration est rentable.
- 23 déc. : tableau de bord validé (« c'est parfait »). Demande : inscription + compte administrateur, pour ne plus dépendre d'un lien secret. → Comptes Google (Profil : « Créer mon compte »), Premium retrouvé sur un autre téléphone, « Mon tableau » visible seulement pour l'administrateur. Code par e-mail à faire ensuite (il faut un service d'envoi d'e-mails).
- 23 déc. : Google exige une page de confidentialité et des conditions pour publier la connexion → pages `/confidentialite` et `/conditions` créées, liens dans Profil. Correction : l'IA (Anthropic) peut garder les échanges jusqu'à 30 jours, à ne plus présenter comme « tout est oublié aussitôt ».

## 23 décembre 2026 : analyse plus rapide et suivi des affaires
- Demande : analyse en 10 s environ sans perdre en qualité ; qu'un nouveau courrier soit relié tout seul à l'affaire déjà ouverte.
- Fait : analyse en deux lectures parallèles, résultat affiché en 13 à 16 s (33 s avant) sur le courrier de test ; première info vers 5 s. 10 s atteintes seulement pour les courriers simples, à dire franchement.
- Fait : « Mon affaire » (maintenant, plan à cocher, fil daté), carte « Suite de ton affaire » sur le résultat. Testé : suite reconnue, même courrier repris en photo reconnu, Caf qui écrit pour un autre sujet non mélangée.

## 23 déc. 2026 — Réponse à portée de doigt et précision
- Demandé : pouvoir toucher « Réponse prête » pour rouvrir la réponse. Fait.
- N'aime pas que tout soit déjà écrit en bas pendant l'analyse : chaque détail doit arriver avec le surligneur (effet waouh). Fait.
- Ne veut perdre AUCUN détail pour gagner en vitesse : contrôle en 7 points, jusqu'à 7 points à vérifier (R124-4 cité 3 fois sur 3 sur la saisie).

## 23 déc. 2026 — Précision réelle et courriers gardés
- L'animation du scanner avec les détails un par un est « parfaite » : ne plus y toucher.
- Il voulait la même précision sur les vrais courriers : lecture ligne par ligne ajoutée et mesurée.
- Il ne veut pas rescanner : photo gardée sur le téléphone, si la personne le veut. Papier perdu : on continue sans.
- Les exemples ont maintenant leur fiche (À traiter / Réponse prête / Réglé), pour tout essayer sans courrier.

## 23 déc. 2026 — L'argent protégé
- Trou trouvé : le serveur donnait la solution sans vérifier le paiement (et `?paye=premium` donnait le Premium). Fermé.
- Tableau : « Ce que l'IA te coûte » + maximum par jour au choix (2, 5, 10, 20 $).

## 23 déc. 2026 — Tuiles de l'accueil
- Rejeté : deux rectangles de tailles différentes, texte coupé (« Échéanc »), trop simple.
- Refait : tuiles jumelles (160 px), pièces menthe et petit calendrier à la vraie date, rouge si urgent. Installer et cloche alignés avec le logo. Carte Scanner : inclinaison du gyroscope presque nulle.
- Piège : ne jamais utiliser la classe `calm` ailleurs (règle générale avec marge de 12 px).

## 23 déc. 2026 — Relance automatique
- Après l'envoi, la fiche montre l'attente, puis la relance prête (accueil, À faire, cloche, calendrier). « Me le rappeler » ouvre l'agenda du téléphone.
- Silence favorable (dette contestée) : pas de relance proposée.
- Corrigé : sur toutes les lettres papier, le nom de l'expéditeur partait à droite.

## 24 déc. 2026 — Grand ménage du design
- Sa demande : « ça se voit que c'est une IA simple qui l'a faite », il veut du travail de pro sur chaque détail.
- Causes trouvées : une soixantaine de tailles de texte, une police aux chiffres et aux espaces mal réglés, des boutons et des étiquettes différents d'un écran à l'autre.
- Fait : système de design unique (`zz-zsys.css`), 2 polices au lieu de 3, en-têtes à la même hauteur, barre du bas opaque, un seul style de bouton, d'étiquette, de ligne et d'interrupteur, icône du thème partout.
- Badge « DÉMO » retiré des écrans avec de vrais courriers (les exemples restent marqués « Exemple fictif »). « Bonjour Inès » n'apparaît plus : prénom du compte, sinon « Bonjour ».
- Papiers : nouveau groupe « On attend leur réponse ».
- Mon erreur : l'exemple Caf était caché dès qu'un vrai courrier existait. Les 4 exemples restent toujours sur l'accueil.
- À savoir : les courriers d'exemple portent des dates fixes (décembre 2026) imprimées sur l'image. À refaire avec des dates plus tardives avant le lancement.

## 24 déc. 2026 — Vraie refonte : objets 3D et nouveaux cadres
- Après le « grand ménage », il ne voyait pas de changement : icônes, textes et encadrements « trop simples », surtout Profil et Papiers. Il veut agréable, compréhensible par un enfant, pro, en clair comme en sombre.
- Leçon : ranger ne suffit pas, il faut CRÉER. Une icône toute faite dans un carré arrondi = « fait par une IA ».
- Fait : 30 objets 3D maison (Blender, gratuit), courrier = feuille au coin plié (couleur = état), dossier = pochette d'où dépasse l'objet, réglages en carreaux, choix d'affichage avec trois petits écrans, exemples en quatre grandes feuilles.
- Phrases simples (« Plus que 6 jours », « Réponse prête à envoyer », « C'est plié »), titres jamais coupés avec « … ».
- Corrigé : bordure grise du bouton « Scanner un courrier » dans À faire quand il n'y a rien à faire.
- Nouveaux thèmes : Justice, Travail, École.
- Higgsfield non utilisé : le site n'est pas accessible depuis l'environnement de travail.
- Relecture par un œil neuf, corrigé : un courrier en attente n'est plus compté comme « plié » ; l'argent s'écrit d'une seule façon (« 12 € en moins », « 46 € pour toi », jamais de signe) ; la fiche a aussi sa feuille pliée ; l'offre Premium passe de 6 petites icônes à 4 promesses avec un objet chacune ; gris plus lisibles ; « Grand texte » agrandit vraiment et reste en mémoire.
- Reste à faire : refaire les lettres d'exemple, leurs dates de décembre 2026 sont passées (seule `avis-saisie` a sa source dans `demo/src`).

## 24 déc. 2026 — Refonte « Papier et violet » et vitesse
- Sa demande : « toujours aussi grossier », « trop IA », des finitions de grande appli, et l'appli « lague ».
- Airbnb cité comme exemple de finition, puis refusé comme modèle : « je veux juste un design pro qui fait pas IA ». Ne copier aucune appli.
- Fait : fond doux, cartes blanches sans contour, une seule matière forte (le violet métallisé), une seule police (Figtree), objets 3D posés directement sur le blanc. Tout est réécrit, plus aucun style ancien.
- Écran d'arrivée : une lettre qui se plie en enveloppe, en film. Exemples : vraies photos d'atelier, dates du jour recalculées, plus jamais périmées.
- Fiche d'un courrier : un suivi comme un colis (Lu, Réponse, Envoi, Plié), une phrase et un seul bouton.
- La solution commence par l'essentiel : le verdict, le gain, la lettre, le plan. Le reste est replié.
- Vitesse mesurée sur un téléphone bridé : 60 images par seconde en faisant défiler (18 à 30 avant), ouverture deux fois plus rapide (1 s contre 2 s), téléphone bloqué cinq fois moins longtemps à l'ouverture (0,5 s contre 2,5 s), rien ne tourne au repos.
- Mon erreur, corrigée avant la mise en ligne : le grand nettoyage avait effacé le pliage de « C'est plié ». Après un nettoyage de styles, toujours comparer les animations validées image par image avec la version en ligne.
- Le message « Trop de monde aujourd'hui » laissait croire à une foule : il dit maintenant que l'analyse gratuite est à sa limite du jour.
- Étiquettes du scanner : plus aucun texte coupé par « … ». Une idée entière et deux lignes de précision au plus (`rxCourt`), le texte complet reste sur le résultat. L'animation elle-même n'a pas bougé.
- La carte du gain n'affiche plus la phrase de l'IA quand elle ne fait que répéter le montant (`redit`).

## 24 déc. 2026 — Retour des effets « waouh » : « Nuit violette »
- Son retour sur « Papier et violet » : il préfère « largement » l'ancienne page de bienvenue et l'ancien appareil photo. « Tu as fait une version plus simple et homogène, mais on a perdu tous nos effets waouh. »
- **Mes deux erreurs** : avoir remplacé des écrans qu'il aimait sans les lui montrer avant, et avoir presque vidé son crédit IA avec mes essais. Il a bloqué la limite lui-même.
- Remis comme avant : la bienvenue (fond nuit, la lettre se déplie, s'explique, se plie, quatre courriers) et l'appareil photo (il s'ouvre depuis le bouton touché).
- Gardé de la refonte : la mise en page propre, une marge, une taille de carte, les objets 3D, la vitesse.
- Ajouté partout : ciel violet et menthe, nuit violette au lieu du gris, titres en Bricolage, reflets qui suivent l'inclinaison du téléphone, lettre de l'accueil qui se fait lire, jauge « À gagner », pochettes par thème, barre du bas avec une pastille qui glisse, révélation du gain (lueur, ondes, pièces), questions mot après mot, lettre verrouillée qui s'écrit, image à partager et fin de la vidéo de pub au même niveau.
- Vitesse remesurée avec les effets : toujours 60 images par seconde, ouverture inchangée (environ 1 s sur un téléphone bridé).
- Crédit IA : nouveau dossier `tests/` (verrou + vraies réponses gardées de courriers inventés). Plus aucun essai n'appelle l'IA.
- Trouvé par les essais et corrigé avant la mise en ligne : l'accueil pouvait glisser de côté, la vidéo de pub appelait encore l'ancien film, la lettre passait sur le texte en « Grand texte », « C-Plié » et les guillemets se coupaient en fin de ligne.
- « Le lien ramène pas à la page d'accueil de bienvenue » : la bienvenue ne s'affichait qu'à la toute première visite (règle du 15 déc.), donc il ne la voyait plus jamais. Maintenant **le lien l'ouvre toujours**. Qui a déjà des courriers y trouve « Mes courriers » à la place de « Passer ». L'accueil s'ouvre tout droit seulement si l'appli est installée, si la page est rechargée ou au retour d'un paiement (`directe()`).
- Corrigé en même temps sur cette page : en « Grand texte », le bas était coupé (« Voir un exemple » introuvable) et les trois étapes se touchaient.

## 24 déc. 2026 — Le texte de la bienvenue et le mode d'emploi
- Son retour : la page de bienvenue « est bien parfaite », il ne veut changer que des détails.
- **Le texte** : il préfère celui de l'ancienne page, « plus percutant ». Remis, avec la phrase dans l'ordre qu'il a demandé : « Tes courriers administratifs, enfin compris. Une photo suffit. Je vérifie, je t'explique et je prépare ta réponse. » L'animation n'a pas bougé.
- **Le mode d'emploi**, à sa demande, en bas de la page : comment se servir de l'appli, tout ce qu'elle fait (l'anti-arnaque, etc.), comment scanner un e-mail.
  - Cinq chapitres qui reprennent sa phrase : Une photo suffit, Je vérifie, Je t'explique, Je prépare ta réponse, Et je te suis. Puis « Bon à savoir » (prix, vie privée, erreurs, pas une appli de l'État).
  - Un petit téléphone montre le geste en film pour un courrier, un e-mail, un PDF et un SMS, avec les mêmes trois étapes écrites dessous. Il s'adapte au téléphone (Android, iPhone, appli installée ou non).
  - Il se retrouve aussi dans Profil et dans Importer.
- Vérifié avant d'écrire : la consigne du moteur dit bien « arnaque probable » quand plusieurs signes se croisent.
- Vitesse : construit d'un coup, il ralentissait l'ouverture (1,2 s au lieu de 0,7 s sur un téléphone bridé). Les chapitres se posent maintenant un par un après l'ouverture : retour à 0,7 s.
- Corrigé au passage : la lecture à voix haute coupait un montant en deux à la virgule ou au point (« 487.32 »).

## 25 déc. 2026 — Un e-mail entier, images comprises
- Son retour : il a essayé avec un vrai mail en sélectionnant le texte. « Des fois sa sélection, pas tout le texte, et il n'y a pas les images. » Il demande une autre méthode, sinon la capture d'écran dans le mode d'emploi.
- **La sélection de texte n'est plus conseillée nulle part.** Si quelqu'un partage quand même du texte, l'appli le lit et propose la capture.
- **La capture défilante** prend tout le mail en une image très haute. L'appli la réduisait en une seule page : jusqu'à 3 mots sur 10 devenaient illisibles quand le texte est petit (mesuré avec un lecteur automatique, sans IA). Elle la coupe maintenant en pages lisibles, dans un vide, sans couper une ligne ni une image : 9 mots relus sur 10 ou plus.
- Le surligneur du scanner tombe juste aussi sur un mail en mode sombre (texte clair sur fond noir). Corrigé en même temps : un numéro court pouvait surligner un mauvais endroit. L'animation validée n'a pas bougé.
- Plusieurs captures choisies d'un coup sont remises dans l'ordre où elles ont été prises.
- Mode d'emploi, onglet E-mail : le film montre les boutons du téléphone, la double flèche, puis C-Plié. Il s'adapte au Samsung, aux autres Android et à l'iPhone. Secours : le PDF (Gmail, Imprimer).
- Pas vérifié : la double flèche dans Gmail sur son Samsung. Seul son essai peut le dire.
- Coût : une longue capture fait plusieurs pages, donc une analyse un peu plus chère (environ 3 centimes de plus pour 4 pages, calculé, pas mesuré).

## 25 déc. 2026 — Mode d'emploi : les finitions
- Il a entouré sur ses captures tout ce qui ne va pas : le bouclier (« mal fait, on voit la séparation entre les 2 barres »), les trois signaux d'arnaque avec une croix rouge et la liste « Je regarde aussi » (« trop simple, pas percutant »), le « f » des titres, la FAQ (« trop IA, pas approfondie »). Il veut des finitions « de plusieurs développeurs pro UI/UX ».
- **Le « f »** : redessiné, dans toute l'appli. Seule cette lettre change.
- **Le bouclier** : remodelé (émail violet, cadre d'argent, coche d'un seul morceau). La même coche soignée va aussi sur les autres objets, et le « € » des pièces est net.
- **Je vérifie** : un faux SMS se fait démonter mot par mot (L'appât, La pression, Le piège), puis le verdict tombe : « Arnaque probable. Ne paie pas, ne touche pas au lien. » En dessous, « Je traque aussi » : cinq petits papiers où l'on voit ce que C-Plié trouve (le total faux, les frais en trop, les menaces en l'air, les délais cachés, les dettes trop vieilles).
- **Les questions** : six, avec un objet 3D, une réponse en quelques mots toujours visible et un vrai détail à l'ouverture (les thèmes en images, les prix en tableau, le trajet du courrier, un numéro gratuit à appeler).
- **Le mail** : il croyait que la double flèche était dans sa boîte mail. Le texte et le film disent maintenant que la barre vient du téléphone, juste après la capture.
- **Transférer un mail à C-Plié** : il trouve l'idée « très intéressante ». Le plan est dans la feuille de route. Il manque une seule chose : le nom de domaine.
- Leçon : il regarde les détails de très près. Avant de montrer un écran, le relire agrandi trois fois.

## 25 déc. 2026 — Les objets, les étapes 4 et 5, le compte, les SMS
- Il a entouré l'étape 4 (« fais un truc percutant comme tu as fait avec l'étape 2 »), la calculatrice, les trois logos de l'étape 5 et ceux de la FAQ : « ils sont mal faits, en tout cas les finitions ».
- **Les objets** : 43 objets refaits à partir de planches Canva (il a connecté son compte exprès), à la place de ceux faits à la main dans Blender. Ses corrections, dans l'ordre :
  - « Tout violet, ça ferait trop mal à la tête » : une couleur par objet.
  - Le diamant de l'abonnement est « exagéré » : c'est une carte de membre à son logo.
  - « Voiture, mais pas en rouge », puis « trop réaliste, ça colle pas avec le reste » : émail bleu ciel, dans le style de la famille.
  - La boîte aux lettres : refusée. L'avion « numéro 3, en couleur métallisée, dégradé » : gardé.
  - Ajoutés à sa demande : dettes, recouvrement, huissier, Urssaf, saisie, crédit, assurance, identité, factures.
- **Étape 4** : ta réponse s'envole dans la lettre, trois phrases sont nommées (à ton nom, ton histoire, la loi), puis « Réponse prête » avec l'avion.
- **Étape 5** : le chemin du courrier s'allume (Lu, Réponse, Envoi, Plié), puis « Je ne lâche rien » : une date, un silence, une suite.
- **Le compte** : je m'étais trompé, la FAQ disait « pas besoin de compte ». Il en faut un pour l'analyse gratuite. L'inscription s'ouvre quand la photo est prête, jamais avant. Depuis TikTok, l'appli propose de passer dans Chrome (Google y bloque la connexion).
- **Courrier, e-mail ou SMS** : l'appli le sait, le dit, laisse corriger, et ses mots suivent partout. Une arnaque a son écran rouge « Ne paie pas », gratuit et complet. Si la carte a déjà été donnée : la banque d'abord.
- Trouvé en relisant : sur petit écran ou en « Grand texte », la lettre de l'accueil cachait la fin de « Scanner un », un montant passait sur deux lignes, et les trois chiffres n'étaient pas à la même hauteur. Corrigé.
- Vitesse inchangée (mesurée à côté de l'ancienne version).
- Leçon : pour un logo, lui montrer plusieurs pistes d'un coup, à côté des autres objets. Il choisit vite (« le numéro 3 »).

## 25 déc. 2026 : la glissière

- Il a demandé : corriger « Ta réponse est prête » avant le paiement (fait : « Je prépare ta réponse », dans toutes les langues), et remplacer le bouton « Débloquer » par une glissière vers la droite, qui ouvre l'offre même si on ne va pas au bout.
- L'offre payante quand il n'y a rien à faire : « l'autre on verra après ».
- « J'aime pas encore le design » : lui demander quel écran le gêne avant de refaire quoi que ce soit.

## 25 déc. 2026 : ligne de scan, attente, glissière n° 2

- Sur un vrai SMS, il a dit : l'image qui monte et descend « sans rien » fait bizarre (il veut une ligne qui scanne), l'analyse est beaucoup trop longue, la glissière est « beaucoup trop simple » et trop grosse.
- Fait : ligne de scan sur une image fixe, premières trouvailles surlignées pendant que l'IA réfléchit, glissière fine (nuit, rond clair, remplissage violet puis menthe).
- Mesuré côté moteur : 11 à 22 s par analyse, surtout de la réflexion avant d'écrire. Le site seul ne raccourcit pas le total, il rend l'attente utile. Le nouveau moteur (consigne courte pour les petits messages, recopie au fil de l'eau) attend son accord ; gain à mesurer avec de vrais appels.

## 25 déc. 2026 : la glissière, version métal

- En sombre, le violet nuit « ressemble trop à la page, pas attirant » : il veut une autre couleur. En clair, il garde le violet nuit.
- Refusé (jamais mis en ligne) : le bouton en forme de clé avec un cadenas 3D jaune et des dégradés brillants (« dégueulasse », « un truc qui fait enfant et fait par l'IA »), puis trois versions plates et sobres (« les finitions sont trop simples, pas de travail approfondi, les couleurs pareil, regarde les vrais développeurs »).
- Proposé ensuite : une vraie pièce de métal. Rainure anodisée, liseré clair, bouton en aluminium tourné qui tourne quand on glisse, logement gravé au bout, reflet qui traverse, prix dans le bouton. Sombre : bleu et violet (mon conseil), émeraude ou platine. Page d'essai privée : https://claude.ai/artifact/FSdJt5xzb2pfVeR4V1nzbG
- **Son choix : le n° 3, platine** en sombre (« Mets le 3 »), mis en ligne le 25 déc. 2026. Il veut aussi voir le logo de l'appli dans le petit rond, avec une flèche. Trois essais montrés (dessins dans `brand/glissiere/ronds.js`, même page d'essai) : 1 médaillon nuit avec flèche menthe (mon conseil), 2 gravé dans le métal, 3 logo exact.
- **Son choix : le n° 1** (« Mets le médaillon avec la flèche menthe »), mis en ligne le 25 déc. 2026, en clair comme en sombre.
- Leçon : ne pas lui montrer d'essais bruts, il les juge comme finis. Travailler la matière et la lumière de près avant.

## 26 déc. 2026 : « tu as pas mis à jour »

- Il voyait encore l'ancienne glissière, alors que la nouvelle était en ligne depuis sept heures. Reproduit : l'appli s'ouvre depuis le téléphone, la nouvelle version arrive une à trois secondes après, et elle était ignorée s'il avait déjà touché un exemple.
- Fait : l'appli demande s'il y a du nouveau dès l'ouverture et à chaque retour, affiche « Je me mets à jour » deux ou trois secondes, puis rouvre le même écran. Lien de secours `/maj`, et date de la version dans Profil.
- Leçon : quand il dit qu'il ne voit pas un changement, chercher le défaut avant de lui demander de fermer et rouvrir.

## 26 déc. 2026 : les formules et la nouvelle page de paiement

- Il a demandé : s'occuper de la page de paiement, qui devra porter plus d'offres. Un paiement à l'année avec une petite remise, une offre Famille (pour celui qui gère les dossiers de tout le monde), une limite de courriers sur l'abonnement le moins cher pour rester rentable, et une offre avec une IA assistante ou secrétaire. « Tu penses quoi ? »
- Proposé (prix et limites à confirmer) : Ce courrier 1,99 € ; Premium 4,99 €/mois ou 49,90 €/an, 10 courriers par mois ; Famille 9,99 €/mois ou 99,90 €/an, 20 courriers par mois, jusqu'à 6 proches ; Assistant 14,99 €/mois, plus tard. L'année = « 12 mois au prix de 10 », jamais « 2 mois offerts » (rien d'offert).
- Dit franchement : l'année et la limite, oui tout de suite. Famille : la meilleure idée, mais il faut d'abord la fabriquer. Assistant : après les premières ventes et l'avis de son père. Le vrai risque d'argent, c'est l'analyse gratuite : la limiter (3 par mois et par compte).
- La nouvelle page : une carte en métal par formule (la matière et le médaillon de la glissière), on les fait glisser du doigt, les prix restent côte à côte, un seul bouton. Page d'essai privée : https://claude.ai/artifact/BPcvXHSNJn56ypxyTckcMC
- Rien n'est en ligne avant son choix.

## 26 déc. 2026 : la vente de la page de paiement, refaite

- Son avis sur la première version : il aime les cartes en métal et le fait de les glisser. Mais « c'est mal fait niveau marketing », « y a que le design qui est un peu bien ». Il veut l'urgence, le besoin et l'envie, un prix à l'année vraiment intéressant (« pas 10 fois le prix mensuel »), le prix de base barré avec le nouveau prix, des avantages percutants, un niveau technique irréprochable. Des méthodes agressives sont permises « tant que c'est subtil ».
- Refait : ce que ce courrier peut coûter et le temps qui reste, tout en haut ; la carte à son nom ; l'année choisie d'avance, prix de base barré, remise de 52 % (« À l'année, plié en deux ») ; trois questions et trois réponses courtes à la place de la liste ; une deuxième offre si on ferme (« Allez, je plie le prix »), une seule fois, 24 heures.
- Prix proposés, à confirmer : Premium 6,99 €/mois ou 39,99 €/an ; Famille 11,99 €/mois ou 69,99 €/an ; deuxième offre 29,99 € l'année.
- Écarté, avec la raison : faux compte à rebours et fausse promo (punis par la loi), renouvellement caché, faux avis, et l'offre qui s'affiche au bouton « retour » du téléphone (essayée puis retirée : Google sanctionne depuis juin 2026).
- Leçon : une belle page ne suffit pas. Commencer par ce que la personne risque, avec ses vrais chiffres, puis le prix.

## 26 déc. 2026 : la page de l'offre, troisième version

- Son avis sur la deuxième : « déjà mieux qu'avant, mais tu peux faire beaucoup mieux ». Il veut plus pro, des phrases plus percutantes, des caractères moins simples, des animations, et l'offre avec l'assistant, oubliée. Il a branché des outils pour regarder ce qui marche vraiment (TikTok, pages de paiement des applis).
- Puis : « Ne joue pas trop sur les courriers, car 10 courriers ça paraît pas beaucoup, 20 non plus. Joue sur nos avantages, nos qualités, nos anti-fraude. »
- Ce que les vidéos TikTok les plus vues disent (lues le 26 déc. 2026) : « vérifie avant de payer », les arnaques, l'huissier, l'amende. Quelqu'un de ton côté qui connaît les règles. Le mot qui revient : la peur d'ouvrir la boîte aux lettres.
- La concurrence : une vingtaine d'applis « photo, puis explication » sont sorties depuis l'été 2026, presque toutes sans avis. Expliquer un courrier ne suffit plus. Notre différence : vérifier les erreurs, repérer les arnaques, montrer l'argent en jeu, préparer la réponse, les e-mails et les SMS, et marcher sur Android sans rien installer.
- Refait : une affiche plein écran qui change de couleur avec la carte, une grande phrase à trois voix (« Ils écrivent. Je réponds. »), une conversation sur la carte, le dos de la carte, l'enjeu en grand à l'ouverture, les quatre formules avec l'Assistant.
- « Tu peux aussi refaire les logos » : il parle des objets de l'appli (voiture, calculatrice, cloche). « Ils font trop dessin animé, pas pro. » À refaire après l'offre, l'ancien et le nouveau côte à côte.

## 26 déc. 2026 : les objets de l'appli, refaits en métal

- Sa demande : « Refaire les logos », car « ils font trop dessin animé, pas pro ». Puis : « Regarde bien les logos des pros, comment ils sont réalisés, et reprends la même finition », et « fais plusieurs recherches sur les autres applications pour voir tous les types de logos professionnels ».
- Vu chez les autres : six familles. Au trait (déjà refusée par lui), dégradés, verre, **métal satiné à deux matières** (les applis de banque), petites maquettes réalistes (Airbnb), jouet lisse. Nos objets étaient dans la dernière : c'est elle qui fait dessin animé.
- La finition commune aux pros : une ou deux matières, une seule grande lumière blanche, une couleur qui va du clair au foncé sans autre teinte, des formes exactes aux arêtes nettes, un ou deux détails usinés, la même vue pour tous.
- Refait : 41 objets de l'appli, en deux métaux, et trois en réserve pour Famille et Assistant. L'avion reste son n° 3, dans la même finition. Marteau, loupe et sablier sortis du violet.
- PAS EN LIGNE : attend son choix, l'ancien et le nouveau côte à côte.


## 26 déc. 2026 : quelques heures seul, à sa demande

- Sa demande, avant de poser son téléphone : « continue à avancer seul sur le projet sans moi, pousse l'application dans son design et dans ses performances […] je veux quand je reviens une application super utile et super pro, pas de design fait à la va-vite. Tu peux regarder la qualité de toutes les applications pro sur le marché et que les gens aiment. »
- Regardé : les applis primées (Apple Design Awards, Google Play Best of 2026), Family (tout se révèle petit à petit, rien ne saute), Flighty (« si évident que c'en est presque ennuyeux ») : une seule information qui compte par écran, lisible en une seconde.
- Refait : la page du résultat (le montant, un trait par jour qui reste, ce que coûte l'attente), les vignettes des exemples, l'enjeu à l'ouverture de l'offre (« Si tu attends 180 € », puis « Aujourd'hui 45 € »).
- Vitesse : la page de bienvenue s'affiche avant même l'arrivée du code (0,9 s au lieu de 2,3 s en 4G lente), et un résultat s'ouvre un peu plus vite (100 ms au lieu de 150).
- La page du résultat, relue comme un client : une phrase disait le contraire de ce qu'il fallait (« Dans les 45 jours, l'amende devient majorée »), la date passée était écrite trois fois, et le danger arrivait après un pavé marron et un gros sablier. Maintenant : le danger d'abord, chaque information une seule fois, l'explication en phrases séparées, les solutions en quatre lignes à ouvrir. Corrigé aussi en anglais, en espagnol et en arabe.
- Nouveau : « Vérifier un message ». Coller un SMS louche, voir les pièges surlignés un par un, puis le verdict. Gratuit, sans compte et sans IA. C'est ce que les vidéos TikTok les plus vues racontent (« vérifie avant de payer ») : une raison d'ouvrir C-Plié même sans courrier, et un lien facile à partager.
- Nouveau : « Garder ou jeter ? ». Une destructrice en métal avale les vieux papiers, puis la liste dit combien de temps garder chacun (durées officielles). Une fois un courrier plié, sa fiche dit jusqu'à quand le garder.
- Trois défauts trouvés en essayant l'appli entière, écran par écran, et corrigés : la case rouge « 180 € » restait invisible tant qu'on ne descendait pas ; un titre coupé au milieu d'une date (« agis avant le 2 ») ; l'appli ne s'ouvrait pas quand le navigateur bloque la mémoire.
- Mis en ligne à son retour, avec son accord (26 déc. 2026, 20 h). Tout peut revenir en arrière (version d'avant : `d62f170`).
- Pas touché : le moteur, les prix, la vraie IA.

## 26 déc. 2026, le soir : « Je peux pas voir la page de paiement après le glissement, on me propose directement le questionnaire »

- Il avait raison, et c'était notre défaut : avec un exemple, la glissière sautait la page de l'offre, parce que la démo est gratuite. Il ne pouvait donc la voir qu'avec un vrai courrier (et du crédit IA). Même chose sur un téléphone resté en Premium après un paiement d'essai.
- Corrigé : la glissière mène toujours à la page de l'offre. Avec un exemple, le bouton dit « Continuer la démo · Rien à payer », et dessous « Ces prix sont pour tes vrais courriers. » Sur son téléphone, la page se montre même si Premium est actif.
- Corrigé aussi : la glissière affichait « 1,99 € » à quelqu'un qui avait déjà payé ou qui est abonné. Elle dit maintenant « Déjà payé » ou « Compris dans ton Premium ». Et en arabe, le bas du grand titre passait sous la carte.
- Leçon : un écran qu'il doit juger doit se voir avec un exemple, sans rien dépenser. Quand il dit qu'il ne voit pas quelque chose, il a presque toujours raison.

## 26 et 27 déc. 2026 : toutes les offres, le dos des cartes, les phrases, et la question de ses amis

- Son message, avec une capture du vrai site : « Il manque toute les autre offre, il manque l'offre annuel aussi. Les infos au dos de la carte j'aime pas la simple liste du texte, fais quelque chose de pro. Les phrases à cracheur essaye de les adapter selon ce que le client scanne […] car maman a failli se faire avoir c'est pas très accrocheur surtout si c'est pas le bon utilisateur qui le voit. Sinon dans l'ensemble j'aime bien, ça fait plus pro que au début. J'aimerais que après tu revoies le design de tout le site maintenant que tu arrives à avoir le professionnalisme des autres applications pro et le reproduire sur nos sites à notre sauce. Essaye aussi de regarder sur TikTok ou sur le net ce que les gens aimeraient comme fonctionnalités […] on veut pas d'un énième site générique de site administratif. »
- Fait : les quatre formules se voient toujours (« Bientôt » et « Préviens-moi » pour Famille et Assistant), l'année à côté du mois, le dos des cartes en plaque gravée avec des scènes, les phrases choisies selon le courrier (saisie, amende, SMS, remboursement, la nuit…).
- Demandé aussi : lire l'âge et le sexe chez Google pour adapter les phrases. Réponse franche : Google ne donne que le nom, l'e-mail et la photo ; le reste demande une autorisation de plus, affichée à la personne, et la justice européenne n'aime pas ça. Le courrier en dit plus et reste sur le téléphone.
- Trouvé en route : sur un remboursement, la page disait « Ils te réclament 214 € » alors que l'argent revenait à la personne. Corrigé.
- **Ses deux amis (26 ans)** : l'application est cool, « mais pourquoi les gens iraient payer ton application si une IA comme ChatGPT le fait gratuitement ? ». Il ne savait pas quoi répondre : « faut qu'on rajoute des fonctionnalités ou quelque chose qui fait qu'on devient irremplaçable ». Notre réponse : une IA gratuite s'arrête à la réponse, C-Plié va jusqu'à « c'est plié » (surveiller la date, relancer, garder les preuves, envoyer). Elle est au dos de la carte Premium et dans les questions du mode d'emploi. Reste à fabriquer : prévenir sur le téléphone, le dossier de preuves.
- **Les skills** : « je veux que tu utilises skill creator pour créer des skills qui sont utiles pour augmenter tes performances et celles de l'application ». Sept skills écrits pour le projet (`.claude/skills/cplie-*`), avec leurs outils : photos, essais, vitesse, mise en ligne, design, mots, moteur. `CLAUDE.md` est passé de 5 800 à 1 900 mots ; rien n'est perdu, tout est rangé par sujet.
- Il a envoyé quatre skills trouvés sur Internet. Verdict : *frontend-design* d'Anthropic, oui, gardé dans le projet ; la version de Vercel, plus ancienne, en double ; *ui-ux-pro-max*, non (recettes toutes faites : il proposait du noir et de l'or avec une police de luxe) ; *extract-design-system*, utile pour mesurer : notre appli avait 24 tailles de texte et 14 espaces différents.

## 27 déc. 2026 : « Essaye de faire un site homogène qui a une cohérence entre chaque page »

- Ce qui n'allait pas : chaque écran avait été refait un jour différent. En comptant, l'appli avait 24 tailles de texte, 11 arrondis et 14 espaces. La page de l'offre était au niveau, le reste non.
- Refait : un seul style pour toutes les pages, pris sur la page de l'offre. Une affiche en haut de chaque page, un seul bouton principal en métal, le coin plié, l'expéditeur tapé à la machine sur une étiquette de papier, ses mots exacts surlignés au-dessus de notre titre, et le métal qui parle par sa couleur (violet : ce que tu gagnes, rouge : le danger, orange : attention, vert : l'argent qui te revient, nuit : les outils et le suivi).
- Enlevé : les cadres autour des textes, les numéros là où il n'y a pas d'ordre, les titres de tailles différentes d'une page à l'autre.
- Gardé tel quel, parce qu'il l'avait validé : les mots et l'animation de la page de bienvenue, l'écran photo et son ouverture, le scanner, « C'est plié », la lettre en papier, la glissière. Sur la bienvenue, seuls la police du titre et le bouton ont changé : l'ancienne et la nouvelle lui sont montrées côte à côte (ancienne : `git show 7c84fea:prototype/src/css/40-bienvenue.css`).
- Trouvé en route et corrigé : le nom de l'expéditeur était coupé quand le drapeau de langue s'affichait, « 7 jours » se coupait en deux lignes sur un petit téléphone, un remboursement n'avait pas de carte « Tu vas recevoir 214 € », deux textes trop pâles dans le mode d'emploi.
- Revues aussi, une par une, les petites fenêtres et le « Grand texte » : une ligne trop dure et un champ de recherche invisible dans le choix de la langue, l'arabe rangé à droite, la liste de la cloche collée à son titre, un bouton collé au texte sur l'accueil en grand texte. Corrigé. Et les tailles de texte presque pareilles (12,5 ; 14,5 ; 18 ; 33…) rangées sur l'échelle commune.
- PAS EN LIGNE : attend son avis. Tout peut revenir en arrière (avant le style commun : `c779fdc`).
- Montré le 27 déc. 2026 en trois images (toutes les pages ensemble, avant et maintenant, la bienvenue à côté de l'ancienne). Son avis est attendu.

## 27 déc. 2026 : « Mon dossier de preuves »

- D'où ça vient : la question de ses deux amis (« pourquoi payer si une IA gratuite le fait ? »). Une IA gratuite répond, puis elle oublie. C-Plié garde ce qui s'est passé et le ressort le jour où ça bloque.
- Fait : dès qu'une réponse est partie, la fiche mène à une pochette avec les vraies pages. L'appli dit ce qui manque (souvent le reçu de La Poste), on le prend en photo, et un seul PDF réunit tout : une première page claire, puis chaque pièce avec son numéro.
- Sans IA (donc gratuit pour lui) et sans rien envoyer : tout est fabriqué sur le téléphone. La page de confidentialité le dit.
- PAS EN LIGNE : attend son accord, avec le reste.

## 27 déc. 2026 : le style commun refusé, puis « garde nos codes couleur »

- **Le style commun (affiche, étiquettes tapées à la machine, métal et coins pliés partout) est REFUSÉ** : « Franchement j'ai pas […] ça fait encore IA, ça se voit que c'est pas des dizaines de développeurs expérimentés qui ont fait ça. Je te laisse faire tes recherches pour que tu puisses voir comment les applications professionnelles sont dessinées. Là les finitions sont pas pro, on comprend pas tout. Fais-moi quelque chose de beau, agréable à voir et facile à comprendre, et surtout utile. »
- La leçon : un effet qui marche sur une page (l'offre) devient du décor quand on le met partout, et un slogan malin se comprend moins bien qu'une phrase simple.
- Cherché : 18 pages de vraies applis (banques, impôts, santé, courrier). Ce qu'elles ont en commun : le vrai contenu en grand, une couleur qui veut dire quelque chose, une seule police, une grande chose par écran, des lignes toutes pareilles, des mots de tous les jours.
- Proposé : « Ton courrier, surligné » (la vraie lettre en haut, le surligneur sur ce qui compte, une grande phrase, des lignes simples), d'abord en noir et surligneur jaune.
- Sa réponse : « Non, faut garder nos codes couleur mais les adapter en professionnel, même si c'est léger, car sinon on ressemble à toutes les autres applications. Je veux me démarquer un peu mais tout en restant pro et agréable à regarder. » **L'idée est gardée, le noir et jaune est refusé** : violet et menthe, jusque dans le surligneur.
- Montré ensuite : deux réglages du violet, 1 « Violet nuit » et 2 « Violet vif ». Sa réponse est attendue ; le 1 est posé en attendant.
- Fait : toute l'appli dans ce style (accueil, papiers, à faire, profil, page du courrier, fiche, réponse, dossier de preuves, « Vérifier un message », « Garder ou jeter ? », mode d'emploi, page de l'offre, les petites fenêtres), relue en sombre, en clair, sur petit téléphone, en « Grand texte » et en arabe. Une seule police au lieu de quatre.
- Gardé tel quel parce que validé : la bienvenue (mots, scène, animation), l'appareil photo, le scanner, la glissière, les cartes en métal de l'offre, « C'est plié ».
- Rendu visible parce qu'utile : « Sans imprimante, La Poste l'imprime et l'envoie en recommandé » est maintenant un des trois choix d'envoi ; une arnaque propose « Prévenir » pour avertir ses proches.
- 28 déc. : envoyé quatre images « En ligne aujourd'hui / Nouveau » (accueil, courrier scanné, réponse, offre) et la page privée remise à jour, toute l'appli à toucher avec des courriers inventés. Vitesse mesurée : pareille que la version en ligne.
- PAS EN LIGNE. Retour en arrière : `56f15d9` (avant ce style).

## 28 déc. 2026 : le nouveau style refusé, « des maquettes d'abord »

- « Non franchement j'aime pas cette nouvelle version, elle fait toujours trop IA, la qualité UI/UX n'est pas au rendez-vous. Stp, avant de te lancer dans des travaux complets qui gaspillent mon quota pour rien […], prépare-moi des maquettes. Une fois que les maquettes sont parfaites, là tu attaques le travail. »
- La règle : deux ou trois écrans en image, il corrige, et seulement après on code.
- Le diagnostic, en comparant avec de vraies applis (Kivra, Doctolib, Monzo, Yuka) : elles sont claires, une seule couleur posée à plat, des titres de taille normale, de petits détails précis. Chez nous, le violet sombre en dégradé, les objets brillants partout et les titres énormes font « IA ».
- Montré : trois directions, deux écrans chacune (accueil, courrier). 1 « Clair » (une boîte aux lettres), 2 « Violet » (nos couleurs en grand, à plat, « ils demandent 1 248 € / à payer, sans doute 0 € »), 3 « Nuit » (la semaine, puis la facture vérifiée ligne par ligne). Sources : `maquettes/28-dec/`. Sa réponse est attendue. Rien n'est codé dans l'appli.
- **Les trois refusées** : « Pour l'instant aucune ne me plaît ». Ses réponses aux questions : trop simple et trop vide, trop banal et déjà vu, pas d'effet waouh, et les couleurs ne vont pas. L'appli qu'il trouve la plus belle : **Apple**. La seule chose du site d'aujourd'hui à garder absolument : **le scanner animé** (il n'a coché ni les cartes en métal, ni la lettre qui se plie, ni les objets 3D).
- Montré ensuite : la maquette 4 « Tes vrais papiers », qui se touche (page privée « C-Plié, maquette à toucher »). Les courriers sont de vraies feuilles qu'on fait glisser, le fond prend les couleurs du courrier choisi, le scanner passe sur la lettre, les montants sont barrés un par un et « À payer, sans doute » descend de 1 248 € à 0 €. Le violet n'est plus que le trait de stylo et la lumière du scanner, la menthe reste « gagné ». Sources : `maquettes/28-dec/4-papier/`. Sa réponse est attendue.
- Sur la maquette 4 : « J'aime bien le style, mais pas comment est faite l'application. Les finitions des bulles de texte sont déjà plus pro, mais on est encore loin de ce que je veux. » **À garder : le style** (vrai papier, bulles en verre, couleurs prises dans le courrier, police Inter, un gros bouton blanc). **À changer : l'organisation.**
- Montré ensuite : trois organisations dans ce style, en images. 5 « La pile » (tous les courriers empilés comme des cartes, le plus urgent ouvert), 6 « Le scanner d'abord » (l'appli s'ouvre sur l'appareil photo, les réponses se posent sur la lettre), 7 « Aujourd'hui » (un gros plan par courrier, puis chaque ligne expliquée en clair). Sources : `maquettes/28-dec/5-6-7-structures/`. Conseil donné : la 6, avec les explications ligne par ligne de la 7. Sa réponse est attendue.
- Attention juridique : « personne ne peut saisir sans juge » est faux en général (les impôts le peuvent). Écrire « ils ne peuvent rien saisir sans la décision d'un juge », pour ce créancier privé seulement.
- **5, 6 et 7 refusées** : « Non, j'aime pas, change de direction ». Sept maquettes en tout sans toucher juste : ne plus deviner.
- Envoyé ensuite : deux planches de huit vraies applis numérotées, pour qu'il montre du doigt. 1 Revolut, 2 Cash App, 3 Monzo, 4 Alan, 5 Flighty, 6 Sumeria, 7 Tiimo, 8 Things. (Images d'autres sociétés : envoi privé seulement, jamais dans le dépôt.) On s'inspire du niveau de finition, on ne copie aucune appli. Sa réponse est attendue avant tout nouveau dessin.
- **Sa réponse aux huit applis : 1, 5 et 6** (Revolut, Flighty, Sumeria). Ses mots : « je recherche quelque chose qui a des finitions pro, les bulles de texte, les animations, les logos, qui ne fait pas trop basique ni générique, quelque chose qui attire l'œil et qui donne envie de rester […] l'effet waouh comme si on était dans le futur tout en restant luxe ».
- **Maquette 8 « Métal noir »** (`maquettes/28-dec/8-metal-noir/`, page privée à toucher) : le courrier est une feuille de métal noir en vraie 3D (three.js), qui suit le doigt, se fait scanner, puis ses trois problèmes se lèvent en lames menthe pendant que le montant descend à 0 €. Icônes en métal noir et chrome (Phosphor sculptées en 3D), police Mona Sans, bulles de verre. Son avis est attendu.
- **Maquette 8 refusée pour sa qualité** : « Non, la qualité est médiocre. Stp applique-toi, crée des agents, regarde des skills ou crée des skills qui peuvent t'aider, utilise tous les outils que tu veux […] tu n'es pas du tout perfectionniste. »
- Avec ce message, un cahier des charges : « Transformation de C-Plié en application premium ». Ce qu'il demande : une vraie direction artistique et une identité reconnaissable ; plus de « succession de cartes blanches, de boutons arrondis standards, de dégradés violets posés partout » ; « ne multiplie pas les cartes sans raison, ne mets pas des effets lumineux partout, ne transforme pas chaque élément en rectangle arrondi » ; comprendre tout de suite quoi faire, même sans bien parler français. Références de niveau (à ne pas copier) : Revolut, Linear, Airbnb, Apple, Raycast. Règle absolue : « une interface fonctionnelle mais visuellement moyenne n'est pas un travail terminé. Je préfère que tu travailles moins d'écrans mais que chaque écran soit parfaitement exécuté. » Et : « présente-moi ton audit et ta proposition de direction artistique. Ne modifie pas le code immédiatement. »
- La nouvelle façon de travailler : un audit mesuré, une direction, trois écrans seulement, puis des critiques indépendantes qui jugent AVANT lui.
- L'audit de la version en ligne, 14 écrans : le même bloc violet brillant pour cinq rôles, tout en cartes sombres arrondies, le dégradé violet vers menthe et les étincelles qui font « IA », aucun système (37 tailles de texte, 25 arrondis, 53 dégradés), des objets 3D qui ne vont pas ensemble, quatre gros textes qui se battent sur la page du courrier. Le fil conducteur : **tout ce qui est réussi chez nous montre du papier, tout ce qui est banal est une carte.**
- **Direction 9 « Le pli »** (`maquettes/28-dec/9-le-pli/`) : la lettre est l'appli. Un courrier arrive plié en trois ; vu de côté, il dessine un C, notre logo. Blanc dedans, violet dehors, menthe quand c'est réglé. Images calculées dans Blender (vraie lumière, vrai papier). Une seule feuille du début à la fin : on la tire, elle s'ouvre, la lumière du scanner transforme leurs mots compliqués en mots simples, la réponse sort de la pochette violette, puis tout se replie. Rien n'est codé dans l'appli.
- **Direction 9 refusée avant d'être finie : « Non, j'aime pas du tout »** (dit après la description, aucune image ne lui avait encore été envoyée exprès). Calculs arrêtés. Neuf directions refusées : **ne plus proposer de nouvelle idée sans savoir ce qui gêne**, et lui proposer de partir de l'appli en ligne, dont il a validé des morceaux (scanner, glissière, cartes en métal, page de l'offre).
- **Ses réponses sur le n° 9** : ce qui ne va pas = « L'idée de la lettre », « Trop simple, trop vide », « L'organisation » (pas les couleurs). **Son choix pour la suite : « Mon appli en ligne »** : on garde l'appli actuelle et ce qu'il a validé, on refait les finitions un écran à la fois, avec avant / après. Premier écran : l'accueil, en maquette.
- **Maquette 10, l'accueil refait** (`maquettes/28-dec/10-accueil/`) : mêmes polices, mêmes objets, même barre de cinq boutons. Le bloc du scanner devient une vraie plaque de métal brossé (calculée en 3D) avec une fenêtre où le scanner lit la lettre et un afficheur pour les trois chiffres ; « À faire en premier » tient en entier au-dessus de la barre, avec la semaine en sept traits (45 € jusqu'à samedi, 68 € dimanche). Rien n'est codé dans l'appli.
- **Maquette 10 refusée** : « Non sa fais trop ia les bull tout sa les bouton tout fait ia tu pourrais pas simplement faire quel que chose de travaille comme une vrai application ? […] Tout ce que tu fais et mal travaillé fait a la vas vite pas profine ». Ce qui est visé : **la forme des blocs (« les bulles ») et des boutons**. Donc plus de grand bloc arrondi à bord brillant, plus de bouton pilule en dégradé avec un halo, plus de métal sur l'accueil.
- Pendant le dessin de la suite, ses quatre consignes : « Non, les photos c'est pour la pub, regarde bien leur application » ; « sois attentif à tous les détails et à la qualité » ; « Regarde pas que Revolut » ; « Regarde aussi sur TikTok ce que les utilisateurs aiment ».
- Ce que montrent une vingtaine de vrais écrans d'applis (pas leurs images de pub) : des blocs unis sans bord brillant ni halo, un bouton d'une seule couleur, des lignes serrées, des icônes pleines, et **un seul dessin fort, propre à l'appli**. Sur TikTok, les applis qui plaisent sont belles et agréables à toucher ((Not Boring) Weather, (Not Boring) Camera, appli iPhone de l'année 2026) ; les concurrents qui montrent seulement « scanne et j'explique » n'ont presque pas de « j'aime ».
- **Maquette 11 « Le cadran »** (`maquettes/28-dec/11-cadran/`, page privée à toucher) : un cadran du temps, gravé comme ceux des montres, se tourne du doigt ; chaque cran est un jour, chaque courrier est à sa date, et le montant change en haut. En dessous, tout est calme. Chaque courrier a sa page (l'amende qui monte de 45 à 180 €, les 69 € en trop d'Arvel). Le scanner animé est gardé. Rien n'est codé dans l'appli. Son avis est attendu.
- **Maquette 11 refusée** : « Non j'aime pas, franchement on tourne en rond, tu n'as toujours pas su faire une application whouaw digne de ce nom ». Onze refus. La cause commune : à chaque fois une idée inventée (métal, lettre pliée, cadran), alors qu'il avait montré du doigt Revolut, Flighty et Sumeria, et que la seule chose qu'il ait dite « nettement mieux » (15 déc.) était Revolut avec nos couleurs. **Pas de maquette 12 sans un écran précis choisi par lui** (capture de son téléphone), suivi de près pour la mise en page et la finition, avec nos couleurs, nos mots et nos icônes.
- **Sa demande suivante** : « revois le design de l'application actuelle et fais-moi une V2 plus professionnelle et agréable ». On part donc de l'appli en ligne, sans idée nouvelle.
- **Maquette 12, « Version 2 »** (`maquettes/28-dec/12-version-2/`, espace Design privé, à toucher) : cinq écrans reliés, à la taille de son téléphone (360×648), avec ceux d'aujourd'hui dessous. Gardé : nos couleurs, les polices, les objets, le scanner animé, la glissière, les dossiers, la barre de cinq boutons. Changé : un seul grand violet par écran, des lignes à plat au lieu de cartes dans des cartes, quatre tailles de texte, plus rien de coupé par la barre, la vraie lettre en haut de la page d'un courrier (l'erreur entourée), la réponse montrée comme une vraie lettre. La page de l'offre n'est pas redessinée. Rien n'est codé dans l'appli. Son avis est attendu.
