import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LuGlobe, LuSmartphone, LuLayers, LuBot } from 'react-icons/lu'
import devWorkbenchImg from '../assets/images/dev_systems_workbench_1797782786903.jpg'

const focusAreas = [
  {
    index: '01',
    icon: LuGlobe,
    color: '#38BDF8',
    bg: 'bg-sky-500/15',
    textColor: 'text-sky-400',
    title: 'Web Development',
    description:
      'Responsive, resilient web platforms and internal portals built for daily institutional and commercial scale.',
  },
  {
    index: '02',
    icon: LuSmartphone,
    color: '#34D399',
    bg: 'bg-emerald-500/15',
    textColor: 'text-emerald-400',
    title: 'Mobile Apps for All Users',
    description:
      'Cross-platform Android and iOS apps built with Flutter and React Native so everyday users and field teams get fast, intuitive experiences.',
  },
  {
    index: '03',
    icon: LuLayers,
    color: '#818CF8',
    bg: 'bg-indigo-500/15',
    textColor: 'text-indigo-400',
    title: 'Contract & Full Stack Delivery',
    description:
      'Reliable end-to-end engineering from relational PostgreSQL and MySQL schemas through API backends, containers, and production deployment.',
  },
  {
    index: '04',
    icon: LuBot,
    color: '#2DD4BF',
    bg: 'bg-teal-500/15',
    textColor: 'text-teal-400',
    title: 'Agentic Automations & AI Analysis',
    description:
      'Practical multi-step workflows, structured operational diagnostics, and self-hosted LLM integrations guarded by audit trails and approval gates.',
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const About = () => {
  const [imgError, setImgError] = useState(false)
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const mediaY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 sm:py-24 md:py-32 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: easeEditorial }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs text-emerald-400 mb-3">
              About Yashwanth G
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-50 tracking-tight text-balance mb-6 sm:mb-7">
              Turning operational complexity into calm software
            </h2>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-[15px] md:text-base text-slate-300 leading-relaxed max-w-[58ch] mb-8 sm:mb-10">
              <p>
                Based in India with over 3 years of hands-on experience, I partner with
                founders, startups, and teams on freelance projects, contractual software
                development, and remote roles—delivering dependable web and mobile apps
                designed to be clear and accessible for all users.
              </p>
              <p className="text-slate-400">
                Beyond full stack product work, I help businesses integrate practical
                agentic automations and AI-assisted analysis into real operations, replacing
                manual reporting and brittle handoffs with maintainable, auditable systems.
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0F131C] border border-white/10 shadow-xl shadow-black/35">
              {!imgError ? (
                <motion.img
                  src={devWorkbenchImg}
                  alt="Software engineering workstation with code editor and system architecture notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{ y: mediaY, scale: 1.12 }}
                  className="w-full h-full object-cover object-center opacity-95 will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-[#0F131C] flex items-end p-5">
                  <span className="font-mono text-xs text-emerald-300">
                    Systems &amp; Software Architecture
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090B10]/55 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </motion.div>

          <div className="lg:col-span-6 lg:pt-8">
            <div className="border-t border-white/10">
              {focusAreas.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.06,
                      ease: easeEditorial,
                    }}
                    className="group py-6 sm:py-7 border-b border-white/10 flex items-start gap-4 sm:gap-5 hover:bg-white/[0.02] px-2 -mx-2 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-105 ${item.bg}`}
                      style={{ color: item.color }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5 mb-1.5">
                        <span className={`font-mono text-xs tabular-nums ${item.textColor}`}>
                          {item.index}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-100 transition-transform duration-200 group-hover:translate-x-1">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm md:text-[15px] text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
