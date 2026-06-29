import { useEffect, useRef, useState } from 'react'
import { Camera, Sparkles } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { version } from '../../../package.json'

const navItems = [
  { to: '/', label: '首页' },
  { to: '/recognize', label: '识别' },
  { to: '/study', label: '学习' },
  { to: '/profile', label: '我的' },
]

export default function Header() {
  const location = useLocation()
  const navRef = useRef<HTMLDivElement>(null)
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([])
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 })
  const [isVisible, setIsVisible] = useState(false)

  const updateUnderline = () => {
    const activeIndex = navItems.findIndex(item => item.to === location.pathname)
    const activeEl = linkRefs.current[activeIndex]
    const navEl = navRef.current
    if (activeEl && navEl) {
      const navRect = navEl.getBoundingClientRect()
      const linkRect = activeEl.getBoundingClientRect()
      setUnderlineStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      })
      setIsVisible(true)
    }
  }

  useEffect(() => {
    updateUnderline()
    window.addEventListener('resize', updateUnderline)
    return () => window.removeEventListener('resize', updateUnderline)
  }, [location.pathname])

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute -bottom-4 left-0 right-0 h-4 bg-gradient-to-b from-bg via-bg/80 to-transparent pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 md:px-8 py-4 md:py-5">
        <div className="flex items-center justify-between min-h-[44px] md:min-h-[52px]">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-ink flex items-center justify-center shadow-[0_8px_24px_rgba(4,31,20,0.2)]">
              <Camera size={18} className="text-white" />
            </div>
            <span className="text-base font-semibold tracking-[4px] text-ink opacity-90">
              GEO<span className="text-ink/50">EYE</span>
            </span>
          </Link>

          <nav ref={navRef} className="relative hidden lg:flex gap-10 xl:gap-12">
            {navItems.map((item, index) => (
              <Link
                key={item.to}
                ref={(el) => { linkRefs.current[index] = el }}
                to={item.to}
                className={`
                  text-sm font-normal tracking-wide pb-2 transition-colors duration-500
                  ${location.pathname === item.to ? 'text-ink font-medium' : 'text-ink-faint hover:text-ink-muted'}
                `}
              >
                {item.label}
              </Link>
            ))}
            {isVisible && (
              <motion.div
                className="absolute bottom-0 h-[2px] bg-ink rounded-full"
                animate={{
                  left: underlineStyle.left,
                  width: underlineStyle.width,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30,
                }}
              />
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/60 backdrop-blur-xl border border-white/60">
              <Sparkles size={14} className="text-ink/60" />
              <span className="text-xs text-ink-muted tracking-wide">v{version}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
