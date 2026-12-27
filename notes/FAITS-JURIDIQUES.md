# Faits juridiques utilisés dans le prototype

Ces faits ont été vérifiés le 5 décembre 2026 (sources : Légifrance, service-public.fr, sites officiels).

**À revérifier avant tout lancement public** : les textes et les montants changent. Ne jamais en ajouter un sans source officielle.

Dans le code, les résumés sont dans `LAWS` (`prototype/src/app.js`).

## Dettes et recouvrement amiable

- **Art. L111-8 du code des procédures civiles d'exécution** : sans titre exécutoire (décision de justice), les frais de recouvrement sont à la charge du créancier, pas du débiteur.
- **Art. R124-4 du même code** : la lettre de recouvrement amiable doit comporter des mentions obligatoires, dont la reproduction de l'article L111-8.
- **Art. L218-2 du code de la consommation** : un professionnel a 2 ans pour agir contre un consommateur pour les biens ou services qu'il lui a fournis.
- **Art. 1416 du code de procédure civile** : opposition à une injonction de payer dans le mois qui suit sa signification.

## Caf (APL)

- **Art. L142-4 et R142-1 du code de la sécurité sociale** : la contestation passe d'abord par la commission de recours amiable, dans les 2 mois. Si la commission ne répond pas en 2 mois, c'est un rejet implicite.
- **Art. L553-2 du code de la sécurité sociale, appliqué à l'APL par l'art. L823-9 du code de la construction et de l'habitation** : une remise de dette est possible en cas de précarité, sauf fraude ou fausse déclaration. Il faut la demander.
- Téléphone de la Caf : 3230.

## Amendes radar

- **Art. 529-2 du code de procédure pénale** : 45 jours pour payer ou contester.
- **Art. 529-10 du même code** : la contestation se fait avec consignation. Elle ne retire pas de point et la somme est remboursée en cas de relaxe ou d'acquittement.
- **Art. L223-6 du code de la route** : 1 point perdu revient au bout de 6 mois sans nouvelle infraction.
- **Arrêté du 4 juin 2009** : chaque radar est vérifié une fois par an.
- **Art. 131-13 du code pénal** : une contravention de 3e classe peut aller jusqu'à 450 €.
- Montants d'exemple pour une amende de 3e classe : 45 € minorée, 68 € forfaitaire, 180 € majorée.

## Impôts

- Un solde à payer de plus de 300 € est prélevé en 4 fois. Dates relevées pour 2026 : 25/09, 26/10, 26/11 et 28/12.

## Accès au droit

- **3039** : numéro national gratuit du ministère de la Justice. Il oriente vers un point-justice.

## Risque à faire vérifier par un professionnel avant lancement

- En France, la **consultation juridique et la rédaction d'actes pour autrui** sont encadrées par la loi n° 71-1130 du 31 décembre 1971 (titre II, art. 54 et suivants).
- C-Plié doit rester du côté **information générale et aide à la rédaction par l'utilisateur lui-même**, pas du conseil juridique personnalisé.
- Le positionnement, les mentions et les CGU sont à faire valider par un avocat ou un juriste avant la commercialisation.
- C'est le plus gros risque juridique du projet.

## Données techniques notées (à revérifier)

- Prix relevés le 5 décembre 2026.
  - Photos aériennes IGN (BD ORTHO 20 cm) : Licence Ouverte.
  - Google Photorealistic 3D Tiles : 1 000 requêtes gratuites, puis environ 6 $ les 1 000.
- Usage prévu : la vraie carte 3D du radar.

## Ajouts tirés du corrigé de l'utilisateur (indiqué vérifié le 6 décembre 2026, à reconfirmer sur Légifrance)
- **Art. R124-4 CPCE** : les mentions obligatoires concernent les sociétés de recouvrement, **pas** les commissaires de justice agissant dans leur statut (fiche INC).
- **Art. R124-7 CPCE** : un manquement est puni d'une contravention de 5e classe.
- **Art. L441-10 et D441-5 du code de commerce** : l'indemnité de 40 € s'applique seulement entre professionnels.
- **Art. R312-35 du code de la consommation** : crédit à la consommation, action en paiement dans les 2 ans du premier incident non régularisé, sinon forclusion. Un rééchelonnement fait courir un nouveau délai.
- **Art. L111-2 et L111-3 CPCE** : pas de saisie sans titre exécutoire.
- **Art. 1415 CPC** : l'opposition se fait au greffe de la juridiction qui a rendu l'ordonnance (déclaration ou recommandé avec AR).
- **Art. 1411 CPC** : l'ordonnance est non avenue si elle n'est pas signifiée dans les 3 mois.
- **Art. 642 CPC** : un délai qui expire un samedi, un dimanche ou un jour férié est prorogé au premier jour ouvrable.
- **Art. R211-3 et R211-11 CPCE** : saisie-attribution.
  - La dénonciation se fait dans les 8 jours.
  - La contestation se fait dans le mois de la dénonciation, par assignation devant le juge de l'exécution (art. R121-11).
- **Solde bancaire insaisissable** : 651,69 € depuis le 1er avril 2026 (montant du RSA pour une personne seule).
- **Art. L312-1-1 du code monétaire et financier** : changement de tarif bancaire.
  - Préavis de 2 mois.
  - Acceptation tacite si on ne dit rien.
  - Résiliation sans frais possible avant la date d'application.
- **Art. 529-10 CPP** : en cas de cession du véhicule, la requête est accompagnée de la déclaration de cession et de son accusé d'enregistrement, sans consignation.
- **Art. L224-11 du code de la consommation** : pas de facturation d'électricité ou de gaz remontant à plus de 14 mois avant le dernier relevé. Exceptions :
  - pas d'accès au compteur ;
  - pas d'index transmis après un recommandé du gestionnaire de réseau ;
  - fraude.
- **Art. L122-1 et R122-1 du code de l'énergie** : le médiateur peut être saisi 2 mois après une réclamation écrite restée sans solution.
- **Art. 23 de la loi n° 89-462 et décret n° 87-713 du 26 août 1987** : la liste des charges récupérables est **limitative**. Les honoraires de syndic et l'assurance de l'immeuble n'y figurent pas. Prescription de 3 ans (art. 7-1).

## Paiement en plusieurs fois (ajouté le 7 déc. 2026 — à reconfirmer sur Légifrance avant lancement)
- Art. 1343-5 code civil : le juge peut reporter ou échelonner le paiement des sommes dues dans la limite de deux années.
- Art. L732-3 code de la consommation : plan de surendettement de 7 ans au maximum.
- À l'amiable (fournisseur, Caf, impôts, recouvrement) : pas de durée maximale fixée par la loi ; le créancier peut accepter ou refuser.
- Amende forfaitaire : paiement en une fois ; délais demandés au comptable public seulement pour l'amende majorée (à vérifier sur service-public.fr).
- Art. 227-3 code pénal : ne pas payer une pension alimentaire fixée par décision de justice pendant plus de deux mois = abandon de famille (délit). Révision du montant : requête au juge aux affaires familiales, pour l'avenir seulement. (à reconfirmer)
- Art. L213-4 CPCE (cité par l'IA pour 028) : paiement direct limité aux 6 derniers mois d'arriérés, remboursés sur 12 mois. (à vérifier sur Légifrance)
- Art. L2224-12-4 III bis CGCT (eau, loi Warsmann) : fuite sur canalisation après compteur réparée, attestation de plombier dans le mois suivant l'information du service → facture plafonnée au double de la consommation moyenne (hors appareils ménagers, sanitaires, chauffage). (à reconfirmer)
- Retraite régime général : recours devant la CRA dans les 2 mois (R142-1 CSS). (à reconfirmer)
- Corrigé de l'utilisateur, cas 031 : art. 4 i) et p) loi du 6 juillet 1989 (pénalités et frais de relance interdits) ; commandement de payer : 6 semaines. Cas 035 : art. L113-3 code des assurances (suspension 30 jours après mise en demeure, résiliation 10 jours après). (à reconfirmer)

## Arnaques, SMS et fraude à la carte (ajouté le 25 déc. 2026)
**Lu seulement dans des résumés de recherche** : les sites officiels n'étaient pas ouvrables depuis l'atelier. À relire sur chaque page avant le lancement.
- **Amendes** : l'ANTAI n'envoie pas de SMS pour réclamer un paiement. Seul site officiel pour payer : amendes.gouv.fr (stationnement : stationnement.gouv.fr). [cybermalveillance.gouv.fr](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/campagne-de-messages-frauduleux-reclamant-le-paiement-dune-contravention), [antai.gouv.fr](https://www.antai.gouv.fr/en/actualites/beware-fraudulent-text-messages-emails-and-websites/). Nuance : une [page de 2020](https://www.antai.gouv.fr/actualiteContent/76221?lang=nl) parle d'un SMS de paiement quand un agent verbalise sur place. À vérifier. L'adresse d'envoi des e-mails de l'ANTAI est contradictoire selon les sources : ne rien affirmer.
- **Impôts** : jamais de carte bancaire ni de données personnelles demandées par e-mail ou SMS. [impots.gouv.fr](https://www.impots.gouv.fr/courriels-et-sms-frauduleux-hameconnage-ou-phishing)
- **Assurance maladie** : ne demande jamais de coordonnées bancaires par SMS ou e-mail ; la carte Vitale est gratuite. [ameli.fr](https://www.ameli.fr/assure/droits-demarches/principes/attention-courrier-appels-courriels-sms-frauduleux)
- **Caf** : ses vrais e-mails finissent par @caf.fr ou @caf.cnafmail.fr ; elle ne demande jamais le code d'une carte. [caf.fr](https://caf.fr/allocataires/securite-et-prevention)
- **Colis** : faux « frais de livraison » par SMS ; vérifier en tapant soi-même l'adresse du transporteur. Depuis, vérifié sur Bercy et La Poste (voir « Vérifier un message » plus bas) : La Poste et les livreurs ne demandent jamais de payer par message, sauf droits de douane. [laposte.fr](https://www.laposte.fr/cybersecurite/arnaque-livraison-a-domicile)
- **Signaler** : un SMS se transfère au 33700 ([DGCCRF](https://www.economie.gouv.fr/dgccrf/sms-et-appels-indesirables-le-33-700-facilite-le-signalement-des-numeros-frauduleux)) ; un e-mail sur signal-spam.fr ; aide : 17Cyber, Info Escroqueries 0 805 805 817 ([service-public](https://www.service-public.gouv.fr/particuliers/actualites/A15580)).
- **Carte déjà donnée** : opposition tout de suite, puis contestation écrite dans les 13 mois du débit (art. L133-24 du code monétaire et financier ; 70 jours, 120 au plus par contrat, si le paiement est parti hors de l'Espace économique européen). [service-public F35460](https://www.service-public.gouv.fr/particuliers/vosdroits/F35460/0_0_0), [Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000046194314)
- **Remboursement** : la banque rembourse un paiement non autorisé au plus tard à la fin du premier jour ouvrable suivant (art. L133-18), sauf négligence grave (art. L133-19), par exemple avoir donné ses codes. **Ne jamais promettre le remboursement.** [Légifrance](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006072026/LEGISCTA000020860778/)
- **Perceval** : seulement si la personne a encore sa carte et n'a pas fait le paiement elle-même, après l'opposition ; ce n'est ni une plainte ni la réclamation à la banque. [lesclesdelabanque.com](https://www.lesclesdelabanque.com/particulier/perceval-fraude-carte-bancaire/)

## Compte obligatoire (ajouté le 25 déc. 2026, à montrer à l'avocat)
- Le Comité européen de la protection des données a publié des recommandations (2/2025) sur les sites de vente qui obligent à créer un compte ; consultation ouverte jusqu'au 12 février 2026, version finale à vérifier. [CNIL](https://cnil.fr/fr/actualites-du-cepd-reforme-du-rgpd-lignes-directrices-sur-la-creation-de-comptes-en-ligne), [CEPD](https://www.edpb.europa.eu/news/edpb-gives-recommendations-to-make-online-shopping-more-respectful-of-users-privacy-discusses_fr)
- Notre raison d'être du compte : limiter les abus de l'analyse gratuite et retrouver l'abonnement. À faire valider.

## Abonnement à l'année, Famille, Assistant (ajouté le 26 déc. 2026, à montrer à l'avocat)

- **Renouvellement automatique** : si un abonnement à durée fixe se renouvelle tout seul, il faut prévenir chaque client par écrit, entre 3 mois et 1 mois avant la date limite pour refuser, dans un encadré bien visible. Sinon, il peut arrêter quand il veut et se faire rembourser la période restante sous 30 jours. Source : https://www.service-public.gouv.fr/particuliers/vosdroits/F33991 (page vérifiée par eux le 20 mars 2026 ; l'article L. 215-1 du code de la consommation n'a pas été ouvert sur Légifrance). La même page parle de la résiliation en ligne.
- **Proposition** : l'année se paie une fois et ne se renouvelle pas toute seule. L'écran le dit : « Payé une fois. Rien ne se renouvelle tout seul. »
- **Famille** : écrire une lettre au nom d'un proche. À faire valider avant de vendre (qui signe, faut-il un accord écrit du proche, les données d'un proche sur le téléphone).
- **Assistant** : répondre contre paiement à des questions personnelles de droit touche à la loi du 31 décembre 1971 (voir « Risque à faire vérifier » plus haut). Ne pas le vendre, ni l'annoncer, avant l'avis de l'avocat. Ne jamais écrire « s'occupe de tout » : C-Plié ne peut ni téléphoner, ni envoyer un recommandé, ni entrer dans un compte Caf ou impôts.

## Vendre sans tromper (ajouté le 26 déc. 2026, à montrer à l'avocat)

- **Faux « plus que quelques heures »** : dire à tort qu'une offre ne dure qu'un temps très limité est une pratique commerciale trompeuse, dans tous les cas (art. L121-4, 7° du code de la consommation). [Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563107)
- **Ce que ça coûte** : 2 ans de prison et 300 000 € d'amende, portés à 5 ans et 750 000 € quand c'est fait en ligne (art. L132-2). [Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000049532070)
- **Compte à rebours trompeur** : cité par la répression des fraudes parmi les pièges interdits. [DGCCRF](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/pieges-sur-les-sites-de-commerce-en-ligne-attention-aux-dark-patterns)
- **Annoncer une baisse de prix** : le prix barré doit être le plus bas pratiqué dans les 30 jours d'avant (art. L112-1-1). [Légifrance](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044549592)
- **La limite par mois se lit avant de payer** : avant l'achat, le vendeur donne « de manière lisible et compréhensible » les caractéristiques essentielles du service (art. L111-1, 1°). En ligne, il les rappelle juste avant la commande, avec le prix et la durée (art. L221-14). C'est pour ça que « Jusqu'à 10 réponses par mois, sans renouvellement » est écrit sous le bouton. [L111-1](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044142438), [L221-14](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000032226854) (lus le 26 déc. 2026)
- **Le mot du bouton** : le même article L221-14 veut que le bouton qui valide la commande dise clairement qu'on paie (« commande avec obligation de paiement » ou une formule aussi claire). Le bouton du panneau de paiement dit « Payer 1,99 € ». Celui de l'offre dit « Activer ma carte · 39,99 € » : à faire valider, surtout quand il ouvre Google Pay directement.
- **Ce qu'on fait** : le compte à rebours est la vraie date limite du courrier. Le prix barré de l'année est douze fois le prix au mois, vendu au même moment : c'est une comparaison entre deux formules. La deuxième offre dure vraiment 24 heures et n'existe qu'une fois.
- **À demander à l'avocat** : la deuxième offre (39,99 € barré, 29,99 €) respecte-t-elle la règle des 30 jours ? Le bouton « Activer ma carte · 39,99 € » dit-il assez clairement qu'on paie ?
- **Pas une loi, mais une sanction** : Google peut déclasser un site qui détourne le bouton « retour » du téléphone, par exemple pour montrer une offre, même pour les visites venues des réseaux sociaux (depuis le 15 juin 2026). [Annonce](https://developers.google.com/search/blog/2026/04/back-button-hijacking), [questions](https://developers.google.com/search/docs/essentials/spam-policies#back-button-hijacking-faq)

## Vérifier un message : ce que l'outil affirme (ajouté le 26 déc. 2026)

L'outil (`js/54-verif.js`) ne dit jamais « c'est sûr » : seulement « Arnaque probable », « Méfie-toi », « Un code secret » ou « Pas de piège connu ». Il peut se tromper, et il le dit.
**Règle** : une phrase du genre « X n'envoie jamais… » n'est écrite que si une page officielle le dit. Pour les banques et les marques, on ne donne jamais d'adresse : « ouvre toi-même l'appli », « le numéro au dos de ta carte ».

**Pages officielles ouvertes et lues :**
- **Assurance maladie** (19 janv. 2026) : ses SMS viennent tous du 38 663 et commencent par « ASSURANCE MALADIE » ; e-mails en @assurance-maladie.fr, @app.assurance-maladie.fr, @info.ameli.fr, @ameli.fr ; elle ne demande ni mot de passe, ni numéro de carte ; la carte Vitale et son envoi sont gratuits. [ameli.fr](https://www.ameli.fr/assure/droits-demarches/principes/attention-courrier-appels-courriels-sms-frauduleux)
- **Colis** (25 nov. 2026) : La Poste et les livreurs n'envoient jamais de message pour demander un paiement ; aucune entreprise ni administration ne demande des coordonnées bancaires ou un mot de passe par SMS, e-mail ou téléphone ; ne pas rappeler le numéro du message ; ne pas installer d'appli depuis un SMS ; Info Escroqueries 0 805 805 817 (gratuit, du lundi au vendredi). [Bercy](https://www.economie.gouv.fr/particuliers/numerique-et-cybersecurite/smishing-comment-reagir-face-aux-sms-frauduleux-de-livraison-de-colis), [Cybermalveillance](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/escroqueries-livraison-colis)
- **La Poste** (4 nov. 2026) : jamais de paiement pour recevoir un colis, **sauf** droits de douane ou affranchissement insuffisant (alors e-mail en @laposte.fr et lien www.laposte.fr). De vrais e-mails Colissimo viennent aussi de notif-colissimo-laposte.info : ne jamais les dire faux. [aide.laposte.fr](https://aide.laposte.fr/contenu/comment-reconnaitre-une-tentative-de-fraude)
- **Vignette Crit'Air** (2023) : un seul site officiel, certificat-air.gouv.fr ; l'État n'envoie pas de SMS. Ne pas écrire son prix. [ecologie.gouv.fr](https://www.ecologie.gouv.fr/presse/arnaques-vignettes-critair-ministere-transition-ecologique-cohesion-territoires-appelle)
- **Amendes** : l'ANTAI n'envoie jamais de SMS ; ses e-mails viennent seulement de nepasrepondre_noreply@antai.gouv.fr ; sites officiels : amendes.gouv.fr, stationnement.gouv.fr, antai.gouv.fr. [antai.gouv.fr](https://www.antai.gouv.fr/actualites/attention-aux-sms-courriels-et-sites-frauduleux/)

**Lu dans des résumés de recherche de pages officielles (à ouvrir avant le lancement) :**
- **Sites de l'État** : ils finissent par .gouv.fr (ou .fr), jamais par .gouv.org, .gouv.com ou -gouv. [Bercy](https://www.economie.gouv.fr/particuliers/faux-sites-administratifs)
- **CPF** : il est interdit de démarcher par téléphone, SMS, e-mail ou réseaux sociaux (loi n° 2022-1587 du 19 décembre 2022). [Légifrance](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046760877)
- **« Coucou maman »** : ne pas enregistrer le numéro, appeler l'enfant sur son numéro habituel, 33700. [INC](https://www.inc-conso.fr/content/escroquerie-coucou-papa-maman-comment-reagir-avec-cybermalveillancegouvfr)
- **Faux conseiller bancaire** : [Bercy](https://www.economie.gouv.fr/particuliers/numerique-et-cybersecurite/arnaque-au-faux-conseiller-bancaire-spoofing-comment-la-reperer-et-reagir)
- **Fausse convocation de police** : la police n'envoie jamais d'e-mail pour convoquer à une audition, et ces accusations ne se règlent jamais par un paiement. [Intérieur](https://www.interieur.gouv.fr/actualites/communiques-de-presse/escroquerie-au-faux-courriel)
- **Chantage à la webcam** : ne pas répondre, ne pas payer, garder les preuves, changer son mot de passe ; en général, il ne se passe rien de plus. [Cybermalveillance](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/fiches-reflexes/chantage-a-lordinateur-ou-a-la-webcam-pretendus-pirates)
- **Faux travail par messagerie** : [Cybermalveillance](https://www.cybermalveillance.gouv.fr/tous-nos-contenus/actualites/escroquerie-offres-emploi-operateur-marketing-internet)
- **Caf** : @caf.fr, @caf.cnafmail.fr, 3230 ; jamais le numéro de carte ni le mot de passe par message. [caf.fr](https://www.caf.fr/allocataires/vies-de-famille/articles/phishing-ne-vous-faites-pas-avoir)
- **France Travail** : @francetravail.fr (ancien : @pole-emploi.fr) ; jamais le mot de passe. [francetravail.fr](https://www.francetravail.fr/candidat/soyez-vigilants/attention--mise-en-garde-contre.html)
- **Urssaf** : @urssaf.fr, @info.urssaf.fr, @enquete.urssaf.fr, @acoss.fr ; jamais de coordonnées bancaires ni de mot de passe par téléphone ou e-mail. [urssaf.fr](https://www.urssaf.fr/accueil/arnaque-usurpation-identite.html)
- **33700** : on transfère le SMS, puis on répond avec le numéro de l'expéditeur ; le signalement va aux opérateurs, il ne bloque pas tout de suite. [service-public](https://www.service-public.gouv.fr/particuliers/vosdroits/F36525/2?idFicheParent=F33267)
- **Opposition à la carte** : 0 892 705 705, jour et nuit, 0,35 € la minute + prix de l'appel ; certaines banques n'y sont pas reliées. [service-public](https://www.service-public.gouv.fr/particuliers/vosdroits/F31324)

## Garder ou jeter : combien de temps garder ses papiers (ajouté le 26 déc. 2026)

**Source unique** : [Durée de conservation des papiers](https://www.service-public.gouv.fr/particuliers/vosdroits/F19134), fiche officielle vérifiée par le site le 18 novembre 2026, ouverte et relue ligne par ligne le 26 décembre 2026. Ce sont des **durées minimales données à titre indicatif** : un litige, une succession ou une affaire en cours peut obliger à garder plus longtemps. Le guide (`js/56-garder.js`) le dit en bas de la page. `tests/garder.js` compare chaque durée de l'appli à une copie de la fiche.

- **Logement** : électricité, gaz, eau 5 ans (le fournisseur peut réclamer pendant 2 ans ; pour l'eau, 4 ans s'il est public) ; bail, état des lieux, quittances, inventaire, révision du loyer : la location + 3 ans ; APL : fin des droits + 5 ans ; petits travaux 5 ans (équipements garantis 2 ans) ; gros œuvre 10 ans ; construction, agrandissement, salle de bain : tant qu'on a le logement (compte dans la plus-value) ; ramonage et chaudière 2 ans (5 conseillés, en cas de sinistre) ; copropriété 5 ans ; acte de vente : toujours ; déménagement 1 an.
- **Téléphone, internet** : factures 5 ans, preuve de retour de la box 5 ans.
- **Banque** : relevés et talons de chèque 5 ans (un débit frauduleux se conteste dans les 13 mois) ; tickets de carte : jusqu'au relevé ; crédit et ouverture de compte : 5 ans après la fin.
- **Assurance** : contrat 2 ans après la fin (10 ans pour agir après un dommage corporel) ; quittances, échéances, résiliation 2 ans ; relevé d'informations auto et assurance vie : toujours.
- **Impôts** : revenu, jusqu'au 31 décembre de la 2e année qui suit l'avis (avis de 2026 : fin 2028) ; taxe foncière et d'habitation, jusqu'au 31 décembre de l'année qui suit (avis de 2026 : fin 2027 ; fin 2029 après une exonération ou un abattement). Le fisc peut parfois réclamer plus tard.
- **Travail, retraite** : fiches de paie, contrats, certificats, indemnités journalières : jusqu'à la retraite ; solde de tout compte, attestation France Travail, allocations chômage 5 ans (les deux dernières jusqu'à la retraite si possible) ; épargne salariale : clôture + 5 ans ; titre et bulletins de pension : toujours.
- **Famille, études** : état civil, livret, contrat de mariage, Pacs, jugements, diplômes, relevés de notes du supérieur : toujours ; allocations familiales 5 ans (la Caf peut réclamer pendant 2 ans, 5 en cas de fraude) ; cantine, garderie, transport 5 ans ; bourse et certificat de scolarité : fin des études + 5 ans.
- **Santé** : carnet, vaccins, groupe sanguin, certificats et examens : toujours ; remboursements de la Sécu et feuilles de soins 2 ans ; ordonnance 1 an (lunettes : 5 ans de 16 à 42 ans, 3 ans après) ; hôpital public 4 ans, clinique 2 ans.
- **Voiture** : contravention 3 ans et délit (excès de vitesse d'au moins 50 km/h) 6 ans, une fois la décision définitive ; achat et réparations : tant qu'on a la voiture, + 2 ans si on la revend ; certificat de cession : tant qu'on a la voiture.
- **Achats** : factures d'appareils et de meubles 5 ans (plus pour l'assurance) ; ticket de caisse : jusqu'à la fin de la garantie (garantie légale : 2 ans).

## Personnaliser une phrase : ni l'âge ni le sexe (ajouté le 26 déc. 2026, à montrer à l'avocat)

- La connexion Google ordinaire donne le nom, l'e-mail et la photo. La date de naissance et le sexe demandent des autorisations de plus, affichées à la personne : https://developers.google.com/identity/protocols/oauth2/scopes
- Cour de justice de l'Union européenne, 9 janvier 2025, affaire C-394/23 (SNCF Connect) : demander « Monsieur » ou « Madame » n'est pas indispensable pour personnaliser des messages commerciaux. https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-01/cp250002en.pdf et https://conseil-etat.fr/site/actualites/sncf-connect-doit-rendre-la-collecte-des-donnees-de-civilite-facultative-et-non-obligatoire-sur-son-site-internet
- Notre choix : les phrases de l'offre suivent le courrier (type, montant, sens, date) et l'heure. Tout se passe sur le téléphone, rien n'est envoyé pour ça (`21-phrases.js`).
