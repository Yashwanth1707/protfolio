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
import { LuBrainCircuit, LuSparkles, LuWebhook, LuCpu } from 'react-icons/lu'

const capabilities = [
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Node.js & Express', icon: SiNodedotjs, color: '#4ADE80' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#60A5FA' },
  { name: 'Agentic Automations', icon: LuBrainCircuit, color: '#818CF8' },
  { name: 'AI Data Analysis', icon: LuSparkles, color: '#2DD4BF' },
  { name: 'React Native', icon: SiReact, color: '#38BDF8' },
  { name: 'Flutter', icon: SiFlutter, color: '#54C5F8' },
  { name: 'Java & Spring Boot', icon: SiSpringboot, color: '#4ADE80' },
  { name: 'Docker', icon: SiDocker, color: '#38BDF8' },
  { name: 'Self-Hosted LLMs', icon: LuCpu, color: '#34D399' },
  { name: 'REST Webhooks', icon: LuWebhook, color: '#818CF8' },
  { name: 'MySQL', icon: SiMysql, color: '#22D3EE' },
  { name: 'AWS', icon: FaAws, color: '#EAB308' },
]

const MarqueeRibbon = () => {
  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper overflow-hidden border-y border-white/10 bg-[#0D1018]/70 backdrop-blur-sm py-4 md:py-5 select-none"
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
                  className="group inline-flex items-center gap-2.5 px-6 text-xs md:text-sm font-mono text-slate-300 whitespace-nowrap tracking-wide hover:text-white transition-colors"
                >
                  <Icon
                    className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-120"
                    style={{ color: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                  <span aria-hidden="true" className="text-slate-700 ml-3">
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
