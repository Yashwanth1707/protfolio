import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { LuMenu, LuX } from 'react-icons/lu'

const navItems = [
  { name: 'Projects', href: '#projects', id: 'projects', accent: 'bg-sky-400' },
  { name: 'About', href: '#about', id: 'about', accent: 'bg-emerald-400' },
  { name: 'Skills', href: '#skills', id: 'skills', accent: 'bg-indigo-400' },
  { name: 'Services', href: '#services', id: 'services', accent: 'bg-teal-400' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.0005,
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 32)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'about', 'skills', 'services', 'contact']
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    )

    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || isOpen
          ? 'bg-[#090B10]/80 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-sky-400 via-indigo-400 to-teal-400 origin-left pointer-events-none shadow-[0_0_10px_rgba(56,189,248,0.55)]"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 h-16 md:h-20 flex items-center justify-between gap-6 md:gap-8">
        <a
          href="#home"
          className="font-display text-lg font-semibold tracking-tight text-slate-100 hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded"
        >
          Yashwanth G
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full ${item.accent}`}
                  />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#contact"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-500 transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
          >
            Hire / Contact
          </motion.a>

          <button
            type="button"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-md"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <LuX className="w-5 h-5 text-sky-300" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <LuMenu className="w-5 h-5 text-sky-300" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#090B10]/95 backdrop-blur-md"
          >
            <div className="px-5 py-5 flex flex-col divide-y divide-white/10">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.22 }}
                  className="py-3.5 text-base font-medium text-slate-200 hover:text-white transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </motion.a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center py-3 px-5 text-sm font-semibold text-white bg-sky-600 rounded-full hover:bg-sky-500 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  Hire / Contact
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
