import { useEffect, useState } from 'react'

const CLE_VISITES = 'codesVisites'

export default function useVisites() {
  const [codesVisites, setCodesVisites] = useState(() => {
    try {
      const sauvegarde = JSON.parse(localStorage.getItem(CLE_VISITES))
      if (Array.isArray(sauvegarde)) {
        const codes = sauvegarde
          .filter((code) => typeof code === 'string' && /^[a-z]{3}$/i.test(code))
          .map((code) => code.toUpperCase())
        return [...new Set(codes)]
      }
    } catch {
      // Un stockage indisponible ou illisible laisse le carnet vide.
    }
    return []
  })

  useEffect(() => {
    try {
      localStorage.setItem(CLE_VISITES, JSON.stringify(codesVisites))
    } catch {
      // Le carnet reste utilisable pendant la session si le stockage est bloqué.
    }
  }, [codesVisites])

  function basculerVisite(code) {
    setCodesVisites((anciensCodes) => {
      if (anciensCodes.includes(code)) {
        return anciensCodes.filter((element) => element !== code)
      }

      return [...anciensCodes, code]
    })
  }

  return { codesVisites, basculerVisite }
}
