import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { LuMail } from 'react-icons/lu'

const socialLinks = [
  {
    icon: SiGithub,
    href: 'https://github.com/Yashwanth1707',
    label: 'GitHub',
    color: '#E2E8F0',
    badgeBg: 'bg-white/[0.08]',
  },
  {
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/yashwanth-g-4899b2132/',
    label: 'LinkedIn',
    color: '#38BDF8',
    badgeBg: 'bg-sky-500/15',
  },
  {
    icon: LuMail,
    href: 'mailto:Yashwanthgunam@gmail.com',
    label: 'Email',
    color: '#2DD4BF',
    badgeBg: 'bg-teal-500/15',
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
    <footer className="border-t border-white/10 bg-[#090B10]/70 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 sm:pb-10 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold text-slate-100 hover:text-white transition-colors"
            >
              Yashwanth G
            </a>
            <p className="text-sm text-slate-400 mt-1">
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
                className="text-sm text-slate-400 hover:text-sky-300 transition-colors whitespace-nowrap"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-slate-500 tabular-nums">
            &copy; {currentYear} Yashwanth G. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${social.badgeBg}`}
                  style={{ color: social.color }}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
