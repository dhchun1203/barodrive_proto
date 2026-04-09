import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

const defaultTransition = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

type FadeUpProps = {
  children: ReactNode
  className?: string
  delay?: number
} & Omit<HTMLMotionProps<'div'>, 'children'>

export function FadeUp({ children, className = '', delay = 0, ...props }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ ...defaultTransition, delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
