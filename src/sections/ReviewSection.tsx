import useEmblaCarousel from 'embla-carousel-react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { FadeUp } from '../components/motion/FadeUp'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { useFinePointer } from '../hooks/useFinePointer'

type Review = { name: string; tag: string; text: string; tone: string }

const reviews: Review[] = [
  {
    name: '김*○',
    tag: '초보 / 시내 위주',
    text: '긴장이 엄청 났는데, 한 번에 너무 많이 알려주지 않고 쪼개서 알려주셔서 좋았어요.',
    tone: 'from-orange-500/20 via-white to-indigo-500/10',
  },
  {
    name: '이*○',
    tag: '면허 갱신 후 복귀',
    text: '오랜만에 핸들 잡았는데도 무리 없이 리듬을 다시 찾을 수 있었습니다.',
    tone: 'from-emerald-500/15 via-white to-yellow-300/15',
  },
  {
    name: '박*○',
    tag: '주차 집중',
    text: '좁은 공간에서 반복 연습하면서 감이 생겼어요. 설명이 정확해서 이해가 빨랐습니다.',
    tone: 'from-indigo-500/15 via-white to-orange-500/10',
  },
  {
    name: '최*○',
    tag: '고속·외곽',
    text: '합류 구간이 제일 무서웠는데, 시나리오대로 연습하니까 훨씬 덜 무섭더라고요.',
    tone: 'from-orange-500/15 via-white to-emerald-500/10',
  },
]

const AUTOPLAY_MS = 2000

/** 뷰포트가 넓을 때도 총 슬라이드 폭이 충분히 커져 Embla 루프가 안정적으로 켜지도록 한 세트 더 이어붙임 */
const CAROUSEL_SLIDES: Review[] = [...reviews, ...reviews]

export function ReviewSection() {
  const finePointer = useFinePointer()
  const [isMd, setIsMd] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  )
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      setIsMd(mq.matches)
      setPrefersReducedMotion(rm.matches)
    }
    sync()
    mq.addEventListener('change', sync)
    rm.addEventListener('change', sync)
    return () => {
      mq.removeEventListener('change', sync)
      rm.removeEventListener('change', sync)
    }
  }, [])

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    /** flex `gap`은 루프 클런 정렬을 깨뜨릴 수 있어 슬라이드에는 `margin` 사용 */
    skipSnaps: false,
    dragFree: false,
    duration: 30,
  })

  useEffect(() => {
    if (!emblaApi) return

    const tick = () => {
      emblaApi.scrollNext()
    }

    const boot = () => emblaApi.reInit()
    boot()
    const raf = requestAnimationFrame(boot)

    const resized = () => emblaApi.reInit()
    window.addEventListener('resize', resized)

    const autoplayOk = isMd && !prefersReducedMotion
    const intervalId = autoplayOk ? window.setInterval(tick, AUTOPLAY_MS) : undefined

    return () => {
      cancelAnimationFrame(raf)
      if (intervalId !== undefined) window.clearInterval(intervalId)
      window.removeEventListener('resize', resized)
    }
  }, [emblaApi, isMd, prefersReducedMotion])

  return (
    <Section id="reviews" className="bg-neutral-50">
      <Container>
        <FadeUp>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black tracking-tight text-neutral-900 md:text-5xl">
                수강생 후기
              </h2>
              <p className="mt-4 text-base leading-8 text-neutral-500 md:text-lg">
                카드 높이를 맞추고, 긴 문장은 두 줄에서 자연스럽게 끊깁니다.
              </p>
            </div>
            <div className="hidden gap-2 md:flex">
              <motion.button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-sm transition-shadow ${finePointer ? 'hover:border-orange-200 hover:shadow-md' : ''}`}
                aria-label="이전 후기"
                whileHover={finePointer ? { scale: 1.06 } : undefined}
                whileTap={{ scale: 0.94 }}
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>
              <motion.button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 shadow-sm transition-shadow ${finePointer ? 'hover:border-orange-200 hover:shadow-md' : ''}`}
                aria-label="다음 후기"
                whileHover={finePointer ? { scale: 1.06 } : undefined}
                whileTap={{ scale: 0.94 }}
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        </FadeUp>

        {/*
          캐러셀은 부모에 transform(FadeUp)이 있으면 Chrome에서 스크롤 폭/스냅 계산이 어긋날 수 있어 래퍼 없이 둡니다.
        */}
        <div
          className="mt-10 overflow-hidden ps-6 pe-6 md:ps-8 md:pe-8"
          ref={emblaRef}
        >
          <div className="flex">
            {CAROUSEL_SLIDES.map((r, idx) => (
              <div
                key={`${idx}-${r.name}`}
                className="min-w-0 shrink-0 flex-[0_0_100%] me-3 sm:flex-[0_0_55%] sm:me-4 md:flex-[0_0_40%] md:me-5 lg:flex-[0_0_32%]"
              >
                <motion.article
                  className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-[24px] bg-white/90 ring-1 ring-black/5 backdrop-blur-sm"
                  whileHover={
                    finePointer
                      ? { y: -6, transition: { type: 'spring', stiffness: 380, damping: 24 } }
                      : undefined
                  }
                >
                  <div
                    className={`h-36 bg-gradient-to-br ${r.tone}`}
                    aria-hidden
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm font-extrabold text-neutral-900">
                        {r.name}
                      </p>
                      <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700">
                        {r.tag}
                      </span>
                    </div>
                    <p className="mt-4 line-clamp-4 flex-1 text-sm leading-7 text-neutral-600 md:text-base">
                      {r.text}
                    </p>
                    <p className="mt-4 text-xs text-neutral-500">※ 개인 경험에 따른 후기이며 결과는 다를 수 있습니다.</p>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        </div>

        <FadeUp delay={0.12}>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
            <motion.a
              href="https://pf.kakao.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#FEE500] px-6 py-3.5 text-sm font-semibold text-[#3C1E1E] shadow-sm md:min-h-0"
              whileHover={finePointer ? { scale: 1.03, y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              카카오로 상담 예약
            </motion.a>
            <motion.a
              href="tel:1588-0000"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm md:min-h-0"
              whileHover={finePointer ? { scale: 1.03, y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              전화로 예약하기
            </motion.a>
          </div>
        </FadeUp>
      </Container>
    </Section>
  )
}
