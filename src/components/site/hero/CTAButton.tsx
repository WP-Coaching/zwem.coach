'use client'

import { Button } from '@/components/design-system/Button'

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
    <div className="flex justify-center">
      <Button
        onClick={() => {
          const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
          ).matches
          document.getElementById(target)?.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
          })
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="block text-lg font-semibold">{label}</span>
        <span className="block mt-1 text-sm font-normal text-ocean-100">
          {detail}
        </span>
      </Button>
    </div>
  )
}
