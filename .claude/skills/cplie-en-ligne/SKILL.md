---
name: cplie-en-ligne
description: Enregistrer le travail, mettre le site C-Plié en ligne, vérifier que la bonne version est arrivée, envoyer le moteur ou le serveur du site sur Cloudflare, et revenir en arrière. À utiliser pour tout commit, tout push, toute demande de mise en ligne, et dès que le fondateur dit qu'il voit encore l'ancienne version ou que quelque chose ne marche pas sur le vrai site.
---

# Enregistrer et mettre en ligne

Trois niveaux, à ne pas confondre :

| Geste | Effet | Accord du fondateur |
| --- | --- | --- |
| push sur la branche de travail | sauvegarde, personne ne le voit | non, le faire souvent |
| push sur `main` | le vrai site change en deux minutes | **oui, à chaque fois** : un « oui » ne vaut que pour cette version |
| envoi sur Cloudflare (moteur `c-plie`, serveur du site `app`) | le paiement et l'analyse changent pour tout le monde | **oui, à chaque fois**, en disant ce qui change |

Demander l'accord en une question simple, seule dans son paragraphe, qui nomme l'action (« Tu veux que je mette la nouvelle page de l'offre sur ton vrai site ? »).

## 1. Enregistrer

`python3 prototype/build.py`, les essais (skill `cplie-essais`), puis un commit en français simple qui dit ce qui change pour l'utilisateur. Jamais de clé, d'adresse e-mail personnelle, de vrai courrier, de marge ni de coût interne : le dépôt est public. `build.py` garde aussi les fichiers `app.<empreinte>` de la version en ligne, pour les pages déjà ouvertes : c'est normal d'en voir deux.

## 2. Mettre en ligne (après son accord)

```bash
git push origin <commit>:main
node .claude/skills/cplie-en-ligne/scripts/enligne.mjs --attends --photo <dossier>
```

L'outil attend GitHub Pages, compare chaque fichier du site avec le commit (empreintes), puis photographie l'accueil, un résultat et la page de l'offre, moteur coupé : rien n'est dépensé, aucune visite n'est comptée. Regarder les photos, puis lui dire en une phrase ce qu'il doit voir et où toucher.

Sur son téléphone, « Je me mets à jour » s'affiche deux ou trois secondes à l'ouverture. S'il voit encore l'ancienne version : d'abord chercher un défaut (il avait raison les deux premières fois), puis lui donner `https://app.c-plie.workers.dev/maj`.

## 3. Le moteur (après son accord)

Lancer `node tests/moteur.mjs`, garder la version en service (`GET …/workers/scripts/c-plie/content/v2`) pour pouvoir revenir, puis :

```bash
A=https://api.cloudflare.com/client/v4; ACC=$(curl -s $A/accounts | python3 -c "import sys,json;print(json.load(sys.stdin)['result'][0]['id'])")
echo '{"main_module":"worker.js","compatibility_date":"2026-12-01","keep_bindings":["secret_text","plain_text","durable_object_namespace"]}' > m.json
curl -s -X PUT "$A/accounts/$ACC/workers/scripts/c-plie" -F "metadata=<m.json" -F "worker.js=@moteur/worker.js;type=application/javascript+module"
```

- La connexion à Cloudflare est ajoutée par le réseau de l'environnement : ne jamais demander ni afficher une clé.
- `keep_bindings` doit contenir les trois mots, sinon les secrets et les compteurs sont perdus.
- Le serveur du site : même appel, script `app`, fichier `moteur/site.js`, `{"main_module":"site.js","compatibility_date":"2026-12-01"}`.
- Vérifier ensuite sans rien dépenser : la liste des réglages (`…/settings`), une demande sans compte (`401 compte`), `/pay/pk`. Jamais une vraie analyse.
- L'ancienne appli et l'ancien moteur doivent rester compatibles : envoyer le moteur d'abord, l'appli ensuite.

## 4. Revenir en arrière

`git revert <commit>` puis push sur `main` (avec son accord, sauf si le site est cassé : le lui dire tout de suite). Moteur : renvoyer l'ancien fichier (`git show <commit>:moteur/worker.js`). Repères : `d62f170` avant les nouveaux objets et l'offre en métal ; `da388c0` avant les quatre formules ; moteur du 25 déc. 2026 : `c9618a6`.

## Où est quoi

- Dépôt : `matiuvu/c-plie-demo`. Il doit être **public** : GitHub Pages gratuit ne marche pas sur un dépôt privé.
- Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
- **Adresse principale (à donner à l'utilisateur) : `https://app.c-plie.workers.dev/`** — worker Cloudflare `app` (`moteur/site.js`) qui sert la copie GitHub Pages en ajoutant `Permissions-Policy: payment` (sans lui, Chrome Android n'affiche pas Google Pay dans le paiement intégré) et `Cache-Control: no-cache`. Domaine déclaré chez Stripe (test). Après un push sur `main`, la nouvelle version y apparaît dès que GitHub Pages est à jour.
- Moteur et paiements : worker Cloudflare `c-plie` (`moteur/worker.js`, généré). Déploiement par l'API Cloudflare (multipart, `keep_bindings`).
- **Statistiques** : page `/tableau` (source `prototype/src/tableau.html`, générée par `build.py`), compteurs dans la classe `Stats` du worker (`/hit`, `/stats`). `keep_bindings` doit contenir `secret_text`, `plain_text` **et `durable_object_namespace`**. Clé `STATS_KEY` dans Cloudflare, jamais dans le dépôt. Aucun identifiant de visiteur ni contenu de courrier. Liens suivis : `/v/<nom>` (redirigés par `moteur/site.js`).
