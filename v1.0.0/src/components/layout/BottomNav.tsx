import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Camera, BookOpen, User } from 'lucide-react'

const navItems = [
  { to: '/', label: '首页', icon: Home },
  { to: '/recognize', label: '识别', icon: Camera },
  { to: '/study', label: '学习', icon: BookOpen },
  { to: '/profile', label: '我的', icon: User },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 md:bottom-6 md:left-1/2 md:-translate-x-1/2">
      <div className="flex items-center justify-between md:justify-center md:gap-1 px-4 md:px-3 pt-2 pb-[env(safe-area-inset-bottom)] md:py-2 bg-white/80 md:bg-white/70 backdrop-blur-2xl border-t border-ink/5 md:border md:border-white/60 md:rounded-full md:shadow-[0_20px_50px_rgba(4,31,20,0.1)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.to
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className="relative flex flex-col md:flex-row items-center justify-center w-16 h-14 md:w-12 md:h-12 md:rounded-full gap-0.5"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="hidden md:block absolute inset-0 bg-ink rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-indicator"
                  className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-ink rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className={`relative z-10 transition-colors duration-300 ${
                  isActive ? 'md:text-white text-ink' : 'text-ink-faint'
                }`}
              />
              <span className={`relative z-10 text-[10px] md:hidden transition-colors duration-300 ${
                isActive ? 'text-ink font-medium' : 'text-ink-faint'
              }`}>
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
