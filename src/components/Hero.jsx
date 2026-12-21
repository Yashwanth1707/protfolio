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
  LuArrowDown,
  LuChevronDown,
  LuCode,
  LuSmartphone,
  LuBot,
  LuChartLine,
} from 'react-icons/lu'
import devHeroCodingImg from '../assets/images/service_web_mobile_dev_1797831174580.jpg'

const roles = [
  { text: 'Full Stack Developer · India', color: 'text-sky-300' },
  { text: 'Freelance & Contract Engineering', color: 'text-teal-300' },
  { text: 'Web & Mobile Apps for All Users', color: 'text-indigo-300' },
  { text: 'Agentic AI & Workflow Automation', color: 'text-cyan-300' },
]

const heroHighlights = [
  { label: 'Web Platforms', icon: LuCode, color: '#38BDF8', href: '#projects' },
  { label: 'Mobile Apps', icon: LuSmartphone, color: '#2DD4BF', href: '#services' },
  { label: 'AI Automation', icon: LuBot, color: '#818CF8', href: '#services' },
  { label: 'Analytics', icon: LuChartLine, color: '#60A5FA', href: '#projects' },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Hero = () => {
  const [imgError, setImgError] = useState(false)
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
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '9%'])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05])
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])

  const handleCardMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 6)
    tiltX.set(-py * 6)
  }

  const handleCardLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  const currentRole = roles[roleIndex]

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
            {/* Availability status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeEditorial }}
              className="flex items-center gap-2.5 mb-5 sm:mb-6 text-xs sm:text-sm text-emerald-300"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-medium tracking-wide">
                Available in India · Freelance, contract &amp; remote roles
              </span>
            </motion.div>

            {/* Clear, prominent, grounded display name */}
            <div className="mb-5">
              <h1 className="font-display font-bold tracking-[-0.04em] leading-[0.96] text-[clamp(2.85rem,8vw,6.4rem)]">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    className="block hero-name-gradient"
                    initial={{ y: '108%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.08, ease: easeEditorial }}
                  >
                    Yashwanth G
                  </motion.span>
                </span>
              </h1>

              <div className="min-h-[2.25rem] sm:min-h-[2.75rem] mt-2.5 sm:mt-3 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentRole.text}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.38, ease: easeEditorial }}
                    className={`font-display text-lg sm:text-2xl md:text-3xl font-medium tracking-tight ${currentRole.color}`}
                  >
                    {currentRole.text}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: easeEditorial }}
              className="text-sm sm:text-base md:text-[17px] text-slate-300 leading-relaxed max-w-[54ch] mb-7"
            >
              Independent software developer based in India with 3+ years of experience
              building dependable web platforms, cross-platform mobile apps for all users,
              and practical AI automations for startups, agencies, and contract engagements.
            </motion.p>

            {/* Clean interactive discipline shortcuts */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.4, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 mb-8 sm:mb-9"
            >
              {heroHighlights.map((item) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="group inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center border border-white/10 transition-colors"
                      style={{ backgroundColor: `${item.color}18`, color: item.color }}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </motion.a>
                )
              })}
            </motion.div>

            {/* Calm, confident CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.48, ease: easeEditorial }}
              className="flex flex-wrap items-center gap-5 sm:gap-6"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-lg shadow-sky-950/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
              >
                View Selected Work
                <LuArrowDown
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ x: 2 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="group text-sm font-medium text-slate-200 hover:text-sky-300 transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                Discuss a contract or project
                <span
                  aria-hidden="true"
                  className="block h-px w-full bg-slate-500 group-hover:bg-sky-400 transition-colors mt-1"
                />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right column: Realistic framed product & code photo with scroll parallax & gentle tilt */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: easeEditorial }}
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
              className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[240px] sm:min-h-[290px] overflow-hidden rounded-xl bg-[#0F131C] border border-white/10 shadow-2xl shadow-black/40 will-change-transform"
            >
              {!imgError ? (
                <motion.img
                  src={devHeroCodingImg}
                  alt="Yashwanth G full-stack web and mobile app development workstation"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{ y: imageParallaxY, scale: imageScale }}
                  className="w-full h-full object-cover object-center opacity-95 will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-[#0F131C] flex items-end p-6">
                  <span className="font-mono text-xs text-sky-300">
                    Full Stack Engineering Workspace
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090B10]/70 via-transparent to-transparent pointer-events-none"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Hairline summary strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.58, ease: easeEditorial }}
          className="mt-12 sm:mt-16 md:mt-20 pt-7 sm:pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
        >
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-sky-300 tabular-nums">
              3+
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Years shipping production apps
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-teal-300 tabular-nums">
              04
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Featured system case studies
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-indigo-300">
              India
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Freelance, contract &amp; remote
            </p>
          </div>
          <div>
            <p className="font-mono text-xl sm:text-2xl md:text-3xl font-semibold text-cyan-300">
              All Users
            </p>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Responsive web &amp; mobile UX
            </p>
          </div>
        </motion.div>

        <motion.a
          href="#projects"
          aria-label="Scroll to selected projects"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.55 }}
          className="hidden lg:inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-sky-300 transition-colors mt-8"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <LuChevronDown className="w-4 h-4 text-sky-400" aria-hidden="true" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}

export default Hero
