# Brancher l'IA sur le site public (GitHub Pages)

Le site public ne peut pas utiliser ton abonnement Claude. Il lui faut :
- une **clé API Anthropic**, payée à l'usage (environ 5 centimes par courrier analysé) ;
- un petit **moteur gratuit chez Cloudflare** (`moteur/worker.js`), qui garde la clé cachée.

La clé ne doit **jamais** être mise dans le dépôt GitHub ni collée dans une conversation.

## A. Anthropic (la clé), sur platform.claude.com
1. Connecte-toi, puis termine la vérification d'identité (avec ta carte d'identité).
2. Billing → achète le minimum de crédits (environ 5 $).
3. Limits → mets une **limite de dépenses mensuelle** (par exemple 10 $). C'est une sécurité.
4. API keys → Create key → nom : `c-plie-site` → copie la clé. Elle n'est affichée qu'une fois.

## B. Cloudflare (le moteur), sur dash.cloudflare.com
1. Crée un compte gratuit.
2. Workers & Pages → Create → Hello World → nom : `c-plie-moteur` → Deploy.
3. Edit code → efface tout → colle le code de
   https://raw.githubusercontent.com/matiuvu/c-plie-demo/main/moteur/worker.js → Deploy.
4. Settings → Variables and Secrets → Add :
   - type : **Secret**
   - nom : `ANTHROPIC_API_KEY`
   - valeur : ta clé
   puis Deploy.
5. Copie l'adresse du moteur (`https://c-plie-moteur.xxxx.workers.dev`) et envoie-la à Claude.
   L'adresse n'est pas secrète.

## C. Claude finit le branchement
Claude met l'adresse dans `ENGINE_URL` (`prototype/src/app.js`), reconstruit le site et le met en ligne.

## Protections déjà incluses dans le moteur
- Il n'accepte que les demandes venant de `matiuvu.github.io`.
- 30 analyses par heure et par adresse, au maximum.
- 20 pages au maximum par courrier.
- Rien n'est enregistré.
- La limite de dépenses de l'étape A.3 bloque tout dépassement.
