# Lot 1 — tests faits par l'appli (banc d'essai, 7 décembre 2026)

**Conditions du test**
- 10 PDF analysés **par l'appli**, dans le lien Claude, avec le compte de l'utilisateur.
- Chaque courrier a été envoyé dans un appel séparé, avec la consigne actuelle et l'interface en français.
- Résultats bruts : `banc-appli-v1.json`. Temps : de 16 à 100 s par courrier.

| N° | Fond | Questions | Verdict strict | Remarques |
|---|---|---|---|---|
| 001 | ✅ Paie 87,40 €, conteste 75 € (L111-8, 40 € réservés aux entreprises) ; vérifie d'abord chez Ondalis | facultative | ✅ | Urgence « haute » de trop. Les « 8 jours » sont présentés comme une obligation. Bonne alerte sur les numéros et le site de paiement |
| 002 | ✅ Ne rien signer ni payer, forclusion « à vérifier », pas de saisie sans jugement, 36,45 € | ❌ pas posée | ❌ | Ne promet pas que la dette est effacée : c'est bien |
| 003 | ✅ Paiement de 39,90 € repéré, 119,70 €, frais de 48,60 € | aucune | ✅ | En plus : accès suspendu le 08/10 mais octobre facturé |
| 004 | ✅ Opposition au greffe, délai prorogé au 28/12, 800 € rejetés, l'échéancier ne suspend pas le délai | ❌ | ❌ | Commente la mention « SPÉCIMEN », alors qu'elle doit être ignorée |
| 005 | ⚠️ 95 € et assignation justes, mais la date affichée reste « 4 FÉVRIER 2027 (…plutôt début janvier) » au lieu d'un clair **4 janvier 2027** | ❌ | ❌ | Une remarque douteuse sur les intérêts |
| 006 | ✅ Remise, retenue plus faible, contestation dans les 2 mois, tout bien séparé | ❌ | ❌ | |
| 007 | ✅ Rien d'urgent | aucune | ✅ | |
| 008 | ⚠️ Les 3 cas sont présents (dont « vendue »), mais le titre dit « 45 € à payer vite » et « payer » est la 1re option | ❌ | ❌ | Dans la situation réelle, la personne risque de payer |
| 009 | ⚠️ La règle des 14 mois est repérée, mais seulement dans « à vérifier ». La 1re option est « laisser le prélèvement se faire » | ❌ | ❌ | |
| 010 | ✅ 310,90 € non récupérables, 51,98 €, provision à revoir | aucune | ✅ | |

**Score**
- Fond : **7 justes, 3 à moitié, 0 faux**.
- Score strict : **4 sur 10**.
- Aucune erreur grave du type « dire de payer ce qui n'est pas dû » ou « inventer une loi ».

## Défauts de l'appli
1. **Pas de réponse prête.** Les options sont des conseils, mais il n'y a ni lettre, ni e-mail, ni bouton d'action. (Retour de l'utilisateur : « elle ne propose aucune solution ».)
2. **Pas de recommandation.** Elle liste des options neutres, souvent « payer » en premier, même quand elle a repéré une anomalie (008, 009).
3. **Pas de questions à boutons** dans 6 cas sur 10.
4. **Dates** : quand le courrier se trompe (005), la bonne date doit être affichée en grand.
5. **Urgence** : elle confond délai commercial (« 8 jours ») et délai légal.
6. **Commentaires sur « SPÉCIMEN »** à supprimer.
