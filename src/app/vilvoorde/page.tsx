import { LocationHeader } from '@/components/site/locations/LocationHeader'
import type { Metadata } from 'next'
import {
  getFullUrl,
  getOgImageUrl,
  SITE_NAME,
  SITE_LOCALE,
} from '@/lib/site-config'

import {
  periods,
  venue,
  features,
  requiredGear,
  starterPackageGear,
  starterPackagePrice,
  heroContent,
} from '@/content/home-content'
import { PageMain } from '@/components/design-system/Content'
import ProgramSection from '@/components/site/program/ProgramSection'
import CoachesSection from '@/components/site/coaches/CoachesSection'
import ScheduleSection from '@/components/site/courses/ScheduleSection'
import PricingSection from '@/components/site/pricing/PricingSection'
import Footer from '@/components/site/layout/Footer'

const title = 'Technieklessen crawl Vilvoorde | zwem.coach'
const description =
  'Crawlcoaching in Vilvoorde met Pieter Timmers en Ward Pellegrims.'
const pageUrl = getFullUrl('/vilvoorde')
const image = getOgImageUrl()

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl },
  openGraph: {
    title,
    description,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: 'website',
    images: [{ url: image, width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
}

export default function VilvoordePage() {
  return (
    <PageMain>
      <LocationHeader
        activeLocation="vilvoorde"
        title={heroContent.title}
        summary={heroContent.subtitle}
        action={heroContent.action}
      />
      <ScheduleSection periods={periods} venue={venue} />
      <CoachesSection />
      <ProgramSection features={features} />
      <PricingSection
        requiredGear={requiredGear}
        starterPackageGear={starterPackageGear}
        starterPackagePrice={starterPackagePrice}
      />
      <Footer />
    </PageMain>
  )
}
