# Rapport de vérification

Vérifications du 7 décembre 2026 avec Node.js, npm, Vite et Chrome piloté par Playwright. Les appels métier réels ont été testés sur le build de production local servi par `vite preview`. Les réponses simulées concernent les scénarios explicitement décrits ci-dessous.

## Vérification technique et fonctionnelle

| Vérification | Résultat observé |
| --- | --- |
| `npm ci`, `npm run lint`, `npm run build`, `git diff --check` | Réussis. Le verrou de Vite sous Windows a disparu après arrêt du serveur d’aperçu utilisé lors d’une vérification précédente. |
| Accueil et navigation clavier | Carte, compteur, liens et raccourci « Aller au contenu » vérifiés. Après ajout du Japon, son état est visible sur la carte de l’accueil. |
| Catalogue REST Countries | 250 cartes. Recherche mixant casse et accents, filtrage Europe, combinaison sans résultat, réinitialisation et ouverture d’une fiche. |
| Fiches réelles | Japon, France, Algérie, Suisse et Norvège. Contrôle des champs pays, des frontières des États-Unis, de la météo de Tokyo, d’Alger, de Berne et d’Oslo, du taux daté, du recalcul et de la parité EUR/EUR sans requête. |
| Données manquantes | Antarctique sans météo ni devise. Une réponse partielle conserve l’affichage du catalogue et indique la population manquante. |
| Pannes simulées | REST Countries HTTP 503, catalogue JSON invalide, réponse météo incomplète, Frankfurter inaccessible, couverture cassée, photo d’Explorer cassée et carnet HTTP 503 suivi d’un réessai réussi. |
| Carnet | Ajout, retrait, affichage vide et rempli, compteur et carte. Dédoublonnage d’une sauvegarde contenant des codes répétés ou mal formés. Persistance locale après rechargement. |
| Routes | Accès direct et actualisation des fiches et de la 404, historique arrière/avant, code mal formé `AB` et code absent `ZZZ`. |
| Thèmes et largeur | 320, 375, 768, 1024, 1440 et 1920 px, cinq écrans dans les deux thèmes, soit 60 contrôles de largeur. Aucun débordement constaté. Le choix du thème persiste après rechargement. |
| Accessibilité | Axe WCAG A et AA sur cinq écrans à 320 et 1440 px, en clair et sombre, soit 20 contrôles. Aucune violation signalée après correction du libellé de retrait. |
| Lighthouse mobile, accueil | Performance 99, accessibilité 100, bonnes pratiques 100, SEO 100. LCP de 2,3 s sur le build local mesuré. Les résultats peuvent varier selon le réseau et l’appareil. |

Pour 12,50 EUR, l’Algérie affichait 1 877,25 DZD, la Suisse 11,53 CHF et la Norvège 134,19 NOK, avec les taux du 7 décembre 2026. Le changement de montant a conservé une seule requête Frankfurter par devise.

## Photographies

| Contrôle | Total |
| --- | ---: |
| Pays et territoires du catalogue | 250 |
| Photos finales décodées | 250 |
| WebP locaux et photos distantes | 6 + 244 |
| Photos distantes avec une taille réduite distincte | 241 |
| Fichiers Commons avec source, auteur et licence renseignés | 250 |
| Photos remplacées | 2 |
| Photos restant à décoder ou références manquantes | 0 |

Les 244 références du site public ont toutes été décodées et rapprochées des métadonnées Commons. Une planche par groupe de codes a servi à la revue visuelle. Les miniatures finales ont été testées avec Pillow. Les Pays-Bas utilisent une photo de moulin sans le signalement de droits à l’image trouvé sur l’ancienne source. Sainte-Hélène utilise une photographie de Jamestown à la place du document graphique. Les remplacements et le repli vers le drapeau ont été vérifiés dans Chrome. [Pays-Bas](https://commons.wikimedia.org/wiki/File:Kinderdijk_Active_Windmill.jpg) · [Sainte-Hélène](https://commons.wikimedia.org/wiki/File:St-Helena-Jamestown-from-above.jpg)

Les lieux évidents et les remplacements ont été contrôlés visuellement. La revue n’établit pas de géolocalisation indépendante pour tous les clichés. Les six originaux WebP conservent leurs crédits existants.

## Anomalies corrigées

- Une entrée sans drapeau faisait tomber l’écran Explorer. Les entrées invalides sont filtrées et les données de carte sont facultatives.
- Un code pays mal formé produisait le même message qu’une panne réseau. La fiche distingue désormais les deux états.
- La carte de l’accueil ne recevait pas les codes de visite. Elle utilise désormais le même état que le compteur et le carnet.
- Le libellé accessible de retrait omettait la formulation visible « Retirer du carnet ». Il reprend ce texte et précise le pays.
- Le build regroupait toutes les pages et les crédits photo dans un seul gros fichier. Les écrans sont chargés à la demande. Le bandeau d’accueil utilise une image mobile dédiée et `robots.txt` est servi comme fichier statique.

## Sources et limites

Le patch graphique demandé était absent du dépôt et des fichiers disponibles. La boussole, la direction noir et blanc, la préférence de thème et les 244 références de photos ont été réintégrées à partir de la version publique compilée. La source locale reste lisible et le commit `63737d5` est conservé dans l’historique.

L’URL REST Countries du sujet pour une fiche redirige vers une réponse enveloppée dans `success`, `data` et `errors`. Le projet conserve son miroir v3.1 déjà intégré et vérifié. La validation officielle du sujet et de la fiche de lancement reste à confirmer auprès de l’enseignant.
