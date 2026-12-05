import { test, expect } from '@playwright/test'

test('landing page compares locations and links to their pages', async ({
  page,
}) => {
  await page.goto('/')
  const locations = page.locator('#locaties')
  await expect(
    locations.getByRole('heading', { name: /Vilvoorde/ })
  ).toBeVisible()
  await expect(locations.getByRole('heading', { name: /Aalst/ })).toBeVisible()
  await expect(locations.getByText('Prijs volgt')).toBeVisible()
  await expect(locations.getByText(/29 maart & 5 april/)).toBeVisible()
  await expect(locations.getByText(/Pinkstermaandag 17 mei/)).toBeVisible()
  await expect(locations.getByText(/uitgezonderd krokusvakantie/)).toBeVisible()
  await locations
    .getByRole('link', { name: 'Bekijk lessen in Vilvoorde' })
    .click()
  await expect(page).toHaveURL(/\/vilvoorde$/)
  await expect(
    page
      .getByRole('navigation', { name: 'Leslocaties' })
      .getByRole('link', { name: 'Vilvoorde' })
  ).toHaveAttribute('aria-current', 'page')
})

const legacyFragments = ['courses', 'prijs', 'programma']
legacyFragments.forEach(fragment => {
  test(`old ${fragment} link opens the Vilvoorde section`, async ({ page }) => {
    await page.goto(`/#${fragment}`)
    await expect(page).toHaveURL(new RegExp(`/vilvoorde#${fragment}$`))
    await expect(page.locator(`#${fragment}`)).toBeAttached()
  })
})

test.describe('landing page without JavaScript', () => {
  test.use({ javaScriptEnabled: false })
  test('provides location and legacy navigation', async ({ page }) => {
    await page.goto('/')
    const action = page.getByRole('link', { name: /Kies jouw locatie/ })
    await expect(action).toBeVisible()
    expect(
      await action.evaluate(element => {
        const opaque = (node: Element | null): boolean =>
          node === null ||
          (Number(getComputedStyle(node).opacity) > 0 &&
            opaque(node.parentElement))
        return opaque(element)
      })
    ).toBe(true)
    await action.click()
    await expect(page).toHaveURL(/#locaties$/)
    await page.goto('/#courses')
    const legacy = page.getByRole('link', {
      name: 'Bekijk de trainingsreeksen in Vilvoorde',
    })
    await expect(legacy).toBeVisible()
    await expect(legacy).toHaveAttribute('href', '/vilvoorde#courses')
    await page.goto('/#prijs')
    await expect(
      page.getByRole('link', { name: 'Bekijk de benodigdheden in Vilvoorde' })
    ).toBeVisible()
    await page.goto('/#programma')
    await expect(
      page.getByRole('link', { name: 'Bekijk het programma in Vilvoorde' })
    ).toBeVisible()
  })
})

test('location pages use a compact header and keep the video on the landing page', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('video')).toHaveCount(1)
  await page.goto('/aalst')
  await expect(page.locator('video')).toHaveCount(0)
  await expect(
    page.getByRole('link', { name: 'zwem.coach', exact: true }).locator('img')
  ).toHaveAttribute('src', /logo\.png/)
  await expect(
    page.getByRole('heading', { name: /Technieklessen crawl Aalst/ })
  ).toBeVisible()
  const nav = page.getByRole('navigation', { name: 'Leslocaties' })
  await expect(nav).toBeVisible()
  await expect(nav.getByRole('link', { name: 'Alle locaties' })).toHaveCount(0)
  await page.goto('/vilvoorde')
  await expect(page.locator('video')).toHaveCount(0)
  await expect(
    page.getByRole('heading', { name: /Technieklessen crawl Vilvoorde/ })
  ).toBeVisible()
})
