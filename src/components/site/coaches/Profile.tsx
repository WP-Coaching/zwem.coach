'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import type { ComponentProps, ReactNode } from 'react'

const REVEAL_DISTANCE = 20

export function ProfileRow({
  direction,
  children,
}: {
  direction: 'left' | 'right'
  children: ReactNode
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        translateX: direction === 'left' ? -REVEAL_DISTANCE : REVEAL_DISTANCE,
      }}
      whileInView={{ opacity: 1, translateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="grid md:grid-cols-2 gap-12 items-center"
    >
      {children}
    </motion.div>
  )
}
export function ProfilePhoto({
  reverse = false,
  alt,
  ...props
}: { reverse?: boolean } & Pick<
  ComponentProps<typeof Image>,
  'src' | 'alt' | 'priority'
>) {
  return (
    <div className={reverse ? 'relative order-1 md:order-2' : 'relative'}>
      <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
        <Image
          {...props}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </div>
  )
}
export function ProfileContent({
  reverse = false,
  children,
}: {
  reverse?: boolean
  children: ReactNode
}) {
  return (
    <div {...(reverse ? { className: 'order-2 md:order-1' } : {})}>
      {children}
    </div>
  )
}
export function ProfileName(props: ComponentProps<'h3'>) {
  return (
    <h3
      className="text-3xl font-display font-bold text-athletic-primary mb-4"
      {...props}
    />
  )
}
export function ProfileSubtitle(props: ComponentProps<'h4'>) {
  return (
    <h4
      className="text-xl font-display font-semibold text-gray-700 mb-6"
      {...props}
    />
  )
}
export function ProfileBio(props: ComponentProps<'div'>) {
  return <div className="space-y-4 text-gray-700 leading-relaxed" {...props} />
}
export function ProfileCallout({
  title,
  children,
}: {
  title: ReactNode
  children: ReactNode
}) {
  return (
    <div className="bg-ocean-50 rounded-lg p-6 mt-6">
      <h5 className="font-display font-semibold text-athletic-primary mb-3">
        {title}
      </h5>
      {children}
    </div>
  )
}
export function CalloutParagraph(props: ComponentProps<'p'>) {
  return <p className="mt-3" {...props} />
}
