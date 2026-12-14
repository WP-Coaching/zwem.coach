import { Container } from '@/components/design-system/Content'
import {
  CompactHeader,
  HeaderAction,
  HeaderBrand,
  HeaderSummary,
  HeaderTitle,
} from '@/components/design-system/Navigation'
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
    <CompactHeader>
      <Container align="center">
        <HeaderBrand href="/" src="/logo.png" alt="zwem.coach" />
        <LocationSwitcher activeLocation={activeLocation} />
        <HeaderTitle>{title}</HeaderTitle>
        <HeaderSummary>{summary}</HeaderSummary>
        <HeaderAction href={`#${action.target}`}>
          {action.label} · {action.detail}
        </HeaderAction>
      </Container>
    </CompactHeader>
  )
}
