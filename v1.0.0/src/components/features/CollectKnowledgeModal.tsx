import { motion } from 'framer-motion'
import { CheckCircle2, Plus, Star, Sparkles } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/store/useAppStore'
import type { KnowledgeCategory, KnowledgeCard, KnowledgePoint } from '@/types'
import { getRelatedKnowledgePoints } from '@/data/knowledgeBank'
import { categoryLabels } from '@/types'

interface Props {
  open: boolean
  onClose: () => void
  currentCard: KnowledgeCard
  relatedCategory: KnowledgeCategory
}

export default function CollectKnowledgeModal({ open, onClose, currentCard, relatedCategory }: Props) {
  const { addCollectedKnowledge, removeCollectedKnowledge, progress } = useAppStore()
  
  const isKnowledgeCollected = (id: string) => {
    return (progress.collectedKnowledgeIds || []).includes(id)
  }
  
  const relatedPoints: KnowledgePoint[] = getRelatedKnowledgePoints(relatedCategory, currentCard.id)

  return (
    <Modal open={open} onClose={onClose}>
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
          className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-200"
        >
          <CheckCircle2 size={32} className="text-white" />
        </motion.div>
        
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-medium text-ink mb-2"
        >
          已掌握！
        </motion.h3>
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-sm text-ink-muted mb-1"
        >
          「{currentCard.title}」已加入你的知识收藏
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-xs font-medium mb-6"
        >
          <Sparkles size={12} />
          {categoryLabels[relatedCategory]} · 推荐相关知识点
        </motion.div>

        <div className="space-y-3 text-left">
          {relatedPoints.map((point, index) => {
            const collected = isKnowledgeCollected(point.id)
            return (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 + index * 0.08 }}
                className={`p-4 rounded-2xl border transition-all ${
                  collected
                    ? 'bg-amber-50/60 border-amber-100'
                    : 'bg-white/60 border-white/60 hover:border-amber-200 hover:bg-white/80'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    collected ? 'bg-amber-100' : 'bg-ink/5'
                  }`}>
                    <Star size={18} className={collected ? 'text-amber-500 fill-amber-500' : 'text-ink/50'} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-ink truncate">{point.title}</h4>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                        point.difficulty === '基础' ? 'bg-green-50 text-green-600' :
                        point.difficulty === '中等' ? 'bg-amber-50 text-amber-600' :
                        'bg-red-50 text-red-600'
                      }`}>
                        {point.difficulty}
                      </span>
                    </div>
                    <p className="text-xs text-ink-muted line-clamp-2 mb-2">{point.summary}</p>
                    <div className="text-[11px] text-ink/40">{point.textbookChapter}</div>
                  </div>
                  <button
                    onClick={() => {
                      if (collected) {
                        removeCollectedKnowledge(point.id)
                      } else {
                        addCollectedKnowledge(point.id)
                      }
                    }}
                    className={`flex-shrink-0 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      collected
                        ? 'bg-amber-100 text-amber-600 hover:bg-amber-200 active:scale-95'
                        : 'bg-ink text-white hover:bg-ink-light active:scale-95'
                    }`}
                  >
                    {collected ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle2 size={12} />
                        已收藏
                      </span>
                    ) : (
                      <span className="flex items-center gap-1">
                        <Plus size={12} />
                        收藏
                      </span>
                    )}
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex gap-3"
        >
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors"
          >
            好的，知道了
          </button>
        </motion.div>
      </div>
    </Modal>
  )
}
