'use client'

import { Section, Layout } from '@/components/design-system/Layout'

import { FeatureContent } from './FeatureContent'
import { Card } from '@/components/design-system/Card'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Container } from '@/components/design-system/Content'

import type { features as featuresData } from '@/content/home-content'

export default function ProgramSection({
  features,
}: {
  features: typeof featuresData
}) {
  const ANIMATION_STAGGER_DELAY = 0.2

  return (
    <Section surface="plain" id="programma">
      <Container>
        <SectionHeading title="Programma">
          Een gestructureerd programma dat je helpt om je crawltechniek te
          verbeteren, ongeacht je huidige niveau.
        </SectionHeading>

        <Layout variant="threeColumn">
          {features.map((feature, index) => (
            <Card
              key={index}
              initial={{ opacity: 0, translateY: 20 }}
              whileInView={{ opacity: 1, translateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * ANIMATION_STAGGER_DELAY,
              }}
              variant="raised"
            >
              <FeatureContent icon={feature.icon} title={feature.title}>
                {feature.description}
              </FeatureContent>
            </Card>
          ))}
        </Layout>
      </Container>
    </Section>
  )
}
