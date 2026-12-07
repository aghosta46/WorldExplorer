const tauxParDevise = new Map()

export function chargerTaux(devise) {
  if (!tauxParDevise.has(devise)) {
    const requete = fetch(`https://api.frankfurter.dev/v2/rate/EUR/${devise}`, {
      signal: AbortSignal.timeout(15000),
    }).then(async (reponse) => {
      if (reponse.status === 404 || reponse.status === 422) return null
      if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`)

      const { rate, date } = await reponse.json()
      if (!Number.isFinite(rate) || rate <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null
      if (!Number.isFinite(Date.parse(date))) return null
      return { taux: rate, date }
    }).catch((erreur) => {
      // Une panne temporaire ne doit pas empêcher une nouvelle tentative à la prochaine visite.
      tauxParDevise.delete(devise)
      throw erreur
    })

    tauxParDevise.set(devise, requete)
  }

  return tauxParDevise.get(devise)
}
