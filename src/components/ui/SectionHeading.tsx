import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  text?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
  id?: string
}

export function SectionHeading({ eyebrow, title, text, align = 'center', tone = 'light', as = 'h2', id }: SectionHeadingProps) {
  const Heading = as
  const centered = align === 'center'

  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}>
      {eyebrow ? (
        <p className={`eyebrow mb-5 ${centered ? 'eyebrow-center' : ''} ${tone === 'dark' ? 'eyebrow-light' : ''}`}>{eyebrow}</p>
      ) : null}
      <Heading id={id} className={`text-[2.1rem] leading-[1.12] md:text-[2.75rem] ${tone === 'dark' ? 'text-ivory' : 'text-navy'}`}>
        {title}
      </Heading>
      {text ? <p className={`mt-5 leading-relaxed ${tone === 'dark' ? 'text-ivory/75' : 'text-grey'}`}>{text}</p> : null}
    </div>
  )
}
