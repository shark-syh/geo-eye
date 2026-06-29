import { motion } from 'framer-motion'
import { MapPin, Search, Filter, Compass, ArrowRight } from 'lucide-react'
import Card from '@/components/ui/Card'
import { categoryLabels, type KnowledgeCategory } from '@/types'
import { useAppStore } from '@/store/useAppStore'

export default function Explore() {
  const { photos } = useAppStore()

  const categories: { key: KnowledgeCategory; gradient: string }[] = [
    { key: 'atmosphere', gradient: 'from-sky-400 to-sky-500' },
    { key: 'hydrology', gradient: 'from-blue-400 to-blue-500' },
    { key: 'geomorphology', gradient: 'from-amber-400 to-amber-500' },
    { key: 'biology', gradient: 'from-emerald-400 to-emerald-500' },
    { key: 'urban', gradient: 'from-purple-400 to-purple-500' },
    { key: 'agriculture', gradient: 'from-lime-400 to-lime-500' },
  ]

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Compass size={16} className="text-ink/40" />
          <span className="text-xs tracking-widest text-ink-muted uppercase">Explore</span>
        </div>
        <h1 className="text-4xl font-light tracking-tight text-ink mb-5">
          探索<span className="font-medium">校园地理</span>
        </h1>
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              placeholder="搜索地理知识..."
              className="w-full pl-12 pr-5 py-3.5 bg-white/60 backdrop-blur-xl border border-white/60 rounded-2xl text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink/15 transition-all duration-300 shadow-[0_2px_8px_rgba(4,31,20,0.04)]"
            />
          </div>
          <button className="w-12 h-12 flex items-center justify-center bg-white/60 backdrop-blur-xl border border-white/60 rounded-2xl text-ink-muted hover:text-ink hover:border-ink/15 transition-all shadow-[0_2px_8px_rgba(4,31,20,0.04)]">
            <Filter size={18} />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.2, 1] }}
      >
        <Card className="overflow-hidden">
          <div className="aspect-[16/9] bg-gradient-to-br from-emerald-50 via-teal-50 to-sky-50 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-18 h-18 mx-auto mb-4 rounded-[24px] bg-white/80 backdrop-blur-xl flex items-center justify-center shadow-[0_20px_50px_rgba(4,31,20,0.08)] border border-white/60">
                  <Compass size={32} className="text-ink" />
                </div>
                <p className="text-ink font-medium text-base">探索地图</p>
                <p className="text-ink-muted text-sm mt-1">即将接入高德地图</p>
              </div>
            </div>
            <div className="absolute top-5 left-5 flex gap-2 flex-wrap">
              {categories.slice(0, 4).map((cat) => (
                <div key={cat.key} className="flex items-center gap-1.5 bg-white/70 backdrop-blur-xl rounded-full px-3 py-1 border border-white/60 shadow-sm">
                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${cat.gradient}`} />
                  <span className="text-xs text-ink-muted">{categoryLabels[cat.key]}</span>
                </div>
              ))}
            </div>
            {photos.length > 0 && (
              <div className="absolute bottom-5 right-5 bg-white/70 backdrop-blur-xl rounded-full px-3.5 py-1.5 text-xs text-ink-muted border border-white/60 shadow-sm flex items-center gap-1.5">
                <MapPin size={12} />
                {photos.length} 个探索点
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.25, 1, 0.2, 1] }}
      >
        <h3 className="text-lg font-medium text-ink mb-4">知识分类</h3>
        <div className="grid grid-cols-2 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.key}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 + i * 0.04, ease: [0.25, 1, 0.2, 1] }}
            >
              <Card hoverable className="p-5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center shadow-[0_8px_20px_rgba(4,31,20,0.1)]`}>
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-ink text-sm">{categoryLabels[cat.key]}</h4>
                    <p className="text-xs text-ink-muted mt-0.5">
                      {photos.filter(p => p.knowledge.category === cat.key).length} 个知识点
                    </p>
                  </div>
                  <ArrowRight size={16} className="text-ink-faint" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.22, ease: [0.25, 1, 0.2, 1] }}
        className="bg-gradient-to-r from-amber-50/80 to-orange-50/80 backdrop-blur-xl border border-amber-100/60 rounded-[28px] p-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center flex-shrink-0 shadow-[0_8px_20px_rgba(217,119,6,0.2)]">
            <Compass size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-ink text-base mb-1.5">今日推荐探索</h4>
            <p className="text-sm text-ink-muted leading-relaxed">
              去操场看看风向和国旗的关系，试试识别大气地理现象吧！
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
