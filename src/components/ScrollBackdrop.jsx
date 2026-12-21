import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Scroll-linked atmospheric blurred background layer.
 * Uses GPU-composited transforms (x, y, scale) with calm blue, indigo, and teal hues.
 */
const ScrollBackdrop = () => {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    restDelta: 0.0005,
  })

  // Depth Layer 1: Top-left cool sapphire drift
  const y1 = useTransform(smooth, [0, 1], ['0vh', '38vh'])
  const x1 = useTransform(smooth, [0, 1], ['0vw', '14vw'])
  const scale1 = useTransform(smooth, [0, 0.5, 1], [1, 1.18, 0.95])

  // Depth Layer 2: Right-side calm indigo/violet sweep
  const y2 = useTransform(smooth, [0, 1], ['6vh', '-26vh'])
  const x2 = useTransform(smooth, [0, 1], ['0vw', '-18vw'])
  const scale2 = useTransform(smooth, [0, 0.5, 1], [1, 1.12, 1.24])

  // Depth Layer 3: Lower teal/emerald wash rising subtly as user reaches Projects/Contact
  const y3 = useTransform(smooth, [0, 1], ['28vh', '-18vh'])
  const x3 = useTransform(smooth, [0, 1], ['-8vw', '16vw'])
  const opacity3 = useTransform(smooth, [0, 0.35, 0.85, 1], [0.35, 0.75, 0.85, 0.55])

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Sapphire blurred field */}
      <motion.div
        style={{ x: x1, y: y1, scale: scale1 }}
        className="absolute -top-36 -left-32 w-[38rem] h-[38rem] rounded-full bg-sky-500/[0.11] blur-[120px] will-change-transform"
      />

      {/* Slate-indigo blurred field */}
      <motion.div
        style={{ x: x2, y: y2, scale: scale2 }}
        className="absolute top-[22%] -right-40 w-[40rem] h-[40rem] rounded-full bg-indigo-500/[0.11] blur-[130px] will-change-transform"
      />

      {/* Teal-emerald blurred field */}
      <motion.div
        style={{ x: x3, y: y3, opacity: opacity3 }}
        className="absolute bottom-[-12rem] left-[22%] w-[36rem] h-[36rem] rounded-full bg-teal-500/[0.09] blur-[125px] will-change-transform"
      />

      {/* Subtle architectural dot grain */}
      <div className="absolute inset-0 editorial-grain opacity-30" />
    </div>
  )
}

export default ScrollBackdrop
