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

stripeLinks.forEach(([name, value]) => vi.stubEnv(name, value))

const { aalstPeriods } = await import('@/content/aalst-content')

afterEach(() => {
  vi.unstubAllEnvs()
})

it('uses the matching Stripe link for each Aalst period and lesson time', () => {
  expect(
    aalstPeriods.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual(stripeLinks.map(([, url]) => url))
})

it('keeps registration unavailable when Aalst Stripe links are empty', async () => {
  vi.resetModules()
  stripeLinks.forEach(([name]) => vi.stubEnv(name, ''))

  const { aalstPeriods: periodsWithoutLinks } =
    await import('@/content/aalst-content')

  expect(
    periodsWithoutLinks.flatMap(period => period.slots.map(slot => slot.href))
  ).toEqual([undefined, undefined, undefined, undefined])
})
