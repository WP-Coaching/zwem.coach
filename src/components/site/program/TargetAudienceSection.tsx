'use client'

import { Section, Layout } from '@/components/design-system/Layout'
import { Container } from '@/components/design-system/Content'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Card } from '@/components/design-system/Card'
import { FeatureContent } from '@/components/site/program/FeatureContent'

const AUDIENCE_CARD_STAGGER_SECONDS = 0.2

export default function TargetAudienceSection({
  id,
  title,
  description,
  items,
}: {
  id?: string
  title: string
  description: string
  items: { icon: string; title: string; description: string }[]
}) {
  return (
    <Section surface="white" id={id}>
      <Container>
        <SectionHeading title={title}>{description}</SectionHeading>

        <Layout variant="twoColumn">
          {items.map((item, index) => (
            <Card
              key={item.title}
              variant="raised"
              initial={{ opacity: 0, translateY: 20 }}
              whileInView={{ opacity: 1, translateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * AUDIENCE_CARD_STAGGER_SECONDS,
              }}
            >
              <FeatureContent icon={item.icon} title={item.title}>
                {item.description}
              </FeatureContent>
            </Card>
          ))}
        </Layout>
      </Container>
    </Section>
  )
}
