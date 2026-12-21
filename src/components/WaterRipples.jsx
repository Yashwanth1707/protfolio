import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Interactive non-blocking water ripple bursts on pointerdown anywhere on the page.
 */
const WaterRipples = () => {
  const [ripples, setRipples] = useState([])
  const timersRef = useRef([])

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (mq?.matches) return

    const handlePointerDown = (event) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      const x = event.clientX
      const y = event.clientY
      setRipples((prev) => [...prev.slice(-4), { id, x, y }])
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id))
        timersRef.current = timersRef.current.filter((t) => t !== timer)
      }, 1250)
      timersRef.current.push(timer)
    }

    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      timersRef.current.forEach((t) => window.clearTimeout(t))
      timersRef.current = []
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden"
    >
      <AnimatePresence>
        {ripples.map((r) => (
          <div key={r.id} className="fixed" style={{ left: r.x, top: r.y }}>
            {/* Primary crisp caustic ring */}
            <motion.span
              initial={{ opacity: 0.72, scale: 0.12 }}
              animate={{ opacity: 0, scale: 3.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-16 -top-16 h-32 w-32 rounded-full border border-sky-300/65 shadow-[0_0_18px_rgba(56,189,248,0.45),inset_0_0_16px_rgba(125,211,252,0.22)]"
            />
            {/* Secondary trailing ripple ring */}
            <motion.span
              initial={{ opacity: 0.48, scale: 0.08 }}
              animate={{ opacity: 0, scale: 2.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -left-14 -top-14 h-28 w-28 rounded-full border border-blue-400/50 shadow-[0_0_12px_rgba(14,165,233,0.35)]"
            />
            {/* Soft blue droplet flash */}
            <motion.span
              initial={{ opacity: 0.45, scale: 0.25 }}
              animate={{ opacity: 0, scale: 1.35 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="absolute -left-5 -top-5 h-10 w-10 rounded-full bg-sky-300/35 blur-md"
            />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default WaterRipples
