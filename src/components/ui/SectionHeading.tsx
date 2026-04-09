import type { ReactNode } from 'react'

type SectionHeadingProps = {
  title: string
  description?: string
  align?: 'left' | 'center'
  eyebrow?: ReactNode
}

export function SectionHeading({
  title,
  description,
  align = 'left',
  eyebrow,
}: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <div className={`mb-10 md:mb-12 ${alignCls} max-w-3xl`}>
      {eyebrow ? <div className="mb-3">{eyebrow}</div> : null}
      <h2 className="text-4xl font-black tracking-tight text-neutral-900 md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-neutral-500 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  )
}
