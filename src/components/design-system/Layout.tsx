import type { ComponentProps } from 'react'

const surfaces = {
  plain: 'py-20 relative',
  white: 'py-20 bg-white relative',
  tint: 'py-20 relative bg-ocean-50/30',
}

export function Section({
  surface = 'plain',
  ...props
}: Omit<ComponentProps<'section'>, 'className'> & {
  surface?: keyof typeof surfaces
}) {
  return <section className={surfaces[surface]} {...props} />
}

const layouts = {
  wideStack: 'max-w-6xl mx-auto space-y-16',
  threeColumn: 'grid md:grid-cols-3 gap-8 max-w-5xl mx-auto',
  wideTwoColumn: 'max-w-5xl mx-auto grid lg:grid-cols-2 gap-8',
  narrow: 'max-w-4xl mx-auto',
  compact: 'max-w-xl mx-auto',
  medium: 'max-w-2xl mx-auto',
  twoColumn: 'grid md:grid-cols-2 gap-8',
}

export function Layout({
  variant,
  ...props
}: Omit<ComponentProps<'div'>, 'className'> & {
  variant: keyof typeof layouts
}) {
  return <div className={layouts[variant]} {...props} />
}
