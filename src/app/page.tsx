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
import HeroSection from '@/components/site/hero/HeroSection'
import ProgramSection from '@/components/site/program/ProgramSection'
import CoachesSection from '@/components/site/coaches/CoachesSection'
import ScheduleSection from '@/components/site/courses/ScheduleSection'
import PricingSection from '@/components/site/pricing/PricingSection'
import Footer from '@/components/site/layout/Footer'

export default function Home() {
  return (
    <PageMain>
      <HeroSection content={heroContent} />
      <CoachesSection />
      <ProgramSection features={features} />
      <ScheduleSection periods={periods} venue={venue} />
      <PricingSection
        requiredGear={requiredGear}
        starterPackageGear={starterPackageGear}
        starterPackagePrice={starterPackagePrice}
      />
      <Footer />
    </PageMain>
  )
}
