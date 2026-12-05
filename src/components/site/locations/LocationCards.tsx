import { locations } from '@/content/locations'
import { Section } from '@/components/design-system/Layout'
import { Container } from '@/components/design-system/Content'
import { ButtonLink } from '@/components/design-system/Button'
import { SectionHeading } from '@/components/design-system/SectionHeading'

export function LocationCards() {
  return (
    <Section id="locaties" surface="tint">
      <Container>
        <SectionHeading title="Kies jouw locatie" animated={false}>
          Vergelijk onze lessen en ontdek welke locatie bij je past.
        </SectionHeading>
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:[grid-template-columns:repeat(auto-fit,minmax(18rem,1fr))]">
          {locations.map(location => (
            <article
              key={location.id}
              className="flex h-full flex-col rounded-xl border-2 border-ocean-200 bg-white p-6 md:p-8"
            >
              <h3 className="font-display text-3xl font-semibold text-athletic-dark">
                {location.name}
              </h3>
              <p className="mt-1 text-gray-600">{location.pool}</p>
              <p className="my-4 self-start rounded-full bg-ocean-50 px-3 py-1 text-sm font-semibold text-athletic-primary">
                {location.levels}
              </p>
              <div className="mb-6 flex flex-col gap-3">
                {location.periods.map(period => (
                  <div
                    key={period.id}
                    className="rounded-lg border border-ocean-100 bg-ocean-50/50 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h4 className="font-display font-semibold text-athletic-dark">
                        {period.title}
                      </h4>
                      <div className="text-right">
                        <strong className="text-athletic-primary">
                          {period.price ?? 'Prijs volgt'}
                        </strong>
                        {period.priceSubtitle && (
                          <p className="text-xs text-gray-600">
                            {period.priceSubtitle}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-gray-700">{period.dates}</p>
                    {period.datesSub && (
                      <p className="text-sm text-gray-600">{period.datesSub}</p>
                    )}
                    <p className="mt-2 text-sm text-gray-700">
                      {period.subtitle.split(' · ')[0]}
                    </p>
                    <p className="mt-1 text-sm text-gray-700">
                      {period.slots
                        .map(slot => `${slot.day} ${slot.time}`)
                        .join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-auto">
                <ButtonLink href={location.href}>
                  Bekijk lessen in {location.name}
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  )
}
