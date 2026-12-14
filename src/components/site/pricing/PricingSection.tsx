'use client'

import { Section, Layout } from '@/components/design-system/Layout'

import { GearList } from './GearList'
import { PriceSummary } from './PriceSummary'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/design-system/Card'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Container } from '@/components/design-system/Content'

import type {
  requiredGear as requiredGearData,
  starterPackageGear as starterPackageGearData,
} from '@/content/home-content'

export default function PricingSection({
  requiredGear,
  starterPackageGear,
  starterPackagePrice,
  starterPackageDescription = 'Heb je nog geen materiaal? Koop een startpakket bij inschrijving:',
  starterPackagePriceCaption = 'Bij inschrijving',
}: {
  requiredGear: typeof requiredGearData
  starterPackageGear?: typeof starterPackageGearData
  starterPackagePrice?: string
  starterPackageDescription?: string
  starterPackagePriceCaption?: string
}) {
  return (
    <Section surface="white" id="prijs">
      <Container>
        <SectionHeading title="Benodigdheden" />

        <Layout variant="narrow">
          <Layout
            variant={
              starterPackageGear && starterPackagePrice ? 'twoColumn' : 'medium'
            }
          >
            {/* Required Gear */}
            <Card
              initial={{ opacity: 0, translateX: -20 }}
              whileInView={{ opacity: 1, translateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              variant="outlined"
            >
              <CardHeader>
                <CardTitle>
                  {starterPackageGear && starterPackagePrice
                    ? '🎒 Benodigdheden'
                    : '🎒 Zelf mee te brengen'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {starterPackageGear && starterPackagePrice && (
                  <CardDescription tone="muted">
                    Zelf te voorzien voor de lessen:
                  </CardDescription>
                )}
                <GearList
                  items={requiredGear}
                  variant="required"
                  columns={
                    starterPackageGear && starterPackagePrice
                      ? 'one'
                      : 'responsiveTwo'
                  }
                />
              </CardContent>
            </Card>

            {starterPackageGear && starterPackagePrice && (
              <Card
                initial={{ opacity: 0, translateX: 20 }}
                whileInView={{ opacity: 1, translateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                variant="accent"
              >
                <CardHeader>
                  <CardTitle>📦 Optioneel startpakket</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{starterPackageDescription}</CardDescription>
                  <GearList items={starterPackageGear} variant="included" />
                </CardContent>
                <CardFooter>
                  <PriceSummary
                    price={starterPackagePrice}
                    caption={starterPackagePriceCaption}
                  />
                </CardFooter>
              </Card>
            )}
          </Layout>
        </Layout>
      </Container>
    </Section>
  )
}
