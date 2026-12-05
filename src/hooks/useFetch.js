import { useEffect, useState } from 'react'

/** Charge une URL et annule la requête si l’écran disparaît ou si l’URL change. */
export default function useFetch(url) {
  const [resultat, setResultat] = useState(null)

  useEffect(() => {
    if (!url) return

    const controleur = new AbortController()

    async function charger() {
      try {
        const reponse = await fetch(url, { signal: controleur.signal })
        if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`)
        const data = await reponse.json()
        if (!controleur.signal.aborted) setResultat({ url, data, error: null })
      } catch (erreur) {
        if (!controleur.signal.aborted) {
          setResultat({ url, data: null, error: erreur.message })
        }
      }
    }

    charger()
    return () => controleur.abort()
  }, [url])

  const resultatCourant = url && resultat?.url === url ? resultat : null
  return {
    data: resultatCourant?.data ?? null,
    error: resultatCourant?.error ?? null,
    loading: Boolean(url && !resultatCourant),
  }
}
