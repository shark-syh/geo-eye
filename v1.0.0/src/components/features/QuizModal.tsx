import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Trophy, Lightbulb } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import { useAppStore } from '@/store/useAppStore'
import type { QuizQuestion, KnowledgeCategory } from '@/types'
import { getQuizzesByCategory } from '@/data/quizBank'
import { categoryLabels } from '@/types'

interface Props {
  open: boolean
  onClose: () => void
  category: KnowledgeCategory
  relatedKnowledgeId?: string
  questions?: QuizQuestion[]
  showImage?: boolean
  title?: string
  count?: number
}

export default function QuizModal({ open, onClose, category, questions: externalQuestions, showImage = true, title, count = 3 }: Props) {
  const { incrementQuizzes } = useAppStore()
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [answered, setAnswered] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (open) {
      setQuestions([])
      setCurrentIndex(0)
      setSelectedIndex(null)
      setShowResult(false)
      setAnswered(false)
      setCorrectCount(0)
      setFinished(false)
    }
  }, [open])

  const handleStart = () => {
    let qs: QuizQuestion[]
    if (externalQuestions && externalQuestions.length > 0) {
      qs = [...externalQuestions].sort(() => Math.random() - 0.5)
    } else {
      qs = getQuizzesByCategory(category, count)
    }
    setQuestions(qs)
    setCurrentIndex(0)
    setSelectedIndex(null)
    setShowResult(false)
    setAnswered(false)
    setCorrectCount(0)
    setFinished(false)
  }

  const handleSelect = (index: number) => {
    if (answered) return
    setSelectedIndex(index)
  }

  const handleSubmit = () => {
    if (selectedIndex === null || !questions[currentIndex]) return
    
    const isCorrect = selectedIndex === questions[currentIndex].correctIndex
    setAnswered(true)
    setShowResult(true)
    incrementQuizzes(isCorrect, questions[currentIndex].id, questions[currentIndex].category)
    
    if (isCorrect) {
      setCorrectCount(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setSelectedIndex(null)
      setShowResult(false)
      setAnswered(false)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    handleStart()
  }

  const currentQuestion = questions[currentIndex]

  return (
    <Modal open={open} onClose={onClose} title="做练习题">
      <AnimatePresence mode="wait">
        {questions.length === 0 && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-4"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-200">
              <Trophy size={28} className="text-white" />
            </div>
            <h3 className="text-lg font-medium text-ink mb-2">
              {title || `${categoryLabels[category]} · 知识测验`}
            </h3>
            <p className="text-sm text-ink-muted mb-6">
              共 {externalQuestions?.length || count} 道选择题，测试你对本类知识的掌握程度
            </p>
            <button
              onClick={handleStart}
              className="w-full py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors"
            >
              开始答题
            </button>
          </motion.div>
        )}

        {finished && questions.length > 0 && (
          <motion.div
            key="finish"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center py-4"
          >
            <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center shadow-lg ${
              correctCount >= questions.length * 2 / 3
                ? 'bg-gradient-to-br from-emerald-400 to-teal-500 shadow-emerald-200'
                : 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-200'
            }`}>
              <Trophy size={28} className="text-white" />
            </div>
            <h3 className="text-lg font-medium text-ink mb-2">测验完成！</h3>
            <div className="text-4xl font-light text-ink mb-1">
              {correctCount} <span className="text-lg text-ink-muted">/ {questions.length}</span>
            </div>
            <p className="text-sm text-ink-muted mb-6">
              正确率 {Math.round(correctCount / questions.length * 100)}%
              {correctCount === questions.length ? ' · 全部正确，太棒了！' :
               correctCount >= questions.length * 2 / 3 ? ' · 掌握得不错！' :
               ' · 继续加油！'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleRestart}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/60 text-sm font-medium text-ink hover:bg-white/80 transition-colors"
              >
                <RotateCcw size={16} />
                再练一次
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors"
              >
                完成
              </button>
            </div>
          </motion.div>
        )}

        {currentQuestion && !finished && questions.length > 0 && (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-ink-muted">
                第 {currentIndex + 1} / {questions.length} 题
              </span>
              <span className={`text-xs px-2 py-0.5 rounded-md ${
                currentQuestion.difficulty === '基础' ? 'bg-green-50 text-green-600' :
                currentQuestion.difficulty === '中等' ? 'bg-amber-50 text-amber-600' :
                'bg-red-50 text-red-600'
              }`}>
                {currentQuestion.difficulty}
              </span>
            </div>

            <div className="h-1.5 bg-ink/5 rounded-full mb-6 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.3 }}
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
              />
            </div>

            {showImage && currentQuestion.imageUrl && (
              <div className="mb-5 rounded-2xl overflow-hidden bg-ink/5">
                <img
                  src={currentQuestion.imageUrl}
                  alt={currentQuestion.question}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none'
                  }}
                />
              </div>
            )}

            <h4 className="text-base font-medium text-ink mb-5 leading-relaxed">
              {currentQuestion.question}
            </h4>

            <div className="space-y-2.5 mb-6">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedIndex === index
                const isCorrect = index === currentQuestion.correctIndex
                const showCorrect = showResult && isCorrect
                const showWrong = showResult && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(index)}
                    disabled={answered}
                    className={`w-full text-left p-4 rounded-2xl border transition-all ${
                      showCorrect
                        ? 'bg-emerald-50 border-emerald-200'
                        : showWrong
                        ? 'bg-red-50 border-red-200'
                        : isSelected
                        ? 'bg-ink/5 border-ink/20'
                        : 'bg-white/60 border-white/60 hover:border-ink/10 hover:bg-white/80'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-medium ${
                        showCorrect
                          ? 'bg-emerald-500 text-white'
                          : showWrong
                          ? 'bg-red-500 text-white'
                          : isSelected
                          ? 'bg-ink text-white'
                          : 'bg-ink/10 text-ink/60'
                      }`}>
                        {showCorrect ? <CheckCircle2 size={16} /> :
                         showWrong ? <XCircle size={16} /> :
                         String.fromCharCode(65 + index)}
                      </span>
                      <span className={`text-sm pt-0.5 ${
                        showCorrect ? 'text-emerald-700' :
                        showWrong ? 'text-red-700' :
                        'text-ink'
                      }`}>
                        {option}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-4 rounded-2xl mb-5 ${
                  selectedIndex === currentQuestion.correctIndex
                    ? 'bg-emerald-50/80 border border-emerald-100'
                    : 'bg-amber-50/80 border border-amber-100'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    selectedIndex === currentQuestion.correctIndex
                      ? 'bg-emerald-100'
                      : 'bg-amber-100'
                  }`}>
                    {selectedIndex === currentQuestion.correctIndex ? (
                      <CheckCircle2 size={16} className="text-emerald-600" />
                    ) : (
                      <Lightbulb size={16} className="text-amber-600" />
                    )}
                  </div>
                  <div>
                    <div className={`text-sm font-medium mb-1 ${
                      selectedIndex === currentQuestion.correctIndex
                        ? 'text-emerald-700'
                        : 'text-amber-700'
                    }`}>
                      {selectedIndex === currentQuestion.correctIndex ? '回答正确！' : '答错了，正确答案是 ' + String.fromCharCode(65 + currentQuestion.correctIndex)}
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="flex gap-3">
              {!answered ? (
                <button
                  onClick={handleSubmit}
                  disabled={selectedIndex === null}
                  className="flex-1 py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  确认答案
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-ink text-white text-sm font-medium hover:bg-ink-light transition-colors"
                >
                  {currentIndex < questions.length - 1 ? (
                    <>
                      下一题
                      <ChevronRight size={16} />
                    </>
                  ) : (
                    '查看成绩'
                  )}
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Modal>
  )
}
