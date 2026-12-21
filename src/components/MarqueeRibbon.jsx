import {
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiFlutter,
  SiSpringboot,
  SiDocker,
  SiMysql,
} from 'react-icons/si'
import { FaAws } from 'react-icons/fa6'
import { BrainCircuit, Sparkles, Webhook, Cpu } from 'lucide-react'

const capabilities = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js & Express', icon: SiNodedotjs, color: '#4ADE80' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#60A5FA' },
  { name: 'Agentic Automations', icon: BrainCircuit, color: '#38BDF8' },
  { name: 'AI Data Analysis', icon: Sparkles, color: '#2DD4BF' },
  { name: 'React Native', icon: SiReact, color: '#38BDF8' },
  { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
  { name: 'Java & Spring Boot', icon: SiSpringboot, color: '#4ADE80' },
  { name: 'Docker', icon: SiDocker, color: '#38BDF8' },
  { name: 'Self-Hosted LLMs', icon: Cpu, color: '#34D399' },
  { name: 'REST Webhooks', icon: Webhook, color: '#818CF8' },
  { name: 'MySQL', icon: SiMysql, color: '#22D3EE' },
  { name: 'AWS', icon: FaAws, color: '#EAB308' },
]

const MarqueeRibbon = () => {
  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper glass-surface overflow-hidden border-y border-white/10 py-4 md:py-5 select-none"
    >
      <div className="marquee-track flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? 'true' : undefined}
            className="flex items-center shrink-0"
          >
            {capabilities.map((item) => {
              const Icon = item.icon
              return (
                <span
                  key={`${dup}-${item.name}`}
                  className="group inline-flex items-center gap-2.5 px-6 text-xs md:text-sm font-mono text-muted-foreground whitespace-nowrap tracking-wide hover:text-white transition-colors"
                >
                  <span
                    className="gloss-icon-tile w-7 h-7 rounded-lg border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-110 group-hover:border-sky-300/45"
                    style={{ color: item.color }}
                  >
                    <Icon className="relative z-10 w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span>{item.name}</span>
                  <span aria-hidden="true" className="text-white/15 ml-3">
                    ·
                  </span>
                </span>
              )
            })}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarqueeRibbon
