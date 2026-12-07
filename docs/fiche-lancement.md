# WorldExplorer — Fiche de lancement

**Équipe** — Amine ABOUTITE, Brahim NAIT MOHAND et Yassine NASR

**Validation** — En attente de confirmation de l’enseignant.

## Tableau des routes

| Route | Page | Composant | Fonctionnalités |
| --- | --- | --- | --- |
| `/` | Accueil | `Accueil` | Présenter le projet et afficher le compteur du carnet. |
| `/pays` | Explorer | `Explorer` | Charger le catalogue, rechercher, filtrer et marquer un pays comme visité. |
| `/pays/:code` | Fiche pays | `FichePays` | Afficher les données du pays et basculer son statut dans le carnet. |
| `/visites` | Mes pays visités | `PaysVisites` | Afficher le compteur, la carte et les pays visités. Permettre le retrait. |
| `*` | Page introuvable | `PageIntrouvable` | Afficher la 404 et proposer un retour à l’accueil. |

Le paramètre `:code` correspond au code à trois lettres `cca3`. Par exemple, `/pays/JPN` ouvre la fiche du Japon.

## Arbre des composants

```text
main.jsx
└── BrowserRouter
    └── App / Routes
        └── Layout
            ├── Menu / NavLink
            ├── Outlet
            │   ├── Accueil
            │   │   ├── CarteMonde
            │   │   └── NombreVisites
            │   ├── Explorer
            │   │   ├── SearchFilters
            │   │   └── CountryGrid → CountryCard → BoutonVisite
            │   ├── FichePays
            │   │   ├── CouverturePays
            │   │   ├── BoutonVisite
            │   │   ├── MeteoCapitale
            │   │   └── Convertisseur
            │   ├── PaysVisites
            │   │   ├── NombreVisites
            │   │   ├── CarteMonde
            │   │   └── GrilleCarnet
            │   └── PageIntrouvable
            └── Footer
```

`App` utilise `useVisites` pour partager le carnet entre les routes et le conserver dans `localStorage`. `Explorer` et `FichePays` chargent leurs données avec `useFetch`. `PaysVisites` charge les informations du carnet avec `usePaysDuCarnet`. Sur la 404, le même layout s’affiche sans lien de navigation actif.

Les [maquettes ordinateur et mobile](maquettes/) couvrent les cinq écrans et les deux états du carnet.

Voir les versions détaillées du [tableau des routes](tableau-des-routes.md), de l’[arbre des composants](arbre-des-composants.md) et de la [conformité au sujet](conformite-sujet.md).
