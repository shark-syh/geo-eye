import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Lightbulb, Target, ArrowRight, CheckCircle2 } from 'lucide-react'
import type { KnowledgeCard as KnowledgeCardType } from '@/types'
import { categoryLabels } from '@/types'
import { useAppStore } from '@/store/useAppStore'
import CollectKnowledgeModal from './CollectKnowledgeModal'
import QuizModal from './QuizModal'

interface Props {
  card: KnowledgeCardType
  imageUrl: string
}

export default function KnowledgeCardView({ card, imageUrl }: Props) {
  const { addMasteredKnowledge, isKnowledgeMastered } = useAppStore()
  const mastered = isKnowledgeMastered(card.id)
  const [collectOpen, setCollectOpen] = useState(false)
  const [quizOpen, setQuizOpen] = useState(false)

  const handleMastered = () => {
    if (!mastered) {
      addMasteredKnowledge(card.id)
    }
    setCollectOpen(true)
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(4,31,20,0.12)] mb-5">
          <img src={imageUrl} alt={card.title} className="w-full aspect-[4/3] object-cover" />
        </div>
        <div className="flex items-center gap-3 mb-3">
          <span className="px-3 py-1 rounded-full bg-ink text-white text-xs font-medium">
            {categoryLabels[card.category]}
          </span>
          <span className="text-xs text-ink-muted">{card.textbookChapter}</span>
          {mastered && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-600 text-xs font-medium">
              已掌握
            </span>
          )}
        </div>
        <h2 className="text-2xl font-medium text-ink tracking-tight">{card.title}</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="p-6 rounded-[24px] bg-white/70 backdrop-blur-xl border border-white/60"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-ink/[0.04] flex items-center justify-center">
            <BookOpen size={16} className="text-ink/60" />
          </div>
          <h3 className="text-sm font-medium text-ink">现象描述</h3>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">{card.phenomenon}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="p-6 rounded-[24px] bg-white/70 backdrop-blur-xl border border-white/60"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-ink/[0.04] flex items-center justify-center">
            <Lightbulb size={16} className="text-ink/60" />
          </div>
          <h3 className="text-sm font-medium text-ink">课本原理</h3>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">{card.principle}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="p-6 rounded-[24px] bg-gradient-to-br from-amber-50/80 to-orange-50/80 backdrop-blur-xl border border-amber-100/60"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center">
            <Target size={16} className="text-white" />
          </div>
          <h3 className="text-sm font-medium text-ink">考点提示</h3>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">{card.examPoint}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="p-6 rounded-[24px] bg-gradient-to-br from-emerald-50/80 to-teal-50/80 backdrop-blur-xl border border-emerald-100/60"
      >
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center">
            <ArrowRight size={16} className="text-white" />
          </div>
          <h3 className="text-sm font-medium text-ink">延伸思考</h3>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">{card.thinking}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex gap-3 pt-2"
      >
        <button
          onClick={handleMastered}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-sm font-medium transition-all ${
            mastered
              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
              : 'bg-white/60 backdrop-blur-xl border border-white/60 text-ink hover:bg-white/80'
          }`}
        >
          <CheckCircle2 size={16} />
          {mastered ? '已掌握' : '已掌握'}
        </button>
        <button
          onClick={() => setQuizOpen(true)}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors shadow-[0_8px_24px_rgba(4,31,20,0.15)]"
        >
          做练习题
          <ArrowRight size={16} />
        </button>
      </motion.div>

      <CollectKnowledgeModal
        open={collectOpen}
        onClose={() => setCollectOpen(false)}
        currentCard={card}
        relatedCategory={card.category}
      />

      <QuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        category={card.category}
        relatedKnowledgeId={card.id}
      />
    </div>
  )
}
