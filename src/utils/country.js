// Nom affiché : français si disponible, sinon nom commun
export const getDisplayName = (country) =>
  country.translations?.fra?.common ?? country.name.common;

// "Île-de-France" → "ile-de-france" : recherche sans accents ni majuscules
export const normalize = (text) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

export const formatPopulation = (n) => n.toLocaleString("fr-FR");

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
