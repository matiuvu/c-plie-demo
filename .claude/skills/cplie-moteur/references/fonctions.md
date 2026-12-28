# Comment marche chaque fonction

À lire avant de toucher à l'une d'elles : les noms des fonctions, ce qui est gardé où, et les règles décidées avec le fondateur.

- [Lecture et analyse](#lecture-et-analyse)
- [Ce qui est gardé sur le téléphone](#ce-qui-est-gardé-sur-le-téléphone)
- [Après la réponse : suivi et relance](#après-la-réponse--suivi-et-relance)
- [Courrier, SMS ou arnaque](#courrier-sms-ou-arnaque)
- [Les deux outils gratuits](#les-deux-outils-gratuits)
- [Le compte](#le-compte)

## Lecture et analyse

- **Analyse rapide** (23 déc. 2026) : avec `v: 2`, le worker lance deux lectures en même temps (`fastPrompt` = comprendre, diffusé en direct ; `readPrompt` = recopier) réunies par `mergeRead`. L'animation du scanner démarre dès les trouvailles (`R.part`). `realPrompt` reste le chemin de secours. Mesuré : 9 à 23 s côté moteur contre 16 à 45 s. Le mode rapide payant de l'API est refusé par quota sur ce compte et coûte le double.
- **Captures longues (e-mails)** (25 déc. 2026) : toute image passe par `feuilles` (`50-moteur.js`). Une photo reste une page. Une capture (`estCapture`) est coupée par `tranches` en pages de 900 px de large, dans un vide, jamais dans une ligne ou une image (`coupeOu`). Réduite en une seule page, jusqu'à 3 mots sur 10 étaient illisibles (petit texte, mesuré avec un lecteur automatique). Ces pages sont `plein` : pas de coins à chercher, le scanner les copie telles quelles (`rxPlein`) et le surligneur lit aussi le texte clair sur fond noir (`fondNoir`, classe `nuit`). `enOrdre` remet plusieurs captures dans l'ordre. Essai : `node tests/capture.js`.
- **Moteur, réglages de vitesse** : `m: 1` = la recopie part au fil de l'eau (appli récente) ; variable Cloudflare `RAPIDE` = `oui` : même modèle en vitesse rapide, au double du prix (éteint par défaut, accord du fondateur nécessaire).
- **Surligneur exact** (vrais courriers) : `textBlocks` découpe la page redressée en morceaux de lignes, `blockSheets` les numérote sur une planche, la route `/lignes` du worker les fait recopier (petit modèle rapide, ~2 s, en fond), `lnFind/lnBox` posent le surligneur sur les mots de `zones[].texte`. En cas d'échec : `rxSnap` (position estimée). Mesuré sur 4 photos fictives de travers, 2 passages : 30 bien placés sur 32, contre 23 à 26 avant.

## Ce qui est gardé sur le téléphone

- **Réponse gardée** : `REP_K` (`cplie-rep`), `repSave/openAnswer/ansState` dans `30-memoire.js` : analyse + questions + solution + lettre modifiée, 60 courriers au plus (photo : voir plus bas). « Réponse prête », la carte « Maintenant » et le bouton de la fiche ouvrent la réponse. Un courrier payé ne se repaie pas.
- **Photos gardées** : seulement si la personne dit oui (`cplie-garde`, carte sur le résultat ou Profil), dans IndexedDB `cplie-docs` (`docKeep/docPages/docSheet`). Papier perdu : `openNoDoc` repart de la fiche.
- **Exemples essayés** : une fiche chacun dans `EX_K` (`cplie-ex`, id `ex-<nom>`), jamais comptés dans les gains ni envoyés à l'IA.

## Après la réponse : suivi et relance

- **Suivi des affaires** : `affKey/affOf/dosHeads` (`30-memoire.js`), `affNow/suivi/affParti` (`32-fiche.js`). Une affaire = les courriers qui partagent `aff`. L'IA reçoit un résumé des 12 dernières affaires (`affList`) et répond `suite` ; la personne peut séparer ou relier à la main. Tout est gardé sur le téléphone : si ce qui est gardé ou envoyé change, mettre à jour `confidentialite.html`. La fiche montre l'avancée comme le suivi d'un colis (Lu, Réponse, Envoi, Plié) : `affNow(x)` donne l'étape, la phrase et le bouton ; l'accueil et la fiche s'en servent, pour ne jamais dire deux choses différentes. `affParti` est le seul endroit où une réponse devient « partie ».
- **Relance** (23 déc. 2026) : `relInfo/relSol/openRelance/relDue` dans `30-memoire.js`. Après l'envoi : `x.sentAt`, `x.wait` (champ `silence` de la solution : jours, action `relancer`/`recours`/`rien`, conseil), `x.rel` (relances parties). 1re relance écrite sur le téléphone (gratuite, sans ajout juridique) avec la copie exacte de la lettre (`rep.envoi`). Ensuite : l'IA prépare l'étape d'après. Le dossier de relance est rangé dans `rep.rel`, la réponse d'origine n'est jamais remplacée. Pas de notification : seulement l'appli et l'agenda (`relAgenda`).
- **Mon dossier de preuves** (27 déc. 2026, `33-preuves.js`) : dès qu'une réponse est partie, la fiche mène à une pochette avec toutes les pièces de l'affaire et à un seul PDF (première page avec la liste, puis chaque pièce tamponnée « Pièce n »). Sans IA, sur le téléphone, rien d'envoyé.
  - `affParti` garde la **copie exacte** de ce qui part : `rep.envoi` (la réponse) et `rep.rl` (les relances, quatre au plus) = `{ d date, t texte, p 1 si papier, a adresse ou e-mail, o objet }`.
  - Les preuves ajoutées (reçu, accusé, capture) : les pages dans IndexedDB, clé `<id>:p` (`{ L: [[pages], …] }`), leurs noms dans la fiche, `x.pv`, **dans le même ordre**. Effacer un courrier efface les deux (`docDel`).
  - `pvPieces(x)` donne la liste dans l'ordre où c'est arrivé, `pvManque(P)` ce qui manque (leur courrier d'abord, puis la preuve du **dernier** envoi). L'écran, la fiche et le PDF s'en servent tous les trois.
  - Le PDF n'affirme rien de plus que ce qu'on sait : la date d'envoi est « celle indiquée par l'expéditeur », et il le dit. `pdfFait` (`70-dossier.js`) fabrique aussi la lettre seule.
  - Avec un exemple, `pvFaux` dessine un faux reçu (ou une fausse capture d'e-mail) marqué « exemple fictif », pour voir le dossier complet sans rien envoyer. Jamais proposé pour un vrai courrier.

## Courrier, SMS ou arnaque

- **Courrier, e-mail, SMS ou arnaque** (25 déc. 2026, `52-forme.js`) : l'appli dit au moteur comment l'image est arrivée (`src` : photo, capture, PDF, texte), l'IA répond `forme` et `arnaque`, et la personne peut corriger (« Tu l'as reçu comment ? »). Les mots suivent partout (`fo(x, i)` : « ce SMS », « ton e-mail »…) et la solution aussi (`PAR_FORME` et `ARNAQUE` dans `prompts.js`) : on ne répond pas à un SMS par une lettre. Si `forme` manque (ancienne analyse), `formePose` la déduit une seule fois.
  - **Une arnaque ne se vend pas** : l'écran rouge « Ne paie pas » donne tout gratuitement (pièges, bons réflexes), sans gain ni date limite. Seule la personne qui a déjà payé ou donné sa carte peut demander la lettre, **à sa banque**, après « Appelle d'abord ta banque ».
  - Ne jamais promettre le remboursement, ne jamais conseiller de répondre à l'expéditeur. Sources dans `notes/FAITS-JURIDIQUES.md`.

## Les deux outils gratuits

- **« Vérifier un message »** (26 déc. 2026 ; `54-verif.js`, `css/44-verif.css`, essai : `tests/verif.js`) : on colle un SMS, un e-mail ou un lien, une ligne le lit, surligne les pièges, puis le verdict tombe. Gratuit, sans compte, **sans IA** (des règles écrites à la main, `vfLit`), donc zéro dépense : c'est la porte d'entrée pour TikTok (`https://app.c-plie.workers.dev/verif`, avec `?s=<nom>` pour suivre une vidéo).
  - **Le message ne quitte jamais le téléphone** : ni envoyé, ni gardé. « Prévenir mes proches » remplace le lien piégé par « [lien] ».
  - **Jamais « c'est sûr »** : quatre verdicts seulement, « Arnaque probable », « Méfie-toi », « Un code secret », « Pas de piège connu ». Un message normal dit faux ou une arnaque ratée : ajouter le cas dans `tests/messages.js`, puis corriger la règle.
  - Une phrase « X n'envoie jamais… » n'existe que si une page officielle le dit (`notes/FAITS-JURIDIQUES.md`). Pour une banque ou une marque, ne jamais donner d'adresse à ouvrir.
  - Portes : accueil, Importer, mode d'emploi, « Partager » un SMS vers C-Plié, raccourci de l'icône, `/verif`. Rien ne s'y vend.
- **« Garder ou jeter ? »** (26 déc. 2026 ; `56-garder.js`, `css/46-garder.css`, essai : `tests/garder.js`) : combien de temps garder chaque papier. En haut, une destructrice en platine avale une vieille facture (« Avant le 26 déc. 2021 ? Tu peux jeter. »), puis une recherche et la liste, la durée écrite à droite : rien à ouvrir pour savoir. Gratuit, sans compte, **sans IA**, rien n'est envoyé. Deuxième porte d'entrée pour TikTok : `https://app.c-plie.workers.dev/garder`.
  - **Seulement les durées de la fiche officielle** F19134 de service-public.gouv.fr, recopiées dans `notes/FAITS-JURIDIQUES.md`. Un papier absent de la fiche n'est pas dans la liste : ne rien deviner. Toujours dire « durées minimales ». La date de relecture est écrite en bas de la page : la changer quand on relit la fiche (à faire avant le lancement, puis une fois par an).
  - Portes : Mes papiers, `/garder`, et la fiche d'un courrier **plié** (« Garde-le jusqu'au 4 nov. 2031 », `gjLigne`). Jamais sur un courrier encore à traiter, ni pour une arnaque. Si le papier n'est pas reconnu à coup sûr, la fiche dit seulement « Garder ou jeter ? ».

## Le compte

- **Un compte pour analyser** (demande du fondateur, 25 déc. 2026) : la photo se prend sans compte, l'inscription s'ouvre au moment d'analyser (`avecCompte`, `authSheet`), et l'analyse part toute seule après. Les photos survivent à la connexion (`scanGarde`, `scanRend`). Les exemples restent ouverts. Google refuse la connexion dans le navigateur de TikTok, d'Instagram, de Facebook et de Snapchat : `ailleurs()` propose Chrome **avant** la photo. Côté moteur, `/` et `/lignes` répondent `401 compte` sans compte (`COMPTE=non` dans Cloudflare rouvre à tous).
- **Comptes** : connexion Google (route `/auth` du worker, tables `user`/`ses` dans la classe `Stats`, instance `comptes`). Identifiant public Google dans `prototype/src/google-id.txt` (vide = comptes masqués) ET dans la variable Cloudflare `GOOGLE_ID`. L'e-mail administrateur est le secret Cloudflare `ADMIN_EMAIL` : **ne jamais l'écrire dans le dépôt** (public). Dès la première connexion de l'administrateur, l'ancien lien privé `STATS_KEY` est refusé.
