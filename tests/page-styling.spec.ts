import { test, expect } from '@playwright/test'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'

async function matchingFiles(
  directory: string,
  matches: (name: string) => boolean
): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const paths = await Promise.all(
    entries.map(async entry => {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) {
        return matchingFiles(path, matches)
      }
      return entry.isFile() && matches(entry.name) ? [path] : []
    })
  )
  return paths.flat()
}

test('pages and sections compose design-system styles', async () => {
  const pages = await matchingFiles('src/app', name => name === 'page.tsx')
  const sections = await matchingFiles('src/components', name =>
    name.endsWith('Section.tsx')
  )
  expect(pages.length).toBeGreaterThan(0)
  expect(sections.length).toBeGreaterThan(0)
  const compositions = [
    'src/components/site/locations/LocationCards.tsx',
    'src/components/site/locations/LocationHeader.tsx',
    'src/components/site/locations/LegacyAnchors.tsx',
    'src/components/site/courses/LocationSwitcher.tsx',
  ]
  await Promise.all(
    [...pages, ...sections, ...compositions].map(async path => {
      expect(await readFile(path, 'utf8'), path).not.toMatch(/\bclassName\s*=/)
    })
  )
})

const MIN_TOP_LEVEL_SECTIONS = 3

;['/', '/vilvoorde', '/aalst'].forEach(route => {
  test(`adjacent sections alternate background on ${route}`, async ({
    page,
  }) => {
    await page.goto(route)
    const backgrounds = await page
      .locator('main > header, main > section, main > footer')
      .evaluateAll(elements =>
        elements.map(el => {
          const style = getComputedStyle(el)
          return `${style.backgroundColor}|${style.backgroundImage}`
        })
      )
    expect(backgrounds.length).toBeGreaterThanOrEqual(MIN_TOP_LEVEL_SECTIONS)
    backgrounds.slice(1).forEach((background, index) => {
      expect(background, `${route} section ${index + 1}`).not.toBe(
        backgrounds[index]
      )
    })
  })
})
