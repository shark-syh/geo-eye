import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Scan, BookOpen, Lightbulb, CheckCircle2 } from 'lucide-react'

const steps = [
  { icon: Scan, label: '图像分析中', desc: '识别照片中的地理要素' },
  { icon: BookOpen, label: '匹配知识库', desc: '关联课本知识点' },
  { icon: Lightbulb, label: '生成知识卡片', desc: '整理考点与延伸思考' },
]

interface Props {
  onComplete?: () => void
}

export default function AIRecognizing({ onComplete }: Props) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  useEffect(() => {
    const timers: NodeJS.Timeout[] = []
    let totalDelay = 600

    steps.forEach((_, index) => {
      const randomDelay = 800 + Math.random() * 1200
      totalDelay += randomDelay
      const timer = setTimeout(() => {
        setCompletedSteps(prev => [...prev, index])
      }, totalDelay)
      timers.push(timer)
    })

    const finishTimer = setTimeout(() => {
      onComplete?.()
    }, totalDelay + 500)
    timers.push(finishTimer)

    return () => {
      timers.forEach(clearTimeout)
    }
  }, [onComplete])

  return (
    <div className="flex flex-col items-center justify-center py-16">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
        className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-ink to-ink-light flex items-center justify-center mb-8 shadow-[0_16px_48px_rgba(4,31,20,0.2)]"
      >
        <Sparkles size={32} className="text-white" />
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-xl font-medium text-ink mb-2"
      >
        AI 正在识别中
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-sm text-ink-muted mb-10"
      >
        请稍候，正在分析照片中的地理现象
      </motion.p>

      <div className="w-full max-w-sm space-y-4">
        {steps.map((step, i) => {
          const Icon = step.icon
          const isCompleted = completedSteps.includes(i)
          const isActive = !isCompleted && (i === 0 || completedSteps.includes(i - 1))

          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.2, duration: 0.5 }}
              className={`flex items-center gap-4 p-4 rounded-2xl backdrop-blur-xl border transition-all duration-500 ${
                isCompleted
                  ? 'bg-emerald-50/60 border-emerald-100'
                  : 'bg-white/60 border-white/60'
              }`}
            >
              <div className={`relative w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                isCompleted ? 'bg-emerald-100' : 'bg-ink/[0.04]'
              }`}>
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  </motion.div>
                ) : (
                  <>
                    <Icon size={18} className={`transition-colors duration-300 ${
                      isActive ? 'text-ink' : 'text-ink/60'
                    }`} />
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-xl border-2 border-ink/30"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    )}
                  </>
                )}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-medium transition-colors duration-300 ${
                  isCompleted ? 'text-emerald-700' : 'text-ink'
                }`}>
                  {step.label}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">{step.desc}</p>
              </div>
              <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500 ${
                isCompleted
                  ? 'bg-emerald-500'
                  : isActive
                    ? 'bg-ink/20'
                    : 'bg-ink/10'
              }`}>
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <CheckCircle2 size={14} className="text-white" />
                  </motion.div>
                ) : isActive ? (
                  <motion.div
                    className="w-2.5 h-2.5 rounded-full bg-ink"
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-ink/30" />
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
