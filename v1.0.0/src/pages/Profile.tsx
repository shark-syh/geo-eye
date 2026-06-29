import { motion } from 'framer-motion'
import { User, Award, Calendar, Settings, ChevronRight, BookOpen, Flame, Target, Sparkles } from 'lucide-react'
import Card from '@/components/ui/Card'
import { useAppStore } from '@/store/useAppStore'
import { categoryLabels, type KnowledgeCategory } from '@/types'

export default function Profile() {
  const { progress } = useAppStore()

  const achievements = [
    { id: 1, name: '初次探索', icon: '🌱', unlocked: progress.totalPhotos >= 1, desc: '识别第一张照片' },
    { id: 2, name: '知识猎人', icon: '🔍', unlocked: progress.totalPhotos >= 5, desc: '识别 5 张照片' },
    { id: 3, name: '答题达人', icon: '📝', unlocked: progress.totalQuizzes >= 10, desc: '完成 10 道题' },
    { id: 4, name: '坚持之星', icon: '⭐', unlocked: progress.streakDays >= 7, desc: '连续学习 7 天' },
  ]

  const menuItems = [
    { icon: BookOpen, label: '我的知识卡片', value: `${progress.totalPhotos} 张` },
    { icon: Target, label: '学习目标设置', value: '去设置' },
    { icon: Calendar, label: '学习日历', value: '查看' },
    { icon: Award, label: '成就墙', value: `${achievements.filter(a => a.unlocked).length}/${achievements.length}` },
    { icon: Settings, label: '设置', value: '' },
  ]

  const categories = Object.keys(categoryLabels) as KnowledgeCategory[]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
      >
        <Card className="p-7 bg-gradient-to-br from-ink via-ink-light to-[#2D5A42] text-white border-0 shadow-[0_24px_60px_rgba(4,31,20,0.2)]">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-18 h-18 rounded-[24px] bg-white/15 backdrop-blur-xl flex items-center justify-center border border-white/20">
              <User size={34} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-medium tracking-tight">地理探索者</h2>
              <p className="text-white/60 text-sm mt-0.5">Lv.1 新手上路</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-light mb-1">{progress.totalPhotos}</div>
              <div className="text-xs text-white/60 tracking-wide">知识点</div>
            </div>
            <div>
              <div className="text-2xl font-light mb-1">{progress.totalQuizzes}</div>
              <div className="text-xs text-white/60 tracking-wide">答题数</div>
            </div>
            <div>
              <div className="text-2xl font-light mb-1 flex items-center justify-center gap-1">
                <Flame size={20} className="text-amber-300" />
                {progress.streakDays}
              </div>
              <div className="text-xs text-white/60 tracking-wide">连续天数</div>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.2, 1] }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={16} className="text-ink/40" />
            <h3 className="font-medium text-ink text-base">知识覆盖度</h3>
          </div>
          <div className="space-y-4">
            {categories.map((cat, i) => {
              const value = progress.categoryProgress[cat]
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-ink-muted">{categoryLabels[cat]}</span>
                    <span className="text-xs text-ink-faint">{value}%</span>
                  </div>
                  <div className="h-1.5 bg-ink/[0.06] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.05, ease: [0.25, 1, 0.2, 1] }}
                      className="h-full bg-gradient-to-r from-ink to-ink-light rounded-full"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 1, 0.2, 1] }}
      >
        <h3 className="font-medium text-ink text-base mb-4 px-1">成就徽章</h3>
        <div className="grid grid-cols-4 gap-3">
          {achievements.map((ach, i) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 + i * 0.04, ease: [0.25, 1, 0.2, 1] }}
            >
              <Card className={`p-4 text-center ${!ach.unlocked ? 'opacity-40 grayscale' : ''}`}>
                <div className="text-2xl mb-1.5">{ach.icon}</div>
                <div className="text-xs font-medium text-ink truncate">{ach.name}</div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22, ease: [0.25, 1, 0.2, 1] }}
      >
        <Card className="overflow-hidden divide-y divide-ink/5">
          {menuItems.map((item, i) => {
            const Icon = item.icon
            return (
              <button
                key={i}
                className="w-full flex items-center gap-4 px-6 py-4 hover:bg-ink/[0.02] transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-2xl bg-ink/[0.04] flex items-center justify-center">
                  <Icon size={18} className="text-ink/60" />
                </div>
                <span className="flex-1 text-sm text-ink">{item.label}</span>
                <span className="text-sm text-ink-faint">{item.value}</span>
                <ChevronRight size={16} className="text-ink-faint" />
              </button>
            )
          })}
        </Card>
      </motion.div>
    </div>
  )
}
