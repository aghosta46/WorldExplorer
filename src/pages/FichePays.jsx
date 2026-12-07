import { Link, useParams } from 'react-router'
import { REST_COUNTRIES_BASE_URL } from '../api/countries.js'
import BoutonVisite from '../components/BoutonVisite.jsx'
import Convertisseur from '../components/Convertisseur.jsx'
import CouverturePays from '../components/CouverturePays.jsx'
import MeteoCapitale from '../components/MeteoCapitale.jsx'
import useFetch from '../hooks/useFetch.js'
import { formatPopulation, getDisplayName, isCountry, regionLabel } from '../utils/country.js'

export default function FichePays(props) {
  const { code } = useParams()
  return <DetailsPays key={code} code={code} {...props} />
}

function DetailsPays({ code, codesVisites = [], basculerVisite }) {
  const codeValide = /^[a-z]{3}$/i.test(code ?? '')
  const url = codeValide ? `${REST_COUNTRIES_BASE_URL}/alpha/${code.toUpperCase()}` : null
  const { data, loading, error } = useFetch(url)
  const pays = Array.isArray(data) ? data[0] : null

  if (loading) return <p role="status">Chargement du pays…</p>

  if (error || !isCountry(pays) || pays.cca3 !== code?.toUpperCase()) {
    return (
      <section className="carnet-message">
        <h1>{!codeValide || error === 'Erreur 404' ? 'Pays introuvable' : 'Impossible de charger le pays'}</h1>
        <Link className="bouton-secondaire" to="/pays">Retour à Explorer</Link>
      </section>
    )
  }

  const nom = getDisplayName(pays)
  const drapeau = pays.flags?.svg ?? pays.flags?.png
  const nomOfficiel = pays.translations?.fra?.official ?? pays.name.official
  const details = [
    ['Capitale', Array.isArray(pays.capital) ? pays.capital.join(', ') : null],
    ['Région', regionLabel(pays.region)],
    ['Population', formatPopulation(pays.population)],
    ['Superficie', Number.isFinite(pays.area) ? `${pays.area.toLocaleString('fr-FR')} km²` : null],
    ['Langues', Object.values(pays.languages ?? {}).join(', ')],
    ['Monnaies', Object.values(pays.currencies ?? {}).map((devise) => devise?.name).filter(Boolean).join(', ')],
    ['Pays frontaliers', Array.isArray(pays.borders) ? pays.borders.join(', ') : null],
  ]

  return (
    <section className="fiche-pays">
      <Link className="fiche-pays__retour" to="/pays">← Retour à Explorer</Link>
      <CouverturePays code={pays.cca3} nom={nom} drapeau={drapeau} />
      <div className="fiche-pays__identite">
        <p>{nomOfficiel || nom}</p>
        <BoutonVisite
          estVisite={codesVisites.includes(pays.cca3)}
          onClick={() => basculerVisite(pays.cca3)}
        />
      </div>
      <dl>
        {details.map(([label, valeur]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{valeur || 'Non renseigné'}</dd>
          </div>
        ))}
      </dl>
      <div className="fiche-pays__services">
        <MeteoCapitale capitale={Array.isArray(pays.capital) ? pays.capital[0] : null} coordonnees={pays.capitalInfo?.latlng} />
        <Convertisseur devises={pays.currencies} />
      </div>
    </section>
  )
}
