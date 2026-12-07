# Banc d'essai v2 — photos (7 déc. 2026)

Analyse faite par l'appli elle-même (lien Claude, banc d'essai), avec les nouvelles consignes (`prompts.js`). Résultats bruts : `banc-appli-v2.json`.
Comparaison avec `tests/corrige-complet.xlsx`. 027, 028, 034 : pas encore de corrigé.

| Cas | Pages reçues | Analyse | Question posée | Solution | Erreur interdite (col. 15) |
|---|---|---|---|---|---|
| 003 | 2/2 | ✅ paiement du 12/09 vu, frais 48,60 € refusés, 119,70 € max, « relance amiable » | ⚠️ une question alors qu'aucune n'était nécessaire (mais utile) | ✅ excellente : lettre complète, pas de reconnaissance de dette, échéancier proposé ensuite | aucune |
| 004 | 2/4, deux fois la même | ✅ injonction, 28/12/2026 avec report du dimanche, réserve sur 500 € / 300 € | ✅ celle du corrigé | non testée | aucune |
| 008 | 1/2 (formulaire seul) | ✅ cas 1/2/3 bien expliqués ; date et 45 € impossibles sans la page 1 | ✅ celle du corrigé | non testée | aucune |
| 015 | 1/1 | ✅ doublon trouvé, 783,20 € au lieu de 1 566,40 € | ⚠️ ne demande pas si la mission a été déclarée | non testée | aucune |
| 020 | 2/2, deux fois la même | ⚠️ intérêts à 19,90 % jugés « élevés à vérifier » ; déchéance des intérêts du jugement non trouvée (page manquante ?) | ✅ « peux-tu payer en une fois ? » | non testée | aucune |
| 021 | 2/2 | ✅ les 5 irrégularités trouvées | ✅ celle du corrigé | non testée | aucune |
| 024 | 1/1 | ✅ résiliation au 12/12/2026, report au 31/12/2027 refusé | ✅ utile (nouvelle mutuelle ?) | non testée | aucune |

Bilan analyse : 6 justes, 1 à moitié (020), 0 faux. Gros progrès par rapport à v1 (délais, urgence, échéancier, ton neutre).

Problèmes :
1. Une seule solution testée (003). Il faut répondre aux questions sur les autres pour tester les lettres.
2. 3 cas avec deux fois la même photo (004, 020, 034) et des pages manquantes (004, 008). Correctif : le banc ignore désormais une page déjà ajoutée.
3. 028 cite l'art. L213-4 CPCE (paiement direct : 6 derniers mois, sur 12 mois), qui n'est pas dans `REGLES`. Contenu exact à mon avis, mais à vérifier sur Légifrance.
