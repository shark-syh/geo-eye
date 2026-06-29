import { ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onDrag'> {
  variant?: Variant
  size?: Size
  fullWidth?: boolean
}

const variantClasses: Record<Variant, string> = {
  primary: 'bg-ink text-text-inverse shadow-[0_10px_30px_rgba(4,31,20,0.15)] hover:shadow-[0_15px_35px_rgba(4,31,20,0.25)]',
  outline: 'bg-white/60 backdrop-blur-xl text-ink border border-ink/10 hover:bg-white/80',
  ghost: 'bg-transparent text-ink-muted hover:text-ink hover:bg-ink/5',
}

const sizeClasses: Record<Size, string> = {
  sm: 'px-5 py-2 text-xs gap-2 rounded-full',
  md: 'px-7 py-3 text-sm gap-2 rounded-full',
  lg: 'px-9 py-3.5 text-sm gap-2.5 rounded-full',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.25, 1, 0.3, 1] }}
      className={`
        inline-flex items-center justify-center font-medium tracking-wide
        transition-all duration-[0.4s] ease-[cubic-bezier(0.25,1,0.3,1)]
        focus:outline-none focus:ring-2 focus:ring-ink/20
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:y-0 disabled:hover:shadow-none
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...(props as any)}
    >
      {children}
    </motion.button>
  )
}
