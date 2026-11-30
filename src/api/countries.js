// Adresses de l'API REST Countries (v3.1) — partagées par toute l'équipe.
// L'API impose le paramètre "fields" (10 champs maximum) sur /all.
const BASE_URL = "https://restcountries.com/v3.1";

// Les champs dont les cartes ont besoin
export const CARD_FIELDS = "name,cca3,flags,region,capital,population,translations";

// Tous les pays (pour la page Explorer)
export const ALL_COUNTRIES_URL = `${BASE_URL}/all?fields=${CARD_FIELDS}`;

// Plusieurs pays d'un coup, à partir de leurs codes (pour Mes pays visités)
// Exemple : countriesByCodesUrl(["FRA", "ESP"])
export const countriesByCodesUrl = (codes) =>
  codes.length ? `${BASE_URL}/alpha?codes=${codes.join(",")}&fields=${CARD_FIELDS}` : null;
