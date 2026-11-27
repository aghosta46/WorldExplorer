import { Link, useParams } from 'react-router'

export default function FichePays() {
  const { code } = useParams()

  return (
    <>
      <Link to="/pays">← Retour à Explorer</Link>
      <h1>Fiche pays</h1>
      <p>Code du pays : {code}</p>
    </>
  )
}
