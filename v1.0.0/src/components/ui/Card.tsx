import { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
  glass?: boolean
}

export default function Card({ children, className = '', hoverable = false, onClick, glass = true }: CardProps) {
  return (
    <motion.div
      whileHover={hoverable ? { y: -4, transition: { duration: 0.4, ease: [0.25, 1, 0.3, 1] } } : {}}
      onClick={onClick}
      className={`
        ${glass
          ? 'bg-white/85 backdrop-blur-2xl border border-white/60 shadow-[0_30px_70px_rgba(4,31,20,0.04)]'
          : 'bg-white shadow-md border border-border'
        }
        rounded-[32px]
        ${hoverable || onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
