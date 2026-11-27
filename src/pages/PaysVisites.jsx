import { Link } from 'react-router'
import CarteMonde from '../components/CarteMonde.jsx'
import GrilleCarnet from '../components/GrilleCarnet.jsx'
import NombreVisites from '../components/NombreVisites.jsx'
import usePaysDuCarnet from '../hooks/usePaysDuCarnet.js'

export default function PaysVisites({
  codesVisites = [],
  basculerVisite,
  Compteur = NombreVisites,
  Grille = GrilleCarnet,
}) {
  const nombre = codesVisites.length
  const { donnees, chargement, erreur, reessayer } = usePaysDuCarnet(nombre > 0)
  const pays = donnees.filter(({ cca3 }) => codesVisites.includes(cca3))

  return (
    <section className="carnet">
      <h1>Mes pays visités</h1>
      {nombre === 0 ? (
        <div className="carnet-vide">
          <p>Vous n’avez encore marqué aucun pays comme visité.</p>
          <Link className="bouton-principal" to="/pays">Explorer les pays</Link>
        </div>
      ) : (
        <>
          <div className="carnet-bandeau">
            <Compteur nombre={nombre} />
            <CarteMonde codesVisites={codesVisites} />
          </div>
          {chargement && <p role="status">Chargement des pays visités…</p>}
          {erreur && (
            <div className="carnet-message" role="alert">
              <p>Impossible de charger les informations des pays visités.</p>
              <button type="button" className="bouton-secondaire" onClick={reessayer}>Réessayer</button>
            </div>
          )}
          {!chargement && !erreur && (
            <>
              {pays.length < nombre && <p role="status">Certains pays du carnet sont introuvables dans le catalogue.</p>}
              <Grille pays={pays} onRetirer={basculerVisite} />
            </>
          )}
        </>
      )}
    </section>
  )
}
