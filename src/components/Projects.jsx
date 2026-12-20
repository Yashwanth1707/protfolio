import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuPlus,
  LuMinus,
  LuLayers,
  LuChartColumn,
  LuMessageSquare,
  LuWorkflow,
} from 'react-icons/lu'
import erpImage from '../assets/images/project_institutional_erp_1797782530554.jpg'
import marketingImage from '../assets/images/project_marketing_control_1797782530922.jpg'
import whatsappImage from '../assets/images/project_whatsapp_automation_1797782530369.jpg'
import workflowImage from '../assets/images/project_workflow_advisory_1797782529011.jpg'

const projectsData = [
  {
    id: 'institutional-erp',
    index: '01',
    icon: LuLayers,
    title: 'Institutional ERP & Innovation Portal',
    category: 'Enterprise Web Platform',
    stack: ['React', 'Express', 'PostgreSQL', 'BYTEA Media Storage'],
    description:
      'An end-to-end Enterprise Resource Planning and learning portal engineered for educational institutions. Centralizes role-based access control (RBAC) for administrators, faculty, and students, featuring single-device QR attendance verification, bulk attendance processing, live timetable scheduling, accounts and fee management, and real-time institutional announcements. Includes a dedicated innovation hub offering certification pathways, placement tracking, and startup incubation workflows—all backed by an API-only security layer and database-level asset storage.',
    highlight:
      'Unified academic operations, accounting, and single-device security into one scalable web platform.',
    image: erpImage,
    imageAlt:
      'Modern dark architectural university pavilion courtyard representing the unified Institutional ERP platform',
    architecture: {
      overview:
        'Single API-only Express backend mediating every client action with scoped RBAC middleware, PostgreSQL relational schemas, and transactional BYTEA asset storage to remove external file-bucket drift.',
      modules: [
        'Single-device session binding paired with rotating QR attendance verification and bulk upload queues',
        'Live timetable conflict resolution, fee ledgers, receipts, and institutional announcement broadcasting',
        'Innovation hub tracking certification tracks, placement pipelines, and startup incubation milestones',
      ],
      outcome:
        'Replaced disconnected spreadsheets and manual paper logs with a single auditable platform serving administrators, faculty, and students under strict access boundaries.',
    },
  },
  {
    id: 'marketing-control-plane',
    index: '02',
    icon: LuChartColumn,
    title: 'Unified Marketing & Ad Operations Control Plane',
    category: 'Marketing Solutions Dashboard',
    stack: ['React', 'Java / Node.js', 'PostgreSQL', 'AdMob & Ad Manager APIs'],
    description:
      'A centralized monetization and marketing analytics dashboard designed to aggregate multi-channel performance metrics into a single source of truth. Features automated data ingestion, role-based stakeholder workspaces, and live API integrations for reading and writing ad-network configurations. Replaces manual spreadsheet reporting with automated KPI rollups, anomaly visibility, and token-capped AI root-cause diagnostics with admin approval gates.',
    highlight:
      'Replaced fragmented reporting with automated real-time metrics and controlled ad-ops workflows.',
    image: marketingImage,
    imageAlt:
      'Layered smoked glass prisms refracting light representing unified multi-channel marketing analytics',
    architecture: {
      overview:
        'Scheduled ingestion pipelines pull normalized metrics from AdMob and Ad Manager APIs into PostgreSQL rollups, serving role-scoped dashboards with bidirectional config writes guarded by approval states.',
      modules: [
        'Automated multi-channel ingestion with unified KPI rollups and historical variance views',
        'Role-based stakeholder workspaces separating read-only reporting from live ad-network mutations',
        'Token-capped AI root-cause diagnostics surfaced behind explicit administrator approval gates',
      ],
      outcome:
        'Eliminated repetitive spreadsheet reconciliation while giving operations teams faster anomaly detection and safer change governance across monetization channels.',
    },
  },
  {
    id: 'sales-whatsapp-automation',
    index: '03',
    icon: LuMessageSquare,
    title: 'Sales Tracking & WhatsApp Automation Dashboard',
    category: 'Automation & Marketing Intelligence',
    stack: ['React Native', 'Express', 'PostgreSQL', 'Docker', 'OpenWA (Baileys)'],
    description:
      'A full-stack sales monitoring and lead-automation ecosystem built for high-volume outreach teams. Combines a self-hosted WhatsApp gateway via Docker and Cloudflare Tunnel with real-time webhook ingestion to eliminate per-message third-party API fees. Features automated call-log syncing, timestamp-based audio recording matching with review queues, active-hour monitoring, and anti-ban rate limiting—giving managers a unified dashboard to track team performance and lead conversions.',
    highlight:
      'Cut messaging overhead through self-hosted container infrastructure while automating lead follow-up tracking.',
    image: whatsappImage,
    imageAlt:
      'Precision matte black aluminum cooling fins representing containerized self-hosted messaging infrastructure',
    architecture: {
      overview:
        'Containerized OpenWA (Baileys) gateway routed through Cloudflare Tunnel feeds real-time webhook events into an Express + PostgreSQL core synchronized with a React Native field companion app.',
      modules: [
        'Self-hosted Docker WhatsApp gateway with adaptive rate-limiting and active-hour dispatch windows',
        'Automated mobile call-log ingestion and timestamp-based audio recording matching with review queues',
        'Unified manager dashboard linking outreach activity, agent responsiveness, and conversion status',
      ],
      outcome:
        'Significantly reduced recurring per-message third-party messaging costs while giving sales leadership reliable visibility across calls, recordings, and follow-ups.',
    },
  },
  {
    id: 'workflow-automation-advisory',
    index: '04',
    icon: LuWorkflow,
    title: 'Workflow Automation Advisory & Implementation',
    category: 'Systems Architecture & AI Integration',
    stack: ['REST Webhooks', 'Node.js', 'PostgreSQL', 'Self-Hosted LLMs'],
    description:
      'End-to-end architectural advisory and hands-on engineering for teams replacing fragile manual handoffs with deterministic automation. Maps operational bottlenecks across existing tools, designs fault-tolerant REST webhook pipelines backed by PostgreSQL state and audit logs, and introduces self-hosted LLM processing where classification, summarization, or routing adds leverage—keeping sensitive operational data in-house with predictable infrastructure costs.',
    highlight:
      'Engineered fault-tolerant webhook pipelines and privacy-preserving self-hosted AI workflows tailored to real operations.',
    image: workflowImage,
    imageAlt:
      'Interlocking dark concrete architectural vaults and translucent glass representing resilient workflow systems',
    architecture: {
      overview:
        'Idempotent webhook receivers enqueue validated payloads in PostgreSQL with retry policies and complete audit trails, invoking self-hosted LLM workers only for bounded, structured steps.',
      modules: [
        'Operational bottleneck audits translating brittle manual SOPs into observable state machines',
        'Idempotent REST webhook ingestion with dead-letter recovery, audit history, and human-in-the-loop gates',
        'Self-hosted LLM integration tuned for structured extraction and routing without sensitive data egress',
      ],
      outcome:
        'Delivered maintainable automation foundations that teams can inspect, extend, and scale internally without compounding vendor lock-in or uncontrolled API spend.',
    },
  },
]

const ProjectRow = ({ project, isExpanded, onToggle, index }) => {
  const [imgError, setImgError] = useState(false)
  const Icon = project.icon

  const handleMouseMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }, [])

  const panelId = `project-panel-${project.id}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      className="project-spotlight group border-t border-white/10 last:border-b"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className="w-full text-left py-8 sm:py-10 md:py-14 px-2 sm:px-3 md:px-4 -mx-2 sm:-mx-3 md:-mx-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 rounded-sm cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-start">
          {/* Left column: Index, icon, category, title */}
          <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-zinc-400">
              <span className="font-mono text-zinc-500 tabular-nums shrink-0">
                {project.index}
              </span>
              <span aria-hidden="true" className="text-zinc-700">
                ·
              </span>
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isExpanded ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
                }`}
                aria-hidden="true"
              />
              <span className="tracking-wide truncate">{project.category}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-[1.75rem] md:text-3xl font-semibold text-zinc-100 leading-tight tracking-tight transition-transform duration-200 ease-out group-hover:translate-x-2 text-balance">
              {project.title}
            </h3>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 group-hover:text-blue-400 transition-colors mt-1 w-fit min-h-[28px]">
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.22 }}
                className="inline-flex"
              >
                {isExpanded ? (
                  <LuMinus className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <LuPlus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </motion.span>
              {isExpanded ? 'Hide architecture & impact' : 'Inspect architecture & impact'}
            </span>
          </div>

          {/* Right column: Description, Key Highlight, Clean unboxed stack list */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 min-w-0">
            <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed max-w-[66ch]">
              {project.description}
            </p>

            <p className="text-sm md:text-[15px] text-zinc-100 leading-relaxed">
              <span className="text-blue-400 font-medium mr-2">Key outcome:</span>
              {project.highlight}
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-zinc-500 pt-1">
              {project.stack.map((tech, techIdx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="whitespace-nowrap">{tech}</span>
                  {techIdx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-700">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>

      {/* Expandable Architecture & Impact Details Drawer */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`Architecture and impact details for ${project.title}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-10 sm:pb-12 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#111114] border border-white/10">
                  {!imgError ? (
                    <motion.img
                      initial={{ scale: 1.06, opacity: 0.6 }}
                      animate={{ scale: 1, opacity: 0.92 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0F1117] to-[#09090B] flex items-end p-5">
                      <span className="font-mono text-xs text-zinc-500">
                        {project.index} · {project.category}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09090B]/60 via-transparent to-transparent pointer-events-none"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <h4 className="font-mono text-xs text-zinc-500 mb-2">
                    Architecture overview
                  </h4>
                  <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed max-w-[66ch]">
                    {project.architecture.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs text-zinc-500 mb-2.5">
                    Core system modules
                  </h4>
                  <ul className="space-y-2 text-sm text-zinc-300 leading-relaxed">
                    {project.architecture.modules.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <h4 className="font-mono text-xs text-zinc-500 mb-1.5">
                    Operational impact
                  </h4>
                  <p className="text-sm text-zinc-100 leading-relaxed max-w-[66ch]">
                    {project.architecture.outcome}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

const Projects = () => {
  const [expandedIds, setExpandedIds] = useState([projectsData[0].id])

  const allExpanded = expandedIds.length === projectsData.length

  const toggleProject = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : projectsData.map((p) => p.id))
  }

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 md:py-32 bg-[#09090B] border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 md:mb-20"
        >
          <div>
            <p className="font-mono text-xs text-zinc-500 mb-3">
              Selected work · 01 — 04
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-zinc-50 tracking-tight text-balance">
              Systems engineered for real operations
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:flex-col md:items-end md:gap-3">
            <p className="text-sm text-zinc-400 max-w-[36ch] leading-relaxed md:text-right">
              Select any entry to expand its architecture breakdown, core modules,
              and operational impact.
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white transition-colors w-fit py-1.5 border-b border-white/20 hover:border-blue-400 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded-sm"
            >
              {allExpanded ? (
                <>
                  <LuMinus className="w-3.5 h-3.5" aria-hidden="true" />
                  Collapse all details
                </>
              ) : (
                <>
                  <LuPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  Expand all details
                </>
              )}
            </button>
          </div>
        </motion.div>

        <div>
          {projectsData.map((project, idx) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={idx}
              isExpanded={expandedIds.includes(project.id)}
              onToggle={() => toggleProject(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
