import { motion } from 'framer-motion'
import { FadeUp } from '../components/motion/FadeUp'
import { ScrollTypingHeading } from '../components/ScrollTypingHeading'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { useFinePointer } from '../hooks/useFinePointer'

type Row = {
  eyebrow: string
  heading: string
  description: string
  highlight: string
  media: 'map' | 'time' | 'report'
}

const rows: Row[] = [
  {
    eyebrow: 'STEP 01',
    heading: '레벨 진단 & 목표 설정',
    description:
      '현재 실력과 약점을 빠르게 파악하고, 우선순위를 함께 정합니다.',
    highlight: '체감되는 진행 속도를 위해 매 시간마다 목표를 재정렬합니다.',
    media: 'map',
  },
  {
    eyebrow: 'STEP 02',
    heading: '상황별 실전 연습',
    description:
      '시작·변경·합류, 주차, 골목길 등 자주 어려워하는 포인트를 반복합니다.',
    highlight: '같은 실수도 괜찮아요 — 패턴을 바꿀 때까지 옆에서 체크합니다.',
    media: 'time',
  },
  {
    eyebrow: 'STEP 03',
    heading: '복습 리포트로 마무리',
    description:
      '오늘의 강점/보완점을 짧게 정리해 드려 혼자 연습할 때도 방향이 보입니다.',
    highlight: '다음 수업 전까지 “이것만 기억” 체크리스트를 드립니다.',
    media: 'report',
  },
]

function Media({ kind, finePointer }: { kind: Row['media']; finePointer: boolean }) {
  const base =
    'relative aspect-[16/11] w-full overflow-hidden rounded-[24px] bg-gradient-to-br shadow-[0_12px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5'
  const hoverMotion = finePointer ? { scale: 1.02, y: -6 } : undefined

  if (kind === 'map') {
    return (
      <motion.div
        className={`${base} from-orange-500/15 via-white to-indigo-500/15`}
        aria-hidden
        whileHover={hoverMotion}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <div className="absolute inset-6 rounded-2xl bg-white/80 p-4 backdrop-blur-sm">
          <div className="h-2 w-24 rounded-full bg-neutral-200" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-16 rounded-xl bg-orange-500/20" />
            <div className="h-16 rounded-xl bg-neutral-200/70" />
            <div className="h-16 rounded-xl bg-emerald-500/15" />
          </div>
          <div className="mt-4 h-2 w-40 rounded-full bg-neutral-200" />
          <div className="mt-3 h-24 rounded-xl bg-neutral-900/5" />
        </div>
      </motion.div>
    )
  }

  if (kind === 'time') {
    return (
      <motion.div
        className={`${base} from-emerald-500/15 via-white to-yellow-300/20`}
        aria-hidden
        whileHover={hoverMotion}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      >
        <div className="absolute inset-6 flex flex-col justify-between rounded-2xl bg-white/80 p-4 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="h-3 w-28 rounded-full bg-neutral-200" />
            <div className="h-8 w-8 rounded-full bg-orange-500/20" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full rounded-full bg-neutral-200" />
            <div className="h-3 w-[85%] rounded-full bg-neutral-200" />
            <div className="h-3 w-[70%] rounded-full bg-neutral-200" />
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={`${base} from-indigo-500/15 via-white to-orange-500/10`}
      aria-hidden
      whileHover={hoverMotion}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
    >
      <div className="absolute inset-6 rounded-2xl bg-white/80 p-4 backdrop-blur-sm">
        <div className="h-3 w-32 rounded-full bg-neutral-200" />
        <div className="mt-4 space-y-3">
          <div className="h-12 rounded-xl bg-neutral-900/5" />
          <div className="h-12 rounded-xl bg-orange-500/10" />
          <div className="h-12 rounded-xl bg-emerald-500/10" />
        </div>
      </div>
    </motion.div>
  )
}

function FeatureRow({
  row,
  reverse,
  withDivider,
  finePointer,
}: {
  row: Row
  reverse: boolean
  withDivider: boolean
  finePointer: boolean
}) {
  return (
    <div
      className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
        withDivider
          ? 'mt-12 border-t border-black/10 pt-12 md:mt-16 md:pt-16'
          : ''
      }`}
    >
      <div
        className={`order-1 max-w-xl ${reverse ? 'md:order-2 md:justify-self-end' : 'md:order-1'}`}
      >
        <p className="text-sm font-extrabold tracking-wide text-orange-500">
          {row.eyebrow}
        </p>
        <ScrollTypingHeading
          as="h3"
          text={row.heading}
          className="mt-3 text-3xl font-extrabold tracking-tight text-neutral-900 md:text-4xl"
        />
        <p className="mt-4 text-base leading-8 text-neutral-500 md:text-lg">
          {row.description}
        </p>
        <div className="mt-5 rounded-2xl border border-orange-500/20 bg-orange-500/5 px-4 py-3 text-sm font-semibold leading-7 text-neutral-900">
          {row.highlight}
        </div>
      </div>
      <div className={`order-2 ${reverse ? 'md:order-1' : 'md:order-2'}`}>
        <Media kind={row.media} finePointer={finePointer} />
      </div>
    </div>
  )
}

export function FeatureSection() {
  const finePointer = useFinePointer()

  return (
    <Section id="curriculum" className="bg-white">
      <Container>
        <FadeUp>
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <h2 className="text-4xl font-black tracking-tight text-neutral-900 md:text-5xl">
              서비스 안내
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-neutral-500 md:text-lg">
              모든 코스는 동일한 텍스트 구조로 안내드려 읽기 쉽게 유지합니다.
            </p>
          </div>
        </FadeUp>

        <div>
          {rows.map((row, idx) => (
            <FadeUp key={row.eyebrow} delay={0.06 * idx}>
              <FeatureRow
                row={row}
                reverse={idx % 2 === 1}
                withDivider={idx > 0}
                finePointer={finePointer}
              />
            </FadeUp>
          ))}
        </div>
      </Container>
    </Section>
  )
}
