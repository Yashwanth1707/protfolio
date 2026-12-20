import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiExpo,
  SiFlutter,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiPhp,
  SiPostgresql,
  SiMysql,
  SiDocker,
  SiCloudflare,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGoogleadmob,
} from 'react-icons/si'
import { FaAws, FaJava, FaCss3Alt } from 'react-icons/fa6'
import {
  LuBrainCircuit,
  LuSparkles,
  LuCpu,
  LuActivity,
  LuShieldCheck,
  LuWebhook,
  LuDatabase,
} from 'react-icons/lu'

const filterTabs = [
  { id: 'all', label: 'All Stack' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'client', label: 'Web & Mobile' },
  { id: 'backend', label: 'Backend & Infra' },
]

const skillGroups = [
  {
    index: '01',
    discipline: 'Agentic AI & Automation',
    group: 'ai',
    items: [
      { name: 'Agentic Workflows', icon: LuBrainCircuit },
      { name: 'AI Data Analysis', icon: LuSparkles },
      { name: 'Self-Hosted LLMs', icon: LuCpu },
      { name: 'Root-Cause Diagnostics', icon: LuActivity },
      { name: 'Human-in-the-Loop Gates', icon: LuShieldCheck },
      { name: 'REST Webhooks', icon: LuWebhook },
    ],
  },
  {
    index: '02',
    discipline: 'Frontend',
    group: 'client',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
    ],
  },
  {
    index: '03',
    discipline: 'Mobile Development',
    group: 'client',
    items: [
      { name: 'React Native', icon: SiReact },
      { name: 'Expo', icon: SiExpo },
      { name: 'Flutter', icon: SiFlutter },
    ],
  },
  {
    index: '04',
    discipline: 'Backend & APIs',
    group: 'backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'Java', icon: FaJava },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'PHP', icon: SiPhp },
      { name: 'AdMob APIs', icon: SiGoogleadmob },
    ],
  },
  {
    index: '05',
    discipline: 'Database & Storage',
    group: 'backend',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'SQL', icon: LuDatabase },
      { name: 'BYTEA Storage', icon: LuDatabase },
    ],
  },
  {
    index: '06',
    discipline: 'Cloud, Containers & Tooling',
    group: 'backend',
    items: [
      { name: 'AWS', icon: FaAws },
      { name: 'Docker', icon: SiDocker },
      { name: 'CI/CD', icon: SiGithubactions },
      { name: 'Cloudflare Tunnel', icon: SiCloudflare },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
    ],
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all')

  const visibleGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.group === activeTab)

  return (
    <section
      id="skills"
      className="py-20 sm:py-24 md:py-32 bg-[#09090B] border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeEditorial }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-10 sm:mb-12 md:mb-16"
        >
          <div>
            <p className="font-mono text-xs text-zinc-500 mb-3">
              Core technical stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-zinc-50 tracking-tight">
              Technologies &amp; foundations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-white/[0.04] rounded-lg border border-white/10 w-full sm:w-fit"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex-1 sm:flex-none px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isSelected ? 'text-zinc-950' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-zinc-100 rounded-md"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="border-t border-white/10 min-h-[240px]">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.div
                key={group.discipline}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: easeEditorial }}
                className="group py-6 sm:py-7 md:py-8 border-b border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 md:gap-8 items-start md:items-baseline hover:bg-white/[0.015] transition-colors px-2 -mx-2"
              >
                <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-5">
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0 group-hover:text-blue-400 transition-colors">
                    {group.index}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-medium text-zinc-100 transition-transform duration-200 group-hover:translate-x-1.5">
                    {group.discipline}
                  </h3>
                </div>

                <div className="md:col-span-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm md:text-[15px] text-zinc-300 pl-7 md:pl-0">
                  {group.items.map((tech) => {
                    const TechIcon = tech.icon
                    return (
                      <motion.span
                        key={tech.name}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.16, ease: easeEditorial }}
                        className="group/tech inline-flex items-center gap-2 whitespace-nowrap text-zinc-300 hover:text-white transition-colors"
                      >
                        <TechIcon
                          className="w-4 h-4 text-zinc-500 group-hover/tech:text-blue-400 transition-colors shrink-0"
                          aria-hidden="true"
                        />
                        <span>{tech.name}</span>
                      </motion.span>
                    )
                  })}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Skills
