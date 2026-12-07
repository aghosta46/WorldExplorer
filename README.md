# WorldExplorer

WorldExplorer est une application React réalisée à l’ECE Paris. Elle permet de rechercher des pays, de filtrer par région, de consulter une fiche et de garder un carnet des pays visités. Le carnet est enregistré dans le navigateur et reste disponible après rechargement.

Le projet utilise React, React Router, Vite, JavaScript et CSS. Le catalogue et le carnet affichent les photos en couleur dans une interface noir et blanc. Le thème clair ou sombre suit le système au premier chargement et peut être réglé depuis le menu.

## Équipe

- **Amine ABOUTITE** — navigation, accueil, 404, carnet et intégration.
- **Brahim NAIT MOHAND** — explorateur, recherche, filtre, cartes, grille et hook `useFetch`.
- **Yassine NASR** — fiche de pays, système de visites et sauvegarde du carnet.

La [répartition du travail](docs/repartition-du-travail.md) donne les commits de référence et précise le rôle de l’assistance IA.

## Lancer le projet

Prérequis de développement — Node.js 24 et npm.

```bash
npm ci
npm run dev
```

Ouvrir l’adresse affichée dans le terminal. Pour vérifier le lint et générer le build de production, lancer `npm run lint` et `npm run build`.

## Routes

| Route | Écran |
| --- | --- |
| `/` | Accueil, carte du monde et compteur |
| `/pays` | Catalogue, recherche et filtre par région |
| `/pays/:code` | Fiche avec données, météo, conversion et action de visite |
| `/visites` | Carnet avec carte, compteur et retrait des visites |
| Toute autre URL | Page introuvable avec retour à l’accueil |

Voir le [tableau des routes](docs/tableau-des-routes.md) et l’[arbre des composants](docs/arbre-des-composants.md).

## Organisation

- `src/pages` contient les écrans et `src/components` les éléments réutilisables.
- `src/hooks` gère les requêtes et l’état du carnet. `src/api` expose les URL et le chargement des taux.
- `src/data` contient les formes de la carte et les crédits photo. `src/assets` contient le logo, le bandeau et les six couvertures locales.

Le navigateur conserve les codes pays dans `localStorage.codesVisites` et la préférence de thème dans `localStorage["worldexplorer.theme"]`. L’état React partagé dans `App` met à jour le compteur et la carte dès qu’une visite est cochée. Voir l’[architecture](docs/architecture.md).

## Données

Le catalogue, les fiches et le carnet utilisent le [miroir REST Countries v3.1](https://restcountries.conventus.de/v3.1). Le code `cca3` relie les pays aux fiches, au carnet et à la carte. Les formes de la carte proviennent de [Natural Earth](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_map_units.geojson). La photo du bandeau d’accueil a été générée pour le projet.

### Services sur les fiches pays

- [Open-Meteo](https://open-meteo.com/en/docs) fournit les conditions actuelles sur `/v1/forecast` avec les coordonnées `capitalInfo.latlng` de REST Countries, `current=temperature_2m,weather_code` et `timezone=auto`. La carte indique que la météo est indisponible quand la capitale, ses coordonnées ou la réponse manquent.
- [Frankfurter v2](https://frankfurter.dev/#rate) fournit un taux de référence daté sur `/v2/rate/EUR/{CODE}`. Les devises viennent de REST Countries. Le navigateur conserve chaque taux chargé en mémoire jusqu’au rechargement et recalcule la conversion à chaque saisie. EUR vers EUR utilise la parité locale. Une devise non couverte ou une panne affiche un message dans le convertisseur.

Les appels partent du navigateur uniquement sur les fiches concernées. Ces deux services publics sont utilisés sans clé API et leurs états sont indépendants.

### Couvertures des fiches

Les 250 crédits se consultent sur les fiches pays. Les 244 références distantes figurent dans [le registre Commons](src/data/photosCommons.json). Les métadonnées et miniatures ont été vérifiées avec [l’API MediaWiki de Wikimedia Commons](https://www.mediawiki.org/wiki/API:Imageinfo) (`prop=imageinfo`, `iiprop=url|size|extmetadata`). Le catalogue et le carnet activent le chargement différé et utilisent les miniatures disponibles. Le drapeau sert de repli. Les [six couvertures WebP](src/assets/couvertures) sont stockées dans le dépôt. La fiche indique l’auteur, le fichier original et la licence. Les versions WebP sous CC BY-SA conservent la licence de la photo d’origine.

| Pays | Lieu et fichier original | Auteur | Licence |
| --- | --- | --- | --- |
| Japon | [Mont Fuji et pagode Chūreitō, Fujiyoshida](https://commons.wikimedia.org/wiki/File:Chureito_Pagoda_and_Mount_Fuji_2023-03-07.jpg) | Stjepko Krehula | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Algérie | [La baie d’Alger depuis la Casbah](https://commons.wikimedia.org/wiki/File:Algiers_view_from_Casbah.jpg) | MohAdm | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| France | [Tour Eiffel depuis la Seine, Paris](https://commons.wikimedia.org/wiki/File:Eiffel_Tower_from_Seine_river.jpg) | Udit Kapoor | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Italie | [Le Colisée, Rome](https://commons.wikimedia.org/wiki/File:Rome_Colosseum_exterior_panorama.jpg) | Nicholas Hartmann | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Suisse | [Le Cervin depuis le Riffelsee, près de Zermatt](https://commons.wikimedia.org/wiki/File:Matterhorn_Riffelsee.jpg) | Docter73 | [Domaine public](https://commons.wikimedia.org/wiki/File:Matterhorn_Riffelsee.jpg#Licensing) |
| Norvège | [Le fjord de Geiranger depuis Flydalsjuvet](https://commons.wikimedia.org/wiki/File:Geiranger_2011-07-12_03.jpg) | Guillaume Baviere | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |

## Version en ligne

[Dépôt GitHub](https://github.com/aghosta46/WorldExplorer) · [Ouvrir WorldExplorer](https://worldexplorer-pi.vercel.app/) · [Voir la fiche du Japon](https://worldexplorer-pi.vercel.app/pays/JPN)

La réécriture de `vercel.json` permet à React Router de traiter les liens directs et les actualisations.

[Fiche de lancement](docs/fiche-lancement.md) · [Conformité au sujet](docs/conformite-sujet.md) · [Résultats des tests](docs/rapport-tests.md) · [Maquettes initiales](docs/maquettes/) · [Captures du build](docs/captures-finales.md) · [Soutenance](docs/soutenance/presentation-projet.md)
