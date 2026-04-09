import { motion } from 'framer-motion'
import { FadeUp } from '../components/motion/FadeUp'
import { staggerContainer, staggerItem } from '../components/motion/stagger'
import { Container } from '../components/layout/Container'
import { Section } from '../components/layout/Section'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useFinePointer } from '../hooks/useFinePointer'

type Msg = { side: 'left' | 'right'; text: string }

const messages: Msg[] = [
  {
    side: 'left',
    text: '처음이라 도로 나가기가 너무 무서워요. 차분히 배울 수 있을까요?',
  },
  {
    side: 'right',
    text: '네, 기본 조작부터 차근차근 맞춤형으로 진행합니다. 페이스는 학원이 맞춰 드릴게요.',
  },
  {
    side: 'left',
    text: '주차랑 좁은 골목길이 가장 걱정이에요.',
  },
  {
    side: 'right',
    text: '코스를 나눠서 반복 연습하고, 실전 상황별 체크리스트로 정리해 드립니다.',
  },
  {
    side: 'left',
    text: '비용이나 일정은 어떻게 되나요?',
  },
  {
    side: 'right',
    text: '투명하게 안내드리고, 가능한 시간대에 맞춰 유연하게 조율합니다.',
  },
]

export function ChatSection() {
  const finePointer = useFinePointer()

  return (
    <Section id="pricing" className="bg-white">
      <Container>
        <FadeUp>
          <SectionHeading
            align="center"
            title="지금 이런 고민, 혹시 있으신가요?"
            description="카카오톡으로 상담하듯, 흔한 질문을 미리 보여드려요. 모든 대화는 예시이며 실제 상담 내용과 다를 수 있습니다."
          />
        </FadeUp>

        <motion.div
          className="mx-auto max-w-3xl space-y-3 md:space-y-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
        >
          {messages.map((m, i) => {
            const isRight = m.side === 'right'
            return (
              <motion.div
                key={i}
                className={`flex w-full justify-start ${isRight ? 'md:justify-end' : ''}`}
                variants={staggerItem}
              >
                <motion.div
                  className={`max-w-[85%] rounded-full px-4 py-3 text-sm leading-7 md:max-w-[60%] md:text-base ${
                    isRight
                      ? 'bg-orange-500 text-white shadow-[0_10px_28px_rgba(0,0,0,0.18),0_6px_20px_rgba(234,88,12,0.35)]'
                      : 'bg-neutral-100 text-neutral-900 shadow-[0_10px_32px_rgba(0,0,0,0.14),0_4px_12px_rgba(0,0,0,0.06)]'
                  }`}
                  whileHover={finePointer ? { scale: 1.02 } : undefined}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                >
                  {m.text}
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>

        <FadeUp delay={0.14}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            <motion.a
              href="https://pf.kakao.com/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#FEE500] px-6 py-3.5 text-sm font-semibold text-[#3C1E1E] shadow-sm md:min-h-0"
              whileHover={finePointer ? { scale: 1.03, y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              카카오로 바로 문의하기
            </motion.a>
            <motion.a
              href="tel:1588-0000"
              className={`inline-flex min-h-11 items-center justify-center rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-900 shadow-sm transition-shadow md:min-h-0 ${finePointer ? 'hover:shadow-md' : ''}`}
              whileHover={finePointer ? { scale: 1.03, y: -2 } : undefined}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            >
              전화로 연결하기
            </motion.a>
          </div>
        </FadeUp>
      </Container>
    </Section>
  )
}
