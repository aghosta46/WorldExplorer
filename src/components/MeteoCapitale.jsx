import useFetch from '../hooks/useFetch.js'

const conditions = {
  0: 'Ciel dégagé',
  1: 'Plutôt dégagé',
  2: 'Partiellement nuageux',
  3: 'Couvert',
  45: 'Brouillard',
  48: 'Brouillard givrant',
  51: 'Bruine légère',
  53: 'Bruine modérée',
  55: 'Bruine forte',
  56: 'Bruine verglaçante légère',
  57: 'Bruine verglaçante forte',
  61: 'Pluie légère',
  63: 'Pluie modérée',
  65: 'Forte pluie',
  66: 'Pluie verglaçante légère',
  67: 'Forte pluie verglaçante',
  71: 'Faible chute de neige',
  73: 'Chute de neige modérée',
  75: 'Forte chute de neige',
  77: 'Grains de neige',
  80: 'Faibles averses de pluie',
  81: 'Averses de pluie modérées',
  82: 'Violentes averses de pluie',
  85: 'Faibles averses de neige',
  86: 'Fortes averses de neige',
  95: 'Orage',
  96: 'Orage avec grêle légère',
  99: 'Orage avec forte grêle',
}

const temperatureFr = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })

export default function MeteoCapitale({ capitale, coordonnees }) {
  const [latitude, longitude] = Array.isArray(coordonnees) ? coordonnees : []
  const coordonneesValides = Number.isFinite(latitude) && Math.abs(latitude) <= 90
    && Number.isFinite(longitude) && Math.abs(longitude) <= 180
  const url = capitale && coordonneesValides
    ? `https://api.open-meteo.com/v1/forecast?${new URLSearchParams({
      latitude, longitude, current: 'temperature_2m,weather_code', timezone: 'auto',
    })}`
    : null
  const { data, loading } = useFetch(url)
  const temperature = data?.current?.temperature_2m
  const condition = conditions[data?.current?.weather_code] ?? 'Condition inconnue'

  return (
    <section className="fiche-service" aria-labelledby="titre-meteo">
      <h2 id="titre-meteo">{capitale ? `Météo à ${capitale}` : 'Météo'}</h2>
      <div role="status">
        {loading ? <p>Chargement de la météo…</p> : Number.isFinite(temperature) ? (
          <>
            <p className="fiche-service__valeur">{temperatureFr.format(temperature)} °C</p>
            <p>{condition}</p>
          </>
        ) : <p>Météo indisponible.</p>}
      </div>
      <p className="fiche-service__source">Source · <a href="https://open-meteo.com/">Open-Meteo</a></p>
    </section>
  )
}
