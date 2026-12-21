import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuBot,
  LuCode,
  LuSmartphone,
  LuChartLine,
  LuLayoutGrid,
} from 'react-icons/lu'
import workflowImg from '../assets/images/project_agentic_workflow_1797831174487.jpg'
import webMobileImg from '../assets/images/service_web_mobile_dev_1797831174580.jpg'
import whatsappImg from '../assets/images/project_whatsapp_sales_1797831171804.jpg'
import marketingImg from '../assets/images/project_adops_dashboard_1797831173129.jpg'
import erpImg from '../assets/images/project_erp_portal_1797831172520.jpg'

const services = [
  {
    index: '01',
    icon: LuBot,
    color: '#818CF8',
    badgeBg: 'bg-indigo-500/15',
    barColor: 'bg-indigo-400',
    textColor: 'text-indigo-400',
    title: 'Agentic Automations & AI Integration',
    description:
      'Multi-step autonomous workflows and AI-powered operational analysis integrated directly into your stack. Built with structured outputs, anomaly diagnostics, token caps, audit logging, and human approval gates.',
    capabilities: ['Autonomous Workflows', 'AI Data Analysis', 'Self-Hosted LLMs', 'Approval Gates'],
    image: workflowImg,
    imageAlt: 'Node-based agentic AI workflow automation pipeline on curved studio display',
    caption: 'Deterministic pipelines paired with bounded AI reasoning',
  },
  {
    index: '02',
    icon: LuCode,
    color: '#38BDF8',
    badgeBg: 'bg-sky-500/15',
    barColor: 'bg-sky-400',
    textColor: 'text-sky-400',
    title: 'Website Development',
    description:
      'Custom, responsive websites built with modern technologies. From focused landing pages to complex enterprise web platforms, every build is engineered for speed, accessibility, and clarity for all users.',
    capabilities: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Cross-browser Support'],
    image: webMobileImg,
    imageAlt: 'Full-stack web and mobile development setup with code editor',
    caption: 'Modern React frontends backed by API-first architectures',
  },
  {
    index: '03',
    icon: LuSmartphone,
    color: '#34D399',
    badgeBg: 'bg-emerald-500/15',
    barColor: 'bg-emerald-400',
    textColor: 'text-emerald-400',
    title: 'Mobile Application Development',
    description:
      'Cross-platform mobile apps for Android and iOS built with React Native and Flutter—delivering reliable field workflows, call-log and media syncing, native performance, and clear UX for every user.',
    capabilities: ['Cross-platform', 'Native Performance', 'Field Workflows', 'API Integration'],
    image: whatsappImg,
    imageAlt: 'Laptop and smartphone running real-time mobile sales tracking and messaging automation',
    caption: 'iOS and Android apps built for real-world outreach and operations',
  },
  {
    index: '04',
    icon: LuChartLine,
    color: '#2DD4BF',
    badgeBg: 'bg-teal-500/15',
    barColor: 'bg-teal-400',
    textColor: 'text-teal-400',
    title: 'Admin Panels & Analytics Dashboards',
    description:
      'Operational control planes and analytics dashboards that replace manual spreadsheet tracking with role-based access, multi-channel KPI rollups, AI root-cause insights, and live automation controls.',
    capabilities: ['Role-Based Access', 'Live Reporting', 'Data Aggregation', 'Anomaly Insights'],
    image: marketingImg,
    imageAlt: 'Ultrawide marketing analytics and ad monetization dashboard control plane',
    caption: 'Single-source-of-truth reporting and operational command centers',
  },
  {
    index: '05',
    icon: LuLayoutGrid,
    color: '#60A5FA',
    badgeBg: 'bg-blue-500/15',
    barColor: 'bg-blue-400',
    textColor: 'text-blue-400',
    title: 'Enterprise Portals & Contract Builds',
    description:
      'End-to-end portals, MVPs, and product showcases delivered under flexible freelance or contractual terms—engineered for clean handover, maintainability, and smooth daily adoption.',
    capabilities: ['Flexible Contracts', 'RBAC Portals', 'Clean Handover', 'Enquiry Flows'],
    image: erpImg,
    imageAlt: 'Enterprise scheduling and QR attendance portal displayed cleanly on a laptop',
    caption: 'Sharp presentation engineered for usability and daily adoption',
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [imgErrors, setImgErrors] = useState({})

  const activeService = services[activeIndex]

  return (
    <section
      id="services"
      className="py-20 sm:py-24 md:py-32 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeEditorial }}
          className="mb-12 sm:mb-14 md:mb-18 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-teal-400 mb-3">
              Services &amp; capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-50 tracking-tight text-balance">
              From product engineering to agentic AI workflows
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-[34ch] leading-relaxed">
            Hover or select any capability to preview the matching platform and engineering discipline.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 border-t border-white/10">
            {services.map((service, idx) => {
              const isActive = activeIndex === idx
              const Icon = service.icon
              return (
                <motion.button
                  key={service.index}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.05,
                    ease: easeEditorial,
                  }}
                  className="relative w-full text-left py-6 sm:py-7 md:py-8 border-b border-white/10 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-sm cursor-pointer"
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-bar"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className={`absolute inset-x-0 -top-px h-[2px] ${service.barColor}`}
                    />
                  )}

                  <div className="flex items-start gap-4 sm:gap-5">
                    <div
                      className={`w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0 mt-0.5 transition-transform duration-200 ${
                        isActive ? 'scale-105' : 'group-hover:scale-105'
                      } ${service.badgeBg}`}
                      style={{ color: service.color }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className={`font-mono text-xs tabular-nums ${service.textColor}`}>
                          {service.index}
                        </span>
                        <h3
                          className={`font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-tight transition-all duration-200 ${
                            isActive
                              ? 'text-white translate-x-1'
                              : 'text-slate-200 group-hover:text-white'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <p
                        className={`text-sm md:text-[15px] leading-relaxed mt-2.5 sm:mt-3 max-w-[54ch] transition-colors ${
                          isActive ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {service.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-500 mt-3.5 sm:mt-4">
                        {service.capabilities.map((cap, capIdx) => (
                          <span key={cap} className="inline-flex items-center gap-2.5">
                            <span>{cap}</span>
                            {capIdx < service.capabilities.length - 1 && (
                              <span aria-hidden="true" className="text-slate-700">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: easeEditorial }}
                            className="lg:hidden overflow-hidden mt-5"
                          >
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#0F131C] border border-white/10">
                              {!imgErrors[service.index] ? (
                                <img
                                  src={service.image}
                                  alt={service.imageAlt}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setImgErrors((prev) => ({ ...prev, [service.index]: true }))
                                  }
                                  className="w-full h-full object-cover object-center opacity-95"
                                />
                              ) : (
                                <div className="w-full h-full bg-[#0F131C]" />
                              )}
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#090B10]/85 via-transparent to-transparent pointer-events-none"
                              />
                              <p className="absolute inset-x-0 bottom-0 p-4 text-xs text-slate-100">
                                {service.caption}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.index}
                initial={{ opacity: 0, scale: 0.98, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -8 }}
                transition={{ duration: 0.36, ease: easeEditorial }}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#0F131C] border border-white/10 shadow-2xl shadow-black/40"
              >
                {!imgErrors[activeService.index] ? (
                  <img
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [activeService.index]: true }))
                    }
                    className="w-full h-full object-cover object-center opacity-95"
                  />
                ) : (
                  <div className="w-full h-full bg-[#0F131C]" />
                )}

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090B10]/90 via-[#090B10]/20 to-transparent pointer-events-none"
                />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className={`font-mono text-xs tabular-nums mb-1.5 ${activeService.textColor}`}>
                    {activeService.index} · {activeService.title}
                  </p>
                  <p className="text-sm text-slate-100 leading-snug max-w-[38ch]">
                    {activeService.caption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
