import Image from 'next/image'
import Link from 'next/link'
import { Container } from '@/components/design-system/Content'
import { LocationSwitcher } from '@/components/site/courses/LocationSwitcher'
import type { LocationId } from '@/content/locations'

export function LocationHeader({
  activeLocation,
  title,
  summary,
  action,
}: {
  activeLocation: LocationId
  title: string
  summary: string
  action: { label: string; detail: string; target: string }
}) {
  return (
    <header className="bg-gradient-ocean text-white py-10 md:py-14">
      <Container className="text-center">
        <Link
          href="/"
          className="mb-5 inline-flex items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src="/logo.png"
            alt="zwem.coach"
            width={200}
            height={34}
            className="h-8 md:h-9 w-auto drop-shadow-sm"
            priority
          />
        </Link>
        <LocationSwitcher activeLocation={activeLocation} />
        <h1 className="font-display font-bold text-3xl md:text-5xl mb-3">
          {title}
        </h1>
        <p className="text-ocean-50 text-lg max-w-3xl mx-auto mb-5">
          {summary}
        </p>
        <a
          href={`#${action.target}`}
          className="inline-block rounded-lg bg-white px-5 py-3 font-semibold text-athletic-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {action.label} · {action.detail}
        </a>
      </Container>
    </header>
  )
}
