import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from '@/components/layout/Header'
import BottomNav from '@/components/layout/BottomNav'
import ParticleBackground from '@/components/ui/ParticleBackground'
import Home from '@/pages/Home'
import Explore from '@/pages/Explore'
import Study from '@/pages/Study'
import Profile from '@/pages/Profile'
import Recognize from '@/pages/Recognize'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

const pageTransition = {
  duration: 0.45,
  ease: [0.25, 1, 0.2, 1],
}

function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg relative">
      <ParticleBackground />
      <div className="relative z-10">
        <Header />
        <main className="min-h-screen pt-14 md:pt-16 lg:pt-20 pb-24 md:pb-16 px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={location.pathname}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
                style={{ willChange: 'opacity, transform' }}
              >
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/recognize" element={<Recognize />} />
                  <Route path="/explore" element={<Explore />} />
                  <Route path="/study" element={<Study />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        <BottomNav />
      </div>
    </div>
  )
}

export default App
