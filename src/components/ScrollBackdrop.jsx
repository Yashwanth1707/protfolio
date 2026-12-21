import { useEffect } from 'react'
import { motion, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion'

/**
 * Smooth scroll-linked + pointer-reactive blurred blue glossy layers on pure black.
 */
const ScrollBackdrop = () => {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    restDelta: 0.0005,
  })

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const orbRawX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth * 0.5 : 640)
  const orbRawY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight * 0.32 : 260)

  const smoothPx = useSpring(pointerX, { stiffness: 45, damping: 24 })
  const smoothPy = useSpring(pointerY, { stiffness: 45, damping: 24 })
  const orbX = useSpring(orbRawX, { stiffness: 85, damping: 26, mass: 0.7 })
  const orbY = useSpring(orbRawY, { stiffness: 85, damping: 26, mass: 0.7 })

  useEffect(() => {
    const handleMove = (event) => {
      pointerX.set(event.clientX / (window.innerWidth || 1) - 0.5)
      pointerY.set(event.clientY / (window.innerHeight || 1) - 0.5)
      orbRawX.set(event.clientX - 220)
      orbRawY.set(event.clientY - 220)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [pointerX, pointerY, orbRawX, orbRawY])

  const y1 = useTransform(smooth, [0, 1], ['0vh', '36vh'])
  const x1 = useTransform(smooth, [0, 1], ['0vw', '14vw'])
  const scale1 = useTransform(smooth, [0, 0.5, 1], [1, 1.15, 0.96])

  const y2 = useTransform(smooth, [0, 1], ['6vh', '-24vh'])
  const x2 = useTransform(smooth, [0, 1], ['0vw', '-16vw'])
  const scale2 = useTransform(smooth, [0, 0.5, 1], [1, 1.1, 1.2])

  const y3 = useTransform(smooth, [0, 1], ['26vh', '-16vh'])
  const x3 = useTransform(smooth, [0, 1], ['-6vw', '14vw'])
  const opacity3 = useTransform(smooth, [0, 0.35, 0.85, 1], [0.28, 0.65, 0.75, 0.45])

  const shiftX1 = useTransform(smoothPx, [-0.5, 0.5], [-40, 40])
  const shiftY1 = useTransform(smoothPy, [-0.5, 0.5], [-30, 30])
  const shiftX2 = useTransform(smoothPx, [-0.5, 0.5], [46, -46])
  const shiftY2 = useTransform(smoothPy, [-0.5, 0.5], [34, -34])

  const dropY1 = useTransform(smooth, [0, 1], [0, -140])
  const dropY2 = useTransform(smooth, [0, 1], [40, -190])
  const dropY3 = useTransform(smooth, [0, 1], [0, -110])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none bg-black"
    >
      {/* Pointer-following glossy sky-to-royal-blue specular glow */}
      <motion.div
        style={{ x: orbX, y: orbY }}
        className="absolute top-0 left-0 w-[460px] h-[460px] rounded-full bg-gradient-to-br from-sky-400/[0.22] via-blue-600/[0.14] to-transparent blur-[95px] will-change-transform"
      />

      {/* Primary sweeping cyan-blue glossy layer */}
      <motion.div style={{ x: shiftX1, y: shiftY1 }} className="absolute inset-0">
        <motion.div
          style={{ x: x1, y: y1, scale: scale1 }}
          animate={{ opacity: [0.82, 1, 0.82] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-36 -left-32 w-[42rem] h-[42rem] rounded-full bg-gradient-to-br from-sky-400/[0.22] via-blue-600/[0.12] to-transparent blur-[125px] will-change-transform"
        />
      </motion.div>

      {/* Counter-drifting royal blue glossy layer */}
      <motion.div style={{ x: shiftX2, y: shiftY2 }} className="absolute inset-0">
        <motion.div
          style={{ x: x2, y: y2, scale: scale2 }}
          animate={{ opacity: [0.78, 1, 0.78] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute top-[18%] -right-40 w-[44rem] h-[36rem] rounded-full bg-gradient-to-tl from-blue-500/[0.24] via-sky-500/[0.12] to-transparent blur-[130px] will-change-transform"
        />
      </motion.div>

      {/* Lower ambient azure glow drifting across scroll */}
      <motion.div
        style={{ x: x3, y: y3, opacity: opacity3 }}
        className="absolute bottom-[-12rem] left-[20%] w-[38rem] h-[38rem] rounded-full bg-gradient-to-tr from-sky-400/[0.20] via-blue-700/[0.14] to-transparent blur-[130px] will-change-transform"
      />

      {/* Subtle drifting diagonal glossy blue light beam */}
      <motion.div
        animate={{ x: ['-30%', '30%', '-30%'], opacity: [0.18, 0.34, 0.18] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[30%] -left-1/4 w-[150%] h-56 -rotate-12 bg-gradient-to-r from-transparent via-sky-400/[0.08] to-transparent blur-[70px] will-change-transform"
      />

      {/* Ambient expanding blue water ripples */}
      {[
        { left: '16%', top: '28%', delay: 0, dur: 9 },
        { left: '78%', top: '62%', delay: 3, dur: 11 },
        { left: '48%', top: '82%', delay: 5.5, dur: 10 },
      ].map((ring, idx) => (
        <motion.div
          key={idx}
          style={{ left: ring.left, top: ring.top }}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={{ scale: [0.2, 2.5], opacity: [0, 0.32, 0] }}
          transition={{
            duration: ring.dur,
            repeat: Infinity,
            delay: ring.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-sky-300/35 shadow-[0_0_24px_rgba(56,189,248,0.18)] will-change-transform"
        />
      ))}

      {/* Sculpted translucent floating 3D water droplets */}
      <motion.div
        style={{ y: dropY1 }}
        className="hidden sm:block absolute top-[18%] right-[9%] will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -18, 0], x: [0, 8, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="water-ambient-drop relative w-16 h-16 opacity-60 will-change-transform"
        />
      </motion.div>

      <motion.div
        style={{ y: dropY2 }}
        className="hidden md:block absolute top-[58%] left-[5%] will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -14, 0], x: [0, -6, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          className="water-ambient-drop relative w-11 h-11 opacity-50 will-change-transform"
        />
      </motion.div>

      <motion.div
        style={{ y: dropY3 }}
        className="hidden sm:block absolute top-[78%] right-[14%] will-change-transform"
      >
        <motion.div
          animate={{ y: [0, -22, 0], x: [0, 10, 0] }}
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut', delay: 2.4 }}
          className="water-ambient-drop relative w-20 h-20 opacity-40 will-change-transform"
        />
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0], x: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="water-ambient-drop absolute top-[34%] left-[12%] w-7 h-7 opacity-45 will-change-transform"
      />

      <div className="absolute inset-0 editorial-grain opacity-25" />
    </div>
  )
}

export default ScrollBackdrop
