import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion'
import { LuArrowDown, LuChevronDown } from 'react-icons/lu'
import devHeroCodingImg from '../assets/images/dev_hero_coding_1797782785973.jpg'

const roles = [
  'Full Stack Developer',
  'Agentic Automations & AI Integration',
  'Enterprise Web Platforms',
  'Cross-Platform Mobile Apps',
  'Workflow & Analytics Systems',
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Hero = () => {
  const [imgError, setImgError] = useState(false)
  const [roleIndex, setRoleIndex] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3200)
    return () => clearInterval(interval)
  }, [])

  // Cursor-reactive ambient spotlight glow
  const mouseX = useMotionValue(0.28)
  const mouseY = useMotionValue(0.32)
  const smoothX = useSpring(mouseX, { stiffness: 70, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 70, damping: 24 })
  const glowLeft = useTransform(smoothX, (v) => `${v * 100}%`)
  const glowTop = useTransform(smoothY, (v) => `${v * 100}%`)

  // Subtle interactive 3D tilt on desktop hero image
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 24 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 24 })

  // Scroll-linked parallax on the developer visual
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06])

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set((event.clientX - rect.left) / rect.width)
    mouseY.set((event.clientY - rect.top) / rect.height)
  }

  const handleCardMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 7)
    tiltX.set(-py * 7)
  }

  const handleCardLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-12 overflow-hidden bg-[#09090B]"
    >
      <div aria-hidden="true" className="absolute inset-0 hero-ambient pointer-events-none" />
      <div aria-hidden="true" className="absolute inset-0 editorial-grain opacity-35 pointer-events-none" />

      <motion.div
        aria-hidden="true"
        className="hidden md:block absolute w-[540px] h-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          left: glowLeft,
          top: glowTop,
          background:
            'radial-gradient(circle, rgba(59,130,246,0.14) 0%, rgba(59,130,246,0.03) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-6 md:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Monumental Name + kinetic subtitle */}
          <div className="lg:col-span-7 flex flex-col justify-center min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeEditorial }}
              className="flex items-center gap-3 mb-5 sm:mb-6 text-xs sm:text-sm text-zinc-400"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-400" />
              </span>
              <span className="tracking-wide">
                Available for select full-stack &amp; AI projects
              </span>
            </motion.div>

            <div className="mb-5">
              <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.95] text-[clamp(2.75rem,8vw,6.4rem)]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block hero-name-gradient"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.82, delay: 0.1, ease: easeEditorial }}
                  >
                    Yashwanth G
                  </motion.span>
                </span>
              </h1>

              <div className="min-h-[2.25rem] sm:min-h-[2.75rem] mt-2.5 sm:mt-3 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roles[roleIndex]}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4, ease: easeEditorial }}
                    className="font-display text-lg sm:text-2xl md:text-3xl font-medium text-zinc-300 tracking-tight"
                  >
                    {roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: easeEditorial }}
              className="text-sm sm:text-base md:text-[17px] text-zinc-400 leading-relaxed max-w-[54ch] mb-8 sm:mb-10"
            >
              3+ years crafting scalable web platforms, cross-platform mobile applications,
              agentic automations, and AI-driven analysis pipelines built for real daily operations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.48, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-5 sm:gap-6"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-zinc-100 text-zinc-950 font-semibold text-sm hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]"
              >
                Explore Selected Work
                <LuArrowDown
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="group relative text-sm font-medium text-zinc-300 hover:text-white transition-colors duration-150 py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                Start a conversation
                <span
                  aria-hidden="true"
                  className="block h-px w-full bg-zinc-500 group-hover:bg-blue-400 transition-colors mt-1"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Right column: Dark editorial software developer setup with 3D tilt & parallax */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: easeEditorial }}
            className="lg:col-span-5 flex"
            style={{ perspective: 1000 }}
          >
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                rotateX: smoothTiltX,
                rotateY: smoothTiltY,
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[290px] overflow-hidden rounded-xl bg-[#111114] border border-white/10 will-change-transform"
            >
              {!imgError ? (
                <motion.img
                  src={devHeroCodingImg}
                  alt="Dark minimalist software developer desk setup with ultrawide monitor showing code architecture"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{ y: imageParallaxY, scale: imageScale }}
                  className="w-full h-full object-cover object-center opacity-90 will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0F1117] to-[#09090B] flex items-end p-6">
                  <span className="font-mono text-xs text-zinc-500">
                    Full Stack Engineering Workspace
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/15 to-transparent pointer-events-none"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Full-width quiet hairline summary strip below the split */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62, ease: easeEditorial }}
          className="mt-12 sm:mt-16 md:mt-20 pt-7 sm:pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-medium text-zinc-100 tabular-nums">
              3+
            </p>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Years shipping production software
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-medium text-zinc-100 tabular-nums">
              04
            </p>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Featured system case studies
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-medium text-zinc-100">
              Web &amp; Mobile
            </p>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              React, React Native, Flutter
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-medium text-zinc-100">
              AI &amp; Ops
            </p>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Agentic workflows &amp; analytics
            </p>
          </div>
        </motion.div>

        {/* Quiet animated scroll cue on taller desktop screens */}
        <motion.a
          href="#projects"
          aria-label="Scroll to selected projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-zinc-200 transition-colors mt-8"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <LuChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}

export default Hero
