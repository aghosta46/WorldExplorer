# Amine — Architecture et intégration

Ouvrir `src/main.jsx`, `src/App.jsx`, `src/components/Layout.jsx`, `Menu.jsx`, `CarteMonde.jsx` et `src/pages/Accueil.jsx`.

> J’ai mis en place la navigation et la structure commune. On garde le même menu pendant que React Router change le contenu principal. Dans le composant App, on a placé le carnet au-dessus des routes, car l’accueil, le catalogue et les fiches doivent voir le même état. J’ai aussi intégré les branches et préparé les premières maquettes.

- Montrer un `NavLink` actif, puis la correspondance entre l’URL et une route dans `App`.
- Montrer que `Outlet` permet au layout d’afficher la page choisie et que la route joker traite les liens inconnus.
- Expliquer que `CarteMonde` reçoit des codes et applique une classe aux pays visités.
- Revenir sur le rôle de `vercel.json` pour ouvrir un lien profond après actualisation.

**Pourquoi mettre le carnet dans `App` ?** Les pages sont au même niveau dans la navigation. Leur ancêtre commun peut transmettre la même liste et la même action à toutes les routes.

**Que fait l’initialisation du thème ?** `index.html` lit la préférence avant que React n’affiche l’interface. Le bouton du menu change l’attribut du document et enregistre la valeur.
