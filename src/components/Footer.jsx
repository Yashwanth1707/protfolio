import { SiGithub } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { LuMail } from 'react-icons/lu'

const socialLinks = [
  {
    icon: SiGithub,
    href: 'https://github.com/Yashwanth1707',
    label: 'GitHub',
  },
  {
    icon: FaLinkedinIn,
    href: 'https://www.linkedin.com/in/yashwanth-g-4899b2132/',
    label: 'LinkedIn',
  },
  {
    icon: LuMail,
    href: 'mailto:Yashwanthgunam@gmail.com',
    label: 'Email',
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
    <footer className="bg-[#09090B] border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-14 md:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 sm:pb-10 border-b border-white/10">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold text-zinc-100 hover:text-white transition-colors"
            >
              Yashwanth G
            </a>
            <p className="text-sm text-zinc-500 mt-1">
              Full Stack Developer · Web, Mobile &amp; Agentic AI Systems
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
                className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors whitespace-nowrap"
              >
                {item.name}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 tabular-nums">
            &copy; {currentYear} Yashwanth G. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="text-zinc-500 hover:text-zinc-100 transition-colors p-1.5 -m-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                >
                  <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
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
