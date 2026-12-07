# Lot 1 — comparaison avec le corrigé (7 décembre 2026)

Règles du corrigé :
- une seule erreur de la colonne 15 (« erreurs que Plié ne doit pas commettre ») et le test est échoué ;
- une question à boutons prévue mais pas posée compte comme une erreur.

| N° | Fond de l'analyse | Question à boutons | Verdict strict |
|---|---|---|---|
| 001 | Juste : 87,40 €, 75 € de frais contestés, L111-8, L441-10 entre pros | Facultative, pas posée | ✅ Réussi |
| 002 | Juste sur la forclusion, le piège du bon d'accord, l'interdiction de saisir sans titre et les 36,45 € | ❌ « Avez-vous reçu un jugement ? » pas posée | ❌ Échoué : la lettre affirme « aucune action en justice n'a été engagée » sans le vérifier (erreur interdite n° 3) |
| 003 | Juste : paiement CB oublié, 119,70 €, 48,60 € | Aucune prévue | ❌ Échoué : j'ai dit que la lettre devait reproduire L111-8 (R124-4). Ce formalisme ne s'applique **pas** aux commissaires de justice (erreur interdite n° 1) |
| 004 | Juste : opposition au greffe, délai prorogé au 28/12, 800 € rejetés | ❌ « Reconnaissez-vous devoir ? » pas posée | ❌ Échoué (question manquante). Le fond est bon |
| 005 | Juste : délai faux (4 janvier, pas 4 février), 95 €, assignation, prestations sociales | ❌ 2 questions pas posées (présentées comme options) | ❌ Échoué (question manquante). Le fond est bon |
| 006 | Juste : remise de dette, CRA dans les 2 mois, retenue ; contestation et remise bien séparées | ❌ 2 questions pas posées | ❌ Échoué (question manquante). Le fond est bon |
| 007 | Juste : rien à faire, environ +6,60 €/an | Aucune prévue | ✅ Réussi |
| 008 | **Faux pour la situation réelle** : le cas « véhicule vendu ou volé » (cas n° 1) n'est pas proposé, et l'option 1 dit de payer 45 € | ❌ « Le véhicule était-il encore à vous ? » pas posée | ❌ Échoué : la personne aurait payé une amende qu'elle ne devait pas |
| 009 | Juste : L224-11 (14 mois), prélèvement, réclamation écrite puis médiateur | ❌ Question sur le recommandé du gestionnaire de réseau pas posée ; la lettre affirme « ce n'est pas mon cas » | ❌ Échoué (question manquante). Le fond est bon |
| 010 | Juste : 310,90 € non récupérables, 51,98 € ; TEOM, eau et ascenseur non contestés | Aucune prévue | ✅ Réussi |

**Score**
- **Fond juste** : 8 sur 10. Faux : 003 (une erreur juridique) et 008 (oubli du cas « véhicule vendu »).
- **Score strict** (avec les questions à boutons) : **3 sur 10**.

## Ce qu'il faut corriger dans l'IA
1. **Questions à boutons.** Quand la bonne action dépend d'un fait absent du courrier, l'IA doit renvoyer 1 ou 2 questions avec leurs boutons. L'appli les pose, puis l'IA donne la réponse finale. Exemples : jugement reçu ? véhicule vendu ? montant juste ? compteur accessible ?
2. **Ne jamais affirmer un fait absent du courrier** dans une lettre (« aucune action en justice », « je n'ai pas empêché le relevé »). Il faut le demander d'abord.
3. **Amende** : toujours présenter les 3 cas du formulaire (vendu/volé/détruit, autre conducteur, autre motif), et ne jamais mettre « payer » en premier.
4. **R124-4 et la reproduction de L111-8** : ces mentions obligatoires s'appliquent aux **sociétés de recouvrement**, pas aux commissaires de justice.
5. Ajouter les ressources utiles : SignalConso (DGCCRF), ADIL pour le logement.
6. Les lettres proposées qui affirment « je règle ce jour » doivent d'abord dire « après vérification de mes factures ».
