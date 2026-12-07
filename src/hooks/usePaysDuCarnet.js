import { useEffect, useState } from 'react'
import { REST_COUNTRIES_BASE_URL } from '../api/countries.js'
import { isCountry } from '../utils/country.js'

const URL_PAYS = `${REST_COUNTRIES_BASE_URL}/all?fields=cca3,name,translations,region,flags`

export default function usePaysDuCarnet(actif) {
  const [resultat, setResultat] = useState(null)

  useEffect(() => {
    if (!actif || resultat) return

    const controleur = new AbortController()

    async function chargerPays() {
      try {
        const reponse = await fetch(URL_PAYS, { signal: controleur.signal })
        if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`)

        const donnees = await reponse.json()
        if (!Array.isArray(donnees)) throw new Error('La liste des pays est invalide.')

        if (!controleur.signal.aborted) setResultat({ donnees: donnees.filter(isCountry), erreur: null })
      } catch (erreur) {
        if (!controleur.signal.aborted) setResultat({ donnees: [], erreur })
      }
    }

    chargerPays()
    return () => controleur.abort()
  }, [actif, resultat])

  return {
    donnees: resultat?.donnees ?? [],
    chargement: actif && resultat === null,
    erreur: resultat?.erreur ?? null,
    reessayer: () => setResultat(null),
  }
}
