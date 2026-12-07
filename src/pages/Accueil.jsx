import { Link } from 'react-router'
import lacAlpin from '../assets/lac-alpin.webp'
import lacAlpinMobile from '../assets/lac-alpin-mobile.webp'
import CarteMonde from '../components/CarteMonde.jsx'
import NombreVisites from '../components/NombreVisites.jsx'

export default function Accueil({ codesVisites, Compteur = NombreVisites }) {
  return (
    <div className="accueil">
      <section className="accueil-bandeau">
        <picture>
          <source media="(max-width: 42rem)" srcSet={lacAlpinMobile} />
          <img className="accueil-bandeau__photo" src={lacAlpin} alt="" fetchPriority="high" />
        </picture>
        <div className="accueil-bandeau__texte">
          <h1>Explorez les pays <em>du monde.</em></h1>
          <p>Découvrez les pays et gardez une trace de ceux que vous avez visités.</p>
          <Link className="bouton-principal" to="/pays">
            Explorer les pays <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <div className="accueil-apercus">
        <section className="accueil-apercus__carte">
          <h2>Carte du monde</h2>
          <CarteMonde accueil codesVisites={codesVisites} />
        </section>
        <section className="apercu-carnet">
          <svg width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <rect x="10" y="5" width="31" height="38" rx="5" />
            <path d="M5 12h9M5 20h9M5 28h9M5 36h9M21 15h12M21 22h12M21 29h8" />
          </svg>
          <h2>Mon carnet</h2>
          <Compteur nombre={codesVisites.length} />
          <Link to="/visites">Voir mon carnet <span aria-hidden="true">→</span></Link>
        </section>
      </div>
    </div>
  )
}
