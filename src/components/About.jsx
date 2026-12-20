import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { LuGlobe, LuSmartphone, LuLayers, LuBot } from 'react-icons/lu'
import devWorkbenchImg from '../assets/images/dev_systems_workbench_1797782786903.jpg'

const focusAreas = [
  {
    index: '01',
    icon: LuGlobe,
    title: 'Web Development',
    description:
      'Responsive, resilient web platforms and internal portals built for daily institutional and commercial scale.',
  },
  {
    index: '02',
    icon: LuSmartphone,
    title: 'Mobile Apps',
    description:
      'Cross-platform iOS and Android applications crafted with Flutter and React Native for field teams and customers.',
  },
  {
    index: '03',
    icon: LuLayers,
    title: 'Full Stack Architecture',
    description:
      'End-to-end engineering from relational PostgreSQL and MySQL schemas through API-only backends, containers, and cloud deployment.',
  },
  {
    index: '04',
    icon: LuBot,
    title: 'Agentic Automations & AI Analysis',
    description:
      'Multi-step autonomous workflows, structured operational diagnostics, and self-hosted LLM integrations guarded by audit trails and human approval gates.',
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
      className="py-20 sm:py-24 md:py-32 bg-[#09090B] border-t border-white/10"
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
            <p className="font-mono text-xs text-zinc-500 mb-3">
              About Yashwanth G
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-zinc-50 tracking-tight text-balance mb-6 sm:mb-7">
              Turning operational complexity into calm software
            </h2>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-[15px] md:text-base text-zinc-400 leading-relaxed max-w-[58ch] mb-8 sm:mb-10">
              <p>
                With over 3 years of hands-on experience in web and mobile development,
                I specialize in creating robust, scalable, and user-friendly applications.
                My engineering work spans modern frontend frameworks, API-first backends,
                relational databases, and cross-platform mobile delivery.
              </p>
              <p>
                Increasingly, I partner with teams to weave practical agentic automations
                and AI-assisted analysis directly into real operations—replacing manual
                reporting and brittle handoffs with observable, token-capped workflows
                that keep sensitive data protected.
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#111114] border border-white/10">
              {!imgError ? (
                <motion.img
                  src={devWorkbenchImg}
                  alt="Dark software engineering workstation with laptop and architectural planning notebook"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{ y: mediaY, scale: 1.12 }}
                  className="w-full h-full object-cover object-center opacity-90 will-change-transform"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0F1117] to-[#09090B] flex items-end p-5">
                  <span className="font-mono text-xs text-zinc-500">
                    Systems &amp; Software Architecture
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent pointer-events-none"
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
                    className="group py-6 sm:py-7 border-b border-white/10 flex items-start gap-4 sm:gap-5 hover:bg-white/[0.015] px-2 -mx-2 transition-colors"
                  >
                    <div className="flex flex-col items-center gap-2 pt-1 shrink-0 w-9">
                      <span className="font-mono text-xs text-zinc-500 tabular-nums group-hover:text-blue-400 transition-colors">
                        {item.index}
                      </span>
                      <Icon
                        className="w-4 h-4 text-zinc-500 group-hover:text-blue-400 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-zinc-100 mb-1.5 sm:mb-2 transition-transform duration-200 group-hover:translate-x-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm md:text-[15px] text-zinc-400 leading-relaxed">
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
