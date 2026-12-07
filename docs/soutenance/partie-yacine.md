# Yassine — Fiche pays et visites

Ouvrir `src/pages/FichePays.jsx`, `src/components/BoutonVisite.jsx`, `src/hooks/useVisites.js`, `src/pages/PaysVisites.jsx` et `src/hooks/usePaysDuCarnet.js`.

> Ma partie concernait la fiche et les visites. La fiche lit le code du pays dans l’adresse. Pour mémoriser une visite, on conserve le code du pays dans le navigateur. Quand on reclique, le code est retiré. On peut recharger la page et retrouver ses visites.

- Ajouter le Japon et montrer le bouton, la carte, le compteur et la persistance.
- Expliquer que `setCodesVisites` s’appuie sur la valeur précédente et que le stockage peut être illisible ou bloqué.
- Montrer un cas sans capitale. La fiche s’affiche et la météo passe en état indisponible.
- Savoir expliquer les ajouts assistés. La météo utilise les coordonnées de la capitale et Frankfurter fournit le taux, que React multiplie localement par le montant.

**Pourquoi stocker les codes ?** Le code est court et stable. Le nom, le drapeau et les autres données viennent du catalogue au moment de remplir le carnet.

**Comment éviter les doublons ?** Le hook ajoute le code seulement s’il est absent. Au chargement, il élimine les doublons et rejette les valeurs mal formées.
