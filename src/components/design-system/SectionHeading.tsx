'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function SectionHeading({
  title,
  children,
}: {
  title: ReactNode
  children?: ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      whileInView={{ opacity: 1, translateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-display font-bold text-athletic-dark mb-6">
        {title}
      </h2>
      {children && (
        <p className="text-xl text-gray-700 max-w-3xl mx-auto">{children}</p>
      )}
    </motion.div>
  )
}
