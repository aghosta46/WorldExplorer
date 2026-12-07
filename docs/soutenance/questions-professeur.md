# Questions possibles

| Question | Réponse à expliquer au tableau ou dans le code |
| --- | --- |
| Que change React Router dans le navigateur ? | Il choisit le composant lié à l’URL. Un `Link` change cette URL sans recharger tout le document. |
| Comment la fiche connaît-elle le pays à ouvrir ? | `useParams` donne `:code`. La fiche contrôle le format puis utilise `/alpha/{code}`. |
| Où vit l’état partagé ? | Dans le hook `useVisites`, appelé par `App`. Les pages reçoivent les informations dont elles ont besoin par leurs props. |
| Quand utiliser un effet ? | Pour synchroniser React avec une ressource externe, comme une API ou le stockage. Le calcul du montant se fait pendant le rendu. |
| Pourquoi stocker uniquement le code pays ? | Le code identifie la visite. Les autres informations sont récupérées lorsque le carnet est consulté. |
| Pourquoi une date apparaît avec le taux ? | Frankfurter renvoie un taux de référence daté. La date affichée correspond à la réponse utilisée pour le calcul. |
| Que se passe-t-il si la météo tombe ? | La carte signale le problème. La fiche, la visite et le convertisseur restent utilisables. |
| Comment retrouve-t-on les crédits ? | Le code pays mène à une entrée contenant la source Wikimedia, l’auteur et la licence. La fiche affiche les liens. |
| Quel est le rôle du lazy loading ? | Les images du catalogue sont chargées à l’approche du défilement. Les variantes plus petites réduisent le transfert des petites cartes. |
| Comment avez-vous travaillé à plusieurs ? | Les branches individuelles sont visibles dans l’historique. La branche d’intégration regroupe les contributions, puis les vérifications couvrent les parcours complets. |
