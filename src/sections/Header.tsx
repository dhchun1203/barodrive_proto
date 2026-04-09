import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Container } from '../components/layout/Container'
import { useFinePointer } from '../hooks/useFinePointer'

const nav = [
  { label: '커리큘럼', href: '#curriculum' },
  { label: '연수가격/신청', href: '#pricing' },
  { label: '연수지역', href: '#regions' },
  { label: '수강생후기', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
] as const

const kakaoHref = 'https://pf.kakao.com/'
const telHref = 'tel:1588-0000'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const finePointer = useFinePointer()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`z-50 w-full transition-[background-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'sticky top-0 isolate bg-orange-100/48 backdrop-blur-xl backdrop-saturate-150 [transform:translateZ(0)] [backface-visibility:hidden]'
          : 'relative bg-white'
      }`}
    >
      <Container className="flex items-center justify-between gap-4 py-4 md:py-5">
        <motion.a
          href="#"
          className="flex items-center gap-2 text-lg font-extrabold text-neutral-900"
          whileHover={finePointer ? { scale: 1.02 } : undefined}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 480, damping: 24 }}
        >
          <span
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-sm text-white transition-shadow ${finePointer ? 'hover:shadow-md hover:shadow-orange-500/25' : ''}`}
          >
            바
          </span>
          바로운전연수
        </motion.a>

        <nav className="hidden items-center gap-8 text-base font-medium text-neutral-700 md:flex">
          {nav.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              className={`group relative text-neutral-700 transition-colors ${finePointer ? 'hover:text-orange-500' : ''}`}
              whileHover={finePointer ? { y: -1 } : undefined}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            >
              {item.label}
              <span
                className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-orange-500 transition-[width] duration-300 ease-out group-hover:w-full"
                aria-hidden
              />
            </motion.a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <motion.a
            whileHover={finePointer ? { scale: 1.02 } : undefined}
            whileTap={{ scale: 0.98 }}
            href={kakaoHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#FEE500] px-4 py-2.5 text-sm font-semibold text-[#3C1E1E] shadow-sm"
          >
            카카오 상담
          </motion.a>
          <motion.a
            whileHover={finePointer ? { scale: 1.02 } : undefined}
            whileTap={{ scale: 0.98 }}
            href={telHref}
            className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm"
          >
            전화 상담
          </motion.a>
        </div>

        <motion.button
          type="button"
          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-800 transition-colors md:hidden ${finePointer ? 'hover:border-orange-200 hover:bg-orange-50/50' : ''}`}
          aria-expanded={open}
          aria-label="메뉴 열기"
          whileTap={{ scale: 0.94 }}
          transition={{ type: 'spring', stiffness: 520, damping: 26 }}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </Container>

      {open ? (
        <div className="border-t border-neutral-100 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-4 text-sm font-medium">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center text-neutral-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={kakaoHref}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex min-h-11 items-center justify-center rounded-full bg-[#FEE500] px-4 py-3 text-sm font-semibold text-[#3C1E1E]"
              onClick={() => setOpen(false)}
            >
              카카오 상담
            </a>
            <a
              href={telHref}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-neutral-900 px-4 py-3 text-sm font-semibold text-white"
              onClick={() => setOpen(false)}
            >
              전화 상담
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
