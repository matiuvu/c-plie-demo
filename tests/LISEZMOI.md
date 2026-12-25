# Les essais

**Règle n° 1 : un essai n'appelle jamais la vraie IA.** Chaque analyse coûte de l'argent au fondateur. Un appel réel demande son accord écrit, avec le prix annoncé avant.

- `sans-ia.js` : le verrou. Chargé avant un script Playwright, il coupe tout appel à l'IA et le signale.
  `export NODE_PATH=$(npm root -g) NODE_OPTIONS="-r $PWD/tests/sans-ia.js"`
- `rejoue.js` : rejoue tout le parcours (photo, scanner, gain, résultat, offre, questions, solution) avec de vraies réponses déjà payées. Captures et contrôle des textes coupés.
  `python3 -m http.server 8765`, puis `node tests/rejoue.js <dossier des captures>`
- `capture.js` : une longue capture d'e-mail inventé doit être coupée en pages lisibles, sans couper une ligne ni une image. Une photo ordinaire reste une seule page.
  `node tests/capture.js <dossier des captures>`
- `reponses/` : ces réponses gardées. Les courriers sont **inventés** (Inès Moreau, Arvel, Varenne…). Ne jamais y mettre un vrai courrier : le dépôt est public.
