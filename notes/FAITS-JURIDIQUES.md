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
