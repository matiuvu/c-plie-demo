# Les essais

**Règle n° 1 : un essai n'appelle jamais la vraie IA.** Chaque analyse coûte de l'argent au fondateur. Un appel réel demande son accord écrit, avec le prix annoncé avant.

**Le plus simple** : `node .claude/skills/cplie-essais/scripts/essais.mjs 1/2` (puis `2/2`). Il sert le site, met le verrou, lance quatre essais à la fois et n'écrit que ce qui ne va pas. Lesquels lancer selon ce qui a changé : `.claude/skills/cplie-essais/SKILL.md`. Ci-dessous, ce que vérifie chaque essai, et comment le lancer seul.

- `sans-ia.js` : le verrou. Chargé avant un script Playwright, il coupe tout appel à l'IA et le signale.
  `export NODE_PATH=$(npm root -g) NODE_OPTIONS="-r $PWD/tests/sans-ia.js"`
- `rejoue.js` : rejoue tout le parcours (photo, scanner, gain, résultat, offre, questions, solution) avec de vraies réponses déjà payées. Captures et contrôle des textes coupés.
  `python3 -m http.server 8765`, puis `node tests/rejoue.js <dossier des captures>`
- `capture.js` : une longue capture d'e-mail inventé doit être coupée en pages lisibles, sans couper une ligne ni une image. Une photo ordinaire reste une seule page.
  `node tests/capture.js <dossier des captures>`
- `glissiere.js` : la glissière « Débloquer ma solution » (toucher, demi-geste, geste complet, clavier, langues). `node tests/glissiere.js <dossier>`
- `offre.js` : la page de l'offre au doigt (glisser, retourner une carte, prix, année), l'ouverture avec l'enjeu (une fois par courrier), le compte à rebours, la deuxième offre (une fois, 24 heures, jamais au bouton « retour »), ce qui se vend vraiment et ce qui n'est qu'un essai, tailles et langues, toutes les conversations. `node tests/offre.js [dossier] [adresse] [1/3]` : lancer les trois parts en même temps.
- `demo.js` : un exemple, la glissière, la page de l'offre, puis les questions, sans rien payer ni charger Stripe (les 5 exemples, 4 langues, 5 tailles). Et à côté : un vrai courrier, un abonné, un courrier déjà payé, le téléphone du fondateur, `?testpaie=1`, la vidéo de pub. `node tests/demo.js [dossier] [adresse]`
- `attente.js` : l'attente pendant l'analyse, avec un faux moteur au rythme du vrai (ancien et nouveau) : ligne de scan, premières trouvailles, temps jusqu'au résultat. `node tests/attente.js <dossier> [adresse] [sms,caf]`
- `maj.js` : une nouvelle version mise en ligne doit être là dès l'ouverture, même pour qui touche vite, sans jamais couper un scan ou un résultat (réseau lent, sans réseau, retour dans l'onglet, lien de secours). Le lancer seul : il mesure des temps. `node tests/maj.js`
- `compte.js` : l'inscription au moment d'analyser, avec un faux Google et un faux moteur (`faux-google.js`) : photo gardée pendant la connexion, plusieurs courriers, refus, panne, navigateur de TikTok, exemples sans compte.
  `node tests/compte.js [dossier] [adresse] [cas,cas]`
- `formes.js` : un SMS, un e-mail, une arnaque, une carte déjà donnée, une ancienne analyse, une correction à la main. Vérifie les mots à l'écran et qu'une arnaque ne vend rien.
  `node tests/formes.js [dossier] [adresse] [cas,cas] [largeur hauteur] [clair] [grand]`
- `verif.js` : l'outil « Vérifier un message ». D'abord les règles, sans navigateur (`messages.js` : 128 messages inventés, chacun avec le verdict attendu), puis l'écran au doigt : coller, presse-papiers refusé, exemples, partage depuis un SMS, lien `/verif`, retour, tailles. Vérifie que le message n'est ni envoyé ni gardé.
  `node tests/verif.js` (règles, 1 seconde) ou `node tests/verif.js <dossier> <adresse> [cas,cas]`. Une nouvelle arnaque connue ? L'ajouter dans `messages.js`, puis corriger la règle.
- `resultat.js` : la page du résultat, avec les réponses gardées : le danger visible sans défiler (la place, puis l'affichage réel une fois les mouvements finis), chaque information une seule fois, les titres raccourcis sans dire le contraire (`net`), des phrases entières (« art. R49-4 », « Si tu ne fais rien dans les 45 jours »), les mots de l'appli traduits, rien de coupé en six tailles, et rien que les vieux iPhone ne comprennent pas. La date est fixée au 26 déc. 2026, le jour des réponses.
  `node tests/resultat.js <dossier> <adresse> [cas,cas]`
- `garder.js` : le guide « Garder ou jeter ? ». Compare chaque durée à une copie de la fiche officielle, essaie les dates (31 décembre, 29 février), la recherche, la fiche d'un courrier plié, le lien `/garder`, et toutes les fenêtres en six tailles. `node tests/garder.js <dossier> <adresse> [cas,cas]`
- `preuves.js` : « Mon dossier de preuves ». L'exemple joué au doigt jusqu'au PDF, une affaire à plusieurs courriers, ce qui manque, un PDF ajouté comme pièce, le partage, l'effacement, une lecture en arabe, vingt pages, six tailles. Le PDF est relu par un vrai lecteur : textes, numéros de page, liens, photos. `node tests/preuves.js <dossier> <adresse> [cas,cas]`
- `arrivee.js` : la page de bienvenue écrite d'avance : visible avant le code, un bouton touché trop tôt répond, rien ne saute quand le code arrive, l'appli marche même si le navigateur bloque la mémoire, tailles et modes. `node tests/arrivee.js <adresse> <dossier>` (l'adresse d'abord).
- `moteur.mjs` : le moteur (`moteur/worker.js`) sans Cloudflare, sans Google, sans Stripe et sans IA. Connexion, compte exigé, paiement exigé (courrier, mois, année), prix affiché = prix encaissé, limite par mois comptée par courrier, budget du jour, consignes envoyées selon la forme du message. À lancer avant tout envoi du moteur.
  `node tests/moteur.mjs`
- `reponses/` : ces réponses gardées. Les courriers sont **inventés** (Inès Moreau, Arvel, Varenne…). `faux-sms`, `sms` et `mail` sont écrites à la main, pas par l'IA. Ne jamais y mettre un vrai courrier : le dépôt est public.
