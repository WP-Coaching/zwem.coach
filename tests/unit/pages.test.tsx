import { expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Home from '@/app/page'
import Privacy, { metadata as privacyMetadata } from '@/app/privacybeleid/page'
import Terms, {
  metadata as termsMetadata,
} from '@/app/algemene-voorwaarden/page'
import { legalContent } from '@/content/legal-content'
import { getFullUrl } from '@/lib/site-config'

it('composes the homepage with course, program and contact information', () => {
  const html = renderToStaticMarkup(<Home />)
  expect(html).toContain('Trainingsreeksen 2026-2027')
  expect(html).toContain('Programma')
  expect(html).toContain('info@zwem.coach')
  expect(html).toContain('href="/privacybeleid"')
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
