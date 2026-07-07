import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  to?: string
  href?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}

const variants = {
  primary:
    'bg-gradient-to-r from-amber-glow to-orange-flame text-void font-semibold shadow-[0_0_30px_rgb(245_158_11/0.3)] hover:shadow-[0_0_40px_rgb(245_158_11/0.45)] hover:brightness-110',
  secondary:
    'border border-border bg-surface-elevated text-slate-100 hover:border-amber-glow/40 hover:bg-amber-glow/5',
  ghost: 'text-muted hover:text-amber-glow',
}

export function Button({
  children,
  to,
  href,
  variant = 'primary',
  className = '',
  onClick,
  type = 'button',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm transition-all duration-300'

  const classes = `${base} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  )
}