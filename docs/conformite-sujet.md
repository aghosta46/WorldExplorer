# Conformité au sujet ReactJS

Référence pédagogique de M. Taalbi Rabah, pages 1 à 3. Le document donne les sept exigences, les livrables et le déroulé de la soutenance. Le dossier lié contenait le PDF et le tableau des groupes au moment de la vérification. La fiche de lancement du groupe indique toujours que la validation de l’enseignant est en attente. [Projet final — Lancement](https://drive.google.com/file/d/1sA3Q2Y41SZVbhe6y9C-B3Mp57FRyLZM4/view)

| Exigence | État | Fichier concerné | Preuve | Correction ou contrôle restant |
| --- | --- | --- | --- | --- |
| Au moins quatre pages, layout commun, menu NavLink et 404 | Conforme dans le code | `src/App.jsx`, `Layout.jsx`, `Menu.jsx` | Quatre écrans applicatifs et route joker avec layout commun | Voir le rapport navigateur |
| Fiche détail avec paramètre d’URL | Conforme dans le code | `src/pages/FichePays.jsx` | `useParams` lit `:code`. Le code `JPN` ouvre le Japon. | Aucun |
| API avec `useFetch`, chargement et erreurs | Conforme pour le fonctionnement, URL à confirmer | `src/hooks/useFetch.js`, `src/api/countries.js` | Explorer et la fiche lisent REST Countries v3.1 via un miroir compatible. Les états de la requête sont rendus. | Confirmer l’usage du miroir auprès de l’enseignant si l’URL exacte du sujet est imposée |
| Formulaire contrôlé | Conforme dans le code | `src/pages/Explorer.jsx`, `SearchFilters.jsx` | Les champs reçoivent leur valeur React et signalent chaque changement | Aucun |
| État partagé conservé après rechargement | Conforme dans le code | `src/App.jsx`, `src/hooks/useVisites.js` | Codes partagés entre les routes et réhydratés depuis `localStorage` | Aucun |
| Composants réutilisables | Conforme dans le code | `src/components` | `BoutonVisite`, `NombreVisites`, `ImagePays` et `CarteMonde` ont plusieurs usages | Aucun |
| Version en ligne Vercel ou Netlify | Adresse publique existante | `vercel.json`, `README.md` | Vercel répond à l’adresse documentée | Voir le rapport pour le commit réellement publié |
| Groupe de deux ou trois, commits individuels et dépôt public | Vérifié dans l’historique | `docs/repartition-du-travail.md` | Commits Amine `430479f`, Brahim `33bd54c`, Yassine `437a785`. [GitHub](https://github.com/aghosta46/WorldExplorer) | Validation officielle du groupe à confirmer |
| Maquette de chaque écran dans le dépôt | Livré | `docs/maquettes` | Cinq écrans, deux états du carnet | Aucun |
| Fiche de lancement, routes et arbre de composants | Livré, validation en attente | `docs/fiche-lancement.md` | Routes et arbre mis à jour dans la fiche et ses documents liés | Faire confirmer la validation par l’enseignant |
| Dépôt actualisé, README et lien de production | README complété, synchronisation suivie dans le rapport | `README.md` | Sujet, noms, API, installation et liens | Vérifier le commit final sur GitHub et Vercel |
| Soutenance de 10 min, puis 5 min de questions | Supports préparés | `docs/soutenance` | Déroulé, exemples de discours, questions et notions | Répétition collective. La soutenance reste à présenter par le groupe. |
