import { ButtonLink } from '../src/components/design-system/Button'

export const activeLink = <ButtonLink href="#destination">Open</ButtonLink>

// @ts-expect-error An active link must not expose a disabled state.
export const invalid = <ButtonLink href="#destination" aria-disabled />

// @ts-expect-error An active link must have a destination.
export const missingHref = <ButtonLink>Open</ButtonLink>
