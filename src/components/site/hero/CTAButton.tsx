'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'

export function CTAGroup({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {children}
    </div>
  )
}

export function CTASecondaryLink({
  label,
  detail,
  href,
}: {
  label: string
  detail: string
  href: string
}) {
  return (
    <Link
      href={href}
      className="min-w-56 px-7 py-4 rounded-lg font-display border-2 border-white/60 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 hover:border-white transition-all duration-300 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span className="block text-lg font-semibold">{label}</span>
      <span className="block mt-1 text-sm font-normal text-ocean-100">
        {detail}
      </span>
    </Link>
  )
}

export default function CTAButton({
  label,
  detail,
  target,
}: {
  label: string
  detail: string
  target: string
}) {
  return (
    <a
      href={`#${target}`}
      className="min-w-56 px-7 py-4 rounded-lg font-display shadow-ocean bg-gradient-ocean text-white hover:shadow-athletic transition-all duration-300 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span className="block text-lg font-semibold">{label}</span>
      <span className="block mt-1 text-sm font-normal text-ocean-100">
        {detail}
      </span>
    </a>
  )
}
