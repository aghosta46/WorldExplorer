
import { useState, useEffect } from 'react'

export default function useVisites() {
  const [codesVisites, setCodesVisites] = useState(() => {
    const sauvegarde = localStorage.getItem('codesVisites')

    if (sauvegarde) {
      try {
        return JSON.parse(sauvegarde)
      } catch {
        return []
      }
    }

    return []
  })

  useEffect(() => {
    localStorage.setItem(
      'codesVisites',
      JSON.stringify(codesVisites)
    )
  }, [codesVisites])

  function basculerVisite(code) {
    setCodesVisites((anciensCodes) => {
      if (anciensCodes.includes(code)) {
        return anciensCodes.filter(
          (element) => element !== code
        )
      }

      return [...anciensCodes, code]
    })
  }

  return {
    codesVisites,
    basculerVisite
  }
}
