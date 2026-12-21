import { test, expect } from '@playwright/test'

test.describe('zwem.coach Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-10-01T12:00:00Z'))
    await page.goto('/vilvoorde')
  })

  test('should display the hero section with correct title', async ({
    page,
  }) => {
    await expect(
      page.getByRole('link', { name: 'zwem.coach', exact: true }).first()
    ).toBeVisible()
    await expect(
      page.getByText(/Technieklessen Crawl Vilvoorde/i).first()
    ).toBeVisible()
    await expect(
      page.getByText(
        /Met Olympische expertise van Pieter Timmers en Ward Pellegrims/i
      )
    ).toBeVisible()
  })

  test('should have registration CTAs in the hero section', async ({
    page,
  }) => {
    await expect(
      page.getByRole('link', { name: /Lessenreeks.*Vanaf januari 2027/i })
    ).toHaveAttribute('href', '#courses')
    await expect(
      page.getByRole('link', { name: /Lessenreeks.*Vanaf januari 2027/i })
    ).toBeVisible()
  })

  test('should display all main sections', async ({ page }) => {
    // Program section
    await expect(
      page.getByRole('heading', { name: /Programma/i })
    ).toBeVisible()

    // Coaches section
    await expect(page.getByRole('heading', { name: /Coaches/i })).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Pieter Timmers/i })
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Ward Pellegrims/i })
    ).toBeVisible()

    // Schedule section
    await expect(
      page.getByRole('heading', { name: /Trainingsreeksen 2026-2027/i })
    ).toBeVisible()

    // Pricing section (now Benodigdheden)
    await expect(
      page.getByRole('heading', { name: /Benodigdheden/i }).first()
    ).toBeVisible()
    await expect(page.getByText('€280', { exact: true }).first()).toBeVisible()
  })

  test('should not display the expired open water training event', async ({
    page,
  }) => {
    await expect(page.getByText(/Open water training/i)).toHaveCount(0)
    await expect(page.getByText(/Hazewinkel Willebroek/i)).toHaveCount(0)
  })

  test('should display program information correctly', async ({ page }) => {
    await expect(page.getByText(/15 jaar en ouder/i)).toBeVisible()
    await expect(
      page.getByText(/Maximaal 10 zwemmers per lesgever/i).first()
    ).toBeVisible()
  })

  test('should display schedule information in cards', async ({ page }) => {
    await expect(
      page.getByText(/2 verschillende periodes van telkens 10 lessen/i)
    ).toBeVisible()
    await expect(page.getByText(/Maandag:/i).first()).toBeVisible()
    await expect(page.getByText(/Woensdag:/i).first()).toBeVisible()
    await expect(page.getByText(/7u - 8u/i).first()).toBeVisible()
  })

  test('should have active registration links for available periods', async ({
    page,
  }) => {
    // Check that Monday and Wednesday have the correct Stripe links
    const mondayLink = page
      .getByRole('link', { name: /Inschrijven Maandag/i })
      .first()
    await expect(mondayLink).toBeVisible()
    await expect(mondayLink).toHaveAttribute(
      'href',
      'https://buy.stripe.com/your-monday-link'
    )

    const wednesdayLink = page
      .getByRole('link', { name: /Inschrijven Woensdag/i })
      .first()
    await expect(wednesdayLink).toBeVisible()
    await expect(wednesdayLink).toHaveAttribute(
      'href',
      'https://buy.stripe.com/your-wednesday-link'
    )
  })

  test('should show full status for configured empty links', async ({
    page,
  }) => {
    // Both April–June slots are configured with empty values in Playwright.
    await expect(page.getByText(/Volzet/i)).toHaveCount(2)
    await expect(
      page.getByText(/Inschrijvingen openen binnenkort/i)
    ).toHaveCount(0)
  })

  test('should display location information', async ({ page }) => {
    await expect(
      page.getByText(/zwembad 't Zeepaardje, Vilvoorde/i).first()
    ).toBeVisible()
  })

  test('should have contact and both locations in footer', async ({ page }) => {
    await expect(page.getByText(/info@zwem\.coach/i)).toBeVisible()
    const footer = page.locator('footer')
    await expect(footer.getByText(/1800 Vilvoorde/i)).toBeVisible()
    await expect(footer.getByText(/9300 Aalst/i)).toBeVisible()
    await expect(
      footer.getByRole('link', { name: 'Aalst', exact: true })
    ).toHaveAttribute('href', '/aalst')
  })

  test('links to the Aalst page from the course section', async ({ page }) => {
    const link = page
      .getByRole('navigation', { name: 'Leslocaties' })
      .getByRole('link', { name: 'Aalst' })
    await expect(link).toHaveAttribute('href', '/aalst')
    await link.click()
    await expect(page).toHaveURL(/\/aalst$/)
    await expect(
      page.getByRole('heading', { name: /Technieklessen crawl Aalst/i })
    ).toBeVisible()
  })

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })

    // Check if main elements are still visible
    await expect(
      page.getByRole('link', { name: 'zwem.coach', exact: true }).first()
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: /Lessenreeks.*Vanaf januari 2027/i })
    ).toBeVisible()
  })

  test('should have proper metadata', async ({ page }) => {
    await expect(page).toHaveTitle(/zwem\.coach/)
  })
})
