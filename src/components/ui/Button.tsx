import { ArrowRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

const variants = {
  navy: 'border-navy bg-navy text-ivory hover:border-navy-deep hover:bg-navy-deep',
  'outline-light': 'border-ivory/70 text-ivory hover:border-gold hover:bg-gold hover:text-navy-deep',
  'outline-gold': 'border-gold text-gold-light hover:bg-gold hover:text-navy-deep',
  'outline-navy': 'border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
  gold: 'border-gold bg-gold text-navy-deep hover:border-gold-light hover:bg-gold-light',
} as const

type Variant = keyof typeof variants

const base =
  'group inline-flex min-h-12 items-center justify-center gap-3 border px-7 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60'

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  className?: string
  to?: string
  arrow?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ children, variant = 'navy', className = '', to, arrow = false, type = 'button', ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow ? (
        <ArrowRight size={16} strokeWidth={1.25} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
      ) : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    )
  }
  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
