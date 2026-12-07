# Architecture de WorldExplorer

| Dossier | Responsabilité | Exemple |
| --- | --- | --- |
| `src/pages` | Assemble les écrans associés aux routes | `Explorer.jsx` |
| `src/components` | Présente et réutilise des éléments d’interface | `CarteMonde.jsx`, `ImagePays.jsx` |
| `src/hooks` | Charge les données et gère le carnet | `useFetch.js`, `useVisites.js`, `usePaysDuCarnet.js` |
| `src/api` | Décrit les appels externes et conserve les taux | `countries.js`, `tauxChange.js` |
| `src/data` et `src/assets` | Rassemble les formes, crédits, photos et logo | `carte-monde.json`, `photosCommons.json` |
| `src/utils` | Centralise les règles communes de lecture des pays | `country.js` |

## Parcours des données

```mermaid
flowchart LR
  Catalogue["Catalogue et fiche"] --> Fetch["useFetch"]
  Fetch --> REST["REST Countries"]
  Meteo["Carte météo"] --> Fetch
  Fetch --> Open["Open-Meteo"]
  Conversion["Convertisseur"] --> Taux["Cache par devise"]
  Taux --> Frankfurter
  App["App"] --> Visites["useVisites"]
  Visites <--> Stockage["localStorage"]
  App --> Pages["Accueil, Explorer, fiche et carnet"]
```

Le catalogue reçoit la liste de REST Countries. La recherche et le filtrage s’effectuent dans React à partir de cette liste. La fiche utilise le paramètre de route pour récupérer un seul pays. La météo peut se charger dès que la capitale a des coordonnées et le convertisseur lance seulement la requête de la devise sélectionnée.

Le carnet mémorise uniquement les codes des visites. Les noms et drapeaux sont rechargés séparément. `useVisites` valide les codes sauvegardés et élimine les doublons. Le thème est initialisé avant le premier affichage dans `index.html`. Le menu le change et mémorise le choix.
