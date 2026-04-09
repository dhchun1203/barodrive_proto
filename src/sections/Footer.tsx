import { motion } from 'framer-motion'
import { Container } from '../components/layout/Container'
import { useFinePointer } from '../hooks/useFinePointer'

export function Footer() {
  const finePointer = useFinePointer()

  return (
    <footer className="relative z-[2] bg-neutral-950 text-neutral-100">
      <Container className="py-14 md:py-16">
        {/* Footer uses Container for width alignment; vertical padding is footer-specific (not Section rhythm). */}
        <div className="flex flex-col justify-between gap-10 md:flex-row md:gap-16">
          <div id="regions" className="max-w-xl scroll-mt-[5.5rem]">
            <div className="flex items-center gap-2 text-lg font-extrabold text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-sm">
                바
              </span>
              바로운전연수
            </div>
            <p className="mt-4 text-sm leading-7 text-neutral-300">
              서울시 ○○구 ○○로 00길 00, 2층
              <br />
              사업자등록번호 000-00-00000
            </p>
            <p className="mt-6 text-xs text-neutral-500">
              © {new Date().getFullYear()} Baro Drive. All rights reserved.
            </p>
          </div>

          <div className="max-w-sm">
            <p className="text-sm font-extrabold text-white">고객센터</p>
            <motion.a
              href="tel:1588-0000"
              className={`mt-3 inline-flex min-h-11 items-center text-2xl font-extrabold tracking-tight text-orange-400 transition-colors md:inline-block md:min-h-0 ${finePointer ? 'hover:text-orange-200' : ''}`}
              whileHover={finePointer ? { scale: 1.03, x: 2 } : undefined}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              1588-0000
            </motion.a>
            <p className="mt-3 text-sm leading-7 text-neutral-300">
              평일 09:00–18:00 · 주말 상담 가능(변동)
            </p>
            <motion.a
              href="https://pf.kakao.com/"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#FEE500] px-5 py-3 text-sm font-semibold text-[#3C1E1E] sm:w-auto md:min-h-0 md:px-5 md:py-2.5"
              whileHover={finePointer ? { scale: 1.04, y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            >
              카카오톡 문의
            </motion.a>
          </div>
        </div>

        <div
          id="faq"
          className="mt-14 scroll-mt-[5.5rem] border-t border-white/10 pt-12 md:mt-16 md:pt-14"
        >
          <p className="text-sm font-extrabold text-white">FAQ</p>
          <dl className="mt-6 space-y-8 text-sm leading-7 text-neutral-300">
            <div>
              <dt className="font-semibold text-neutral-100">수업은 몇 시간부터 가능한가요?</dt>
              <dd className="mt-2">
                기본 2시간 단위로 진행하며, 일정에 따라 조율 가능합니다. 상담 시 편한 시간대를 맞춰
                드립니다.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-100">재수강이나 일정 변경은 어떻게 하나요?</dt>
              <dd className="mt-2">
                최소 하루 전까지 연락 주시면 가능한 범위에서 변경해 드립니다. 자세한 규정은 상담 시
                안내해 드립니다.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-100">장롱면허도 가능한가요?</dt>
              <dd className="mt-2">
                가능합니다. 운전 경험이 거의 없는 분께는 기초·도로 연습 비중을 높여 단계적으로
                진행합니다.
              </dd>
            </div>
          </dl>
        </div>
      </Container>
    </footer>
  )
}
