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
      configured: true,
    },
    {
      id: 'friday',
      day: 'Vrijdag',
      time: '18u - 19u',
      description: 'Advanced',
      href: '',
      configured: true,
    },
  ],
}

test('course content renders a link as open and an empty configured link as full', () => {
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

test('an absent link shows that registration opens soon', () => {
  const slots = [{ ...period.slots[0], href: undefined, configured: false }]
  const html = renderToStaticMarkup(
    <CourseContent period={{ ...period, slots }} isFuture />
  )
  expect(html).toContain('Dinsdag: Inschrijvingen openen binnenkort')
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
      configured: true,
    },
    {
      id: 'evening',
      day: 'Dinsdag',
      time: '18u - 19u',
      description: 'Advanced',
      href: 'https://example.com/evening',
      configured: true,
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
