import { Link } from 'react-router'
import { getDisplayName, regionLabel } from '../utils/country.js'
import ImagePays from './ImagePays.jsx'

export default function GrilleCarnet({ pays, onRetirer }) {
  return (
    <ul className="grille-carnet">
      {pays.map((pays) => {
        const { cca3, region, flags } = pays
        const nom = getDisplayName(pays)

        return (
          <li key={cca3} className="carte-carnet">
            <Link className="carte-carnet__fiche" to={`/pays/${cca3}`}>
              <ImagePays code={cca3} drapeau={flags?.svg || flags?.png} tailles="56px" />
              <div>
                <h2>{nom}</h2>
                <p>{regionLabel(region)}</p>
              </div>
            </Link>
            {onRetirer && (
              <button type="button" className="bouton-secondaire" onClick={() => onRetirer(cca3)} aria-label={`Retirer du carnet — ${nom}`}>
                Retirer du carnet
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}
