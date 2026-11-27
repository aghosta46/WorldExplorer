# WorldExplorer — Fiche de lancement

**Équipe** — Amine, Brahim et Yacine

**Validation** — À faire valider par l’enseignant

## Tableau des routes

| Route | Page | Composant React | Rôle de la page |
| --- | --- | --- | --- |
| `/` | Accueil | `Accueil` | Présenter WorldExplorer et donner accès à l’exploration et au carnet. |
| `/pays` | Explorer | `ListePays` | Rechercher un pays par son nom, filtrer par région et ouvrir sa fiche. |
| `/pays/:code` | Fiche pays | `FichePays` | Afficher les informations du pays et permettre de l’ajouter au carnet ou de l’en retirer. |
| `/visites` | Mes pays visités | `PaysVisites` | Afficher le compteur et les pays enregistrés dans le carnet. |
| `*` | Page introuvable | `PageIntrouvable` | Afficher la page 404 et proposer un retour à l’accueil. |

Dans `/pays/:code`, `:code` correspond au code à trois lettres `cca3` du pays. Par exemple, `/pays/JPN` ouvre la fiche du Japon.

## Arbre des composants

```text
main.jsx
└── BrowserRouter
    └── VisitesProvider
        └── App.jsx / Routes
            └── Layout.jsx
                ├── Menu / NavLink
                ├── Outlet
                │   ├── Accueil          (/)
                │   ├── ListePays        (/pays)
                │   ├── FichePays        (/pays/:code)
                │   ├── PaysVisites      (/visites)
                │   └── PageIntrouvable  (*)
                └── Footer
```

Le `Layout` affiche le menu et le pied de page sur chaque écran. `Outlet` affiche la page qui correspond à l’URL. `VisitesProvider` partage le carnet entre les pages. Dans le menu, « Accueil » est actif uniquement sur `/`. « Explorer » reste actif sur une fiche pays. Sur la 404, aucun lien du menu n’est actif.

Les [maquettes ordinateur et mobile](maquettes/) montrent les cinq écrans et les deux états du carnet.

*Source de l’architecture prévue — Dossier de conception WorldExplorer, page 8.*
