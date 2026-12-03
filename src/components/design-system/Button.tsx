'use client'

import { forwardRef, type ComponentPropsWithoutRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'

const styles = {
  link: 'block w-full bg-gradient-ocean text-white px-4 py-3 rounded-lg font-display font-semibold text-center shadow-ocean hover:shadow-athletic transition-all duration-300 hover:scale-105',
  button:
    'min-w-56 px-7 py-4 rounded-lg font-display shadow-ocean bg-gradient-ocean text-white hover:shadow-athletic transition-all duration-300',
  disabled:
    'block w-full bg-gray-100 text-gray-400 px-4 py-3 rounded-lg font-display font-semibold text-center border-2 border-gray-200 cursor-not-allowed',
}

export const Button = forwardRef<
  HTMLButtonElement,
  Omit<HTMLMotionProps<'button'>, 'className'>
>(
  // React uses the function name for developer tools.
  // eslint-disable-next-line prefer-arrow-callback
  function ButtonControl({ type = 'button', ...props }, ref) {
    return (
      <motion.button
        ref={ref}
        type={type}
        className={styles.button}
        {...props}
      />
    )
  }
)

export const ButtonLink = forwardRef<
  HTMLAnchorElement,
  Omit<
    ComponentPropsWithoutRef<'a'>,
    'className' | 'href' | 'aria-disabled'
  > & { href: string; 'aria-disabled'?: never }
>(
  // eslint-disable-next-line prefer-arrow-callback
  function LinkControl(props, ref) {
    return <a ref={ref} className={styles.link} {...props} />
  }
)

export function DisabledButtonLink({
  children,
}: {
  children: React.ReactNode
}) {
  return <div className={styles.disabled}>{children}</div>
}
