import type { ComponentProps } from 'react'

export function ComparisonGrid(
  props: Omit<ComponentProps<'div'>, 'className'>
) {
  return (
    <div
      className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 lg:[grid-template-columns:repeat(auto-fit,minmax(18rem,1fr))]"
      {...props}
    />
  )
}

export function ComparisonCard(
  props: Omit<ComponentProps<'article'>, 'className'>
) {
  return (
    <article
      className="flex h-full flex-col rounded-xl border-2 border-ocean-200 bg-white p-6 md:p-8"
      {...props}
    />
  )
}

export function ComparisonTitle(
  props: Omit<ComponentProps<'h3'>, 'className'>
) {
  return (
    <h3
      className="font-display text-3xl font-semibold text-athletic-dark"
      {...props}
    />
  )
}

export function ComparisonSubtitle(
  props: Omit<ComponentProps<'p'>, 'className'>
) {
  return <p className="mt-1 text-gray-600" {...props} />
}

export function Badge(props: Omit<ComponentProps<'p'>, 'className'>) {
  return (
    <p
      className="my-4 self-start rounded-full bg-ocean-50 px-3 py-1 text-sm font-semibold text-athletic-primary"
      {...props}
    />
  )
}

export function ComparisonItems(
  props: Omit<ComponentProps<'div'>, 'className'>
) {
  return <div className="mb-6 flex flex-col gap-3" {...props} />
}

export function ComparisonItem(
  props: Omit<ComponentProps<'div'>, 'className'>
) {
  return (
    <div
      className="rounded-lg border border-ocean-100 bg-ocean-50/50 p-4"
      {...props}
    />
  )
}

export function ComparisonItemHeader(
  props: Omit<ComponentProps<'div'>, 'className'>
) {
  return (
    <div
      className="flex flex-wrap items-start justify-between gap-2"
      {...props}
    />
  )
}

export function ComparisonItemTitle(
  props: Omit<ComponentProps<'h4'>, 'className'>
) {
  return (
    <h4 className="font-display font-semibold text-athletic-dark" {...props} />
  )
}

export function ComparisonValue({
  value,
  caption,
}: {
  value: string
  caption?: string | null
}) {
  return (
    <div className="text-right">
      <strong className="text-athletic-primary">{value}</strong>
      {caption && <p className="text-xs text-gray-600">{caption}</p>}
    </div>
  )
}

export function ComparisonDetail({
  spacing = 'none',
  muted = false,
  ...props
}: Omit<ComponentProps<'p'>, 'className'> & {
  spacing?: 'none' | 'small' | 'medium'
  muted?: boolean
}) {
  const margins = { none: '', small: 'mt-1 ', medium: 'mt-2 ' }
  return (
    <p
      className={`${margins[spacing]}text-sm ${muted ? 'text-gray-600' : 'text-gray-700'}`}
      {...props}
    />
  )
}

export function ComparisonAction(
  props: Omit<ComponentProps<'div'>, 'className'>
) {
  return <div className="mt-auto" {...props} />
}
