import { PageMain } from '@/components/design-system/Content'
import HeroSection from '@/components/site/hero/HeroSection'
import CoachesSection from '@/components/site/coaches/CoachesSection'
import Footer from '@/components/site/layout/Footer'
import { LocationCards } from '@/components/site/locations/LocationCards'
import { LegacyAnchors } from '@/components/site/locations/LegacyAnchors'
import { landingHero } from '@/content/locations'

export default function Home() {
  return (
    <PageMain>
      <LegacyAnchors />
      <HeroSection content={landingHero} />
      <LocationCards />
      <CoachesSection />
      <Footer />
    </PageMain>
  )
}
