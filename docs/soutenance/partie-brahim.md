# Brahim — Catalogue, recherche et filtres

Ouvrir `src/pages/Explorer.jsx`, `src/components/SearchFilters.jsx`, `CountryGrid.jsx`, `CountryCard.jsx`, `src/hooks/useFetch.js` et `src/utils/country.js`.

> J’ai travaillé sur le catalogue. Le hook charge les pays et fournit l’état de chargement, l’erreur et les données. Ensuite, le formulaire envoie sa valeur à la page. On filtre la liste chargée et on affiche une carte pour chaque résultat.

- Rechercher `ALAND` et expliquer ce que retire la normalisation Unicode.
- Combiner recherche et région, puis réinitialiser les deux champs.
- Montrer `cca3` comme clé React et comme identifiant de lien vers la fiche.
- Expliquer le garde-fou qui écarte les pays invalides et le drapeau de secours quand la photo échoue.

**Pourquoi contrôler le formulaire ?** L’état React correspond à ce que l’utilisateur voit. Une réinitialisation met à jour à la fois les champs et les résultats.

**Pourquoi utiliser `AbortController` ?** Le hook annule une requête qui n’est plus utile si la page disparaît ou si l’URL change.
