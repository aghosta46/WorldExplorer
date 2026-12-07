import { Link } from "react-router";
import { formatPopulation, getDisplayName, regionLabel } from "../utils/country";
import ImagePays from "./ImagePays.jsx";
import "./CountryCard.css";

/**
 * Carte d'un pays.
 * Props :
 *  - country : objet renvoyé par l'API (name, cca3, flags, region, capital, population)
 *  - action  : (optionnel) un bouton ou un badge affiché sous la carte
 *              ex. <button>Retirer</button> dans le carnet
 */
export default function CountryCard({ country, action }) {
  const name = getDisplayName(country);
  const capital = Array.isArray(country.capital) ? country.capital[0] ?? "—" : "—";
  const population = formatPopulation(country.population);

  return (
    <article className="country-card">
      <Link to={`/pays/${country.cca3}`} className="country-card__link">
        <ImagePays code={country.cca3} drapeau={country.flags?.svg || country.flags?.png}
          tailles="(max-width: 440px) 90vw, 280px" />
        <div className="country-card__body">
          <h2 className="country-card__name">{name}</h2>
          <p>Capitale : {capital}</p>
          <p>{regionLabel(country.region)}</p>
          <p>{population === null ? "Population non renseignée" : `${population} habitants`}</p>
        </div>
      </Link>
      {action && <div className="country-card__action">{action}</div>}
    </article>
  );
}
