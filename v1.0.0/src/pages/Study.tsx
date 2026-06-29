import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, AlertCircle, Star, ChevronRight, Sparkles, Target, TrendingUp, Clock, X, Settings2, ImageOff, Check, RotateCcw, XCircle, ChevronLeft } from 'lucide-react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { useAppStore } from '@/store/useAppStore'
import { categoryLabels, categoryColors, type KnowledgeCategory, type KnowledgePoint } from '@/types'
import { knowledgeBank } from '@/data/knowledgeBank'
import { quizBank, getQuizzesByFilter, getQuizCountByFilter, type QuizFilter } from '@/data/quizBank'
import QuizModal from '@/components/features/QuizModal'
import Modal from '@/components/ui/Modal'
import type { QuizQuestion } from '@/types'
import ReactECharts from 'echarts-for-react'

type Tab = 'quizzes' | 'wrong' | 'collections'

const categoryImages: Record<KnowledgeCategory, string> = {
  atmosphere: 'https://picsum.photos/id/164/800/400',
  hydrology: 'https://picsum.photos/id/10/800/400',
  geomorphology: 'https://picsum.photos/id/29/800/400',
  biology: 'https://picsum.photos/id/15/800/400',
  urban: 'https://picsum.photos/id/1067/800/400',
  agriculture: 'https://picsum.photos/id/140/800/400',
}

const categories: KnowledgeCategory[] = ['atmosphere', 'hydrology', 'geomorphology', 'biology', 'urban', 'agriculture']

export default function Study() {
  const [activeTab, setActiveTab] = useState<Tab>('quizzes')
  const [quizModalOpen, setQuizModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<KnowledgeCategory>('atmosphere')
  const [customModalOpen, setCustomModalOpen] = useState(false)
  const [customQuestions, setCustomQuestions] = useState<QuizQuestion[]>([])
  const [customCategories, setCustomCategories] = useState<KnowledgeCategory[]>(['atmosphere', 'hydrology', 'geomorphology', 'biology', 'urban', 'agriculture'])
  const [customDifficulties, setCustomDifficulties] = useState<('基础' | '中等' | '拔高')[]>(['基础', '中等'])
  const [customCount, setCustomCount] = useState(5)
  const [customShowImage, setCustomShowImage] = useState(false)
  const { progress, removeCollectedKnowledge, removeWrongQuestion } = useAppStore()
  const [wrongQuestions, setWrongQuestions] = useState<QuizQuestion[]>([])
  const [wrongModalOpen, setWrongModalOpen] = useState(false)
  const [currentMonth, setCurrentMonth] = useState(new Date())

  useEffect(() => {
    const syncMonth = () => {
      const now = new Date()
      setCurrentMonth(prev => {
        if (prev.getFullYear() !== now.getFullYear() || prev.getMonth() !== now.getMonth()) {
          return new Date(now.getFullYear(), now.getMonth(), 1)
        }
        return prev
      })
    }
    
    syncMonth()
    
    const checkInterval = setInterval(syncMonth, 60000)
    
    return () => clearInterval(checkInterval)
  }, [])

  const tabs: { key: Tab; label: string; icon: typeof BookOpen }[] = [
    { key: 'quizzes', label: '分类练习', icon: BookOpen },
    { key: 'wrong', label: '错题本', icon: AlertCircle },
    { key: 'collections', label: '收藏', icon: Star },
  ]

  const handleStartQuiz = (category: KnowledgeCategory) => {
    setSelectedCategory(category)
    setCustomQuestions([])
    setQuizModalOpen(true)
  }

  const toggleCategory = (cat: KnowledgeCategory) => {
    setCustomCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const toggleDifficulty = (diff: '基础' | '中等' | '拔高') => {
    setCustomDifficulties(prev =>
      prev.includes(diff) ? prev.filter(d => d !== diff) : [...prev, diff]
    )
  }

  const currentFilter: QuizFilter = {
    categories: customCategories,
    difficulties: customDifficulties,
  }
  const availableCount = getQuizCountByFilter(currentFilter)
  const actualCount = Math.min(customCount, availableCount)

  const handleStartCustomQuiz = () => {
    const questions = getQuizzesByFilter(currentFilter, customCount)
    setCustomQuestions(questions)
    setCustomModalOpen(false)
    setQuizModalOpen(true)
  }

  const getCategoryProgress = (category: KnowledgeCategory) => {
    return progress.categoryProgress[category] || 0
  }

  const getCategoryKnowledgeCount = (category: KnowledgeCategory) => {
    return knowledgeBank[category]?.length || 0
  }

  const getCollectedKnowledgePoints = (): KnowledgePoint[] => {
    const collected = progress.collectedKnowledgeIds || []
    const points: KnowledgePoint[] = []
    Object.values(knowledgeBank).forEach(categoryPoints => {
      categoryPoints.forEach(point => {
        if (collected.includes(point.id)) {
          points.push(point)
        }
      })
    })
    return points
  }

  const collectedPoints = getCollectedKnowledgePoints()

  const getWrongQuestions = (): QuizQuestion[] => {
    const wrongIds = progress.wrongQuestionIds || []
    return quizBank.filter(q => wrongIds.includes(q.id))
  }

  const wrongPoints = getWrongQuestions()

  const handleStartWrongQuiz = () => {
    setWrongQuestions(wrongPoints)
    setWrongModalOpen(true)
  }

  const getCategoryMasteredCount = (category: KnowledgeCategory): number => {
    const photos = progress.categoryPhotos?.[category] || 0
    const progressValue = progress.categoryProgress?.[category] || 0
    if (photos >= 3) return 1
    if (progressValue >= 30) return 1
    return 0
  }

  const totalMastered = categories.reduce((sum, cat) => sum + getCategoryMasteredCount(cat), 0)

  const getLearningHeatmap = () => {
    const days: { date: string; count: number; day: number; isCurrentMonth: boolean }[] = []
    const year = currentMonth.getFullYear()
    const month = currentMonth.getMonth()
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startDayOfWeek = firstDay.getDay()
    
    const learningHistory = progress.learningHistory || {}
    
    const prevMonthLastDay = new Date(year, month, 0).getDate()
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i
      const date = new Date(year, month - 1, day)
      const dateStr = date.toISOString().split('T')[0]
      days.push({ date: dateStr, count: learningHistory[dateStr] || 0, day, isCurrentMonth: false })
    }
    
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i)
      const dateStr = date.toISOString().split('T')[0]
      days.push({ date: dateStr, count: learningHistory[dateStr] || 0, day: i, isCurrentMonth: true })
    }
    
    const remainingDays = 7 - (days.length % 7)
    if (remainingDays < 7) {
      for (let i = 1; i <= remainingDays; i++) {
        const date = new Date(year, month + 1, i)
        const dateStr = date.toISOString().split('T')[0]
        days.push({ date: dateStr, count: learningHistory[dateStr] || 0, day: i, isCurrentMonth: false })
      }
    }
    
    const weeks: typeof days[] = []
    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7))
    }
    
    return weeks
  }

  const heatmapWeeks = getLearningHeatmap()

  const getHeatmapColor = (count: number, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return 'transparent'
    if (count === 0) return '#E5E7EB'
    if (count <= 3) return '#BBF7D0'
    if (count <= 8) return '#86EFAC'
    if (count <= 14) return '#22C55E'
    if (count <= 20) return '#15803D'
    return '#14532D'
  }

  const monthLabel = `${currentMonth.getFullYear()}年${currentMonth.getMonth() + 1}月`

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    const next = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    const today = new Date()
    if (next <= today) {
      setCurrentMonth(next)
    }
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-ink/40" />
          <span className="text-xs tracking-widest text-ink-muted uppercase">Study</span>
        </div>
        <h1 className="text-4xl font-light tracking-tight text-ink mb-2">
          学习<span className="font-medium">中心</span>
        </h1>
        <p className="text-ink-muted text-base">
          已掌握 <span className="text-ink font-medium">{totalMastered}</span> / {categories.length} 个分类，
          完成 <span className="text-ink font-medium">{progress.totalQuizzes}</span> 道题
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.2, 1] }}
        className="grid grid-cols-4 gap-3"
      >
        <Card className="p-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center mb-2.5">
            <Target size={18} className="text-emerald-600" />
          </div>
          <div className="text-2xl font-light text-ink mb-0.5">{progress.totalQuizzes}</div>
          <div className="text-xs text-ink-muted">累计答题</div>
          <div className="mt-2 h-1.5 bg-ink/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${Math.min(100, progress.totalQuizzes * 2)}%` }} />
          </div>
        </Card>

        <Card className="p-4">
          <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center mb-2.5">
            <TrendingUp size={18} className="text-blue-600" />
          </div>
          <div className="text-2xl font-light text-ink mb-0.5">{progress.correctRate}%</div>
          <div className="text-xs text-ink-muted">正确率</div>
          <div className="mt-2 h-1.5 bg-ink/5 rounded-full overflow-hidden">
            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${progress.correctRate}%` }} />
          </div>
        </Card>

        <Card className="p-4">
          <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center mb-2.5">
            <Star size={18} className="text-amber-600" />
          </div>
          <div className="text-2xl font-light text-ink mb-0.5">{totalMastered}</div>
          <div className="text-xs text-ink-muted">已掌握</div>
          <div className="mt-2 h-1.5 bg-ink/5 rounded-full overflow-hidden">
            <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(totalMastered / categories.length) * 100}%` }} />
          </div>
        </Card>

        <Card className="p-4">
          <div className="w-9 h-9 rounded-xl bg-purple-100 flex items-center justify-center mb-2.5">
            <Clock size={18} className="text-purple-600" />
          </div>
          <div className="text-2xl font-light text-ink mb-0.5">{progress.streakDays}</div>
          <div className="text-xs text-ink-muted">连续学习</div>
          <div className="mt-2 h-1.5 bg-ink/5 rounded-full overflow-hidden">
            <div className="h-full bg-purple-400 rounded-full" style={{ width: `${Math.min(100, progress.streakDays * 10)}%` }} />
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.25, 1, 0.2, 1] }}
      >
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-ink">分类学习进度</h3>
            <span className="text-xs text-ink-muted">掌握程度分布</span>
          </div>
          <ReactECharts
            option={{
              tooltip: {
                trigger: 'axis',
                axisPointer: { type: 'shadow' },
                backgroundColor: 'rgba(4, 31, 20, 0.9)',
                textStyle: { color: '#fff', fontSize: 12 },
              },
              grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                top: '3%',
                containLabel: true,
              },
              xAxis: {
                type: 'category',
                data: categories.map(cat => categoryLabels[cat]),
                axisLabel: {
                  fontSize: 10,
                  color: '#6B7280',
                  rotate: 30,
                },
                axisLine: { lineStyle: { color: '#E5E7EB' } },
                axisTick: { show: false },
              },
              yAxis: {
                type: 'value',
                max: 100,
                axisLabel: { fontSize: 10, color: '#6B7280', formatter: '{value}%' },
                splitLine: { lineStyle: { color: '#F3F4F6' } },
              },
              series: [
                {
                  name: '学习进度',
                  type: 'bar',
                  barWidth: '50%',
                  itemStyle: {
                    borderRadius: [4, 4, 0, 0],
                    color: (params: { dataIndex: number }) => {
                      const colors = ['#10B981', '#3B82F6', '#F59E0B', '#22C55E', '#8B5CF6', '#EC4899']
                      return colors[params.dataIndex % colors.length]
                    },
                  },
                  data: categories.map(cat => progress.categoryProgress[cat] || 0),
                  label: {
                    show: true,
                    position: 'top',
                    fontSize: 10,
                    color: '#6B7280',
                    formatter: '{c}%',
                  },
                },
              ],
            }}
            style={{ height: '200px', width: '100%' }}
            opts={{ renderer: 'svg' }}
          />
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16, ease: [0.25, 1, 0.2, 1] }}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-ink">学习热力图</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevMonth}
                className="w-7 h-7 rounded-lg bg-ink/5 hover:bg-ink/10 flex items-center justify-center transition-colors"
              >
                <ChevronLeft size={14} className="text-ink-muted" />
              </button>
              <span className="text-xs text-ink-muted min-w-[70px] text-center">{monthLabel}</span>
              <button
                onClick={handleNextMonth}
                className="w-7 h-7 rounded-lg bg-ink/5 hover:bg-ink/10 flex items-center justify-center transition-colors"
              >
                <ChevronRight size={14} className="text-ink-muted" />
              </button>
            </div>
          </div>
          <div>
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['日', '一', '二', '三', '四', '五', '六'].map((d, i) => (
                <div key={i} className="text-[10px] text-ink-faint text-center">{d}</div>
              ))}
            </div>
            <div className="space-y-1">
              {heatmapWeeks.map((week, weekIndex) => (
                <div key={weekIndex} className="grid grid-cols-7 gap-1">
                  {week.map((day, dayIndex) => (
                    <div
                      key={dayIndex}
                      className="aspect-square rounded-md flex items-center justify-center text-[10px] relative"
                      style={{
                        backgroundColor: getHeatmapColor(day.count, day.isCurrentMonth),
                        color: day.isCurrentMonth && day.count > 8 ? '#fff' : day.isCurrentMonth ? '#6B7280' : 'transparent',
                      }}
                      title={day.isCurrentMonth ? `${day.date}: ${day.count} 次学习` : ''}
                    >
                      {day.isCurrentMonth ? day.day : ''}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 justify-end">
            <span className="text-[10px] text-ink-faint">0</span>
            <div className="flex gap-0.5">
              {[0, 3, 8, 14, 20].map((_, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded-md"
                  style={{
                    backgroundColor: i === 0 ? '#E5E7EB' :
                      i === 1 ? '#BBF7D0' :
                      i === 2 ? '#86EFAC' :
                      i === 3 ? '#22C55E' :
                      '#15803D',
                  }}
                />
              ))}
            </div>
            <span className="text-[10px] text-ink-faint">20+</span>
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-ink">分类掌握情况</h3>
            <span className="text-xs text-ink-muted">答题进度≥30% 或识别≥3次</span>
          </div>
          <div className="space-y-2">
            {categories.map((cat, index) => {
              const photos = progress.categoryPhotos?.[cat] || 0
              const progressValue = progress.categoryProgress?.[cat] || 0
              const mastered = getCategoryMasteredCount(cat) === 1
              const colors = ['#10B981', '#3B82F6', '#F59E0B', '#22C55E', '#8B5CF6', '#EC4899']
              return (
                <div key={cat} className="flex items-center gap-3">
                  <div className="w-16 text-xs text-ink-muted truncate">{categoryLabels[cat]}</div>
                  <div className="flex-1 h-5 bg-ink/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${progressValue}%`, backgroundColor: colors[index] }}
                    />
                  </div>
                  <div className="w-16 text-xs text-right">
                    <span className={progressValue >= 30 ? 'text-emerald-600' : 'text-ink-faint'}>
                      {progressValue}%
                    </span>
                    <span className="text-ink-faint ml-1">({photos}次)</span>
                  </div>
                  {mastered && (
                    <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                      <Check size={12} className="text-emerald-600" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12, ease: [0.25, 1, 0.2, 1] }}
        className="flex gap-1 p-1.5 bg-white/50 backdrop-blur-xl rounded-full border border-white/60 shadow-[0_2px_8px_rgba(4,31,20,0.04)]"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.key
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-sm font-medium transition-all duration-500
                ${isActive
                  ? 'bg-ink text-white shadow-[0_4px_12px_rgba(4,31,20,0.15)]'
                  : 'text-ink-faint hover:text-ink-muted'
                }
              `}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          )
        })}
      </motion.div>

      <AnimatePresence mode="popLayout">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.25, 1, 0.2, 1] }}
          className="space-y-4"
        >
          {activeTab === 'quizzes' && (
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15, ease: [0.25, 1, 0.2, 1] }}
              >
                <Card hoverable onClick={() => setCustomModalOpen(true)} className="p-6 bg-gradient-to-br from-ink to-ink-light text-white cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                      <Settings2 size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-lg mb-1">自定义组卷</h3>
                      <p className="text-white/60 text-sm">选择难度、分类和题目数量，随机抽取练习</p>
                    </div>
                    <ChevronRight size={20} className="text-white/40" />
                  </div>
                </Card>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categories.map((category, index) => {
                const progressVal = getCategoryProgress(category)
                const knowledgeCount = getCategoryKnowledgeCount(category)
                const colorClass = categoryColors[category]

                return (
                  <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.05, ease: [0.25, 1, 0.2, 1] }}
                  >
                    <Card hoverable className="overflow-hidden">
                      <div className="relative h-36 overflow-hidden">
                        <img
                          src={categoryImages[category]}
                          alt={categoryLabels[category]}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none'
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-white font-medium text-lg">{categoryLabels[category]}</h3>
                            <span className={`text-xs px-2.5 py-1 rounded-full ${colorClass}`}>
                              {knowledgeCount} 个知识点
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressVal}%` }}
                                transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.25, 1, 0.2, 1] }}
                                className="h-full bg-white rounded-full"
                              />
                            </div>
                            <span className="text-white/80 text-xs">{progressVal}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-ink-muted">
                              每次随机抽取 3 道题进行练习
                            </p>
                          </div>
                          <Button
                            size="sm"
                            onClick={() => handleStartQuiz(category)}
                          >
                            开始练习
                            <ChevronRight size={14} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
              </div>
            </div>
          )}

          {activeTab === 'wrong' && (
            <div className="space-y-4">
              {wrongPoints.length > 0 ? (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-ink-muted">共 {wrongPoints.length} 道错题</p>
                    <button
                      onClick={handleStartWrongQuiz}
                      className="flex items-center gap-1.5 text-sm font-medium text-ink hover:text-ink-light transition-colors"
                    >
                      <RotateCcw size={14} />
                      全部重做
                    </button>
                  </div>
                  {wrongPoints.map((question, index) => (
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 1, 0.2, 1] }}
                    >
                      <Card hoverable className="p-5">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center flex-shrink-0">
                            <XCircle size={20} className="text-red-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <span className={`text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                                question.difficulty === '基础' ? 'bg-green-50 text-green-600' :
                                question.difficulty === '中等' ? 'bg-amber-50 text-amber-600' :
                                'bg-red-50 text-red-600'
                              }`}>
                                {question.difficulty}
                              </span>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full ${categoryColors[question.category]}`}>
                                {categoryLabels[question.category]}
                              </span>
                            </div>
                            <p className="text-sm text-ink font-medium mb-3 leading-relaxed">{question.question}</p>
                            <div className="flex items-center justify-between">
                              <span className="text-xs text-ink-faint">
                                正确答案：{String.fromCharCode(65 + question.correctIndex)}
                              </span>
                              <button
                                onClick={() => removeWrongQuestion(question.id)}
                                className="flex items-center gap-1 text-xs text-ink-faint hover:text-red-500 transition-colors"
                              >
                                <X size={12} />
                                移除
                              </button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </>
              ) : (
                <Card className="p-14 text-center">
                  <div className="w-18 h-18 mx-auto mb-5 rounded-[24px] bg-amber-50 flex items-center justify-center">
                    <AlertCircle size={28} className="text-amber-500" />
                  </div>
                  <h3 className="font-medium text-ink text-lg mb-2">还没有错题</h3>
                  <p className="text-ink-muted text-sm max-w-xs mx-auto leading-relaxed">
                    做完题后，错题会自动收录到这里，方便你复习巩固
                  </p>
                </Card>
              )}
            </div>
          )}

          {activeTab === 'collections' && (
            <div className="space-y-4">
              {collectedPoints.length > 0 ? (
                collectedPoints.map((point, index) => (
                  <motion.div
                    key={point.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05, ease: [0.25, 1, 0.2, 1] }}
                  >
                    <Card hoverable className="p-5">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center flex-shrink-0">
                          <Star size={20} className="text-amber-500 fill-amber-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium text-ink">{point.title}</h4>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                              point.difficulty === '基础' ? 'bg-green-50 text-green-600' :
                              point.difficulty === '中等' ? 'bg-amber-50 text-amber-600' :
                              'bg-red-50 text-red-600'
                            }`}>
                              {point.difficulty}
                            </span>
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${categoryColors[point.category]}`}>
                              {categoryLabels[point.category]}
                            </span>
                          </div>
                          <p className="text-sm text-ink-muted leading-relaxed mb-3">{point.summary}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-ink-faint">{point.textbookChapter}</span>
                            <button
                              onClick={() => removeCollectedKnowledge(point.id)}
                              className="flex items-center gap-1 text-xs text-ink-faint hover:text-red-500 transition-colors"
                            >
                              <X size={12} />
                              取消收藏
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <Card className="p-14 text-center">
                  <div className="w-18 h-18 mx-auto mb-5 rounded-[24px] bg-amber-50 flex items-center justify-center">
                    <Star size={28} className="text-amber-500" />
                  </div>
                  <h3 className="font-medium text-ink text-lg mb-2">还没有收藏</h3>
                  <p className="text-ink-muted text-sm max-w-xs mx-auto leading-relaxed">
                    拍照识别后，在推荐知识点中点击收藏按钮，重要知识点就会出现在这里
                  </p>
                </Card>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Modal open={customModalOpen} onClose={() => setCustomModalOpen(false)} title="自定义组卷">
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-ink">知识分类</label>
              <button
                onClick={() => setCustomCategories(customCategories.length === categories.length ? [] : [...categories])}
                className="text-xs text-ink-muted hover:text-ink transition-colors"
              >
                {customCategories.length === categories.length ? '全不选' : '全选'}
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map(cat => {
                const selected = customCategories.includes(cat)
                return (
                  <button
                    key={cat}
                    onClick={() => toggleCategory(cat)}
                    className={`p-3 rounded-xl text-left text-sm transition-all border ${
                      selected
                        ? 'bg-ink text-white border-ink'
                        : 'bg-white/60 text-ink border-white/60 hover:border-ink/20'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{categoryLabels[cat]}</span>
                      {selected && <Check size={16} />}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-ink block mb-3">题目难度</label>
            <div className="flex gap-2">
              {(['基础', '中等', '拔高'] as const).map(diff => {
                const selected = customDifficulties.includes(diff)
                return (
                  <button
                    key={diff}
                    onClick={() => toggleDifficulty(diff)}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border ${
                      selected
                        ? diff === '基础' ? 'bg-green-500 text-white border-green-500' :
                          diff === '中等' ? 'bg-amber-500 text-white border-amber-500' :
                          'bg-red-500 text-white border-red-500'
                        : 'bg-white/60 text-ink border-white/60 hover:border-ink/20'
                    }`}
                  >
                    {diff}
                  </button>
                )
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-ink">题目数量</label>
              <span className="text-sm text-ink-muted">{actualCount} 题 / 可用 {availableCount} 题</span>
            </div>
            <input
              type="range"
              min={1}
              max={Math.max(10, availableCount)}
              value={customCount}
              onChange={(e) => setCustomCount(Number(e.target.value))}
              className="w-full h-2 bg-ink/10 rounded-full appearance-none cursor-pointer accent-ink"
            />
            <div className="flex justify-between mt-1.5 text-xs text-ink-faint">
              <span>1 题</span>
              <span>{Math.max(10, availableCount)} 题</span>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl bg-ink/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
                <ImageOff size={18} className="text-ink/60" />
              </div>
              <div>
                <div className="text-sm font-medium text-ink">仅显示文字</div>
                <div className="text-xs text-ink-muted">不显示题目配图，更专注于题目内容</div>
              </div>
            </div>
            <button
              onClick={() => setCustomShowImage(!customShowImage)}
              className={`w-12 h-7 rounded-full transition-colors ${
                !customShowImage ? 'bg-ink' : 'bg-ink/20'
              } relative`}
            >
              <motion.div
                animate={{ x: !customShowImage ? 22 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-5 h-5 bg-white rounded-full shadow"
              />
            </button>
          </div>

          <button
            onClick={handleStartCustomQuiz}
            disabled={customCategories.length === 0 || customDifficulties.length === 0 || actualCount === 0}
            className="w-full py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            开始练习（{actualCount} 题）
          </button>
        </div>
      </Modal>

      <QuizModal
        open={quizModalOpen}
        onClose={() => setQuizModalOpen(false)}
        category={selectedCategory}
        relatedKnowledgeId=""
        questions={customQuestions.length > 0 ? customQuestions : undefined}
        showImage={customQuestions.length > 0 ? customShowImage : true}
        title={customQuestions.length > 0 ? '自定义练习' : undefined}
        count={customQuestions.length > 0 ? customQuestions.length : undefined}
      />

      <QuizModal
        open={wrongModalOpen}
        onClose={() => setWrongModalOpen(false)}
        category={selectedCategory}
        relatedKnowledgeId=""
        questions={wrongQuestions}
        showImage={true}
        title="错题重做"
        count={wrongQuestions.length}
      />
    </div>
  )
}
