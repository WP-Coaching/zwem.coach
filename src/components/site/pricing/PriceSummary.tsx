import type { ReactNode } from 'react'

export function PriceSummary({
  price,
  caption,
}: {
  price: ReactNode
  caption: ReactNode
}) {
  return (
    <div className="bg-white rounded-lg p-4 text-center">
      <p className="text-3xl font-bold text-athletic-dark mb-1">{price}</p>
      <p className="text-sm text-gray-600">{caption}</p>
    </div>
  )
}
