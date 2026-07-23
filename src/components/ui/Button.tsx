import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  fullWidth?: boolean
}

export function Button({
  children,
  className = '',
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60'

  const variantStyles = {
    primary:
      'bg-slate-900 text-white shadow-[0_14px_35px_-18px_rgba(15,23,42,0.45)] hover:-translate-y-0.5 hover:bg-slate-800',
    secondary:
      'border border-slate-200 bg-white/80 text-slate-700 backdrop-blur hover:border-slate-300 hover:bg-white',
    ghost: 'bg-transparent px-0 text-slate-600 hover:text-slate-900',
  }

  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  )
}
