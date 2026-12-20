import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuBot,
  LuCode,
  LuSmartphone,
  LuChartLine,
  LuLayoutGrid,
} from 'react-icons/lu'
import devCodingImg from '../assets/images/dev_hero_coding_1797782785973.jpg'
import devMobileImg from '../assets/images/dev_mobile_craft_1797782786988.jpg'
import devWorkbenchImg from '../assets/images/dev_systems_workbench_1797782786903.jpg'
import workflowImg from '../assets/images/project_workflow_advisory_1797782529011.jpg'
import marketingImg from '../assets/images/project_marketing_control_1797782530922.jpg'

const services = [
  {
    index: '01',
    icon: LuBot,
    title: 'Agentic Automations & AI Integration',
    description:
      'Multi-step autonomous workflows and AI-powered operational analysis integrated directly into your stack. Built with structured outputs, anomaly diagnostics, token caps, audit logging, and human approval gates.',
    capabilities: ['Autonomous Workflows', 'AI Data Analysis', 'Self-Hosted LLMs', 'Approval Gates'],
    image: workflowImg,
    imageAlt: 'Interlocking concrete vaults and frosted glass symbolizing orchestrated agentic workflows',
    caption: 'Deterministic pipelines paired with bounded AI reasoning',
  },
  {
    index: '02',
    icon: LuCode,
    title: 'Website Development',
    description:
      'Custom, responsive websites built with modern technologies. From focused landing pages to complex enterprise web platforms, every build is engineered for speed, accessibility, and clarity.',
    capabilities: ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'Cross-browser Support'],
    image: devCodingImg,
    imageAlt: 'Dark software developer setup showing clean web application architecture',
    caption: 'Modern React frontends backed by API-first architectures',
  },
  {
    index: '03',
    icon: LuSmartphone,
    title: 'Mobile Application Development',
    description:
      'Cross-platform mobile apps for iOS and Android built with React Native and Flutter—delivering reliable field workflows, call-log and media syncing, native performance, and tight API integration.',
    capabilities: ['Cross-platform', 'Native Performance', 'Field Workflows', 'API Integration'],
    image: devMobileImg,
    imageAlt: 'Two sleek matte black smartphones resting beside a laptop on obsidian stone',
    caption: 'iOS and Android apps built for real-world outreach and operations',
  },
  {
    index: '04',
    icon: LuChartLine,
    title: 'Admin Panels & Analytics Dashboards',
    description:
      'Operational control planes and analytics dashboards that replace manual spreadsheet tracking with role-based access, multi-channel KPI rollups, AI root-cause insights, and live automation controls.',
    capabilities: ['Role-Based Access', 'Live Reporting', 'Data Aggregation', 'Anomaly Insights'],
    image: marketingImg,
    imageAlt: 'Layered smoked-glass prisms refracting crisp light representing unified analytics planes',
    caption: 'Single-source-of-truth reporting and operational command centers',
  },
  {
    index: '05',
    icon: LuLayoutGrid,
    title: 'Product Showcase Websites',
    description:
      'High-clarity product showcase experiences crafted for retail businesses, portfolios, and growing brands that need to present offerings cleanly and convert visitors into enquiries.',
    capabilities: ['Editorial Presentation', 'Product Galleries', 'Enquiry Flows', 'CMS Integration'],
    image: devWorkbenchImg,
    imageAlt: 'Minimal dark laptop and design notebook on charcoal desk',
    caption: 'Sharp editorial presentation built to highlight your product',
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
      className="py-20 sm:py-24 md:py-32 bg-[#09090B] border-t border-white/10"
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
            <p className="font-mono text-xs text-zinc-500 mb-3">
              Services &amp; capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-zinc-50 tracking-tight text-balance">
              From product engineering to agentic AI workflows
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-[34ch] leading-relaxed">
            Hover or select any capability to preview the engineering discipline behind it.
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
                  className="relative w-full text-left py-6 sm:py-7 md:py-8 border-b border-white/10 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 rounded-sm cursor-pointer"
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-active-bar"
                      aria-hidden="true"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 -top-px h-px bg-blue-400"
                    />
                  )}

                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="flex flex-col items-center gap-2 pt-1 shrink-0 w-8">
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isActive ? 'text-blue-400' : 'text-zinc-500'
                        }`}
                      >
                        {service.index}
                      </span>
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive ? 'text-blue-400' : 'text-zinc-500 group-hover:text-zinc-300'
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-tight transition-all duration-200 ${
                          isActive
                            ? 'text-white translate-x-1.5'
                            : 'text-zinc-300 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>

                      <p
                        className={`text-sm md:text-[15px] leading-relaxed mt-2.5 sm:mt-3 max-w-[54ch] transition-colors ${
                          isActive ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {service.description}
                      </p>

                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-500 mt-3.5 sm:mt-4">
                        {service.capabilities.map((cap, capIdx) => (
                          <span key={cap} className="inline-flex items-center gap-2.5">
                            <span>{cap}</span>
                            {capIdx < service.capabilities.length - 1 && (
                              <span aria-hidden="true" className="text-zinc-700">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>

                      {/* Inline preview image on mobile/tablet inside active service */}
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: easeEditorial }}
                            className="lg:hidden overflow-hidden mt-5"
                          >
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#111114] border border-white/10">
                              {!imgErrors[service.index] ? (
                                <img
                                  src={service.image}
                                  alt={service.imageAlt}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setImgErrors((prev) => ({ ...prev, [service.index]: true }))
                                  }
                                  className="w-full h-full object-cover object-center opacity-90"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0F1117] to-[#09090B]" />
                              )}
                              <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent pointer-events-none"
                              />
                              <p className="absolute inset-x-0 bottom-0 p-4 text-xs text-zinc-200">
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

          {/* Sticky Interactive Development Image Preview (Desktop) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#111114] border border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.index}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.42, ease: easeEditorial }}
                  className="absolute inset-0"
                >
                  {!imgErrors[activeService.index] ? (
                    <img
                      src={activeService.image}
                      alt={activeService.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [activeService.index]: true }))
                      }
                      className="w-full h-full object-cover object-center opacity-90"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#161B26] via-[#0F1117] to-[#09090B]" />
                  )}

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent pointer-events-none"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-mono text-xs text-blue-300 tabular-nums mb-1.5">
                      {activeService.index} · {activeService.title}
                    </p>
                    <p className="text-sm text-zinc-200 leading-snug max-w-[36ch]">
                      {activeService.caption}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
