import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { Mail } from 'lucide-react'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const socialLinks = [
  {
    icon: SiGithub,
    href: 'https://github.com/Yashwanth1707',
    label: 'GitHub',
    colorClass: 'text-foreground',
  },
  {
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/yashwanth-g-4899b2132/',
    label: 'LinkedIn',
    colorClass: 'text-sky-400',
  },
  {
    icon: Mail,
    href: 'mailto:Yashwanthgunam@gmail.com',
    label: 'Email',
    colorClass: 'text-sky-300',
  },
]

const footerNav = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="glass-nav border-t border-white/10">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-24 py-12 sm:py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 sm:pb-10 border-b border-border">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-bold name-flow-gradient rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Yashwanth G
            </a>
            <p className="text-sm text-muted-foreground mt-1">
              Freelance &amp; Contract Developer in India · Web, Mobile &amp; AI Automation
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-3"
          >
            {footerNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-sky-300 transition-colors whitespace-nowrap rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground tabular-nums">
            &copy; {currentYear} Yashwanth G. All rights reserved.
          </p>

          <div className="flex items-center gap-2.5">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <Tooltip key={social.label}>
                  <TooltipTrigger asChild>
                    <a
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      className={`gloss-icon-tile w-9 h-9 rounded-lg border border-white/15 flex items-center justify-center transition-all duration-150 hover:border-sky-300/45 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${social.colorClass}`}
                    >
                      <Icon className="relative z-10 w-4 h-4" aria-hidden="true" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{social.label}</TooltipContent>
                </Tooltip>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
