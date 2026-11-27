# WorldExplorer

Projet React de l’ECE Paris pour explorer les pays, ouvrir leurs fiches et tenir un carnet de voyage.

## Équipe

- **Amine ABOUTITE** — navigation, accueil, 404, carnet et intégration.
- **Brahim** — explorateur, recherche, filtre, cartes, grille et hook `useFetch`.
- **Yacine** — fiche pays, système de visites et sauvegarde du carnet.

## Lancer le projet

Prérequis : Node.js 24 et npm.

```bash
npm ci
npm run dev
```

Ouvrir l’adresse indiquée dans le terminal.

## Vérifier le projet

```bash
npm run lint
npm run build
```

## Données

Le carnet charge les pays depuis le miroir [REST Countries v3.1](https://restcountries.conventus.de/v3.1) quand il contient au moins un code. Le code `cca3` relie les fiches, les cartes de pays et les zones de la carte du monde. L’adresse du miroir a été testée. Son usage reste à faire valider par l’enseignant.

Les formes de la carte proviennent des [données Natural Earth à l’échelle 1:50 millions](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_map_units.geojson). La photo du bandeau a été générée pour le projet.

## Intégration et déploiement

Les écrans Explorer et Fiche pays servent encore à tester la navigation. Le carnet est vide par défaut jusqu’au raccordement de l’état partagé de Yacine. Les pages reçoivent déjà les codes et l’action de retrait via `App`. La grille et le compteur pourront être fournis par les composants du groupe à ce même point.

`vercel.json` renvoie les routes de l’application à `index.html` pour que les liens directs, comme `/pays/JPN`, soient traités par React Router. Après le déploiement, ouvrir cette URL et la recharger pour vérifier la configuration.

[Fiche de lancement](docs/fiche-lancement.md) · [Maquettes](docs/maquettes/)
