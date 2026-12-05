# WorldExplorer

WorldExplorer est une application React réalisée à l’ECE Paris. Elle permet de rechercher des pays, de filtrer par région, de consulter une fiche et de garder un carnet des pays visités. Le carnet est enregistré dans le navigateur et reste disponible après rechargement.

## Équipe

- **Amine ABOUTITE** — navigation, accueil, 404, carnet et intégration.
- **Brahim NAIT MOHAND** — explorateur, recherche, filtre, cartes, grille et hook `useFetch`.
- **Yassine NASR** — fiche de pays, système de visites et sauvegarde du carnet.

## Lancer le projet

Prérequis de développement — Node.js 24 et npm.

```bash
npm ci
npm run dev
```

Ouvrir l’adresse affichée dans le terminal. Pour vérifier le lint et générer le build de production, lancer `npm run lint` et `npm run build`.

## Données

Le catalogue, les fiches et le carnet utilisent le [miroir REST Countries v3.1](https://restcountries.conventus.de/v3.1). Le code `cca3` relie les pays aux fiches, au carnet et à la carte. Les formes de la carte proviennent de [Natural Earth](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_map_units.geojson). La photo du bandeau a été générée pour le projet.

## Version en ligne

Le lien public sera ajouté après le déploiement. La configuration Vercel redirige les liens directs, comme `/pays/JPN`, vers l’application.

[Fiche de lancement](docs/fiche-lancement.md) · [Maquettes](docs/maquettes/)
