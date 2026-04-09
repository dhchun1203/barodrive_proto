import { useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'

/** HeroTypingHeading과 동일한 리듬 */
const FIRST_DELAY_MS = 400
const STEP_MS = 80

type ScrollTypingHeadingProps = {
  text: string
  className?: string
  as?: 'h2' | 'h3'
}

export function ScrollTypingHeading({
  text,
  className = '',
  as: HeadingTag = 'h3',
}: ScrollTypingHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const chars = useMemo(() => Array.from(text), [text])
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduceMotion) {
      setVisible(chars.length)
      return
    }
    if (visible >= chars.length) return
    const delay = visible === 0 ? FIRST_DELAY_MS : STEP_MS
    const id = window.setTimeout(() => setVisible((v) => v + 1), delay)
    return () => window.clearTimeout(id)
  }, [inView, visible, reduceMotion, chars.length])

  const shown = chars.slice(0, visible).join('')

  return (
    <HeadingTag ref={ref} aria-label={text} className={className}>
      {shown}
      {visible > 0 ? (
        <span
          className="ml-0.5 inline-block translate-y-px font-light text-orange-500 tabular-nums animate-hero-caret-blink"
          aria-hidden
        >
          |
        </span>
      ) : null}
    </HeadingTag>
  )
}
