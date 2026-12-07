// Nom affiché : français si disponible, sinon nom commun
export const getDisplayName = (country) =>
  country.translations?.fra?.common || country.name.common;

export const isCountry = (country) =>
  typeof country?.cca3 === "string" && /^[A-Z]{3}$/.test(country.cca3) &&
  typeof country.name?.common === "string" && country.name.common.length > 0;

// "Île-de-France" → "ile-de-france" : recherche sans accents ni majuscules
export const normalize = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const formatPopulation = (n) => Number.isFinite(n) ? n.toLocaleString("fr-FR") : null;

export const REGIONS = [
  { value: "Africa", label: "Afrique" },
  { value: "Americas", label: "Amériques" },
  { value: "Asia", label: "Asie" },
  { value: "Europe", label: "Europe" },
  { value: "Oceania", label: "Océanie" },
  { value: "Antarctic", label: "Antarctique" },
];

export const regionLabel = (value) =>
  REGIONS.find((r) => r.value === value)?.label ?? value;
