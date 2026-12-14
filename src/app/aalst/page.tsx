import { LocationHeader } from '@/components/site/locations/LocationHeader'
import type { Metadata } from 'next'
import {
  aalstAudience,
  aalstAudienceHeading,
  aalstFaq,
  aalstFaqTitle,
  aalstHeroContent,
  aalstMetadata,
  aalstPeriods,
  aalstRequiredGear,
  aalstScheduleHeading,
  aalstStarterPackageDescription,
  aalstStarterPackagePriceCaption,
  aalstVenue,
} from '@/content/aalst-content'
import { starterPackageGear, starterPackagePrice } from '@/content/home-content'
import {
  getFullUrl,
  getOgImageUrl,
  SITE_LOCALE,
  SITE_NAME,
} from '@/lib/site-config'
import { PageMain } from '@/components/design-system/Content'
import ScheduleSection from '@/components/site/courses/ScheduleSection'
import TargetAudienceSection from '@/components/site/program/TargetAudienceSection'
import CoachesSection from '@/components/site/coaches/CoachesSection'
import PricingSection from '@/components/site/pricing/PricingSection'
import FaqSection from '@/components/site/faq/FaqSection'
import Footer from '@/components/site/layout/Footer'

const pageUrl = getFullUrl('/aalst')
const ogImageUrl = getOgImageUrl()
const pageTitle = aalstMetadata.title
const pageDescription = aalstMetadata.description

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  authors: [{ name: SITE_NAME }],
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    type: 'website',
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: pageTitle,
      },
    ],
  },
  alternates: {
    canonical: pageUrl,
  },
}

export default function AalstPage() {
  return (
    <PageMain>
      <LocationHeader
        activeLocation="aalst"
        title={aalstHeroContent.title}
        summary={aalstHeroContent.subtitle}
        action={aalstHeroContent.action}
      />
      <ScheduleSection
        periods={aalstPeriods}
        venue={aalstVenue}
        title={aalstScheduleHeading.title}
        subtitle={aalstScheduleHeading.subtitle}
      />
      <TargetAudienceSection
        id="techniekgroep"
        {...aalstAudienceHeading}
        items={aalstAudience}
      />
      <CoachesSection surface="tint" />
      <PricingSection
        requiredGear={aalstRequiredGear}
        starterPackageGear={starterPackageGear}
        starterPackagePrice={starterPackagePrice}
        starterPackageDescription={aalstStarterPackageDescription}
        starterPackagePriceCaption={aalstStarterPackagePriceCaption}
      />
      <FaqSection title={aalstFaqTitle} items={aalstFaq} />
      <Footer />
    </PageMain>
  )
}
