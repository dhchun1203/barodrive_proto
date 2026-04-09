import type { HTMLAttributes, ReactNode } from 'react'

/** 모바일은 플로팅 CTA가 하단이라 좌우 대칭 `px-6`. `md`부터 우측 레일 여백 `pe-24`, `lg`에서 `px-14`로 정리. */
const base =
  'relative z-10 mx-auto w-full max-w-[1200px] px-6 md:ps-10 md:pe-24 lg:px-14'

type ContainerProps = {
  children: ReactNode
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

export function Container({ children, className = '', ...props }: ContainerProps) {
  return (
    <div className={`${base} ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}
