import { Link } from 'react-router'

export default function Accueil() {
  return (
    <>
      <h1>Explorez les pays du monde</h1>
      <p>Découvrez les pays et gardez une trace de ceux que vous avez visités.</p>
      <Link to="/pays">Explorer les pays</Link>
    </>
  )
}
