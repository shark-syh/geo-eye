import { motion } from 'framer-motion'

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg'
  text?: string
}

export default function Loading({ size = 'md', text }: LoadingProps) {
  const sizeMap = {
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-12 h-12 border-4',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizeMap[size]} border-ink/10 border-t-ink rounded-full`}
      />
      {text && (
        <motion.p
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse' }}
          className="text-sm text-ink-muted"
        >
          {text}
        </motion.p>
      )}
    </div>
  )
}

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`bg-ink/[0.04] rounded-2xl animate-pulse ${className}`} />
  )
}

export function CardSkeleton() {
  return (
    <div className="bg-white/85 backdrop-blur-2xl rounded-[32px] p-6 border border-white/60 shadow-[0_30px_70px_rgba(4,31,20,0.04)]">
      <Skeleton className="h-6 w-2/3 mb-4" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-5" />
      <div className="flex gap-2">
        <Skeleton className="h-6 w-16 rounded-full" />
        <Skeleton className="h-6 w-20 rounded-full" />
      </div>
    </div>
  )
}
