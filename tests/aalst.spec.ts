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
    await expect(
      page.getByRole('heading', { name: /Optioneel startpakket/i })
    ).toBeVisible()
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
    const gearSection = page.locator('#prijs')
    await expect(
      gearSection.getByRole('heading', {
        name: '🎒 Benodigdheden',
        exact: true,
      })
    ).toBeVisible()
    const starterPackage = gearSection.getByRole('heading', {
      name: /Optioneel startpakket/i,
    })
    await expect(starterPackage).toBeVisible()
    await expect(
      gearSection.getByText(/Het startpakket is via ons verkrijgbaar/i)
    ).toBeVisible()
    await expect(gearSection.getByText('€110', { exact: true })).toBeVisible()
    await expect(gearSection.getByText('Inclusief btw')).toBeVisible()
    await expect(page.locator('#faq')).not.toContainText(/startpakket/i)
    await expect(
      page.getByText(/max\. 12 zwemmers per lesgever/i).first()
    ).toBeVisible()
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
  test(`equipment and starter package cards use the correct layout on ${name}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/aalst')
    const gearCard = page
      .locator('#prijs')
      .getByRole('heading', { name: '🎒 Benodigdheden', exact: true })
      .locator('../..')
    const packageCard = page
      .locator('#prijs')
      .getByRole('heading', { name: /Optioneel startpakket/i })
      .locator('../..')
    await gearCard.scrollIntoViewIfNeeded()
    await packageCard.scrollIntoViewIfNeeded()
    await expect(gearCard).toHaveCSS('transform', 'none')
    await expect(packageCard).toHaveCSS('transform', 'none')
    const gearBounds = await gearCard.boundingBox()
    const packageBounds = await packageCard.boundingBox()
    expect(gearBounds).not.toBeNull()
    expect(packageBounds).not.toBeNull()
    if (!gearBounds || !packageBounds) {
      throw new Error('Equipment cards have no bounds')
    }
    if (name === 'desktop') {
      expect(packageBounds.x).toBeGreaterThan(gearBounds.x)
      expect(packageBounds.y).toBeCloseTo(gearBounds.y, 0)
    } else {
      expect(packageBounds.x).toBeCloseTo(gearBounds.x, 0)
      expect(packageBounds.y).toBeGreaterThan(gearBounds.y)
    }
    await expect(gearCard.locator('li')).toHaveCount(4)
    await expect(packageCard.locator('li')).toHaveCount(4)
  })
})
