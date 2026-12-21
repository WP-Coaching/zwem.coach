import { afterEach, expect, it, vi } from 'vitest'

const stripeLinks = [
  [
    'NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0645_LINK',
    'https://buy.stripe.com/aalst-feb-apr-0645',
  ],
  [
    'NEXT_PUBLIC_STRIPE_AALST_FEB_APR_MONDAY_0745_LINK',
    'https://buy.stripe.com/aalst-feb-apr-0745',
  ],
  [
    'NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0645_LINK',
    'https://buy.stripe.com/aalst-may-jun-0645',
  ],
  [
    'NEXT_PUBLIC_STRIPE_AALST_MAY_JUN_MONDAY_0745_LINK',
    'https://buy.stripe.com/aalst-may-jun-0745',
  ],
] as const

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

it('maps each Aalst Stripe link to the matching period and lesson time', async () => {
  stripeLinks.forEach(([name, value]) => vi.stubEnv(name, value))
  const { aalstPeriods } = await import('@/content/aalst-content')

  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual(stripeLinks.map(([, url]) => url))
  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.configured))
  ).toEqual([true, true, true, true])
})

it('marks present but empty Aalst links as configured and full', async () => {
  stripeLinks.forEach(([name]) => vi.stubEnv(name, ''))
  const { aalstPeriods } = await import('@/content/aalst-content')

  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual(['', '', '', ''])
  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.configured))
  ).toEqual([true, true, true, true])
})

it('treats whitespace-only Aalst values as configured and full', async () => {
  stripeLinks.forEach(([name]) => vi.stubEnv(name, '   '))
  const { aalstPeriods } = await import('@/content/aalst-content')

  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual(['', '', '', ''])
  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.configured))
  ).toEqual([true, true, true, true])
})

it('marks absent Aalst links as not yet open', async () => {
  stripeLinks.forEach(([name]) => vi.stubEnv(name, undefined))
  const { aalstPeriods } = await import('@/content/aalst-content')

  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual([undefined, undefined, undefined, undefined])
  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.configured))
  ).toEqual([false, false, false, false])
})

it('tracks absent, empty, and live links for every Vilvoorde Stripe slot', async () => {
  const homeLinks = [
    'NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK',
    'NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK',
    'NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK',
    'NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK',
  ]
  const homeLinkValues = [
    undefined,
    '',
    'https://buy.stripe.com/vilvoorde-2',
    'https://buy.stripe.com/vilvoorde-3',
  ]
  homeLinks.forEach((name, index) => {
    vi.stubEnv(name, homeLinkValues[index])
  })
  const { periods } = await import('@/content/home-content')
  const slots = periods.flatMap(period => period.slots)

  expect(slots.map(slot => [slot.href, slot.configured])).toEqual([
    [undefined, false],
    ['', true],
    [homeLinkValues[2], true],
    [homeLinkValues[3], true],
  ])
})

it('treats whitespace-only Vilvoorde values as full', async () => {
  const homeLinks = [
    'NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK',
    'NEXT_PUBLIC_STRIPE_JAN_MRT_WEDNESDAY_LINK',
    'NEXT_PUBLIC_STRIPE_APR_JUN_MONDAY_LINK',
    'NEXT_PUBLIC_STRIPE_APR_JUN_WEDNESDAY_LINK',
  ]
  homeLinks.forEach(name => vi.stubEnv(name, '  '))
  const { periods } = await import('@/content/home-content')
  const slots = periods.flatMap(period => period.slots)

  expect(slots.map(slot => [slot.href, slot.configured])).toEqual([
    ['', true],
    ['', true],
    ['', true],
    ['', true],
  ])
})

it('trims whitespace around configured Vilvoorde Stripe URLs', async () => {
  vi.stubEnv('NEXT_PUBLIC_STRIPE_JAN_MRT_MONDAY_LINK', ' https://buy.stripe.com/link ')
  const { periods } = await import('@/content/home-content')

  expect(periods[0].slots[0].href).toBe('https://buy.stripe.com/link')
})
