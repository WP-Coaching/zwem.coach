import type { ComponentProps } from 'react'

export function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">{children}</div>
    </div>
  )
}

export function LegalHeading({
  children,
  className = 'mb-6',
  spacing = 'default',
  ...props
}: ComponentProps<'h2'> & { spacing?: 'default' | 'none' }) {
  return (
    <h2
      className={`text-3xl md:text-4xl font-display font-bold text-athletic-dark${spacing !== 'none' && className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </h2>
  )
}

export function LegalText({
  className = '',
  children,
  ...props
}: ComponentProps<'p'>) {
  return (
    <p
      className={`${className ? `${className} ` : ''}text-lg leading-relaxed text-gray-600`}
      {...props}
    >
      {children}
    </p>
  )
}

export function LegalPageHeader({
  title,
  lastUpdated,
  intro,
}: {
  title: string
  lastUpdated: string
  intro: string
}) {
  return (
    <header>
      <h1 className="text-4xl md:text-5xl font-display font-bold text-athletic-dark">
        {title}
      </h1>
      <p className="mt-4 text-sm text-gray-500">{lastUpdated}</p>
      <LegalText className="mt-6">{intro}</LegalText>
    </header>
  )
}

export function LegalSections(props: ComponentProps<'div'>) {
  return <div className="mt-16 space-y-16" {...props} />
}
export function LegalParagraphs({
  styled = false,
  ...props
}: ComponentProps<'div'> & { styled?: boolean }) {
  return (
    <div
      className={
        styled ? 'space-y-4 text-lg leading-relaxed text-gray-600' : 'space-y-4'
      }
      {...props}
    />
  )
}
export function LegalContact(props: ComponentProps<'div'>) {
  return (
    <div
      className="mt-20 border-t border-gray-200 pt-12 space-y-6"
      {...props}
    />
  )
}
export function LegalDescriptionList(props: ComponentProps<'dl'>) {
  return <dl className="space-y-4 text-lg text-gray-600" {...props} />
}
export function LegalTerm(props: ComponentProps<'dt'>) {
  return <dt className="font-semibold text-athletic-dark mb-1" {...props} />
}
export function LegalLink(props: ComponentProps<'a'>) {
  return (
    <a
      className="text-ocean-600 hover:text-ocean-700 underline underline-offset-2 transition-colors"
      {...props}
    />
  )
}
export function LegalNote(props: ComponentProps<'p'>) {
  return <p className="text-sm text-gray-500 mt-6" {...props} />
}
export function LegalItemList(props: ComponentProps<'ul'>) {
  return <ul className="mt-8 space-y-8" {...props} />
}
export function LegalSubheading(props: ComponentProps<'h3'>) {
  return (
    <h3
      className="text-xl font-display font-semibold text-athletic-dark mb-3"
      {...props}
    />
  )
}
export function LegalBulletList({
  inset = false,
  ...props
}: ComponentProps<'ul'> & { inset?: boolean }) {
  return (
    <ul
      className={`${inset ? 'mt-4 ' : ''}list-disc space-y-3 pl-6 text-lg leading-relaxed text-gray-600`}
      {...props}
    />
  )
}
