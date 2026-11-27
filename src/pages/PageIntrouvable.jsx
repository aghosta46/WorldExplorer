import { Link } from 'react-router'

export default function PageIntrouvable() {
  return (
    <>
      <h1>404</h1>
      <p>Cette page a quitté l’itinéraire.</p>
      <Link to="/">← Retour à l’accueil</Link>
    </>
  )
}
