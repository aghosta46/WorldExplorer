import { useState } from 'react'
import { couverturesPays, variantesPhoto } from '../data/couverturesPays.js'

export default function ImagePays({ code, drapeau, tailles = '280px' }) {
  const [photoIndisponible, setPhotoIndisponible] = useState(false)
  const [drapeauIndisponible, setDrapeauIndisponible] = useState(false)
  const photo = !photoIndisponible && couverturesPays[code]

  if (photo) {
    return (
      <img className="image-pays image-pays--photo" src={photo.miniature ?? photo.image}
        srcSet={variantesPhoto(photo)} sizes={tailles} alt="" loading="lazy"
        decoding="async" onError={() => setPhotoIndisponible(true)} />
    )
  }

  if (drapeau && !drapeauIndisponible) {
    return <img className="image-pays image-pays--drapeau" src={drapeau} alt="" loading="lazy"
      decoding="async" onError={() => setDrapeauIndisponible(true)} />
  }

  return <span className="image-pays" aria-hidden="true" />
}
