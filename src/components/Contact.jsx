import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LuMail,
  LuPhone,
  LuMessageCircle,
  LuArrowUpRight,
  LuCopy,
  LuCheck,
  LuPlus,
  LuMinus,
} from 'react-icons/lu'

const EMAIL = 'Yashwanthgunam@gmail.com'

const contactChannels = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: LuMail,
    color: '#38BDF8',
    badgeBg: 'bg-sky-500/15',
    copyable: true,
  },
  {
    label: 'Phone',
    value: '+91 7259274400',
    href: 'tel:+917259274400',
    icon: LuPhone,
    color: '#818CF8',
    badgeBg: 'bg-indigo-500/15',
  },
  {
    label: 'WhatsApp',
    value: '+91 7259274400',
    href: 'https://wa.me/917259274400',
    icon: LuMessageCircle,
    color: '#34D399',
    badgeBg: 'bg-emerald-500/15',
    external: true,
  },
]

const faqs = [
  {
    question: 'Do you take on freelance projects and contractual development work in India?',
    answer:
      'Yes. I work directly with founders, agencies, and businesses across India and worldwide on fixed-scope freelance builds, monthly contractual retainers, and long-term remote engineering engagements.',
  },
  {
    question: 'Can you build web and mobile apps designed for all types of users?',
    answer:
      'Yes. Every web application and cross-platform Android/iOS app is built with responsive layouts, clear navigation, reliable performance on both mobile and desktop screens, and accessible contrast so end users of any background can use it effortlessly.',
  },
  {
    question: 'How can I start a contract or freelance engagement?',
    answer:
      'Share a short overview of your product, timeline, or automation goal via email at Yashwanthgunam@gmail.com or message on WhatsApp at +91 7259274400 for a straightforward scoping call.',
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Contact = () => {
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleCopyEmail = async (event) => {
    event.preventDefault()
    event.stopPropagation()
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API unavailable in restricted context
    }
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 md:py-36 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: easeEditorial }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs text-sky-400 mb-3">
              Freelance · Contract · Remote · India
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-slate-50 tracking-tight leading-[1.06] text-balance mb-5 sm:mb-6">
              Let&apos;s build something reliable together.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-[54ch] mb-8 sm:mb-10">
              Looking for an experienced freelancer in India or a contractual developer
              to build web platforms, mobile apps for all users, or AI automations?
              Reach out directly by email or WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <motion.a
                href={`mailto:${EMAIL}`}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-lg shadow-sky-950/50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090B10]"
              >
                <LuMail className="w-4 h-4" aria-hidden="true" />
                Send an Email
              </motion.a>

              <motion.a
                href="https://wa.me/917259274400"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.18, ease: easeEditorial }}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-semibold text-sm hover:bg-emerald-500/25 hover:text-emerald-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <LuMessageCircle className="w-4 h-4" aria-hidden="true" />
                Message on WhatsApp
                <LuArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: easeEditorial }}
            className="lg:col-span-5 lg:pt-8"
          >
            <div className="border-t border-white/10">
              {contactChannels.map((channel) => {
                const Icon = channel.icon
                return (
                  <div
                    key={channel.label}
                    className="group py-5 sm:py-6 border-b border-white/10 flex items-center justify-between gap-3 hover:bg-white/[0.02] px-2 -mx-2 transition-colors"
                  >
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="flex items-center gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                    >
                      <span
                        className={`w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${channel.badgeBg}`}
                        style={{ color: channel.color }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-slate-500 mb-0.5">
                          {channel.label}
                        </p>
                        <p className="text-sm md:text-[15px] text-slate-100 group-hover:text-white transition-colors truncate tabular-nums">
                          {channel.value}
                        </p>
                      </div>
                    </a>

                    {channel.copyable ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-white px-2.5 py-2 rounded-md hover:bg-white/[0.06] transition-colors shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {copied ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              className="inline-flex items-center gap-1 text-emerald-400"
                            >
                              <LuCheck className="w-3.5 h-3.5" aria-hidden="true" />
                              Copied
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              className="inline-flex items-center gap-1"
                            >
                              <LuCopy className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                              Copy
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    ) : (
                      <LuArrowUpRight
                        className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Remote, Contract & Freelance FAQ matching Schema.org FAQPage JSON-LD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: easeEditorial }}
          className="mt-20 sm:mt-24 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-indigo-400 mb-2">
              Working together
            </p>
            <h3 className="font-display text-2xl font-semibold text-slate-100 tracking-tight">
              Freelance &amp; contract FAQ
            </h3>
          </div>

          <div className="lg:col-span-8 border-t border-white/10">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={faq.question} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <LuMinus className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <LuPlus className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: easeEditorial }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-slate-400 leading-relaxed max-w-[66ch]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
