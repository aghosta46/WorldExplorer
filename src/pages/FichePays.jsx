import { Link, useParams } from 'react-router'
import { REST_COUNTRIES_BASE_URL } from '../api/countries.js'
import BoutonVisite from '../components/BoutonVisite.jsx'
import useFetch from '../hooks/useFetch.js'
import { getDisplayName, regionLabel } from '../utils/country.js'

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

  if (error || !pays?.cca3 || !pays.name?.common) {
    return (
      <section className="carnet-message">
        <p role="alert">Impossible de charger le pays.</p>
        <Link className="bouton-secondaire" to="/pays">Retour à Explorer</Link>
      </section>
    )
  }

  const nom = getDisplayName(pays)
  const drapeau = pays.flags?.svg ?? pays.flags?.png
  const nomOfficiel = pays.translations?.fra?.official ?? pays.name.official
  const details = [
    ['Capitale', pays.capital?.join(', ')],
    ['Région', regionLabel(pays.region)],
    ['Population', pays.population?.toLocaleString('fr-FR')],
    ['Superficie', pays.area == null ? null : `${pays.area.toLocaleString('fr-FR')} km²`],
    ['Langues', Object.values(pays.languages ?? {}).join(', ')],
    ['Monnaies', Object.values(pays.currencies ?? {}).map(({ name }) => name).join(', ')],
    ['Pays frontaliers', pays.borders?.join(', ')],
  ]

  return (
    <section className="fiche-pays">
      <Link className="fiche-pays__retour" to="/pays">← Retour à Explorer</Link>
      <div className="fiche-pays__entete">
        <div>
          <h1>{nom}</h1>
          <p className="fiche-pays__nom-officiel">{nomOfficiel || nom}</p>
          <BoutonVisite
            estVisite={codesVisites.includes(pays.cca3)}
            onClick={() => basculerVisite(pays.cca3)}
          />
        </div>
        {drapeau && <img src={drapeau} alt={`Drapeau : ${nom}`} width="240" />}
      </div>
      <dl>
        {details.map(([label, valeur]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{valeur || 'Non renseigné'}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
