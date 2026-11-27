import { Link } from 'react-router'

export default function PageIntrouvable() {
  return (
    <section className="page-introuvable">
      <h1>404</h1>
      <p>Cette page a quitté l’itinéraire.</p>
      <Link className="bouton-principal" to="/">
        <span aria-hidden="true">←</span> Retour à l’accueil
      </Link>
    </section>
  )
}
