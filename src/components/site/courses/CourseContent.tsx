import { LessonSlot } from './LessonSlot'
import { RegistrationAction } from './RegistrationAction'
import type { ComponentProps } from 'react'

export type CoursePeriod = {
  title: string
  subtitle: string
  price: string | null
  priceSubtitle: string | null
  dates: string
  datesSub: string | null
  venue: { name: string; href: string }
  groupSize: string
  unavailableLabel?: string
  slots: {
    id: string
    day: string
    time: string
    description: string
    href?: string
  }[]
}

export function CourseContent({
  period,
  isFuture,
}: {
  period: CoursePeriod
  isFuture: boolean | null
}) {
  const isAnyOpen = period.slots.some(slot => !!slot.href)
  return (
    <>
      <div className="bg-gradient-ocean p-8 text-white relative flex flex-col min-h-[280px]">
        <div>
          <h3 className="text-3xl lg:text-2xl xl:text-3xl font-display font-bold mb-2 relative z-10">
            {period.title}
          </h3>
          <p className="text-ocean-100 relative z-10">{period.subtitle}</p>
        </div>
        <div className="mt-auto pt-6">
          <div className="text-5xl font-bold mb-2 h-14 relative z-10">
            {period.price ? period.price : ''}
          </div>
          <p className="text-sm text-ocean-100 h-5 relative z-10">
            {period.priceSubtitle}
          </p>
        </div>
      </div>

      <div className="p-8 flex-1 flex flex-col">
        <div className="space-y-4 flex-1">
          <h4 className="font-semibold text-athletic-dark border-b pb-2">
            📅 Praktische info
          </h4>
          <div className="space-y-3 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center h-6 flex-shrink-0">
                🗓️
              </span>
              <div className="flex flex-col">
                <span>{period.dates}</span>
                {period.datesSub && (
                  <span className="text-gray-500">{period.datesSub}</span>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center h-6 flex-shrink-0">
                📍
              </span>
              <a
                href={period.venue.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-athletic-primary transition-colors underline decoration-ocean-200 underline-offset-4 hover:decoration-athletic-primary"
              >
                {period.venue.name}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <span className="inline-flex items-center justify-center h-6 flex-shrink-0">
                👥
              </span>
              <span>{period.groupSize}</span>
            </div>
          </div>
        </div>

        {period.slots.length > 0 && (
          <div className="space-y-4 mt-8">
            <h4 className="font-semibold text-athletic-dark border-b pb-2">
              ⏰ Lesmomenten
            </h4>
            <div className="space-y-2 text-gray-700">
              {period.slots.map(slot => (
                <LessonSlot
                  key={slot.id}
                  day={slot.day}
                  time={slot.time}
                  description={slot.description}
                />
              ))}
            </div>
          </div>
        )}

        {period.slots.length > 0 && (
          <div className="pt-8 space-y-3">
            {!isAnyOpen && isFuture !== false && (
              <div className="block w-full bg-ocean-50 text-athletic-primary px-4 py-3 rounded-lg font-display font-semibold text-center border-2 border-ocean-100">
                {isFuture === null ? (
                  <>
                    Voor de inschrijfstatus,{' '}
                    <a href="mailto:info@zwem.coach" className="underline">
                      contacteer ons
                    </a>
                    .
                  </>
                ) : (
                  'Inschrijvingen openen binnenkort'
                )}
              </div>
            )}
            {(isAnyOpen || isFuture === false) &&
              period.slots.map(slot => (
                <RegistrationAction key={slot.id} href={slot.href}>
                  {(() => {
                    const repeatedDay = period.slots.some(
                      other => other.id !== slot.id && other.day === slot.day
                    )
                    const repeatedTime = period.slots.some(
                      other =>
                        other.id !== slot.id &&
                        other.day === slot.day &&
                        other.time === slot.time
                    )
                    const label = `${slot.day}${repeatedDay ? ` ${slot.time}` : ''}${repeatedTime ? ` ${slot.description}` : ''}`
                    return slot.href
                      ? `Inschrijven ${label}`
                      : `${label}: ${period.unavailableLabel ?? 'Volzet'}`
                  })()}
                </RegistrationAction>
              ))}
          </div>
        )}
      </div>
    </>
  )
}

export function VenueLink(props: ComponentProps<'a'>) {
  return (
    <a
      className="text-athletic-primary hover:text-ocean-600 transition-colors underline decoration-ocean-200 underline-offset-4 hover:decoration-ocean-600"
      {...props}
    />
  )
}
