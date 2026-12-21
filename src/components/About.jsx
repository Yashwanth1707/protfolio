import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Globe, Smartphone, Layers, Bot } from 'lucide-react'
import { MediaFrame } from '@/components/ui/media-frame'
import devWorkbenchImg from '../assets/images/dev_systems_workbench_1797782786903.jpg'

const focusAreas = [
  {
    index: '01',
    icon: Globe,
    title: 'Web Development',
    description:
      'Responsive, resilient web platforms and internal portals built for daily institutional and commercial scale.',
  },
  {
    index: '02',
    icon: Smartphone,
    title: 'Mobile Apps for All Users',
    description:
      'Cross-platform Android and iOS apps built with Flutter and React Native so everyday users and field teams get fast, intuitive experiences.',
  },
  {
    index: '03',
    icon: Layers,
    title: 'Contract & Full Stack Delivery',
    description:
      'Reliable end-to-end engineering from relational PostgreSQL and MySQL schemas through API backends, containers, and production deployment.',
  },
  {
    index: '04',
    icon: Bot,
    title: 'Agentic Automations & AI Analysis',
    description:
      'Practical multi-step workflows, structured operational diagnostics, and self-hosted LLM integrations guarded by audit trails and approval gates.',
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const About = () => {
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
      className="py-20 sm:py-24 md:py-32 border-t border-border"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: easeEditorial }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs text-sky-400 mb-3">
              About Yashwanth G
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold name-flow-gradient tracking-tight text-balance pb-1 mb-5 sm:mb-6">
              Turning operational complexity into calm software
            </h2>

            <div className="space-y-4 sm:space-y-5 text-sm sm:text-[15px] md:text-base text-slate-300 leading-relaxed max-w-[58ch] mb-8 sm:mb-10">
              <p>
                Based in India with over 3 years of hands-on experience, I partner with
                founders, startups, and teams on freelance projects, contractual software
                development, and remote roles—delivering dependable web and mobile apps
                designed to be clear and accessible for all users.
              </p>
              <p className="text-muted-foreground">
                Beyond full stack product work, I help businesses integrate practical
                agentic automations and AI-assisted analysis into real operations, replacing
                manual reporting and brittle handoffs with maintainable, auditable systems.
              </p>
            </div>

            <MediaFrame
              src={devWorkbenchImg}
              alt="Software engineering workstation with code editor and system architecture notebook"
              fallbackLabel="Systems & Software Architecture"
              imgStyle={{ y: mediaY, scale: 1.12 }}
              imgClassName="will-change-transform"
              className="aspect-[16/10]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent pointer-events-none"
              />
            </MediaFrame>
          </motion.div>

          <div className="lg:col-span-6 lg:pt-8">
            <div className="border-t border-border">
              {focusAreas.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.05,
                      ease: easeEditorial,
                    }}
                    className="group py-6 sm:py-7 border-b border-border flex items-start gap-4 sm:gap-5 hover:bg-white/[0.02] px-2 transition-colors rounded-sm"
                  >
                    <div className="gloss-icon-tile w-10 h-10 rounded-xl border border-white/18 text-sky-300 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-150 group-hover:border-sky-300/50 group-hover:scale-105">
                      <Icon className="relative z-10 w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2.5 mb-1.5">
                        <span className="font-mono text-xs tabular-nums text-sky-400">
                          {item.index}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground transition-transform duration-150 group-hover:translate-x-1">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed">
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
