import { ClipboardPenLine, MessageCircle, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import { useFinePointer } from '../hooks/useFinePointer'

const items = [
  {
    label: '신청',
    href: 'https://pf.kakao.com/',
    icon: ClipboardPenLine,
    className: 'bg-orange-500 text-white shadow-lg shadow-orange-500/20',
  },
  {
    label: '카톡',
    href: 'https://pf.kakao.com/',
    icon: MessageCircle,
    className: 'bg-[#FEE500] text-[#3C1E1E]',
  },
  {
    label: '전화',
    href: 'tel:1588-0000',
    icon: Phone,
    className: 'bg-neutral-900 text-white',
  },
] as const

export function FloatingCTA() {
  const finePointer = useFinePointer()

  return (
    <div className="pointer-events-none fixed right-3 z-[70] flex max-w-[calc(100vw-1.5rem)] flex-col gap-3 max-md:bottom-6 max-md:top-auto max-md:translate-y-0 md:top-1/2 md:right-5 md:-translate-y-1/2">
      {items.map((item, idx) => {
        const Icon = item.icon
        return (
          <motion.a
            key={item.label}
            href={item.href}
            target={item.label === '전화' ? undefined : '_blank'}
            rel={item.label === '전화' ? undefined : 'noreferrer'}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.08 * idx, duration: 0.45 }}
            whileHover={finePointer ? { scale: 1.06 } : undefined}
            whileTap={{ scale: 0.96 }}
            className={`pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-full px-3 py-2.5 text-xs font-extrabold shadow-[0_12px_30px_rgba(0,0,0,0.08)] ring-1 ring-black/5 md:h-14 md:w-14 md:justify-center md:gap-0 md:p-0 md:text-sm ${item.className}`}
            aria-label={`${item.label} 바로가기`}
            title={item.label}
          >
            <Icon className="h-5 w-5 shrink-0 md:h-6 md:w-6" aria-hidden />
            <span className="pr-0.5 md:sr-only">{item.label}</span>
          </motion.a>
        )
      })}
    </div>
  )
}
