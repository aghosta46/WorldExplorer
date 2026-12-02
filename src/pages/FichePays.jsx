
import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router'
import BoutonVisite from '../components/BoutonVisite.jsx'

export default function FichePays({
  codesVisites = [],
  basculerVisite
}) {
  const { code } = useParams()

  const [pays, setPays] = useState(null)
  const [erreur, setErreur] = useState(false)

  useEffect(() => {
    async function chargerPays() {
      try {
        const reponse = await fetch(
          `https://api.restcountries.com/countries/v5/codes.alpha_3/${code}`,
          {
            headers: {
              Authorization: 'Bearer rc_live_demo'
            }
          }
        )

        if (!reponse.ok) {
          throw new Error('Erreur de chargement')
        }

        const donnees = await reponse.json()

        if (donnees.data.objects.length === 0) {
          throw new Error('Pays introuvable')
        }

        setPays(donnees.data.objects[0])

      } catch (erreur) {
        console.log(erreur)
        setErreur(true)
      }
    }

    chargerPays()
  }, [code])

  if (erreur) {
    return (
      <section>
        <p>Impossible de charger le pays.</p>
        <Link to="/pays">Retour à Explorer</Link>
      </section>
    )
  }

  if (pays === null) {
    return <p>Chargement...</p>
  }

  const estVisite = codesVisites.includes(pays.codes.alpha_3)

  return (
    <section className="fiche-pays">
      <Link to="/pays">← Retour à Explorer</Link>

      <h1>{pays.names.common}</h1>

      <p>{pays.flag.emoji}</p>

      <p>Nom officiel : {pays.names.official}</p>

      <p>
        Capitale : {pays.capitals?.[0]?.name ?? 'Non disponible'}
      </p>

      <p>Région : {pays.region}</p>

      <p>Population : {pays.population.toLocaleString('fr-FR')}</p>

      <BoutonVisite
        estVisite={estVisite}
        onClick={() => basculerVisite(pays.codes.alpha_3)}
      />
    </section>
  )
}
