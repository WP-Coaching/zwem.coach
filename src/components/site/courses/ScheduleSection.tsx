'use client'

import { useHydrated } from '@/lib/use-hydrated'
import { Section, Layout } from '@/components/design-system/Layout'
import {
  CourseContent,
  VenueLink,
  type CoursePeriod,
} from '@/components/site/courses/CourseContent'
import { Card } from '@/components/design-system/Card'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import { Container } from '@/components/design-system/Content'

export default function ScheduleSection({
  periods,
  venue,
  title = 'Trainingsreeksen 2026-2027',
  subtitle = '2 verschillende periodes van telkens 10 lessen',
}: {
  periods: (CoursePeriod & { id: string; startDate: string })[]
  venue: { name: string; href: string }
  title?: string
  subtitle?: string
}) {
  const hydrated = useHydrated()

  return (
    <Section surface="tint" id="courses">
      <Container>
        <SectionHeading title={title} animated={false}>
          {subtitle}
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
          {periods.map(period => {
            const isFuture = hydrated
              ? new Date() < new Date(period.startDate)
              : null

            return (
              <Card key={period.id} variant="interactive">
                <CourseContent period={period} isFuture={isFuture} />
              </Card>
            )
          })}
        </Layout>
      </Container>
    </Section>
  )
}
