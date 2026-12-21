import { afterEach, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import ScheduleSection from '@/components/site/courses/ScheduleSection'
import PricingSection from '@/components/site/pricing/PricingSection'
import ProgramSection from '@/components/site/program/ProgramSection'

afterEach(() => vi.useRealTimers())

it('renders upcoming registration state before hydration regardless of date', () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2026-06-01T12:00:00Z'))
  const venue = { name: 'local pool', href: 'https://example.com/pool' }
  const period = {
    id: 'course',
    title: 'Course',
    subtitle: 'Weekly',
    price: null,
    priceSubtitle: null,
    dates: 'A date',
    datesSub: null,
    venue,
    groupSize: 'Small group',
    slots: [
      {
        id: 'mon',
        day: 'Monday',
        time: '9:00',
        description: 'Beginners',
        href: undefined,
      },
    ],
    startDate: '2027-01-01',
  }
  const render = (startDate: string) =>
    renderToStaticMarkup(
      <ScheduleSection periods={[{ ...period, startDate }]} venue={venue} />
    )
  const future = render('2027-01-01')
  expect(future).toContain('Local pool')
  expect(future).toContain('Inschrijvingen openen binnenkort')
  expect(render('2025-01-01')).toContain('Inschrijvingen openen binnenkort')
})

it('renders supplied equipment, package price and program features', () => {
  const pricing = renderToStaticMarkup(
    <PricingSection
      requiredGear={['Goggles']}
      starterPackageGear={['Fins']}
      starterPackagePrice="€42"
    />
  )
  expect(pricing).toContain('Goggles')
  expect(pricing).toContain('Fins')
  expect(pricing).toContain('€42')

  const program = renderToStaticMarkup(
    <ProgramSection
      features={[
        { icon: '🏊', title: 'Technique', description: 'Practice breathing' },
      ]}
    />
  )
  expect(program).toContain('Technique')
  expect(program).toContain('Practice breathing')
})
