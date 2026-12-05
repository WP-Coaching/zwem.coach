import { locations } from '@/content/locations'
import { Section } from '@/components/design-system/Layout'
import { Container } from '@/components/design-system/Content'
import { ButtonLink } from '@/components/design-system/Button'
import { SectionHeading } from '@/components/design-system/SectionHeading'
import {
  Badge,
  ComparisonAction,
  ComparisonCard,
  ComparisonDetail,
  ComparisonGrid,
  ComparisonItem,
  ComparisonItemHeader,
  ComparisonItems,
  ComparisonItemTitle,
  ComparisonSubtitle,
  ComparisonTitle,
  ComparisonValue,
} from '@/components/design-system/Comparison'

export function LocationCards() {
  return (
    <Section id="locaties" surface="tint">
      <Container>
        <SectionHeading title="Kies jouw locatie" animated={false}>
          Vergelijk onze lessen en ontdek welke locatie bij je past.
        </SectionHeading>
        <ComparisonGrid>
          {locations.map(location => (
            <ComparisonCard key={location.id}>
              <ComparisonTitle>{location.name}</ComparisonTitle>
              <ComparisonSubtitle>{location.pool}</ComparisonSubtitle>
              <Badge>{location.levels}</Badge>
              <ComparisonItems>
                {location.periods.map(period => (
                  <ComparisonItem key={period.id}>
                    <ComparisonItemHeader>
                      <ComparisonItemTitle>{period.title}</ComparisonItemTitle>
                      <ComparisonValue
                        value={period.price ?? 'Prijs volgt'}
                        caption={period.priceSubtitle}
                      />
                    </ComparisonItemHeader>
                    <ComparisonDetail spacing="medium">
                      {period.dates}
                    </ComparisonDetail>
                    {period.datesSub && (
                      <ComparisonDetail muted>
                        {period.datesSub}
                      </ComparisonDetail>
                    )}
                    <ComparisonDetail spacing="medium">
                      {period.subtitle.split(' · ')[0]}
                    </ComparisonDetail>
                    <ComparisonDetail spacing="small">
                      {period.slots
                        .map(slot => `${slot.day} ${slot.time}`)
                        .join(' · ')}
                    </ComparisonDetail>
                  </ComparisonItem>
                ))}
              </ComparisonItems>
              <ComparisonAction>
                <ButtonLink href={location.href}>
                  Bekijk lessen in {location.name}
                </ButtonLink>
              </ComparisonAction>
            </ComparisonCard>
          ))}
        </ComparisonGrid>
      </Container>
    </Section>
  )
}
