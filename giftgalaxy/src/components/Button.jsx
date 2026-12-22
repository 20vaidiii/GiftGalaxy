import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-[#E87989] text-white shadow-[0_12px_25px_rgba(232,121,137,0.22)] hover:-translate-y-0.5 hover:bg-[#D96578]',
  gradient:
    'bg-gradient-to-r from-[#F15B70] via-[#E34B9D] to-[#428ED0] text-white shadow-md hover:-translate-y-0.5 hover:shadow-xl',
  secondary:
    'border border-[#E8CFC5] bg-white/85 text-[#604842] hover:border-[#E87989] hover:bg-white',
  ghost:
    'text-[#634C47] hover:bg-[#FDECE7] hover:text-[#D94F71]',
}

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-[15px]',
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
