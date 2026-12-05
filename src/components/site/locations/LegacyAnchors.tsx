'use client'

import { useEffect } from 'react'

export function LegacyAnchors() {
  useEffect(() => {
    if (['#courses', '#prijs', '#programma'].includes(window.location.hash)) {
      window.location.replace(`/vilvoorde${window.location.hash}`)
    }
  }, [])
  return (
    <nav aria-label="Eerdere Vilvoorde-links">
      <a
        id="courses"
        href="/vilvoorde#courses"
        className="hidden target:block text-center underline"
      >
        Bekijk de trainingsreeksen in Vilvoorde
      </a>
      <a
        id="prijs"
        href="/vilvoorde#prijs"
        className="hidden target:block text-center underline"
      >
        Bekijk de benodigdheden in Vilvoorde
      </a>
      <a
        id="programma"
        href="/vilvoorde#programma"
        className="hidden target:block text-center underline"
      >
        Bekijk het programma in Vilvoorde
      </a>
    </nav>
  )
}
