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
  LuHardDrive,
} from 'react-icons/lu'

const filterTabs = [
  { id: 'all', label: 'All Stack' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'client', label: 'Web & Mobile' },
  { id: 'backend', label: 'Backend & Infra' },
]

/* Zero red/rose/pink hues — calm, realistic engineering brand tones */
const skillGroups = [
  {
    index: '01',
    discipline: 'Agentic AI & Automation',
    group: 'ai',
    indexColor: 'text-indigo-400',
    items: [
      { name: 'Agentic Workflows', icon: LuBrainCircuit, color: '#818CF8' },
      { name: 'AI Data Analysis', icon: LuSparkles, color: '#2DD4BF' },
      { name: 'Self-Hosted LLMs', icon: LuCpu, color: '#34D399' },
      { name: 'Root-Cause Diagnostics', icon: LuActivity, color: '#38BDF8' },
      { name: 'Human-in-the-Loop Gates', icon: LuShieldCheck, color: '#60A5FA' },
      { name: 'REST Webhooks', icon: LuWebhook, color: '#A5B4FC' },
    ],
  },
  {
    index: '02',
    discipline: 'Frontend',
    group: 'client',
    indexColor: 'text-sky-400',
    items: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#EAB308' },
      { name: 'HTML5', icon: SiHtml5, color: '#38BDF8' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#3B82F6' },
    ],
  },
  {
    index: '03',
    discipline: 'Mobile Development',
    group: 'client',
    indexColor: 'text-emerald-400',
    items: [
      { name: 'React Native', icon: SiReact, color: '#61DAFB' },
      { name: 'Expo', icon: SiExpo, color: '#E2E8F0' },
      { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
    ],
  },
  {
    index: '04',
    discipline: 'Backend & APIs',
    group: 'backend',
    indexColor: 'text-teal-400',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#4ADE80' },
      { name: 'Express', icon: SiExpress, color: '#CBD5E1' },
      { name: 'Java', icon: FaJava, color: '#60A5FA' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#4ADE80' },
      { name: 'PHP', icon: SiPhp, color: '#818CF8' },
      { name: 'AdMob APIs', icon: SiGoogleadmob, color: '#22D3EE' },
    ],
  },
  {
    index: '05',
    discipline: 'Database & Storage',
    group: 'backend',
    indexColor: 'text-cyan-400',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#60A5FA' },
      { name: 'MySQL', icon: SiMysql, color: '#38BDF8' },
      { name: 'SQL', icon: LuDatabase, color: '#22D3EE' },
      { name: 'BYTEA Storage', icon: LuHardDrive, color: '#818CF8' },
    ],
  },
  {
    index: '06',
    discipline: 'Cloud, Containers & Tooling',
    group: 'backend',
    indexColor: 'text-sky-400',
    items: [
      { name: 'AWS', icon: FaAws, color: '#EAB308' },
      { name: 'Docker', icon: SiDocker, color: '#38BDF8' },
      { name: 'CI/CD', icon: SiGithubactions, color: '#2DD4BF' },
      { name: 'Cloudflare Tunnel', icon: SiCloudflare, color: '#60A5FA' },
      { name: 'Git', icon: SiGit, color: '#34D399' },
      { name: 'GitHub', icon: SiGithub, color: '#E2E8F0' },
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
      className="py-20 sm:py-24 md:py-32 border-t border-white/10"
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
            <p className="font-mono text-xs text-indigo-400 mb-3">
              Core technical stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-50 tracking-tight">
              Technologies &amp; foundations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-white/[0.04] backdrop-blur-sm rounded-lg border border-white/10 w-full sm:w-fit"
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
                  className={`relative flex-1 sm:flex-none px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isSelected ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 bg-sky-600 rounded-md"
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
                  <span className={`font-mono text-xs tabular-nums shrink-0 ${group.indexColor}`}>
                    {group.index}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-medium text-slate-100 transition-transform duration-200 group-hover:translate-x-1.5">
                    {group.discipline}
                  </h3>
                </div>

                <div className="md:col-span-7 flex flex-wrap items-center gap-x-5 gap-y-3.5 text-sm md:text-[15px] text-slate-200 pl-7 md:pl-0">
                  {group.items.map((tech) => {
                    const TechIcon = tech.icon
                    return (
                      <motion.span
                        key={tech.name}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ duration: 0.16, ease: easeEditorial }}
                        className="group/tech inline-flex items-center gap-2.5 whitespace-nowrap text-slate-200 hover:text-white transition-colors cursor-default"
                      >
                        <span
                          className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/tech:scale-110"
                          style={{
                            backgroundColor: `${tech.color}18`,
                            color: tech.color,
                          }}
                        >
                          <TechIcon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <span className="font-medium">{tech.name}</span>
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
