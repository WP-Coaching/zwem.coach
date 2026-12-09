import { test, expect } from '@playwright/test'

test.describe('zwem.coach Aalst Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-10-01T12:00:00Z'))
    await page.goto('/aalst')
  })

  test('should display the Aalst hero and navigation back to Vilvoorde', async ({
    page,
  }) => {
    await expect(
      page.getByRole('heading', { name: /Technieklessen crawl Aalst/i })
    ).toBeVisible()
    await expect(
      page
        .getByRole('navigation', { name: 'Leslocaties' })
        .getByRole('link', { name: 'Aalst' })
    ).toHaveAttribute('aria-current', 'page')
  })

  test('links to the Vilvoorde page from the course section', async ({
    page,
  }) => {
    const link = page
      .getByRole('navigation', { name: 'Leslocaties' })
      .getByRole('link', { name: 'Vilvoorde' })
    await expect(link).toHaveAttribute('href', '/vilvoorde')
    await link.click()
    await expect(page).toHaveURL(/\/vilvoorde$/)
    await expect(
      page.getByRole('heading', { name: /Technieklessen crawl Vilvoorde/i })
    ).toBeVisible()
  })

  test('should display both Aalst periods with upcoming registration status', async ({
    page,
  }) => {
    await expect(
      page.getByRole('heading', {
        name: /Kies jouw reeks in Aalst \(Techniekgroep\)/i,
      })
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Februari – April 2027/i })
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Mei – Juni 2027/i })
    ).toBeVisible()
    await expect(page.getByText('€280', { exact: true }).first()).toBeVisible()
    await expect(page.getByText(/06u45 – 07u45/i).first()).toBeVisible()
    await expect(page.getByText(/07u45 – 08u45/i).first()).toBeVisible()
    await expect(
      page.getByText(/Inschrijvingen openen binnenkort/i)
    ).toHaveCount(2)
  })

  test('does not claim registration is full when links are missing after a series starts', async ({
    page,
  }) => {
    page.on('pageerror', error => {
      expect(error.message).not.toContain('Hydration failed')
    })
    await page.clock.setFixedTime(new Date('2027-05-04T12:00:00Z'))
    await page.reload()
    await expect(page.getByText(/Inschrijving niet beschikbaar/)).toHaveCount(4)
    await expect(page.getByText(/Volzet/)).toHaveCount(0)
    await expect(page.getByText('€110', { exact: true })).toHaveCount(0)
    await expect(page.getByText('Optioneel startpakket')).toHaveCount(0)
  })

  test('should display target audience, coaches, gear and FAQ sections', async ({
    page,
  }) => {
    await expect(
      page
        .locator('#techniekgroep')
        .getByRole('heading', { name: /Voor wie is de Techniekgroep\?/i })
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: /Coaches/i })).toBeVisible()
    await expect(page.getByText(/Zwembril & badmuts/i)).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Veelgestelde vragen/i })
    ).toBeVisible()
  })

  test('should display both pool locations in footer', async ({ page }) => {
    const footer = page.locator('footer')
    await expect(footer.getByText(/1800 Vilvoorde/i)).toBeVisible()
    await expect(footer.getByText(/9300 Aalst/i)).toBeVisible()
  })
})

test.describe('Aalst zonder JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('shows a contact option for registration status', async ({ page }) => {
    await page.goto('/aalst')
    const contact = page
      .locator('#courses')
      .getByRole('link', { name: 'contacteer ons' })
    await expect(contact).toHaveCount(2)
    await expect(contact.first()).toBeVisible()
    const heading = page.getByRole('heading', {
      name: /Kies jouw reeks in Aalst/,
    })
    const venue = page
      .locator('#courses')
      .getByRole('link', { name: /Zwembad Aquatopia/ })
      .first()
    await expect(heading).toBeVisible()
    await expect(venue).toBeVisible()
    const isOpaque = (element: Element): boolean => {
      const check = (node: Element | null): boolean =>
        node === null ||
        (Number(getComputedStyle(node).opacity) > 0 &&
          check(node.parentElement))
      return check(element)
    }
    expect(await heading.evaluate(isOpaque)).toBe(true)
    expect(await venue.evaluate(isOpaque)).toBe(true)
    expect(await contact.first().evaluate(isOpaque)).toBe(true)
    await expect(contact.first()).toHaveAttribute(
      'href',
      'mailto:info@zwem.coach'
    )
  })
})

const viewports = [
  { name: 'mobile', width: 375 },
  { name: 'desktop', width: 1280 },
]

viewports.forEach(({ name, width }) => {
  test(`equipment card fills its layout on ${name}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/aalst')
    const card = page
      .locator('#prijs')
      .getByText('🎒 Zelf mee te brengen')
      .locator('../..')
    await card.scrollIntoViewIfNeeded()
    await expect(card).toHaveCSS('transform', 'none')
    const bounds = await card.evaluate(element => ({
      cardWidth: element.getBoundingClientRect().width,
      parentWidth: element.parentElement?.getBoundingClientRect().width,
      left: element.getBoundingClientRect().left,
      right: element.getBoundingClientRect().right,
    }))
    expect(bounds.cardWidth).toBeCloseTo(bounds.parentWidth ?? 0, 0)
    expect(bounds.left).toBeCloseTo(width - bounds.right, 0)
    expect(bounds.cardWidth).toBeLessThanOrEqual(672)
    const items = card.locator('li')
    await expect(items).toHaveCount(4)
    const first = await items.nth(0).boundingBox()
    const second = await items.nth(1).boundingBox()
    expect(first).not.toBeNull()
    expect(second).not.toBeNull()
    if (!first || !second) {
      throw new Error('Equipment items have no bounds')
    }
    if (name === 'desktop') {
      expect(second.x).toBeGreaterThan(first.x)
      expect(second.y).toBeCloseTo(first.y, 0)
    } else {
      expect(second.x).toBeCloseTo(first.x, 0)
      expect(second.y).toBeGreaterThan(first.y)
    }
  })
})
