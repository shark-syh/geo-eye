import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, Upload, X, ImagePlus, Smartphone } from 'lucide-react'

interface PhotoUploadProps {
  onImageSelect: (imageUrl: string) => void
}

export default function PhotoUpload({ onImageSelect }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [showPicker, setShowPicker] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent))
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setPreview(result)
      onImageSelect(result)
    }
    reader.readAsDataURL(file)
  }, [onImageSelect])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }, [handleFile])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }, [handleFile])

  const clearPreview = useCallback(() => {
    setPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
    if (cameraInputRef.current) cameraInputRef.current.value = ''
  }, [])

  const handleUploadClick = () => {
    if (isMobile) {
      setShowPicker(true)
    } else {
      fileInputRef.current?.click()
    }
  }

  const handleTakePhoto = () => {
    setShowPicker(false)
    setTimeout(() => {
      cameraInputRef.current?.click()
    }, 300)
  }

  const handleChooseFromAlbum = () => {
    setShowPicker(false)
    setTimeout(() => {
      fileInputRef.current?.click()
    }, 300)
  }

  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {preview ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.2, 1] }}
            className="relative"
          >
            <div className="rounded-[24px] overflow-hidden shadow-[0_20px_60px_rgba(4,31,20,0.12)]">
              <img src={preview} alt="预览" className="w-full aspect-[4/3] object-cover" />
            </div>
            <button
              onClick={clearPreview}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center shadow-[0_4px_12px_rgba(4,31,20,0.1)] hover:bg-white transition-colors"
            >
              <X size={18} className="text-ink" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.2, 1] }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={handleUploadClick}
            className={`
              relative cursor-pointer rounded-[24px] border-2 border-dashed transition-all duration-300
              ${isDragging
                ? 'border-ink/40 bg-ink/[0.03] scale-[1.02]'
                : 'border-ink/10 bg-white/40 hover:border-ink/25 hover:bg-white/60'
              }
            `}
          >
            <div className="flex flex-col items-center justify-center py-12 md:py-16 px-6 md:px-8">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-ink/[0.04] flex items-center justify-center mb-4 md:mb-5">
                <ImagePlus size={26} className="text-ink/40 md:w-7 md:h-7" />
              </div>
              <p className="text-base font-medium text-ink mb-1.5">点击上传照片</p>
              <p className="text-sm text-ink-muted">支持 JPG、PNG 格式，最大 10MB</p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/60 border border-white/60">
                  <Camera size={14} className="text-ink/50" />
                  <span className="text-xs text-ink-muted">拍照上传</span>
                </div>
                <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/60 border border-white/60">
                  <Upload size={14} className="text-ink/50" />
                  <span className="text-xs text-ink-muted">从相册选择</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      <AnimatePresence>
        {showPicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setShowPicker(false)}
              className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.4, ease: [0.25, 1, 0.2, 1] }}
              className="fixed left-0 right-0 bottom-0 z-50"
            >
              <div className="bg-white/90 backdrop-blur-2xl rounded-t-[32px] shadow-[0_-10px_40px_rgba(4,31,20,0.12)] border-t border-white/60 overflow-hidden">
                <div className="w-12 h-1 bg-ink/10 rounded-full mx-auto mt-3 mb-1" />
                
                <div className="p-6 space-y-3">
                  <button
                    onClick={handleTakePhoto}
                    className="w-full flex items-center gap-4 p-5 rounded-2xl bg-ink text-white hover:bg-ink-light active:scale-[0.98] transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Smartphone size={22} />
                    </div>
                    <div className="text-left">
                      <div className="text-base font-medium">拍照上传</div>
                      <div className="text-xs text-white/60">调用相机直接拍摄</div>
                    </div>
                  </button>

                  <button
                    onClick={handleChooseFromAlbum}
                    className="w-full flex items-center gap-4 p-5 rounded-2xl bg-white/60 border border-white/60 hover:bg-white/80 active:scale-[0.98] transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-ink/[0.06] flex items-center justify-center">
                      <ImagePlus size={22} className="text-ink/70" />
                    </div>
                    <div className="text-left">
                      <div className="text-base font-medium text-ink">从相册选择</div>
                      <div className="text-xs text-ink-muted">从手机相册选择照片</div>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setShowPicker(false)}
                  className="w-full py-4 text-center text-sm text-ink-muted border-t border-ink/5 hover:text-ink transition-colors pb-[calc(1rem+env(safe-area-inset-bottom))]"
                >
                  取消
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
