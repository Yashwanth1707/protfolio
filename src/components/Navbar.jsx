import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, ArrowUpRight } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from '@/components/ui/sheet'

const navItems = [
  { name: 'Projects', index: '01', href: '#projects', id: 'projects' },
  { name: 'About', index: '02', href: '#about', id: 'about' },
  { name: 'Skills', index: '03', href: '#skills', id: 'skills' },
  { name: 'Services', index: '04', href: '#services', id: 'services' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [hoveredId, setHoveredId] = useState(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.0005,
  })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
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

  const underlineId = hoveredId ?? (navItems.some((item) => item.id === activeId) ? activeId : null)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Ultra-thin glowing blue scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#0284C7] via-[#7DD3FC] to-[#818CF8] origin-left pointer-events-none shadow-[0_0_10px_rgba(56,189,248,0.65)]"
        style={{ scaleX }}
      />

      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 h-16 md:h-20 flex items-center justify-between gap-6">
        {/* Clean gradient wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-[19px] font-bold tracking-tight name-flow-gradient whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          Yashwanth G
        </a>

        {/* Clean, airy horizontal links with gliding sky-blue underline */}
        <nav
          aria-label="Primary navigation"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const isHighlighted = underlineId === item.id
            const isActive = activeId === item.id
            return (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                className={`relative py-2 text-sm font-medium tracking-[0.01em] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm ${
                  isHighlighted || isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.name}
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-line"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] shadow-[0_0_10px_rgba(56,189,248,0.75)]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right actions: sleek CTA + minimal mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="gloss-sheen hidden md:inline-flex items-center gap-1.5 h-9 px-5 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#2563EB] border border-sky-300/35 text-sm font-medium text-white hover:brightness-110 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>Hire / Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="md:hidden gloss-icon-tile inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 text-slate-100 hover:text-white hover:border-sky-300/45 transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Open navigation menu"
              >
                <Menu className="relative z-10 h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent className="bg-black/95 backdrop-blur-2xl border-l border-white/10 p-6 sm:p-7">
              <SheetHeader className="pr-12">
                <SheetTitle className="name-flow-gradient text-xl font-bold tracking-tight">
                  Yashwanth G
                </SheetTitle>
                <SheetDescription className="text-slate-400">
                  Freelance &amp; contract developer · India
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Mobile navigation"
                className="mt-8 border-t border-white/10 flex flex-col"
              >
                {navItems.map((item) => {
                  const isActive = activeId === item.id
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`group flex items-center justify-between py-4 border-b border-white/10 transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors ${
                            isActive ? 'text-sky-400' : 'text-slate-500 group-hover:text-sky-400'
                          }`}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-xl font-medium tracking-tight">
                          {item.name}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? 'text-sky-400' : 'text-slate-500 group-hover:text-sky-300'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  )
                })}
              </nav>

              <div className="mt-auto pt-8">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="gloss-sheen w-full h-12 rounded-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#2563EB] border border-sky-300/35 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white hover:brightness-110 transition-all"
                >
                  <span>Hire / Contact</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export default Navbar
