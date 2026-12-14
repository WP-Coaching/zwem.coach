import { PillLink, PillNavigation } from '@/components/design-system/Navigation'
import { locations, type LocationId } from '@/content/locations'

export function LocationSwitcher({
  activeLocation,
}: {
  activeLocation: LocationId
}) {
  return (
    <PillNavigation label="Leslocaties">
      {locations.map(location => (
        <PillLink
          key={location.id}
          href={location.href}
          active={location.id === activeLocation}
        >
          {location.name}
        </PillLink>
      ))}
    </PillNavigation>
  )
}
