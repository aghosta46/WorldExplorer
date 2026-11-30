import CountryCard from "./CountryCard";
import "./CountryGrid.css";

/**
 * Grille de cartes — réutilisée par Explorer ET par Mes pays visités.
 * Props :
 *  - countries    : tableau de pays
 *  - renderAction : (optionnel) fonction (country) => élément affiché sous la carte
 *  - emptyMessage : texte si le tableau est vide
 */
export default function CountryGrid({
  countries,
  renderAction,
  emptyMessage = "Aucun pays à afficher.",
}) {
  if (countries.length === 0) {
    return <p className="country-grid__empty">{emptyMessage}</p>;
  }

  return (
    <ul className="country-grid">
      {countries.map((country) => (
        <li key={country.cca3}>
          <CountryCard
            country={country}
            action={renderAction ? renderAction(country) : null}
          />
        </li>
      ))}
    </ul>
  );
}
