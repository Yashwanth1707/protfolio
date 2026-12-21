import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  Mail,
  Phone,
  MessageCircle,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const EMAIL = 'Yashwanthgunam@gmail.com'

const contactChannels = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    icon: Mail,
    iconColor: 'text-sky-400',
    copyable: true,
  },
  {
    label: 'Phone',
    value: '+91 7259274400',
    href: 'tel:+917259274400',
    icon: Phone,
    iconColor: 'text-sky-400',
  },
  {
    label: 'WhatsApp',
    value: '+91 7259274400',
    href: 'https://wa.me/917259274400',
    icon: MessageCircle,
    iconColor: 'text-emerald-400',
    external: true,
  },
]

const faqs = [
  {
    id: 'faq-india',
    question: 'Do you take on freelance projects and contractual development work in India?',
    answer:
      'Yes. I work directly with founders, agencies, and businesses across India and worldwide on fixed-scope freelance builds, monthly contractual retainers, and long-term remote engineering engagements.',
  },
  {
    id: 'faq-users',
    question: 'Can you build web and mobile apps designed for all types of users?',
    answer:
      'Yes. Every web application and cross-platform Android/iOS app is built with responsive layouts, clear navigation, reliable performance on both mobile and desktop screens, and accessible contrast so end users of any background can use it effortlessly.',
  },
  {
    id: 'faq-start',
    question: 'How can I start a contract or freelance engagement?',
    answer:
      'Share a short overview of your product, timeline, or automation goal via email at Yashwanthgunam@gmail.com or message on WhatsApp at +91 7259274400 for a straightforward scoping call.',
  },
]

const easeEditorial = [0.16, 1, 0.3, 1]

const Contact = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (event) => {
    event.preventDefault()
    event.stopPropagation()
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      toast.success('Email copied to clipboard', { description: EMAIL })
      setTimeout(() => setCopied(false), 2200)
    } catch {
      toast.info('Copy unavailable in this browser', {
        description: `Please email ${EMAIL} directly.`,
      })
    }
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 md:py-36 border-t border-border"
    >
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: easeEditorial }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs text-sky-400 mb-3">
              Freelance · Contract · Remote · India
            </p>
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold name-flow-gradient tracking-tight leading-[1.08] text-balance pb-1.5 mb-4 sm:mb-5">
              Let&apos;s build something reliable together.
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-[54ch] mb-8 sm:mb-10">
              Looking for an experienced freelancer in India or a contractual developer
              to build web platforms, mobile apps for all users, or AI automations?
              Reach out directly by email or WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Button asChild size="lg">
                <a href={`mailto:${EMAIL}`}>
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send an Email
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="group border-emerald-400/35 bg-emerald-500/12 text-emerald-300 hover:bg-emerald-500/22 hover:border-emerald-300/55 hover:text-emerald-200 focus-visible:ring-emerald-400 backdrop-blur-md shadow-[inset_0_1px_0_rgba(167,243,208,0.35),0_10px_24px_-10px_rgba(16,185,129,0.35)]"
              >
                <a
                  href="https://wa.me/917259274400"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Message on WhatsApp
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: easeEditorial }}
            className="lg:col-span-5 lg:pt-8"
          >
            <div className="border-t border-border">
              {contactChannels.map((channel) => {
                const Icon = channel.icon
                return (
                  <div
                    key={channel.label}
                    className="group py-5 sm:py-6 border-b border-border flex items-center justify-between gap-3 hover:bg-white/[0.02] px-2 transition-colors rounded-sm"
                  >
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="flex items-center gap-4 min-w-0 flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                    >
                      <span
                        className={`gloss-icon-tile w-10 h-10 rounded-xl border border-white/18 flex items-center justify-center shrink-0 transition-all duration-150 group-hover:scale-105 group-hover:border-sky-300/45 ${channel.iconColor}`}
                      >
                        <Icon className="relative z-10 w-5 h-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-muted-foreground mb-0.5">
                          {channel.label}
                        </p>
                        <p className="text-sm md:text-[15px] text-foreground group-hover:text-white transition-colors truncate tabular-nums">
                          {channel.value}
                        </p>
                      </div>
                    </a>

                    {channel.copyable ? (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address"
                            className="font-mono text-xs text-foreground/90 rounded-lg h-9 px-3"
                          >
                            <AnimatePresence mode="wait" initial={false}>
                              {copied ? (
                                <motion.span
                                  key="copied"
                                  initial={{ opacity: 0, scale: 0.85 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.85 }}
                                  className="inline-flex items-center gap-1.5 text-emerald-400"
                                >
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  Copied
                                </motion.span>
                              ) : (
                                <motion.span
                                  key="copy"
                                  initial={{ opacity: 0, scale: 0.85 }}
                                  animate={{ opacity: 1, scale: 1 }}
                                  exit={{ opacity: 0, scale: 0.85 }}
                                  className="inline-flex items-center gap-1.5"
                                >
                                  <Copy className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                                  Copy
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Copy {EMAIL}</TooltipContent>
                      </Tooltip>
                    ) : (
                      <ArrowUpRight
                        className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Accessible Radix Accordion FAQ matching Schema.org FAQPage JSON-LD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: easeEditorial }}
          className="mt-20 sm:mt-24 pt-12 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-sky-400 mb-2">
              Working together
            </p>
            <h3 className="font-display text-2xl font-semibold text-foreground tracking-tight">
              Freelance &amp; contract FAQ
            </h3>
          </div>

          <div className="lg:col-span-8 border-t border-border">
            <Accordion type="single" collapsible defaultValue={faqs[0].id}>
              {faqs.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[66ch]">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
