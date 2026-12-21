import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { LuArrowUp } from 'react-icons/lu'

const RADIUS = 20
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const ScrollToTop = () => {
  const [visible, setVisible] = useState(false)
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollTop}
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Scroll back to top"
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 w-12 h-12 rounded-full bg-[#11131B]/90 backdrop-blur-md border border-white/10 flex items-center justify-center text-sky-300 hover:text-white shadow-[0_10px_30px_-8px_rgba(56,189,248,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="absolute inset-0 -rotate-90 pointer-events-none"
          >
            <defs>
              <linearGradient id="scrollRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="50%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
            <circle
              cx="24"
              cy="24"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={RADIUS}
              fill="none"
              stroke="url(#scrollRingGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              style={{
                pathLength: smoothProgress,
                strokeDasharray: CIRCUMFERENCE,
              }}
            />
          </svg>
          <LuArrowUp className="relative z-10 w-4 h-4" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default ScrollToTop
