import { useEffect, useState } from 'react'
import { chargerTaux } from '../api/tauxChange.js'

const dateFr = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'long', timeZone: 'UTC' })
const tauxFr = new Intl.NumberFormat('fr-FR', { maximumSignificantDigits: 8 })

export default function Convertisseur({ devises }) {
  const codes = Object.keys(devises ?? {}).filter((code) => /^[A-Z]{3}$/.test(code))
  const [selection, setSelection] = useState(null)
  const [montant, setMontant] = useState('100')
  const [reponse, setReponse] = useState(null)
  const devise = selection ?? codes[0]

  useEffect(() => {
    if (!devise || devise === 'EUR') return
    let actif = true
    chargerTaux(devise).then(
      (donnees) => { if (actif) setReponse({ devise, donnees }) },
      () => { if (actif) setReponse({ devise, erreur: true }) },
    )
    return () => { actif = false }
  }, [devise])

  const tauxLocal = devise === 'EUR'
  const resultat = reponse?.devise === devise ? reponse : null
  const taux = tauxLocal ? 1 : resultat?.donnees?.taux
  const date = resultat?.donnees?.date
  const montantNormalise = montant.trim().replace(',', '.')
  const montantValide = /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(montantNormalise)
  const conversion = montantValide ? Number(montantNormalise) * taux : NaN

  return (
    <section className="fiche-service" aria-labelledby="titre-convertisseur">
      <h2 id="titre-convertisseur">Convertisseur</h2>
      {devise ? (
        <>
          <div className="convertisseur__champs">
            <label>
              Montant en EUR
              <input inputMode="decimal" value={montant} onChange={(event) => setMontant(event.target.value)} />
            </label>
            <label>
              Devise du pays
              <select value={devise} onChange={(event) => {
                setReponse(null)
                setSelection(event.target.value)
              }}>
                {codes.map((code) => <option key={code} value={code}>{code} — {devises[code]?.name || code}</option>)}
              </select>
            </label>
          </div>
          <div role="status">
            {taux ? (
              <>
                <p className="fiche-service__valeur">
                  {Number.isFinite(conversion)
                    ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: devise }).format(conversion)
                    : 'Saisissez un montant valide.'}
                </p>
                <p>
                  {tauxLocal ? 'Parité EUR/EUR · 1 EUR = 1 EUR' : (
                    <>Taux de référence du <time dateTime={date}>{dateFr.format(new Date(date))}</time>
                      {' · '}1 EUR = {tauxFr.format(taux)} {devise}</>
                  )}
                </p>
              </>
            ) : resultat ? (
              <p>{resultat.erreur ? 'Service de change indisponible.' : `Taux indisponible pour la devise ${devise}.`}</p>
            ) : <p>Chargement du taux…</p>}
          </div>
        </>
      ) : <p>Aucune devise renseignée pour ce pays.</p>}
      {devise && !tauxLocal && <p className="fiche-service__source">Source · <a href="https://frankfurter.dev/">Frankfurter</a></p>}
    </section>
  )
}
