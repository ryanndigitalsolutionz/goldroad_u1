
import { Loader2 } from 'lucide-react'

export default function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = '',
  onClick,
  ...props
}) {
  const variants = {
    primary: 'bg-[#D4A017] text-[#0A0A0F] hover:bg-[#E5B52D]',
    secondary: 'bg-[#0D7377] text-white hover:bg-[#12868A]',
    outline: 'border border-[#2A2A38] text-[#F5F5F5] hover:bg-[#1A1A24]',
    ghost: 'text-[#F5F5F5] hover:bg-[#1A1A24]',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }

  const sizes = {
    sm: 'px-3 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-base',
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={[
        'inline-flex items-center justify-center gap-2 rounded-lg',
        'font-semibold transition-colors duration-200',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-[#D4A017] focus-visible:ring-offset-2',
        'focus-visible:ring-offset-[#0A0A0F]',
        variants[variant] || variants.primary,
        sizes[size] || sizes.md,
        fullWidth ? 'w-full' : '',
        disabled || loading ? 'cursor-not-allowed opacity-50' : '',
        className,
      ].join(' ')}
      {...props}
    >
      {loading ? (
        <Loader2 size={18} className="animate-spin" />
      ) : leftIcon ? (
        leftIcon
      ) : null}

      {children}

      {!loading && rightIcon}
    </button>
  )
}
