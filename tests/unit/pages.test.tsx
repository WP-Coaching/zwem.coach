import { expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Home from '@/app/page'
import VilvoordePage from '@/app/vilvoorde/page'
import AalstPage, { metadata as aalstMetadata } from '@/app/aalst/page'
import Privacy, { metadata as privacyMetadata } from '@/app/privacybeleid/page'
import Terms, {
  metadata as termsMetadata,
} from '@/app/algemene-voorwaarden/page'
import { legalContent } from '@/content/legal-content'
import { getFullUrl } from '@/lib/site-config'

it('composes the homepage with course, program and contact information', () => {
  const html = renderToStaticMarkup(<Home />)
  expect(html).toContain('Kies jouw locatie')
  expect(html).toContain('href="/vilvoorde"')
  expect(renderToStaticMarkup(<VilvoordePage />)).toContain(
    'Trainingsreeksen 2026-2027'
  )
  expect(html).toContain('info@zwem.coach')
  expect(html).toContain('href="/privacybeleid"')
  expect(html).toContain('href="/aalst"')
  expect(html).toContain('Zwembad Aquatopia')
})

it('renders the Aalst page with courses, audience, FAQ and canonical URL', () => {
  const html = renderToStaticMarkup(<AalstPage />)
  expect(html).toContain('Technieklessen crawl Aalst')
  expect(html).toContain('Kies jouw reeks in Aalst (Techniekgroep)')
  expect(html).toContain('Februari – April 2027')
  expect(html).toContain('Mei – Juni 2027')
  expect(html).toContain('Inschrijvingen openen binnenkort')
  expect(html).toContain('Voor wie is de Techniekgroep?')
  expect(html).toContain('Veelgestelde vragen')
  expect(html).toContain('Optioneel startpakket')
  expect(html).toContain('Het startpakket is via ons verkrijgbaar.')
  expect(html).toContain('€110')
  expect(html).toContain('Inclusief btw')
  expect(html).toContain('Max. 12 zwemmers per lesgever')
  expect(html).toContain('max. 12 zwemmers per lesgever')
  expect(html).toContain('href="/"')
  expect(aalstMetadata.alternates?.canonical).toBe(getFullUrl('/aalst'))
})

it('renders each legal page with its own heading and canonical URL', () => {
  const privacy = renderToStaticMarkup(<Privacy />)
  const terms = renderToStaticMarkup(<Terms />)
  expect(privacy).toContain(legalContent.privacyPolicy.title)
  expect(terms).toContain(legalContent.generalTerms.title)
  expect(privacyMetadata.alternates?.canonical).toBe(
    getFullUrl('/privacybeleid')
  )
  expect(termsMetadata.alternates?.canonical).toBe(
    getFullUrl('/algemene-voorwaarden')
  )
})
