import { Link } from 'react-router'

const regions = {
  Africa: 'Afrique',
  Americas: 'Amériques',
  Antarctic: 'Antarctique',
  Asia: 'Asie',
  Europe: 'Europe',
  Oceania: 'Océanie',
}

export default function GrilleCarnet({ pays, onRetirer }) {
  return (
    <ul className="grille-carnet">
      {pays.map(({ cca3, name, translations, region, flags }) => {
        const nom = translations?.fra?.common ?? name?.common ?? cca3

        return (
          <li key={cca3} className="carte-carnet">
            <Link className="carte-carnet__fiche" to={`/pays/${cca3}`}>
              {flags?.svg && <img src={flags.svg} alt="" loading="lazy" />}
              <div>
                <h2>{nom}</h2>
                <p>{regions[region] ?? region}</p>
              </div>
            </Link>
            {onRetirer && (
              <button type="button" className="bouton-secondaire" onClick={() => onRetirer(cca3)} aria-label={`Retirer ${nom} du carnet`}>
                Retirer du carnet
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
