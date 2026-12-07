import { useState } from 'react'
import { couverturesPays } from '../data/couverturesPays.js'

export default function CouverturePays({ code, nom, drapeau }) {
  const [photoIndisponible, setPhotoIndisponible] = useState(false)
  const photo = photoIndisponible ? null : couverturesPays[code]

  if (!photo) {
    return (
      <div className="fiche-pays__couverture fiche-pays__couverture--drapeau">
        <h1>{nom}</h1>
        {drapeau && <img src={drapeau} alt={`Drapeau du pays ${nom}`} width="240" />}
      </div>
    )
  }

  return (
    <figure className="fiche-pays__photo">
      <div className={`fiche-pays__couverture fiche-pays__couverture--photo couverture-${code.toLowerCase()}`}>
        <img src={photo.image} alt={photo.alt} onError={() => setPhotoIndisponible(true)} />
        <h1>{nom}</h1>
      </div>
      <figcaption className="fiche-pays__credits">
        <span>{photo.legende}</span>
        <span>
          Photo de {photo.auteur} · <a href={photo.source}>Wikimedia Commons</a>
          {' · '}<a href={photo.lienLicence}>{photo.licence}</a> · Redimensionnée, convertie en WebP et recadrée à l’affichage
        </span>
      </figcaption>
    </figure>
  )
}
