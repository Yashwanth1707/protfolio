import { useState, useEffect, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { usePointerGlow } from '@/lib/usePointerGlow'
import erpImage from '../assets/images/project_erp_portal_1797831172520.jpg'
import marketingImage from '../assets/images/project_adops_dashboard_1797831173129.jpg'
import whatsappImage from '../assets/images/project_whatsapp_sales_1797831171804.jpg'
import workflowImage from '../assets/images/project_agentic_workflow_1797831174487.jpg'

const showcaseItems = [
  {
    index: '01',
    label: 'ERP Portal',
    category: 'Enterprise Web Platform',
    title: 'Institutional ERP & Innovation Portal',
    stack: 'React · Express · PostgreSQL',
    image: erpImage,
    alt: 'Institutional ERP portal with scheduling and QR attendance verification',
  },
  {
    index: '02',
    label: 'AdOps',
    category: 'Marketing Control Plane',
    title: 'Unified Marketing & Ad Operations',
    stack: 'React · Node.js · AdMob APIs',
    image: marketingImage,
    alt: 'Marketing analytics and ad operations control plane dashboard',
  },
  {
    index: '03',
    label: 'WhatsApp',
    category: 'Mobile & Sales Automation',
    title: 'Sales Tracking & WhatsApp Automation',
    stack: 'React Native · Docker · OpenWA',
    image: whatsappImage,
    alt: 'Sales tracking and WhatsApp automation dashboard on laptop and phone',
  },
  {
    index: '04',
    label: 'AI Flows',
    category: 'Systems & AI Integration',
    title: 'Agentic Workflow Automation',
    stack: 'Webhooks · PostgreSQL · LLMs',
    image: workflowImage,
    alt: 'Agentic workflow automation pipeline diagram displayed on studio monitor',
  },
]

const AUTO_DELAY_MS = 4600

const HeroShowcase = () => {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const handleGlow = usePointerGlow()

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothTiltX = useSpring(tiltX, { stiffness: 190, damping: 24 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 190, damping: 24 })

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % showcaseItems.length)
    }, AUTO_DELAY_MS)
    return () => window.clearInterval(timer)
  }, [paused])

  const handleMove = useCallback(
    (event) => {
      handleGlow(event)
      const rect = event.currentTarget.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      tiltY.set(px * 9)
      tiltX.set(-py * 7)
    },
    [handleGlow, tiltX, tiltY]
  )

  const handleLeave = useCallback(() => {
    tiltX.set(0)
    tiltY.set(0)
    setPaused(false)
  }, [tiltX, tiltY])

  const goPrev = () => {
    setActive((prev) => (prev - 1 + showcaseItems.length) % showcaseItems.length)
  }

  const goNext = () => {
    setActive((prev) => (prev + 1) % showcaseItems.length)
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={handleLeave}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative w-full flex flex-col gap-4 select-none"
      style={{ perspective: 1200 }}
    >
      {/* Breathing cyan-blue-indigo liquid halo */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.72, 0.35], scale: [0.95, 1.05, 0.95] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-sky-500/30 via-blue-600/25 to-teal-400/25 blur-3xl"
      />

      {/* Interactive 3D stacked card stage */}
      <motion.div
        onPointerMove={handleMove}
        style={{
          rotateX: smoothTiltX,
          rotateY: smoothTiltY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/10.5] xl:aspect-[16/9.8] will-change-transform"
      >
        {showcaseItems.map((item, idx) => {
          const offset = (idx - active + showcaseItems.length) % showcaseItems.length
          const isFront = offset === 0

          // Position front card sharply; fan remaining cards neatly behind with 3D depth
          const yOffset = offset === 0 ? 0 : offset === 1 ? -14 : offset === 2 ? -26 : -34
          const xOffset = offset === 0 ? 0 : offset === 1 ? 10 : offset === 2 ? 18 : 24
          const scale = offset === 0 ? 1 : offset === 1 ? 0.95 : offset === 2 ? 0.9 : 0.86
          const rotateZ = offset === 0 ? 0 : offset === 1 ? 1.8 : offset === 2 ? 3.2 : 4.2
          const opacity = offset === 0 ? 1 : offset === 1 ? 0.52 : offset === 2 ? 0.28 : 0.08
          const zIndex = showcaseItems.length - offset

          return (
            <motion.a
              key={item.index}
              href="#projects"
              onClick={(e) => {
                if (!isFront) {
                  e.preventDefault()
                  setActive(idx)
                }
              }}
              animate={{
                y: yOffset,
                x: xOffset,
                scale,
                rotateZ,
                opacity,
              }}
              transition={{
                type: 'spring',
                stiffness: 240,
                damping: 26,
                mass: 0.9,
              }}
              style={{ zIndex }}
              aria-label={isFront ? `View case study: ${item.title}` : `Preview ${item.title}`}
              className={`group/card gloss-frame gloss-glare absolute inset-0 overflow-hidden rounded-2xl border bg-[#06090F] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isFront
                  ? 'border-sky-300/35 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.95),0_0_40px_-14px_rgba(56,189,248,0.4)] cursor-pointer'
                  : 'border-white/10 shadow-xl shadow-black/75 cursor-pointer'
              }`}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="eager"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
              />

              {/* Crisp dark vignette for effortless readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/38 to-black/15"
              />

              {/* Top specular edge & subtle index badge */}
              <div className="relative z-10 flex items-center justify-between px-4 sm:px-5 pt-4">
                <span className="glass-surface inline-flex items-center gap-2 rounded-full border border-white/18 px-3 py-1 font-mono text-[11px] font-medium text-sky-200">
                  <span className="tabular-nums text-sky-300">{item.index}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="truncate max-w-[160px] sm:max-w-none">{item.category}</span>
                </span>

                <span className="gloss-icon-tile inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-sky-200 transition-transform duration-200 group-hover/card:scale-110 group-hover/card:text-white">
                  <ArrowUpRight className="relative z-10 h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Bottom sleek caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                <p className="font-mono text-[11px] text-sky-300/90 mb-1 tracking-wide">
                  {item.stack}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug tracking-tight text-balance">
                  {item.title}
                </h3>
              </div>
            </motion.a>
          )
        })}
      </motion.div>

      {/* Sleek interactive deck switcher with smooth animated progress */}
      <div className="relative z-20 glass-surface rounded-2xl border border-white/12 p-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous featured project"
          className="gloss-icon-tile w-8 h-8 rounded-lg border border-white/15 inline-flex items-center justify-center text-slate-200 hover:text-white hover:border-sky-300/45 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronLeft className="relative z-10 w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex-1 grid grid-cols-4 gap-1.5" role="tablist" aria-label="Featured projects">
          {showcaseItems.map((item, idx) => {
            const isActive = idx === active
            return (
              <button
                key={item.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(idx)}
                className={`relative rounded-lg px-2 py-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive ? 'bg-white/[0.08] text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      isActive ? 'text-sky-300' : 'text-slate-500'
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="hidden sm:inline text-[11px] font-medium truncate">
                    {item.label}
                  </span>
                </div>

                <div className="mt-1.5 h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
                  {isActive && (
                    <motion.div
                      key={`${item.index}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 1 : 1 }}
                      transition={{
                        duration: paused ? 0.25 : AUTO_DELAY_MS / 1000,
                        ease: 'linear',
                      }}
                      className="h-full w-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#818CF8]"
                    />
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next featured project"
          className="gloss-icon-tile w-8 h-8 rounded-lg border border-white/15 inline-flex items-center justify-center text-slate-200 hover:text-white hover:border-sky-300/45 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronRight className="relative z-10 w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default HeroShowcase
