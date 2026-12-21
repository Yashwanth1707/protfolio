import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Code2,
  Smartphone,
  Bot,
  LineChart,
  MapPin,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import HeroShowcase from './HeroShowcase'

const roles = [
  'Full Stack Developer · India',
  'Freelance & Contract Engineering',
  'Web & Mobile Apps for All Users',
  'Agentic AI & Workflow Automation',
]

const heroHighlights = [
  { label: 'Web Platforms', icon: Code2, href: '#projects' },
  { label: 'Mobile Apps', icon: Smartphone, href: '#services' },
  { label: 'AI Automation', icon: Bot, href: '#services' },
  { label: 'Analytics', icon: LineChart, href: '#projects' },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const AnimatedNumber = ({ target, suffix = '', pad = 0 }) => {
  const [value, setValue] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (mq?.matches) {
      setValue(target)
      return
    }
    let frame
    const duration = 1100
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(eased * target))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target])

  const formatted = pad > 0 ? String(value).padStart(pad, '0') : String(value)
  return (
    <>
      {formatted}
      {suffix}
    </>
  )
}

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3400)
    return () => clearInterval(interval)
  }, [])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const deckParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%'])

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-20 sm:pt-24 md:pt-28 pb-8 sm:pb-10 overflow-x-clip"
    >
      {/* Subtle architectural perspective grid fading smoothly into pure black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.14] [background-image:linear-gradient(rgba(125,211,252,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(125,211,252,0.22)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_26%,#000_22%,transparent_100%)]"
      />

      {/* Focused electric-blue spotlight horizon spanning wide screens seamlessly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12rem] left-1/2 -translate-x-1/2 w-[min(96vw,88rem)] h-[30rem] rounded-full bg-gradient-to-b from-sky-400/20 via-blue-600/12 to-transparent blur-[110px]"
      />

      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left column: monumental name, crisp hook & high-contrast CTAs */}
          <motion.div
            style={{ y: contentParallaxY }}
            className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center min-w-0 will-change-transform"
          >
            {/* Clean location & engagement line */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeEditorial }}
              className="flex items-center gap-2.5 mb-5 sm:mb-6 text-xs sm:text-sm text-slate-300"
            >
              <span className="gloss-icon-tile w-6 h-6 rounded-md border border-white/18 flex items-center justify-center shrink-0">
                <MapPin className="relative z-10 w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              </span>
              <span className="font-medium">
                India <span aria-hidden="true" className="mx-1.5 text-white/25">·</span> Freelance, contract &amp; remote engineering
              </span>
            </motion.div>

            {/* Monumental flowing gradient display name */}
            <div className="mb-4 sm:mb-5">
              <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.98] text-[clamp(2.55rem,5.2vw,5.75rem)]">
                <span className="block overflow-hidden pb-1.5">
                  <motion.span
                    className="block hero-name-gradient sm:whitespace-nowrap"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.78, delay: 0.06, ease: easeEditorial }}
                  >
                    Yashwanth G
                  </motion.span>
                </span>
              </h1>

              <div className="min-h-[2.25rem] sm:min-h-[2.75rem] mt-2 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roles[roleIndex]}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.34, ease: easeEditorial }}
                    className="font-display text-lg sm:text-2xl xl:text-[1.95rem] font-semibold tracking-tight role-flow-gradient"
                  >
                    {roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Sharp, scannable value statement */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: easeEditorial }}
              className="text-sm sm:text-base xl:text-[18px] text-slate-300 leading-relaxed max-w-[54ch] mb-6 sm:mb-8"
            >
              I turn complex operations into fast, calm software—shipping production
              web platforms, mobile apps for all users, and practical AI automations
              for startups and teams worldwide.
            </motion.p>

            {/* Primary & secondary high-contrast CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-7 sm:mb-8"
            >
              <Button asChild size="lg" className="group h-12 px-7 shadow-[0_14px_34px_-10px_rgba(14,165,233,0.65)]">
                <a href="#projects">
                  View Selected Work
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="group h-12 px-6 border-white/18 bg-white/[0.04] hover:bg-white/[0.09] hover:border-sky-300/45 text-white"
              >
                <a href="#contact">
                  Start a Project
                  <ArrowUpRight
                    className="w-4 h-4 text-sky-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </motion.div>

            {/* Discipline quick-jumps with glossy icon tiles */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {heroHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-400 hover:text-white transition-colors whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="gloss-icon-tile w-8 h-8 rounded-lg flex items-center justify-center border border-white/18 text-sky-300 transition-all duration-150 group-hover:border-sky-300/55 group-hover:scale-110">
                      <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Right column: Interactive 3D stacked case-study showcase deck */}
          <motion.div
            style={{ y: deckParallaxY }}
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.82, delay: 0.16, ease: easeEditorial }}
            className="lg:col-span-6 xl:col-span-6 pt-10 lg:pt-8 pr-6 sm:pr-7 will-change-transform"
          >
            <HeroShowcase />
          </motion.div>
        </div>

        {/* Glossy summary strip with smooth count-up numbers */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.5, ease: easeEditorial }}
          className="mt-10 sm:mt-12 xl:mt-14 glass-surface rounded-2xl border border-white/12 px-6 sm:px-8 xl:px-10 py-5 sm:py-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 xl:gap-12"
        >
          <div className="md:border-r md:border-white/10 md:pr-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold name-flow-gradient tabular-nums">
              <AnimatedNumber target={3} suffix="+" />
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Years shipping production apps
            </p>
          </div>
          <div className="md:border-r md:border-white/10 md:pr-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold name-flow-gradient tabular-nums">
              <AnimatedNumber target={4} pad={2} />
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Featured system case studies
            </p>
          </div>
          <div className="md:border-r md:border-white/10 md:pr-6">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white">
              India
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Freelance, contract &amp; remote
            </p>
          </div>
          <div>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-white">
              All Users
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Responsive web &amp; mobile UX
            </p>
          </div>
        </motion.div>

        <motion.a
          href="#projects"
          aria-label="Scroll to selected projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.5 }}
          className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-sky-300 transition-colors mt-7 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4 text-sky-400" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}

export default Hero
