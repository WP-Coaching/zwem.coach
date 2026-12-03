import type { ReactNode } from 'react'

export function FeatureContent({
  icon,
  title,
  children,
}: {
  icon: ReactNode
  title: ReactNode
  children: ReactNode
}) {
  return (
    <>
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-2xl font-display font-semibold text-athletic-dark mb-3">
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed">{children}</p>
    </>
  )
}
