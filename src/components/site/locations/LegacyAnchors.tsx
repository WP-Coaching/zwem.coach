'use client'

import { useEffect } from 'react'
import { TargetLink } from '@/components/design-system/Navigation'

export function LegacyAnchors() {
  useEffect(() => {
    if (['#courses', '#prijs', '#programma'].includes(window.location.hash)) {
      window.location.replace(`/vilvoorde${window.location.hash}`)
    }
  }, [])
  return (
    <nav aria-label="Eerdere Vilvoorde-links">
      <TargetLink id="courses" href="/vilvoorde#courses">
        Bekijk de trainingsreeksen in Vilvoorde
      </TargetLink>
      <TargetLink id="prijs" href="/vilvoorde#prijs">
        Bekijk de benodigdheden in Vilvoorde
      </TargetLink>
      <TargetLink id="programma" href="/vilvoorde#programma">
        Bekijk het programma in Vilvoorde
      </TargetLink>
    </nav>
  )
}
