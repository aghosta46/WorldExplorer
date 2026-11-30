import { Link } from "react-router-dom";
import { formatPopulation, getDisplayName, regionLabel } from "../utils/country";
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
  const capital = country.capital?.[0] ?? "—";

  return (
    <article className="country-card">
      <Link to={`/pays/${country.cca3}`} className="country-card__link">
        <img
          className="country-card__flag"
          src={country.flags.svg || country.flags.png}
          alt={country.flags.alt || `Drapeau : ${name}`}
          loading="lazy"
        />
        <div className="country-card__body">
          <h3 className="country-card__name">{name}</h3>
          <p>Capitale : {capital}</p>
          <p>{regionLabel(country.region)}</p>
          <p>{formatPopulation(country.population)} habitants</p>
        </div>
      </Link>
      {action && <div className="country-card__action">{action}</div>}
    </article>
  );
}
