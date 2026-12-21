import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Minus,
  Layers,
  BarChart3,
  MessageSquare,
  Workflow,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { MediaFrame } from '@/components/ui/media-frame'
import { usePointerGlow } from '@/lib/usePointerGlow'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import erpImage from '../assets/images/project_erp_portal_1797831172520.jpg'
import marketingImage from '../assets/images/project_adops_dashboard_1797831173129.jpg'
import whatsappImage from '../assets/images/project_whatsapp_sales_1797831171804.jpg'
import workflowImage from '../assets/images/project_agentic_workflow_1797831174487.jpg'

const projectsData = [
  {
    id: 'institutional-erp',
    index: '01',
    icon: Layers,
    title: 'Institutional ERP & Innovation Portal',
    category: 'Enterprise Web Platform',
    stack: ['React', 'Express', 'PostgreSQL', 'BYTEA Media Storage'],
    description:
      'An end-to-end Enterprise Resource Planning and learning portal engineered for educational institutions. Centralizes role-based access control (RBAC) for administrators, faculty, and students, featuring single-device QR attendance verification, bulk attendance processing, live timetable scheduling, accounts and fee management, and real-time institutional announcements. Includes a dedicated innovation hub offering certification pathways, placement tracking, and startup incubation workflows—all backed by an API-only security layer and database-level asset storage.',
    highlight:
      'Unified academic operations, accounting, and single-device security into one scalable web platform.',
    image: erpImage,
    imageAlt:
      'Enterprise university ERP scheduling and QR attendance verification dashboard displayed on a laptop',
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
    icon: BarChart3,
    title: 'Unified Marketing & Ad Operations Control Plane',
    category: 'Marketing Solutions Dashboard',
    stack: ['React', 'Java / Node.js', 'PostgreSQL', 'AdMob & Ad Manager APIs'],
    description:
      'A centralized monetization and marketing analytics dashboard designed to aggregate multi-channel performance metrics into a single source of truth. Features automated data ingestion, role-based stakeholder workspaces, and live API integrations for reading and writing ad-network configurations. Replaces manual spreadsheet reporting with automated KPI rollups, anomaly visibility, and token-capped AI root-cause diagnostics with admin approval gates.',
    highlight:
      'Replaced fragmented reporting with automated real-time metrics and controlled ad-ops workflows.',
    image: marketingImage,
    imageAlt:
      'Ultrawide monitor displaying a marketing analytics and ad monetization control plane dashboard',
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
    icon: MessageSquare,
    title: 'Sales Tracking & WhatsApp Automation Dashboard',
    category: 'Automation & Marketing Intelligence',
    stack: ['React Native', 'Express', 'PostgreSQL', 'Docker', 'OpenWA (Baileys)'],
    description:
      'A full-stack sales monitoring and lead-automation ecosystem built for high-volume outreach teams. Combines a self-hosted WhatsApp gateway via Docker and Cloudflare Tunnel with real-time webhook ingestion to eliminate per-message third-party API fees. Features automated call-log syncing, timestamp-based audio recording matching with review queues, active-hour monitoring, and anti-ban rate limiting—giving managers a unified dashboard to track team performance and lead conversions.',
    highlight:
      'Cut messaging overhead through self-hosted container infrastructure while automating lead follow-up tracking.',
    image: whatsappImage,
    imageAlt:
      'Laptop and smartphone displaying a real-time WhatsApp messaging automation and sales tracking dashboard',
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
    icon: Workflow,
    title: 'Workflow Automation Advisory & Implementation',
    category: 'Systems Architecture & AI Integration',
    stack: ['REST Webhooks', 'Node.js', 'PostgreSQL', 'Self-Hosted LLMs'],
    description:
      'End-to-end architectural advisory and hands-on engineering for teams replacing fragile manual handoffs with deterministic automation. Maps operational bottlenecks across existing tools, designs fault-tolerant REST webhook pipelines backed by PostgreSQL state and audit logs, and introduces self-hosted LLM processing where classification, summarization, or routing adds leverage—keeping sensitive operational data in-house with predictable infrastructure costs.',
    highlight:
      'Engineered fault-tolerant webhook pipelines and privacy-preserving self-hosted AI workflows tailored to real operations.',
    image: workflowImage,
    imageAlt:
      'Curved studio display visualizing a multi-step agentic AI workflow automation node diagram',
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

const easeEditorial = [0.16, 1, 0.3, 1]

const ProjectRow = ({ project, isExpanded, onToggle, onInspect, index }) => {
  const Icon = project.icon
  const handlePanelGlow = usePointerGlow()

  const handleMouseMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }, [])

  const panelId = `project-panel-${project.id}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.04, ease: easeEditorial }}
      onMouseMove={handleMouseMove}
      className="project-spotlight group border-t border-border last:border-b"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className="w-full text-left py-8 sm:py-10 md:py-12 px-1 sm:px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md cursor-pointer"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
            <div className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground">
              <span className="gloss-icon-tile w-8 h-8 rounded-lg border border-white/18 flex items-center justify-center shrink-0 text-sky-300 transition-all duration-150 group-hover:border-sky-300/50 group-hover:scale-105">
                <Icon className="relative z-10 w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono tabular-nums font-medium shrink-0 text-sky-400">
                {project.index}
              </span>
              <span aria-hidden="true" className="text-white/20">
                ·
              </span>
              <span className="truncate text-muted-foreground">{project.category}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-[1.75rem] md:text-3xl font-semibold text-foreground leading-tight tracking-tight transition-transform duration-200 ease-out group-hover:translate-x-1.5 text-balance">
              {project.title}
            </h3>

            <span className="inline-flex items-center gap-2 text-xs font-medium text-sky-300 group-hover:text-sky-200 transition-colors mt-1 w-fit min-h-[28px]">
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="inline-flex"
              >
                {isExpanded ? (
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </motion.span>
              {isExpanded ? 'Hide architecture & impact' : 'Inspect architecture & impact'}
            </span>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5 min-w-0">
            <p className="text-sm md:text-[15px] text-slate-300 leading-relaxed max-w-[66ch]">
              {project.description}
            </p>

            <p className="text-sm md:text-[15px] text-foreground leading-relaxed">
              <span className="font-semibold mr-2 text-sky-400">Key outcome:</span>
              {project.highlight}
            </p>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-mono text-muted-foreground pt-1">
              {project.stack.map((tech, techIdx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span className="whitespace-nowrap">{tech}</span>
                  {techIdx < project.stack.length - 1 && (
                    <span aria-hidden="true" className="text-white/20">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            role="region"
            aria-label={`Architecture and impact details for ${project.title}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: easeEditorial }}
            className="overflow-hidden"
          >
            <div className="pb-10 sm:pb-12 pt-2 px-1 sm:px-2">
              <div
                onPointerMove={handlePanelGlow}
                className="glass-surface gloss-glare rounded-2xl border border-white/12 p-5 sm:p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-start"
              >
                <div className="relative z-10 lg:col-span-5">
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackLabel={`${project.index} · ${project.category}`}
                    onInspect={() => onInspect(project)}
                    inspectLabel={`Open enlarged preview of ${project.title}`}
                    className="aspect-[16/9]"
                    imgClassName="transition-transform duration-500 group-hover/media:scale-[1.03]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent pointer-events-none"
                    />
                  </MediaFrame>
                  <p className="mt-2.5 text-xs font-mono text-muted-foreground">
                    Click image to expand fullscreen preview
                  </p>
                </div>

                <div className="relative z-10 lg:col-span-7 space-y-5 sm:space-y-6">
                <div>
                  <h4 className="font-mono text-xs text-sky-400 mb-2">
                    Architecture overview
                  </h4>
                  <p className="text-sm md:text-[15px] text-slate-300 leading-relaxed max-w-[66ch]">
                    {project.architecture.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs text-sky-400 mb-2.5">
                    Core system modules
                  </h4>
                  <ul className="space-y-2 text-sm text-slate-300 leading-relaxed">
                    {project.architecture.modules.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-sky-400"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-mono text-xs text-sky-400 mb-1.5">
                    Operational impact
                  </h4>
                  <p className="text-sm text-foreground leading-relaxed max-w-[66ch]">
                    {project.architecture.outcome}
                  </p>
                </div>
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
  const [lightboxProject, setLightboxProject] = useState(null)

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
    <section id="projects" className="py-20 sm:py-24 md:py-32 border-t border-border">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14 md:mb-16"
        >
          <div>
            <p className="font-mono text-xs text-sky-400 mb-3">
              Selected work · 01 — 04
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold name-flow-gradient tracking-tight text-balance pb-1">
              Systems engineered for real operations
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:flex-col md:items-end md:gap-3">
            <p className="text-sm text-muted-foreground max-w-[36ch] leading-relaxed md:text-right">
              Select any entry to expand its architecture breakdown, core modules,
              and operational impact.
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleAll}
              className="rounded-lg font-mono text-sky-300 border-sky-400/25 hover:bg-sky-500/10 hover:text-sky-200 w-fit"
            >
              {allExpanded ? (
                <>
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  Collapse all details
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Expand all details
                </>
              )}
            </Button>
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
              onInspect={setLightboxProject}
            />
          ))}
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox Dialog */}
      <Dialog
        open={Boolean(lightboxProject)}
        onOpenChange={(open) => {
          if (!open) setLightboxProject(null)
        }}
      >
        <DialogContent>
          {lightboxProject && (
            <>
              <DialogHeader>
                <p className="font-mono text-xs text-sky-400 tabular-nums">
                  {lightboxProject.index} · {lightboxProject.category}
                </p>
                <DialogTitle>{lightboxProject.title}</DialogTitle>
                <DialogDescription>{lightboxProject.highlight}</DialogDescription>
              </DialogHeader>

              <MediaFrame
                src={lightboxProject.image}
                alt={lightboxProject.imageAlt}
                fallbackLabel={`${lightboxProject.index} · ${lightboxProject.category}`}
                className="aspect-[16/9] border-border shadow-none"
              />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

export default Projects
