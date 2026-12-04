import { afterEach, describe, expect, it, vi } from 'vitest'
import { getFullUrl, getOgImageUrl, getSiteUrl } from '@/lib/site-config'

afterEach(() => vi.unstubAllEnvs())

describe('site URLs', () => {
  it('prefers the explicit site URL over the Vercel deployment URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://preview.example')
    vi.stubEnv('VERCEL_URL', 'vercel.example')
    expect(getSiteUrl()).toBe('https://preview.example')
    expect(getFullUrl('privacybeleid')).toBe(
      'https://preview.example/privacybeleid'
    )
    expect(getFullUrl('/privacybeleid')).toBe(
      'https://preview.example/privacybeleid'
    )
  })

  it('uses the Vercel URL when no explicit site URL is set', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('VERCEL_URL', 'vercel.example')
    expect(getSiteUrl()).toBe('https://vercel.example')
  })

  it('falls back to the production URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', '')
    vi.stubEnv('VERCEL_URL', '')
    expect(getSiteUrl()).toBe('https://www.zwem.coach')
  })

  it('uses a custom social image or the default at the site URL', () => {
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'https://preview.example')
    vi.stubEnv('NEXT_PUBLIC_OG_IMAGE_URL', 'https://cdn.example/image.png')
    expect(getOgImageUrl()).toBe('https://cdn.example/image.png')
    vi.stubEnv('NEXT_PUBLIC_OG_IMAGE_URL', '')
    expect(getOgImageUrl()).toBe('https://preview.example/og-image.png')
  })
})
