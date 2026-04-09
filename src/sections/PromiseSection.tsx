import { motion } from 'framer-motion'
import { useState } from 'react'
import { FadeUp } from '../components/motion/FadeUp'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useFinePointer } from '../hooks/useFinePointer'

type PromiseItem = {
  n: string
  title: string
  desc: string
  kicker: string
  /** 첫 카드(히어로) 전용 내러티브 */
  lead?: string
}

const items: PromiseItem[] = [
  {
    n: '01',
    title: '맞춤 커리큘럼',
    desc: '운전 경험과 목표에 맞춰 단계별로 커스텀합니다.',
    kicker: '초보부터 복귀까지',
    lead: '우리의 첫 약속이 곧 맞춤 커리큘럼',
  },
  {
    n: '02',
    title: '친절 & 책임 강사',
    desc: '차분한 피드백으로 운전에 대한 부담을 줄입니다.',
    kicker: '긴장 완화 코칭',
  },
  {
    n: '03',
    title: '안전 최우선',
    desc: '도로 상황별 대응법을 반복 연습으로 체화합니다.',
    kicker: '방어운전 습관',
  },
  {
    n: '04',
    title: '투명한 안내',
    desc: '일정과 비용, 진행 방식을 명확하게 안내드립니다.',
    kicker: '숨은 비용 없음',
  },
]

const articleBase =
  'flex h-full min-h-0 w-full max-w-full flex-col rounded-[24px] bg-white/90 ring-1 ring-black/5 backdrop-blur-sm'

const scaleSpring = { type: 'spring' as const, stiffness: 420, damping: 28 }

/** 고정 벤토: 01 왼쪽 전체, 02·03 우상단, 04 우하단 병합 */
function gridCellClass(cardIdx: number): string {
  if (cardIdx === 0) {
    return 'md:col-start-1 md:row-start-1 md:row-span-2'
  }
  if (cardIdx === 1) return 'md:col-start-2 md:row-start-1'
  if (cardIdx === 2) return 'md:col-start-3 md:row-start-1'
  return 'md:col-start-2 md:col-span-2 md:row-start-2'
}

export function PromiseSection() {
  const [hovered, setHovered] = useState<number | null>(null)
  const finePointer = useFinePointer()

  return (
    <Section id="promise" className="bg-transparent">
      <Container>
        <FadeUp>
          <SectionHeading
            title="바로운전연수의 약속"
            description="카드처럼 또렷하게, 핵심만 정리했습니다."
            align="center"
          />
        </FadeUp>

        <div
          className="grid min-h-0 grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-2 md:gap-6 md:auto-rows-fr"
          onMouseLeave={() => finePointer && setHovered(null)}
        >
          {items.map((item, idx) => {
            const isHeroContent = idx === 0
            const isHovered = finePointer && hovered === idx
            const isDimmed = finePointer && hovered !== null && !isHovered

            const scale =
              !finePointer || hovered === null ? 1 : isHovered ? 1.045 : 0.94

            return (
              <FadeUp
                key={item.n}
                className={`min-h-0 min-w-0 [contain:layout] ${gridCellClass(idx)}`}
                delay={0.06 * idx}
              >
                <motion.article
                  className={`origin-center will-change-transform ${articleBoxClass(isHeroContent)} ${articleBase}`}
                  initial={false}
                  animate={{
                    scale,
                    zIndex: isHovered ? 2 : 0,
                    boxShadow:
                      !finePointer || hovered === null
                        ? '0 12px 30px rgba(0,0,0,0.08)'
                        : isHovered
                          ? '0 20px 44px rgba(0,0,0,0.14)'
                          : isDimmed
                            ? '0 8px 20px rgba(0,0,0,0.05)'
                            : '0 12px 30px rgba(0,0,0,0.08)',
                  }}
                  transition={scaleSpring}
                  onMouseEnter={() => finePointer && setHovered(idx)}
                >
                  <div>
                    <p className="text-sm font-extrabold text-orange-500">{item.n}</p>
                    <h3
                      className={`mt-2 font-extrabold tracking-tight text-neutral-900 ${
                        isHeroContent
                          ? 'text-2xl md:text-3xl'
                          : 'text-lg md:text-xl'
                      }`}
                    >
                      {item.title}
                    </h3>
                    {item.lead && isHeroContent ? (
                      <p className="mt-3 text-sm font-semibold leading-6 text-orange-600/90 md:text-base md:leading-7">
                        {item.lead}
                      </p>
                    ) : null}
                  </div>
                  <p
                    className={`flex-1 text-neutral-500 ${
                      isHeroContent
                        ? 'mt-5 text-base leading-8 md:mt-6 md:text-lg md:leading-8'
                        : 'mt-3 text-sm leading-7 md:mt-4 md:text-base md:leading-8'
                    }`}
                  >
                    {item.desc}
                  </p>
                  <div
                    className={`rounded-2xl bg-gradient-to-r from-indigo-500/10 via-emerald-500/10 to-yellow-300/20 font-semibold text-neutral-800 ${
                      isHeroContent
                        ? 'mt-6 px-4 py-3 text-sm md:px-5 md:py-3.5 md:text-base'
                        : 'mt-5 px-3 py-2.5 text-xs md:mt-5 md:px-4 md:py-3 md:text-sm'
                    }`}
                  >
                    {item.kicker}
                  </div>
                </motion.article>
              </FadeUp>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}

function articleBoxClass(isHero: boolean): string {
  if (isHero) {
    return 'min-h-[280px] p-6 ring-orange-500/10 md:min-h-0 md:p-10'
  }
  return 'p-6 md:p-6 lg:p-7'
}
