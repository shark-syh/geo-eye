import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Camera, MapPin, BookOpen, TrendingUp, ArrowRight, Sparkles } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { useAppStore } from '@/store/useAppStore'

export default function Home() {
  const { progress } = useAppStore()

  const quickActions = [
    { icon: Camera, label: '拍照识地理', desc: 'AI 识别照片中的地理现象', color: 'from-ink to-ink-light', to: '/recognize' },
    { icon: MapPin, label: '探索地图', desc: '在地图上探索校园知识', color: 'from-[#1A3A2A] to-[#2D5A42]', to: '/explore' },
    { icon: BookOpen, label: '错题本', desc: '复习错题巩固薄弱点', color: 'from-[#2D5A42] to-[#3D7A5A]', to: '/study' },
    { icon: TrendingUp, label: '学习报告', desc: '查看你的学习成长轨迹', color: 'from-[#3D7A5A] to-[#4D9A6A]', to: '/profile' },
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-ink/40" />
          <span className="text-xs tracking-widest text-ink-muted uppercase">GeoEye</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-light tracking-tight leading-[1.2] text-ink mb-5">
          发现身边的
          <br />
          <span className="font-medium">地理之美</span>
        </h1>
        <p className="text-sm md:text-base text-ink-muted max-w-md leading-relaxed mb-8">
          拍一张照片，解锁校园里隐藏的地理知识。让学习从书本走向生活，让每一次探索都充满惊喜。
        </p>
        <Link to="/recognize">
          <Button size="lg">
            <Camera size={18} />
            开始探索
            <ArrowRight size={16} />
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.2, 1] }}
        className="grid grid-cols-2 gap-4"
      >
        {quickActions.map((action, i) => {
          const Icon = action.icon
          return (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05, ease: [0.25, 1, 0.2, 1] }}
            >
              <Link to={action.to}>
                <Card hoverable className="p-6 h-full">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-5 shadow-[0_8px_24px_rgba(4,31,20,0.15)]`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-medium text-ink text-base mb-1.5">{action.label}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{action.desc}</p>
                </Card>
              </Link>
            </motion.div>
          )
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.18, ease: [0.25, 1, 0.2, 1] }}
        className="grid grid-cols-3 gap-4"
      >
        <Card className="p-6 text-center">
          <div className="text-3xl font-light text-ink mb-1">{progress.totalPhotos}</div>
          <div className="text-xs text-ink-muted tracking-wide">识别照片</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-3xl font-light text-ink mb-1">{progress.totalQuizzes}</div>
          <div className="text-xs text-ink-muted tracking-wide">答题数量</div>
        </Card>
        <Card className="p-6 text-center">
          <div className="text-3xl font-light text-ink mb-1">{progress.streakDays}</div>
          <div className="text-xs text-ink-muted tracking-wide">连续天数</div>
        </Card>
      </motion.div>
    </div>
  )
}
