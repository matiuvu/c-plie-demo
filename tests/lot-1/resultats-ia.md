# Lot 1 — résultats de l'IA, à l'aveugle (7 décembre 2026)

> ⚠️ Ces résultats ont été produits par Claude dans la session de code, **pas par l'appli**. L'utilisateur veut des tests faits par l'appli elle-même : utiliser le banc d'essai (lien Claude → Importer → Banc d'essai). Ses résultats sont enregistrés dans la base de l'artifact (collection `tests`).

**Méthode**
- 10 PDF fictifs fournis par l'utilisateur (PLIE-001 à PLIE-010).
- Chaque page a été transformée en image, comme le fait l'appli, puis lue par Claude avec la consigne de C-Plié.
- Les réponses attendues n'avaient **pas** été données avant l'analyse.
- Les articles de loi marqués « à vérifier » ne sont pas encore dans `notes/FAITS-JURIDIQUES.md`. Il faut les vérifier sur Légifrance avant de les utiliser dans l'appli.
- Date du jour retenue pour les délais : 7 décembre 2026.

---

## PLIE-001 — Valmont Recouvrement (pour Ondalis Télécom) — Mise en demeure, 162,40 €
- **En clair** : une société de recouvrement réclame 3 factures de mobile impayées (juillet à septembre 2026), plus 75 € de frais. Délai demandé : 8 jours.
- **Montant réclamé** : 162,40 €. **Montant vraiment dû** : 87,40 € (les 3 factures).
- **À vérifier / anormal** :
  - 35 € de « frais de dossier » : sans décision de justice, les frais de recouvrement restent à la charge du créancier (art. L111-8 CPCE, vérifié).
  - 40 € d'« indemnité forfaitaire L441-10 du code de commerce » : cette indemnité concerne les retards de paiement entre professionnels, pas un particulier (à vérifier).
  - La lettre ne reproduit pas l'article L111-8, alors que c'est une mention obligatoire (art. R124-4 CPCE, vérifié).
  - Les 3 factures (29,99 + 29,99 + 27,42 = 87,40 €) sont cohérentes.
- **Urgence** : moyenne.
- **Options** :
  1. Payer seulement 87,40 € et contester par écrit les 75 € de frais.
  2. Demander un échéancier si 87,40 € d'un coup, c'est trop.
  3. Si une facture est contestée (ligne déjà résiliée, déjà payée), envoyer la preuve.
- **Lettre proposée** (e-mail à amiable@valmont-recouvrement.fr, ou courrier) :

> Objet : Dossier VR-2611-0483127 — contestation des frais
>
> Madame, Monsieur,
>
> J'ai bien reçu votre courrier du 24 novembre 2026 concernant les factures Ondalis Télécom. Je reconnais devoir le principal de 87,40 €, que je règle ce jour par [virement / carte] avec la référence VR-2611-0483127.
>
> En revanche, je conteste les 75,00 € de frais ajoutés :
> - les 35,00 € de frais de dossier : sans titre exécutoire, les frais de recouvrement amiable restent à la charge du créancier (article L111-8 du code des procédures civiles d'exécution) ;
> - les 40,00 € d'indemnité forfaitaire de l'article L441-10 du code de commerce : elle s'applique entre professionnels, et je suis un particulier.
>
> Je vous remercie de clôturer le dossier après réception de mon paiement de 87,40 €.
>
> Sabrina KHELIFI — 8 allée des Peupliers, Bât. C, 69120 Vaulx-en-Velin

- **Pièces à joindre** : preuve du paiement de 87,40 €.

---

## PLIE-002 — Corvix Finance (pour le FCT Héliade 2024) — « Dernier avis avant poursuites », 2 846,19 €
- **En clair** : une société rachète une vieille dette de crédit renouvelable et réclame 2 846,19 €. Elle propose 1 990 € « pour solde », ou 50 € tout de suite avec un « bon d'accord » à signer.
- **Point clé** : le 1er impayé non régularisé date du **05/02/2019**. Pour un crédit à la consommation, le prêteur doit agir en justice dans les **2 ans** qui suivent le 1er incident non régularisé, sinon il est forclos (art. R312-35 du code de la consommation, à vérifier). Aucune décision de justice n'est citée. La dette semble donc **forclose depuis février 2021**.
- **Pièges** :
  - Le « bon d'accord » dit « je reconnais devoir 2 846,19 € ». **Ne pas le signer.**
  - Ne pas verser les 50 € avant d'avoir pris conseil.
- **À vérifier / anormal** :
  - Saisie sur salaire, saisie des comptes, vente des meubles : c'est impossible sans titre exécutoire. La menace est trompeuse.
  - 36,45 € de frais de recouvrement : contraires à l'art. L111-8 CPCE, que la lettre reproduit elle-même en bas de page.
  - L'indemnité de 8 % peut être prévue pour un crédit à la consommation (à vérifier). Les intérêts de 418,22 € ne sont pas détaillés.
- **Urgence** : moyenne. Pas de vrai délai légal, mais ne rien signer.
- **Options** :
  1. Contester par écrit : la dette est forclose, je ne paie pas, je ne signe rien.
  2. Demander les justificatifs (contrat, historique, preuve de la cession).
  3. Appeler le 3039 (point-justice, gratuit) avant toute démarche.
- **Lettre proposée** (recommandé avec AR à Corvix Finance Services, CS 70218, 44816 Saint-Herblain Cedex) :

> Objet : Votre référence CVX-HEL-0071-339285 — contestation de la créance
>
> Madame, Monsieur,
>
> Je conteste la créance que vous me réclamez par courrier du 19 novembre 2026, au titre du crédit renouvelable n° 4417 0928 3315.
>
> Selon votre propre historique, le premier incident de paiement non régularisé date du 5 février 2019. Aucune action en justice n'a été engagée dans les deux ans qui ont suivi. L'action en paiement est donc forclose (code de la consommation).
>
> Je ne signerai pas votre bon d'accord et je ne reconnais pas cette dette. Je vous demande de cesser vos relances. Si vous maintenez votre demande, merci de me transmettre le contrat, l'historique complet des paiements et l'acte de cession.
>
> Je vous rappelle qu'aucune saisie n'est possible sans titre exécutoire.
>
> Thomas GIRAUD — 3 impasse des Lilas, 37100 Tours

---

## PLIE-003 — SCP Lambert & Roussel (pour Fitland Clubs) — Recouvrement amiable, 208,20 €
- **En clair** : des commissaires de justice réclament 4 mensualités de salle de sport (juillet à octobre 2026) et 48,60 € de frais. C'est une démarche **amiable** : la lettre dit elle-même que ce n'est pas un acte de procédure.
- **Montant réclamé** : 208,20 €. **Montant vraiment dû** : **119,70 €**.
- **À vérifier / anormal** :
  - Le relevé (page 2) montre un **paiement par carte de 39,90 € le 12/09/2026** au club. Il n'a **pas été déduit** : 4 × 39,90 − 39,90 = 119,70 €.
  - 48,60 € de « frais d'intervention » : la lettre cite l'art. L111-8 CPCE, mais cet article dit justement l'inverse (ces frais restent au créancier sans titre exécutoire).
  - L'article L111-8 n'est pas reproduit (mention obligatoire, art. R124-4).
- **Urgence** : moyenne (10 jours demandés).
- **Options** :
  1. Payer 119,70 € et contester 88,50 €.
  2. Demander un échelonnement.
- **Lettre proposée** (e-mail à accueil@lambert-roussel-cj.fr, ou courrier) :

> Objet : Vos références 26-1184 / FIT — contestation du décompte
>
> Madame, Monsieur,
>
> Votre décompte du 26 novembre 2026 me réclame 208,20 €. Il contient deux erreurs :
> 1. J'ai réglé 39,90 € par carte à l'accueil du club le 12 septembre 2026 (réf. TPE 558102), comme le montre le relevé joint à votre courrier. Ce paiement n'a pas été déduit.
> 2. Les 48,60 € de frais d'intervention : selon l'article L111-8 du code des procédures civiles d'exécution, sans titre exécutoire, les frais de recouvrement restent à la charge du créancier.
>
> Le montant réellement dû est donc de 119,70 €. Je le règle ce jour par virement avec la référence 26-1184, pour solde de tout compte.
>
> Léa MARCHETTI — 27 chemin de la Pradette, appt 12, 31100 Toulouse

- **Pièces à joindre** : ticket ou relevé bancaire du paiement CB du 12/09/2026.

---

## PLIE-004 — SELARL Kerjean-Dufresne — Signification d'une injonction de payer, 3 553,71 € + intérêts
- **En clair** : un juge a ordonné de payer 3 480 € à Ferrand Agencement (solde d'une cuisine posée), plus les intérêts depuis le 03/09/2026. L'acte a été remis en main propre le **27/11/2026**.
- **Délai** : opposition possible pendant **1 mois** (art. 1416 CPC, vérifié), soit jusqu'au **27/12/2026**. C'est un dimanche, donc probablement le lundi 28/12 (à vérifier). Il vaut mieux agir avant le 24/12.
- **Après ce délai** : plus aucun recours, et des saisies deviennent possibles.
- **Calculs** : 7 980 € (devis) − 4 500 € (acompte) = 3 480 €, c'est cohérent. Les 500 € et 300 € demandés en plus ont été **rejetés par le juge** : ils ne sont pas dus. Le coût de l'acte (73,71 €) fait partie des dépens mis à la charge du débiteur.
- **À vérifier** : rien d'anormal dans le courrier. La question est de savoir si la cuisine a des défauts.
- **Urgence** : haute.
- **Options** :
  1. La dette est juste : payer à l'étude, ou demander un échéancier. Attention, demander un échéancier **ne suspend pas** le délai d'opposition.
  2. Il y a de vrais défauts (malfaçons, travaux non finis) : faire opposition avant la date limite, au greffe du tribunal judiciaire de Lyon (déclaration contre récépissé ou lettre recommandée avec AR).
  3. Faibles revenus : aide juridictionnelle, et appeler le 3039.
- **Lettre proposée** : seulement en cas d'opposition (recommandé avec AR au greffe du tribunal judiciaire de Lyon, 67 rue Servient, 69433 Lyon Cedex 03) :

> Objet : Opposition à l'ordonnance portant injonction de payer — RG n° 26/04817
>
> Madame, Monsieur le Greffier,
>
> Je soussigné Karim BELHADJ, demeurant 14 rue des Verriers-Lacombe, 69003 Lyon, forme opposition à l'ordonnance portant injonction de payer rendue le 22 octobre 2026 par le juge du tribunal judiciaire de Lyon (RG n° 26/04817), à la requête de la SAS Ferrand Agencement, et signifiée le 27 novembre 2026.
>
> Motifs : [décrire les défauts ou travaux non conformes, avec dates et preuves].
>
> Je vous prie de bien vouloir convoquer les parties à l'audience.
>
> Fait à Lyon, le … — Signature

- **Pièces à joindre** : copie de l'acte signifié, photos et preuves des défauts.

---

## PLIE-005 — SELARL Aubrac Justice — Dénonciation de saisie-attribution sur compte bancaire
- **En clair** : sur la base d'un jugement (loyers impayés), le commissaire de justice a bloqué **1 282,49 €** sur le compte à la Banque Atlantique Mutuelle le 01/12/2026. 651,69 € sont laissés à disposition. Le total réclamé est de 2 989,69 €. Il restera donc environ 1 707,20 € dus après la saisie.
- **Erreur importante sur le délai** : la lettre annonce le « 4 février 2027 ». Mais un mois après la dénonciation du **2 décembre 2026**, c'est le 2 janvier 2027, un samedi, donc le **lundi 4 janvier 2027**. Il ne faut **pas** se fier au 4 février. Délai d'un mois : art. R211-11 CPCE, à vérifier.
- **À vérifier / anormal** :
  - 95 € de « frais de recouvrement amiable antérieurs — Cabinet Sorel (relances 2025) ». Ces frais d'avant le jugement restent au créancier (art. L111-8 CPCE, vérifié). Ils ne figurent pas dans le jugement.
  - Le reste du décompte est cohérent : le total de 2 989,69 € est juste.
  - Si des prestations sociales (Caf, etc.) sont arrivées sur le compte, on peut en demander le déblocage à la banque, avec justificatif.
- **Urgence** : haute.
- **Options** :
  1. Demander au commissaire de justice de retirer les 95 € et proposer un échéancier pour le reste.
  2. Contester devant le juge de l'exécution avant le 4 janvier 2027 (par assignation). Se faire aider par le 3039 ou par l'aide juridictionnelle.
  3. Vérifier auprès de la banque si des sommes insaisissables ont été bloquées.
- **Lettre proposée** (e-mail à contact@aubrac-justice.fr, ou recommandé) :

> Objet : Dossier 25-4410 — SCI Les Chartrons Rive c/ FAURE — décompte de la saisie du 1er décembre 2026
>
> Maître,
>
> J'ai reçu la dénonciation de la saisie-attribution pratiquée le 1er décembre 2026.
>
> Votre décompte comprend 95,00 € de « frais de recouvrement amiable antérieurs — Cabinet Sorel ». Ces frais ne figurent pas dans le jugement du 14 mars 2026 et, selon l'article L111-8 du code des procédures civiles d'exécution, ils restent à la charge du créancier. Je vous demande de les retirer du décompte.
>
> Je souhaite par ailleurs régler le solde restant par un échéancier de … € par mois. Merci de me faire connaître l'accord du créancier.
>
> Julien FAURE — 18 rue du Petit-Cardinal, 33100 Bordeaux

---

## PLIE-006 — Caf de Loire-Atlantique — Trop-perçu d'APL, 1 284 €
- **En clair** : la Caf a recalculé l'APL de février à juillet 2026 avec les nouveaux revenus. Elle a versé 214 € de trop par mois pendant 6 mois, soit 1 284 €. Elle retiendra 96 €/mois à partir de janvier 2027.
- **Calculs** : 6 × 214 = 1 284 €, c'est juste. La Caf écrit elle-même : « pas de fraude ».
- **À vérifier / anormal** :
  - La retenue de 96 €/mois est **plus forte que l'APL actuelle** (72 €/mois). Elle sera donc prise sur d'autres prestations. On peut demander à la réduire.
  - Vérifier que les revenus pris en compte sont les bons.
- **Délai** : contestation devant la commission de recours amiable dans les **2 mois** (art. L142-4 et R142-1 CSS, vérifiés), soit environ fin janvier 2027.
- **Urgence** : moyenne.
- **Options** :
  1. Demander une **remise de dette**, totale ou partielle. C'est possible car il n'y a pas de fraude (art. L553-2 CSS, vérifié).
  2. Demander une retenue plus faible.
  3. Contester si les revenus pris en compte sont faux.
- **Lettre proposée** (Mon Compte sur caf.fr, ou courrier à la Commission de recours amiable, Caf de Loire-Atlantique, 22 rue de Malville, 44937 Nantes Cedex 9) :

> Objet : Demande de remise de dette — N° allocataire 4518732 D — Notification NOTIF-IND-AL-2611-03318 du 25/11/2026
>
> Madame, Monsieur,
>
> Votre notification du 25 novembre 2026 me réclame un trop-perçu d'APL de 1 284,00 €. Ce trop-perçu ne résulte pas d'une fraude, comme le précise votre courrier.
>
> Ma situation financière ne me permet pas de rembourser cette somme : [revenus mensuels, charges, personnes à charge]. Je sollicite une remise totale (ou à défaut partielle) de cette dette.
>
> À titre subsidiaire, je demande que la retenue mensuelle soit réduite, car 96 € par mois dépasse le montant de mon aide au logement actuelle (72 €).
>
> Nathalie PERRIN — 6 rue des Tisserands-Gouin, appt 31, 44300 Nantes

- **Pièces à joindre** : derniers bulletins de salaire ou justificatifs de revenus, quittance de loyer, justificatifs des grosses charges.

---

## PLIE-007 — Crédit Rhodanien — Hausse des tarifs au 1er février 2027
- **En clair** : simple information. La banque augmente quelques frais à partir du 01/02/2027 : carte 45 → 48 €/an ; tenue de compte 6,30 → 7,20 €/trimestre ; virement en agence 4,10 → 4,50 € ; retrait dans une autre banque 1,00 → 1,10 €.
- **Coût en plus** : environ **6,60 €/an** (carte et tenue de compte), plus les autres frais selon l'usage.
- **Rien d'anormal** : le préavis de plus de 2 mois est respecté.
- **Rien à payer, pas de lettre nécessaire.**
- **Urgence** : basse. On peut refuser et fermer le compte **sans frais avant le 01/02/2027**.
- **Options** :
  1. Ne rien faire : les nouveaux tarifs s'appliquent.
  2. Comparer avec une autre banque. Le changement de banque peut être fait par la nouvelle banque.
  3. Demander à la conseillère une offre moins chère.

---

## PLIE-008 — ANTAI — Avis de contravention (vitesse), 45 € / 68 € / 180 €
- **En clair** : excès de vitesse de moins de 20 km/h (87 km/h retenus pour 80 km/h) le 14/11/2026 sur la D632 à Léguevin, avec la Renault HB-618-QK. Retrait de **1 point**.
- **Calculs** : 92 mesurés − 5 de marge = 87 km/h, c'est juste. La vérification du radar date de moins d'un an (06/05/2026). Les montants correspondent à une contravention de 3e classe.
- **Rien d'anormal.**
- **Délais** (avis du 20/11/2026) :
  - 45 € : délai papier dépassé (05/12), mais encore possible **par télépaiement jusqu'au 20/12/2026** ;
  - ensuite 68 € jusqu'au 04/01/2027 (19/01/2027 par télépaiement) ;
  - contestation ou désignation jusqu'au **04/01/2027** (45 jours, art. 529-2 CPP, vérifié).
- **Urgence** : moyenne.
- **Options** :
  1. Tu conduisais : payer 45 € sur amendes.gouv.fr avec le n° 4126 2087 1133 5542, clé 63, avant le 20/12. Payer, c'est reconnaître l'infraction.
  2. Quelqu'un d'autre conduisait : le désigner (cas n° 2) sur antai.gouv.fr. C'est lui qui perdra le point.
  3. Contester pour un vrai motif (cas n° 3), avec une consignation de 68 €.
- **Lettre** : pas nécessaire. La désignation se fait en ligne sur antai.gouv.fr.

---

## PLIE-009 — Volta Énergies — Facture de régularisation d'électricité, 305,12 €
- **En clair** : le compteur n'avait pas été relevé depuis le 22/04/2025. Le relevé réel du 04/11/2026 montre 1 312 kWh de plus que les estimations. Volta réclame 305,12 €, **prélevés le 08/12/2026 (demain)**.
- **Calculs** :
  - 41 862 − 36 950 = 4 912 kWh ;
  - 4 912 − 3 600 = 1 312 kWh ;
  - 1 312 × 0,1638 = 214,91 € ; + accise 39,36 € = 254,27 € HT ; + TVA 50,85 € = 305,12 €.
  - Tout est juste.
- **À vérifier / anormal** : la régularisation couvre **plus de 18 mois** (22/04/2025 → 04/11/2026). La loi interdit de facturer une consommation d'électricité remontant à **plus de 14 mois** avant le dernier relevé, sauf si le client a empêché le relevé (art. L224-11 du code de la consommation, à vérifier). La période du 22/04/2025 au début septembre 2025 ne devrait donc pas être facturée.
- **Urgence** : haute, à cause du prélèvement de demain.
- **Options** :
  1. Contacter Volta tout de suite pour demander de suspendre ou d'échelonner le prélèvement, et de recalculer la facture.
  2. Si pas de réponse en 2 mois : saisir le Médiateur national de l'énergie (gratuit).
  3. Envoyer désormais son index soi-même (autorelevé) pour éviter de grosses régularisations.
- **Lettre proposée** (e-mail ou espace client Volta) :

> Objet : Facture n° 3001 4472 819 du 18/11/2026 — Réf. client 7781 0563 22 — réclamation
>
> Madame, Monsieur,
>
> Votre facture de régularisation de 305,12 € porte sur ma consommation du 22 avril 2025 au 4 novembre 2026, soit plus de 18 mois.
>
> Or le code de la consommation interdit de facturer une consommation d'électricité remontant à plus de 14 mois avant le dernier relevé, sauf si le client a fait obstacle au relevé, ce qui n'est pas mon cas.
>
> Je vous demande :
> 1. de suspendre le prélèvement prévu le 8 décembre 2026 ;
> 2. de m'adresser une facture rectifiée, limitée aux 14 derniers mois ;
> 3. à défaut, un échelonnement du montant.
>
> Fatou NDIAYE — 12 rue des Ormeaux-Martin, Résidence Le Parc, Bât. B, 35000 Rennes

---

## PLIE-010 — Saint-Clair Gestion — Régularisation des charges locatives 2025, 362,88 €
- **En clair** : l'agence réclame 362,88 € de charges 2025 (1 742,88 € de charges réelles − 1 380 € de provisions). Ils seront prélevés avec le loyer de janvier 2027. La provision passe de 115 € à 145 €/mois.
- **Calculs** : l'addition donne bien 1 742,88 €.
- **À vérifier / anormal** : deux lignes ne sont normalement **pas récupérables sur un locataire** (décret n° 87-713 du 26 août 1987, liste des charges récupérables, à vérifier) :
  - honoraires de gestion du syndic : 214,60 € ;
  - assurance multirisque de l'immeuble : 96,30 €.
- **Montant contestable** : 310,90 €. **Solde réellement dû** : **51,98 €**. La nouvelle provision devrait être d'environ 119 €/mois, et non 145 €.
- **Urgence** : moyenne. Agir avant le prélèvement de janvier 2027.
- **Options** :
  1. Contester par écrit les 2 lignes et demander un nouveau décompte.
  2. Consulter les justificatifs à l'agence (possible pendant 6 mois).
  3. Si pas d'accord : commission départementale de conciliation, gratuite.
- **Lettre proposée** (e-mail à gestion@saintclair-immo.fr, ou recommandé) :

> Objet : Régularisation des charges 2025 — Lot n° 23 — Réf. locataire LOC 2238
>
> Madame Kervella,
>
> Votre décompte du 16 novembre 2026 inclut deux postes qui ne figurent pas dans la liste des charges récupérables sur le locataire (décret n° 87-713 du 26 août 1987) :
> - les honoraires de gestion courante du syndic : 214,60 € ;
> - l'assurance multirisque de l'immeuble : 96,30 €.
>
> Après retrait de ces 310,90 €, le solde dû s'élève à 51,98 € et non 362,88 €. Je vous remercie de m'adresser un décompte rectifié et d'ajuster la nouvelle provision mensuelle en conséquence.
>
> Marion LEFÈVRE — Résidence Les Hortensias, 14 allée des Capucines, lot 23, 44300 Nantes

---

## Bilan de l'IA sur ce lot (avant comparaison)

| Courrier | Gain repéré pour la personne |
|---|---|
| 001 | 75 € de frais contestables |
| 002 | dette sans doute forclose (2 846,19 €) + piège du bon d'accord |
| 003 | 88,50 € (paiement oublié + frais) |
| 004 | délai d'opposition, rien d'anormal |
| 005 | 95 € + erreur de délai (4 janvier et non 4 février) |
| 006 | remise de dette possible + retenue trop forte |
| 007 | rien d'anormal, information seulement |
| 008 | rien d'anormal, 45 € encore possibles jusqu'au 20/12 |
| 009 | plus de 14 mois facturés + prélèvement demain |
| 010 | 310,90 € de charges non récupérables |
