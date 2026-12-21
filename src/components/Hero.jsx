import { useState, useEffect, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ChevronDown,
  Code2,
  Smartphone,
  Bot,
  LineChart,
  MapPin,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MediaFrame } from '@/components/ui/media-frame'
import devHeroCodingImg from '../assets/images/service_web_mobile_dev_1797831174580.jpg'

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

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const heroRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }, 3400)
    return () => clearInterval(interval)
  }, [])

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const smoothTiltX = useSpring(tiltX, { stiffness: 180, damping: 24 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 180, damping: 24 })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  const handleCardMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 5)
    tiltX.set(-py * 5)
  }

  const handleCardLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-12 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-6 md:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            style={{ y: contentParallaxY }}
            className="lg:col-span-7 flex flex-col justify-center min-w-0 will-change-transform"
          >
            {/* Clean unboxed location & availability metadata (no pulsing dot) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: easeEditorial }}
              className="flex items-center gap-2 mb-5 sm:mb-6 text-xs sm:text-sm text-muted-foreground"
            >
              <span className="gloss-icon-tile w-6 h-6 rounded-md border border-white/18 flex items-center justify-center shrink-0">
                <MapPin className="relative z-10 w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
              </span>
              <span className="font-medium">
                India <span aria-hidden="true" className="mx-1.5 text-white/25">·</span> Open for freelance, contract &amp; remote roles
              </span>
            </motion.div>

            {/* Monumental display name */}
            <div className="mb-5">
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.96] text-[clamp(2.85rem,8vw,6.4rem)]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block hero-name-gradient"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.78, delay: 0.06, ease: easeEditorial }}
                  >
                    Yashwanth G
                  </motion.span>
                </span>
              </h1>

              <div className="min-h-[2.25rem] sm:min-h-[2.75rem] mt-2.5 sm:mt-3 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roles[roleIndex]}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    transition={{ duration: 0.34, ease: easeEditorial }}
                    className="font-display text-lg sm:text-2xl md:text-3xl font-semibold tracking-tight role-flow-gradient"
                  >
                    {roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28, ease: easeEditorial }}
              className="text-sm sm:text-base md:text-[17px] text-slate-300 leading-relaxed max-w-[54ch] mb-7"
            >
              Independent software developer based in India with 3+ years of experience
              building dependable web platforms, cross-platform mobile apps for all users,
              and practical AI automations for startups, agencies, and contract engagements.
            </motion.p>

            {/* Restrained discipline quick-jumps */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.36, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 mb-8 sm:mb-9"
            >
              {heroHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="gloss-icon-tile w-8 h-8 rounded-lg flex items-center justify-center border border-white/18 text-sky-300 transition-all duration-150 group-hover:border-sky-300/50 group-hover:scale-110">
                      <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </motion.div>

            {/* Primary & secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.44, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-5 sm:gap-6"
            >
              <Button asChild size="lg" className="group">
                <a href="#projects">
                  View Selected Work
                  <ArrowDown
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>

              <a
                href="#contact"
                className="group text-sm font-medium text-foreground/90 hover:text-sky-300 transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
              >
                Discuss a contract or project
                <span
                  aria-hidden="true"
                  className="block h-px w-full bg-white/30 group-hover:bg-sky-400 transition-colors mt-1"
                />
              </a>
            </motion.div>
          </motion.div>

          {/* Right column: framed workstation photo with shimmer loading, parallax & subtle tilt */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.78, delay: 0.18, ease: easeEditorial }}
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
              className="relative w-full will-change-transform"
            >
              {/* Breathing liquid prism color glow behind hero frame */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.96, 1.04, 0.96] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-sky-500/30 via-blue-600/25 to-teal-400/25 blur-2xl"
              />
              <MediaFrame
                src={devHeroCodingImg}
                alt="Yashwanth G full-stack web and mobile app development workstation"
                fallbackLabel="Full Stack Engineering Workspace"
                imgStyle={{ y: imageParallaxY, scale: imageScale }}
                imgClassName="will-change-transform"
                className="w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[290px] shadow-2xl shadow-black/65"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent pointer-events-none"
                />
              </MediaFrame>
            </motion.div>
          </motion.div>
        </div>

        {/* Hairline summary strip with tabular numerals */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.52, ease: easeEditorial }}
          className="mt-12 sm:mt-16 md:mt-20 pt-7 sm:pt-8 border-t border-border grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-foreground tabular-nums">
              3+
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Years shipping production apps
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-foreground tabular-nums">
              04
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Featured system case studies
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-foreground">
              India
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Freelance, contract &amp; remote
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-foreground">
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
          className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-sky-300 transition-colors mt-8 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
