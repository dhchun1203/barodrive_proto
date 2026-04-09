import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

const PARTS: { text: string; emphasis: boolean }[] = [
  { text: '길 위의 자신감,', emphasis: false },
  { text: '바로운전연수', emphasis: true },
  { text: '와 함께!', emphasis: false },
]

const CHARS = PARTS.flatMap((p) =>
  Array.from(p.text).map((c) => ({ c, emphasis: p.emphasis })),
)

const FULL_LABEL = '길 위의 자신감, 바로운전연수와 함께!'

/** 쉼표까지(첫 문장) 끝난 뒤 다음 줄부터 「바로운전연수와 함께!」 */
const LINE_BREAK_INDEX = Array.from(PARTS[0].text).length

const FIRST_DELAY_MS = 400
const STEP_MS = 80

type CharItem = { c: string; emphasis: boolean }

function foldRuns(items: CharItem[]) {
  const runs: { emphasis: boolean; text: string }[] = []
  for (const item of items) {
    const last = runs[runs.length - 1]
    if (last && last.emphasis === item.emphasis) {
      last.text += item.c
    } else {
      runs.push({ emphasis: item.emphasis, text: item.c })
    }
  }
  return runs
}

function renderRuns(
  runs: { emphasis: boolean; text: string }[],
  keyPrefix: string,
) {
  return runs.map((run, i) =>
    run.emphasis ? (
      <span key={`${keyPrefix}-e-${i}`} className="hero-highlighter">
        {run.text}
      </span>
    ) : (
      <span key={`${keyPrefix}-n-${i}`}>{run.text}</span>
    ),
  )
}

type HeroTypingHeadingProps = { className?: string }

export function HeroTypingHeading({ className }: HeroTypingHeadingProps) {
  const reduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(0)

  useEffect(() => {
    if (reduceMotion) {
      setVisible(CHARS.length)
      return
    }
    if (visible >= CHARS.length) return
    const delay = visible === 0 ? FIRST_DELAY_MS : STEP_MS
    const id = window.setTimeout(() => setVisible((v) => v + 1), delay)
    return () => window.clearTimeout(id)
  }, [visible, reduceMotion])

  const visibleChars = CHARS.slice(0, visible)
  const line1Chars = visibleChars.slice(0, LINE_BREAK_INDEX)
  const line2Chars = visibleChars.slice(LINE_BREAK_INDEX)
  const line1Runs = foldRuns(line1Chars)
  const line2Runs = foldRuns(line2Chars)
  const showLine2 = visible > LINE_BREAK_INDEX

  return (
    <h1 aria-label={FULL_LABEL} className={className}>
      {renderRuns(line1Runs, 'l1')}
      {showLine2 ? (
        <>
          <br />
          {renderRuns(line2Runs, 'l2')}
        </>
      ) : null}
      {visible > 0 ? (
        <span
          className="ml-0.5 inline-block translate-y-px font-light text-orange-500 tabular-nums animate-hero-caret-blink"
          aria-hidden
        >
          |
        </span>
      ) : null}
    </h1>
  )
}
