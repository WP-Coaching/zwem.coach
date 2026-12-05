'use client'

import { Section, Layout } from '@/components/design-system/Layout'
import { Container } from '@/components/design-system/Content'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/design-system/Card'

const FAQ_CARD_STAGGER_SECONDS = 0.1

export default function FaqSection({
  title,
  items,
}: {
  title: string
  items: { question: string; answer: string }[]
}) {
  return (
    <Section surface="tint" id="faq">
      <Container>
        <SectionHeading title={title} />

        <Layout variant="wideTwoColumn">
          {items.map((item, index) => (
            <Card
              key={item.question}
              variant="outlined"
              initial={{ opacity: 0, translateY: 20 }}
              whileInView={{ opacity: 1, translateY: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * FAQ_CARD_STAGGER_SECONDS,
              }}
            >
              <CardHeader>
                <CardTitle as="h3">{item.question}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{item.answer}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </Layout>
      </Container>
    </Section>
  )
}
