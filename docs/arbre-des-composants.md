# Arbre des composants

```mermaid
flowchart TD
  main["main.jsx · BrowserRouter"] --> App
  App --> Layout
  Layout --> Menu
  Layout --> Footer
  Layout --> Outlet
  Outlet --> Accueil
  Outlet --> Explorer
  Outlet --> FichePays
  Outlet --> PaysVisites
  Outlet --> PageIntrouvable
  Accueil --> CarteMonde
  Accueil --> NombreVisites
  Explorer --> SearchFilters
  Explorer --> CountryGrid --> CountryCard
  CountryCard --> ImagePays
  CountryCard --> BoutonVisite
  FichePays --> CouverturePays
  FichePays --> MeteoCapitale
  FichePays --> Convertisseur
  FichePays --> BoutonVisite
  PaysVisites --> NombreVisites
  PaysVisites --> CarteMonde
  PaysVisites --> GrilleCarnet --> ImagePays
```

`App` conserve le carnet via `useVisites`. Les pages reçoivent les codes et l’action de mise à jour par leurs props. `Layout` rend la route active dans `Outlet`.
