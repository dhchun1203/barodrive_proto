import type { HTMLAttributes, ReactNode } from 'react'

const rhythm = 'py-16 sm:py-20 md:py-24'

type SectionProps = {
  /** Optional absolute background (use BackgroundLayer). */
  background?: ReactNode
  children: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children'>

/**
 * Global vertical rhythm — do not override padding per section.
 * Structure: Section (relative) → BackgroundLayer? + children (typically Container).
 */
export function Section({ background, children, className = '', ...props }: SectionProps) {
  return (
    <section className={`relative ${rhythm} ${className}`.trim()} {...props}>
      {background}
      {children}
    </section>
  )
}
