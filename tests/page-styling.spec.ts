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
  await Promise.all(
    [...pages, ...sections].map(async path => {
      expect(await readFile(path, 'utf8'), path).not.toMatch(/\bclassName\s*=/)
    })
  )
})
