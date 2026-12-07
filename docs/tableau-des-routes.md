# Routes de WorldExplorer

La configuration se trouve dans [App.jsx](../src/App.jsx). Le [layout](../src/components/Layout.jsx) fournit le menu, le contenu de la route et le pied de page.

| URL | Écran | Composant | Données et actions |
| --- | --- | --- | --- |
| `/` | Accueil | `Accueil` | Compteur et carte issus du carnet, liens vers le catalogue et les visites |
| `/pays` | Explorer | `Explorer` | Catalogue REST Countries, recherche, filtre, modification d’une visite |
| `/pays/:code` | Fiche pays | `FichePays` | Le code à trois lettres `cca3` sélectionne le pays. La page affiche ses données, sa couverture, la météo, la conversion et l’action de visite. |
| `/visites` | Carnet | `PaysVisites` | Codes mémorisés, informations du catalogue, compteur, carte et retrait |
| `*` | Page introuvable | `PageIntrouvable` | Lien « Retour à l’accueil », menu sans onglet actif |

Un code mal formé comme `/pays/AB` affiche « Pays introuvable » sans appel à REST Countries. Un code de trois lettres est recherché auprès de l’API. L’entrée directe et l’actualisation reposent sur la réécriture de [vercel.json](../vercel.json).
