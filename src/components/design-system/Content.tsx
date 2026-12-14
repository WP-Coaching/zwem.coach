import type { ComponentProps } from 'react'

export function Container({
  children,
  className = '',
  align,
  ...props
}: ComponentProps<'div'> & { align?: 'center' }) {
  return (
    <div
      className={`container mx-auto px-4${align === 'center' ? ' text-center' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function PageMain(props: ComponentProps<'main'>) {
  return <main className="min-h-screen" {...props} />
}
