import Link from 'next/link'
import { locations, type LocationId } from '@/content/locations'

const base =
  'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export function LocationSwitcher({
  activeLocation,
}: {
  activeLocation: LocationId
}) {
  return (
    <nav
      aria-label="Leslocaties"
      className="mb-6 flex flex-wrap justify-center gap-3"
    >
      {locations.map(location => (
        <Link
          key={location.id}
          href={location.href}
          aria-current={location.id === activeLocation ? 'page' : undefined}
          className={`${base} ${location.id === activeLocation ? 'border-white bg-white text-athletic-primary' : 'border-white text-white hover:bg-white/20'}`}
        >
          {location.name}
        </Link>
      ))}
    </nav>
  )
}
