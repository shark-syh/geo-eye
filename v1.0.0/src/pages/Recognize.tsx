import { useState, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { Camera, ArrowRight, AlertCircle, RefreshCw } from 'lucide-react'
import PhotoUpload from '@/components/features/PhotoUpload'
import AIRecognizing from '@/components/features/AIRecognizing'
import KnowledgeCardView from '@/components/features/KnowledgeCardView'
import Button from '@/components/ui/Button'
import { useAppStore } from '@/store/useAppStore'
import { analyzeImage } from '@/services/geminiApi'
import { getRandomKnowledgeCard } from '@/data/mockKnowledgeCards'
import type { KnowledgeCard } from '@/types'

export default function Recognize() {
  const { addPhoto } = useAppStore()
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<'upload' | 'recognizing' | 'result'>('upload')
  const [currentCard, setCurrentCard] = useState<KnowledgeCard | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isUsingMock, setIsUsingMock] = useState(false)
  const cardReadyRef = useRef<KnowledgeCard | null>(null)
  const errorRef = useRef<string | null>(null)
  const mockRef = useRef(false)
  const imageRef = useRef<string>('')

  const handleImageSelect = useCallback((url: string) => {
    setImageUrl(url)
    setCurrentCard(null)
    setError(null)
    setIsUsingMock(false)
  }, [])

  const startRecognize = useCallback(async () => {
    if (!imageUrl) return
    setStatus('recognizing')
    setError(null)
    cardReadyRef.current = null
    errorRef.current = null
    mockRef.current = false
    imageRef.current = imageUrl

    ;(async () => {
      let card: KnowledgeCard | null = null
      try {
        card = await analyzeImage(imageUrl)
        mockRef.current = false
      } catch (e) {
        const errorMsg = e instanceof Error ? e.message : '识别失败'
        errorRef.current = errorMsg
        card = getRandomKnowledgeCard()
        mockRef.current = true
      }
      cardReadyRef.current = card
    })()
  }, [imageUrl])

  const handleRecognizeComplete = useCallback(() => {
    const card = cardReadyRef.current
    if (card) {
      setCurrentCard(card)
      if (errorRef.current) setError(errorRef.current)
      setIsUsingMock(mockRef.current)
      setStatus('result')
      try {
        addPhoto({
          id: Date.now().toString(),
          imageUrl: imageRef.current,
          uploadTime: new Date().toISOString(),
          knowledge: card,
        })
      } catch (e) {
        console.warn('保存记录失败:', e)
      }
    } else {
      setTimeout(() => {
        handleRecognizeComplete()
      }, 200)
    }
  }, [addPhoto])

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Camera size={16} className="text-ink/40" />
          <span className="text-xs tracking-widest text-ink-muted uppercase">Recognize</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-light tracking-tight text-ink mb-2">
          拍照<span className="font-medium">识地理</span>
        </h1>
        <p className="text-ink-muted text-sm md:text-base">
          上传一张照片，AI 帮你识别其中的地理现象
        </p>
      </motion.div>

      {status === 'upload' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          <PhotoUpload onImageSelect={handleImageSelect} />

          {imageUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6"
            >
              <Button size="lg" onClick={startRecognize} className="w-full">
                开始识别
                <ArrowRight size={16} />
              </Button>
            </motion.div>
          )}
        </motion.div>
      )}

      {status === 'recognizing' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <AIRecognizing onComplete={handleRecognizeComplete} />
        </motion.div>
      )}

      {status === 'result' && imageUrl && currentCard && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 rounded-xl bg-amber-50/80 border border-amber-100/60 text-amber-700 text-sm mb-6"
            >
              <AlertCircle size={14} />
              <span>{error}，已切换到演示模式</span>
            </motion.div>
          )}

          {isUsingMock && !error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 p-3 rounded-xl bg-sky-50/80 border border-sky-100/60 text-sky-700 text-sm mb-6"
            >
              <RefreshCw size={14} />
              <span>使用演示模式，上传真实照片前请配置 API Key</span>
            </motion.div>
          )}

          <KnowledgeCardView card={currentCard} imageUrl={imageUrl} />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="mt-8 pt-6 border-t border-ink/5"
          >
            <button
              onClick={() => {
                setImageUrl(null)
                setStatus('upload')
                setCurrentCard(null)
                setError(null)
                setIsUsingMock(false)
              }}
              className="w-full py-3.5 rounded-2xl bg-white/60 backdrop-blur-xl border border-white/60 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              再拍一张
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
