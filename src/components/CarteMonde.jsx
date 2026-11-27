import carte from '../data/carte-monde.json'

export default function CarteMonde({ codesVisites = [], accueil = false }) {
  const limites = codesVisites.includes('ATA') ? '0 0 360 175' : '0 0 360 145'

  return (
    <svg
      className={accueil ? 'carte-monde carte-monde--accueil' : 'carte-monde'}
      viewBox={limites}
      role={accueil ? undefined : 'img'}
      aria-hidden={accueil || undefined}
      aria-label={accueil ? undefined : 'Carte des pays visités'}
    >
      {carte.map(({ code, trace }) => trace && (
        <path
          key={code}
          data-code={code}
          className={codesVisites.includes(code) ? 'carte-monde__zone est-visitee' : 'carte-monde__zone'}
          d={trace}
          fillRule="evenodd"
        />
      ))}
      {carte.map(({ code, point, trace }) => (
        point && codesVisites.includes(code) && trace.length < 100 && (
          <circle
            key={code}
            data-code={code}
            className="carte-monde__repere est-visitee"
            cx={point[0]}
            cy={point[1]}
            r="1.25"
          />
        )
      ))}
    </svg>
  )
}
