'use client'

import type {
  periods as periodsData,
  venue as venueData,
} from '@/content/home-content'

import { Section, Layout } from '@/components/design-system/Layout'

import {
  CourseContent,
  VenueLink,
} from '@/components/site/courses/CourseContent'
import { Card } from '@/components/design-system/Card'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Container } from '@/components/design-system/Content'

const SCHEDULE_CARD_STAGGER_SECONDS = 0.2

export default function ScheduleSection({
  periods,
  venue,
}: {
  periods: typeof periodsData
  venue: typeof venueData
}) {
  return (
    <Section surface="tint" id="courses">
      <Container>
        <SectionHeading title="Trainingsreeksen 2026-2027">
          2 verschillende periodes van telkens 10 lessen
          <br />
          <VenueLink
            href={venue.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {venue.name[0].toUpperCase() + venue.name.slice(1)}
          </VenueLink>
        </SectionHeading>

        <Layout variant="wideTwoColumn">
          {periods.map((period, index) => {
            const isFuture = new Date() < new Date(period.startDate)

            return (
              <Card
                key={period.id}
                initial={{ opacity: 0, translateY: 20 }}
                whileInView={{ opacity: 1, translateY: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * SCHEDULE_CARD_STAGGER_SECONDS,
                }}
                variant="interactive"
              >
                <CourseContent period={period} isFuture={isFuture} />
              </Card>
            )
          })}
        </Layout>
      </Container>
    </Section>
  )
}
