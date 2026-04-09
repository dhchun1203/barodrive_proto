import type { HTMLAttributes, ReactNode } from 'react'

type BackgroundLayerProps = {
  children: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

/** Absolute decorative layer; keep content in Container above (z-10). */
export function BackgroundLayer({
  children,
  className = '',
  ...props
}: BackgroundLayerProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`.trim()}
      aria-hidden
      {...props}
    >
      {children}
    </div>
  )
}
