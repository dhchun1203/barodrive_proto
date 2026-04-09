import { motion } from 'framer-motion'
import { Car, ShieldCheck, Sparkles } from 'lucide-react'
import { HeroTypingHeading } from '../components/HeroTypingHeading'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { useFinePointer } from '../hooks/useFinePointer'

const tags = ['#1:1 맞춤', '#초보환영', '#시내·고속 코스']

export function HeroSection() {
  const finePointer = useFinePointer()

  return (
    <Section id="hero" className="overflow-hidden bg-transparent">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
          <div className="order-1 max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex cursor-default items-center gap-2 rounded-full border border-orange-500/20 bg-white/80 px-3 py-1 text-sm font-semibold text-orange-600 shadow-sm backdrop-blur-sm"
              whileHover={
                finePointer
                  ? { scale: 1.03, boxShadow: '0 8px 24px rgba(249,115,22,0.15)' }
                  : undefined
              }
            >
              <Sparkles className="h-4 w-4" aria-hidden />
              운전이 처음이어도 괜찮아요
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <HeroTypingHeading className="mt-5 text-4xl font-black leading-tight tracking-tight text-neutral-900 md:text-5xl md:leading-[1.08]" />
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-5 text-base leading-8 text-neutral-500 md:text-lg"
            >
              체계적인 커리큘럼과 친절한 강사진이 초보 운전자도 안전하게 도로를
              만날 수 있도록 옆에서 함께합니다.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-7 flex flex-wrap gap-2"
            >
              {tags.map((t) => (
                <motion.span
                  key={t}
                  className={`inline-block cursor-default rounded-full border border-neutral-200 bg-white/90 px-3 py-1.5 text-sm font-medium text-neutral-700 shadow-sm transition-colors ${finePointer ? 'hover:border-orange-200 hover:text-orange-700' : ''}`}
                  whileHover={finePointer ? { scale: 1.05, y: -2 } : undefined}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 22 }}
                >
                  {t}
                </motion.span>
              ))}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <motion.a
                whileHover={finePointer ? { scale: 1.02 } : undefined}
                whileTap={{ scale: 0.98 }}
                href="https://pf.kakao.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-[#FEE500] px-6 py-3.5 text-sm font-semibold text-[#3C1E1E] shadow-sm"
              >
                카카오로 빠른 상담
              </motion.a>
              <motion.a
                whileHover={finePointer ? { scale: 1.02 } : undefined}
                whileTap={{ scale: 0.98 }}
                href="tel:1588-0000"
                className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm"
              >
                전화 상담하기
              </motion.a>
            </motion.div>
            <div className="mt-8 flex items-center gap-3 text-sm text-neutral-600">
              <ShieldCheck className="h-5 w-5 text-emerald-600" aria-hidden />
              <span className="leading-7">안전 교육 · 책임 보험 · 투명한 비용 안내</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="order-2"
          >
            <div className="relative mx-auto max-w-md md:max-w-none">
              <motion.div
                className="rounded-[24px] bg-white/90 p-6 shadow-[0_12px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5 backdrop-blur-sm md:p-8"
                whileHover={finePointer ? { y: -6, scale: 1.01 } : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              >
                <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-neutral-50">
                  <div className="flex flex-col items-center gap-4 text-center">
                    <motion.div
                      className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                      whileHover={finePointer ? { scale: 1.07 } : undefined}
                      transition={{ type: 'spring', stiffness: 380, damping: 18 }}
                    >
                      <Car className="h-12 w-12" aria-hidden />
                    </motion.div>
                    <p className="max-w-[240px] text-sm leading-7 text-neutral-600">
                      오늘의 목표는 &quot;안전하게 한 블록 더&quot; — 부담 없이
                      시작해 보세요.
                    </p>
                  </div>
                </div>
              </motion.div>
              <div className="pointer-events-none absolute -bottom-6 -left-6 hidden h-24 w-24 rounded-3xl bg-yellow-300/40 blur-2xl md:block" />
              <div className="pointer-events-none absolute -right-8 -top-8 hidden h-28 w-28 rounded-full bg-indigo-400/30 blur-2xl md:block" />
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
