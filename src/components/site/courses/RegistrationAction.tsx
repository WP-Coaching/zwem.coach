import { ButtonLink, DisabledButtonLink } from '@/components/design-system'
import type { ReactNode } from 'react'

export function RegistrationAction({
  href,
  children,
}: {
  href?: string
  children: ReactNode
}) {
  return href ? (
    <ButtonLink href={href}>{children}</ButtonLink>
  ) : (
    <DisabledButtonLink>{children}</DisabledButtonLink>
  )
}
