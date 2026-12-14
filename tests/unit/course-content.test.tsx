import { test, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { CourseContent } from '@/components/site/courses/CourseContent'

const period = {
  title: 'Test course',
  subtitle: 'Weekly',
  price: null,
  priceSubtitle: null,
  dates: 'A date',
  datesSub: null,
  venue: { name: 'Another pool', href: 'https://example.com/pool' },
  groupSize: 'Up to 5 swimmers',
  slots: [
    {
      id: 'tue-morning',
      day: 'Dinsdag',
      time: '9u - 10u',
      description: 'Beginners',
      href: 'https://example.com/register',
    },
    {
      id: 'friday',
      day: 'Vrijdag',
      time: '18u - 19u',
      description: 'Advanced',
    },
  ],
}

test('course content renders the supplied venue and arbitrary lesson slots', () => {
  const html = renderToStaticMarkup(
    <CourseContent period={period} isFuture={false} />
  )
  expect(html).toContain('Another pool')
  expect(html).toContain('https://example.com/pool')
  expect(html).toContain('Up to 5 swimmers')
  expect(html).toContain('9u - 10u')
  expect(html).toContain('18u - 19u')
  expect(html).toContain('Inschrijven Dinsdag')
  expect(html).toContain('Vrijdag: Volzet')
  expect(html).toContain('https://example.com/register')
})

test('future courses with no open slots show the upcoming message', () => {
  const slots = period.slots.map(({ href: _href, ...slot }) => slot)
  const html = renderToStaticMarkup(
    <CourseContent period={{ ...period, slots }} isFuture />
  )
  expect(html).toContain('Inschrijvingen openen binnenkort')
  expect(html).not.toContain('Volzet')
})

test('same-day lessons have distinct registration names', () => {
  const slots = [
    {
      id: 'morning',
      day: 'Dinsdag',
      time: '9u - 10u',
      description: 'Beginners',
      href: 'https://example.com/morning',
    },
    {
      id: 'evening',
      day: 'Dinsdag',
      time: '18u - 19u',
      description: 'Advanced',
      href: 'https://example.com/evening',
    },
  ]
  const html = renderToStaticMarkup(
    <CourseContent period={{ ...period, slots }} isFuture={false} />
  )
  expect(html).toContain('Inschrijven Dinsdag 9u - 10u')
  expect(html).toContain('Inschrijven Dinsdag 18u - 19u')
})

test('a course without slots does not show a lesson or registration state', () => {
  const html = renderToStaticMarkup(
    <CourseContent period={{ ...period, slots: [] }} isFuture />
  )
  expect(html).not.toContain('Lesmomenten')
  expect(html).not.toContain('Inschrijvingen openen binnenkort')
})

test('Aalst slots without a link do not imply they are full after the start', () => {
  const slots = period.slots.map(({ href: _href, ...slot }) => slot)
  const html = renderToStaticMarkup(
    <CourseContent
      period={{
        ...period,
        slots,
        unavailableLabel: 'Inschrijving niet beschikbaar',
      }}
      isFuture={false}
    />
  )
  expect(html).toContain('Dinsdag: Inschrijving niet beschikbaar')
  expect(html).toContain('Vrijdag: Inschrijving niet beschikbaar')
  expect(html).not.toContain('Volzet')
})
