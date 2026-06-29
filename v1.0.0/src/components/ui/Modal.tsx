import { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  children: ReactNode
  footer?: ReactNode
}

export default function Modal({ open, onClose, title, children, footer }: ModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.2, 1] }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-ink/30 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.2, 1] }}
            className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg"
          >
            <div className="mx-4 bg-white/90 backdrop-blur-2xl rounded-[32px] shadow-[0_30px_70px_rgba(4,31,20,0.12)] border border-white/60 overflow-hidden max-h-[85vh] flex flex-col">
              {title && (
                <div className="flex items-center justify-between px-8 py-6 border-b border-ink/5">
                  <h3 className="text-lg font-medium text-ink tracking-tight">{title}</h3>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-2xl text-ink-muted hover:text-ink hover:bg-ink/5 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}
              <div className="px-8 py-6 overflow-y-auto flex-1">{children}</div>
              {footer && (
                <div className="px-8 py-5 border-t border-ink/5 bg-ink/[0.02]">
                  {footer}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
