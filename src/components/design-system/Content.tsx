import type { ComponentProps } from 'react'

export function Container({
  children,
  className = '',
  ...props
}: ComponentProps<'div'>) {
  return (
    <div
      className={`container mx-auto px-4${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function PageMain(props: ComponentProps<'main'>) {
  return <main className="min-h-screen" {...props} />
}
