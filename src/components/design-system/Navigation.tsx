import Image from 'next/image'
import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

export function CompactHeader({ children }: { children: ReactNode }) {
  return (
    <header className="bg-gradient-ocean text-white py-10 md:py-14">
      {children}
    </header>
  )
}

export function HeaderBrand({
  href,
  src,
  alt,
}: {
  href: string
  src: string
  alt: string
}) {
  return (
    <Link
      href={href}
      className="mb-5 inline-flex items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <Image
        src={src}
        alt={alt}
        width={200}
        height={34}
        className="h-8 md:h-9 w-auto drop-shadow-sm"
        preload
      />
    </Link>
  )
}

export function HeaderTitle(props: Omit<ComponentProps<'h1'>, 'className'>) {
  return (
    <h1
      className="font-display font-bold text-3xl md:text-5xl mb-3 min-h-[6.75rem] min-[640px]:min-h-0 md:min-h-24 lg:min-h-0"
      {...props}
    />
  )
}

export function HeaderSummary(props: Omit<ComponentProps<'p'>, 'className'>) {
  return (
    <p
      className="text-ocean-50 text-lg max-w-3xl mx-auto mb-5 min-h-[8.75rem] min-[360px]:min-h-[7rem] min-[480px]:min-h-[5.25rem] min-[640px]:min-h-[3.5rem]"
      {...props}
    />
  )
}

export function HeaderAction(props: Omit<ComponentProps<'a'>, 'className'>) {
  return (
    <a
      className="inline-block rounded-lg bg-white px-5 py-3 font-semibold text-athletic-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      {...props}
    />
  )
}

export function PillNavigation({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <nav
      aria-label={label}
      className="mb-6 flex flex-wrap justify-center gap-3"
    >
      {children}
    </nav>
  )
}

export function PillLink({
  href,
  active,
  children,
}: {
  href: string
  active: boolean
  children: ReactNode
}) {
  const base =
    'rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`${base} ${active ? 'border-white bg-white text-athletic-primary' : 'border-white text-white hover:bg-white/20'}`}
    >
      {children}
    </Link>
  )
}

export function TargetLink(props: Omit<ComponentProps<'a'>, 'className'>) {
  return <a className="hidden target:block text-center underline" {...props} />
}
