'use client'

import { motion, type HTMLMotionProps } from 'framer-motion'

const variants = {
  raised:
    'bg-white rounded-xl p-8 shadow-ocean hover:shadow-athletic transition-all duration-300 hover:scale-105',
  outlined: 'bg-white border-2 border-ocean-200 rounded-xl p-8',
  accent: 'bg-ocean-50 border-2 border-athletic-accent rounded-xl p-8',
  interactive:
    'bg-white rounded-2xl shadow-ocean overflow-hidden border-2 border-transparent hover:border-ocean-200 transition-colors flex flex-col h-full',
}

export function Card({
  variant,
  ...props
}: Omit<HTMLMotionProps<'div'>, 'className'> & {
  variant: keyof typeof variants
}) {
  return <motion.div className={variants[variant]} {...props} />
}

// Slots group content without introducing layout boxes or focusable elements.
type CardSlotProps = { children: React.ReactNode }

export function CardHeader({ children }: CardSlotProps) {
  return <div className="contents">{children}</div>
}

export function CardContent({ children }: CardSlotProps) {
  return <div className="contents">{children}</div>
}

export function CardFooter({ children }: CardSlotProps) {
  return <div className="contents">{children}</div>
}

export function CardTitle({
  as: Tag = 'h4',
  children,
}: {
  as?: 'h2' | 'h3' | 'h4'
  children: React.ReactNode
}) {
  return (
    <Tag className="text-2xl font-display font-semibold text-athletic-dark mb-6">
      {children}
    </Tag>
  )
}

export function CardDescription({
  tone = 'default',
  children,
}: {
  tone?: 'default' | 'muted'
  children: React.ReactNode
}) {
  return (
    <p
      className={tone === 'muted' ? 'text-gray-600 mb-4' : 'text-gray-700 mb-4'}
    >
      {children}
    </p>
  )
}
