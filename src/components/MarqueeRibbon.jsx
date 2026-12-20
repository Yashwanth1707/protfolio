const capabilities = [
  'React',
  'Node.js & Express',
  'PostgreSQL',
  'Agentic Automations',
  'AI Analysis & Integration',
  'React Native',
  'Flutter',
  'Java & Spring Boot',
  'Docker',
  'Self-Hosted LLMs',
  'REST Webhooks',
  'AWS',
]

const MarqueeRibbon = () => {
  return (
    <div
      aria-label="Core engineering disciplines"
      className="marquee-wrapper overflow-hidden border-y border-white/10 bg-[#0B0C10] py-4 md:py-5 select-none"
    >
      <div className="marquee-track flex items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? 'true' : undefined}
            className="flex items-center shrink-0"
          >
            {capabilities.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-8 px-4 text-xs md:text-sm font-mono text-zinc-400 whitespace-nowrap tracking-wide hover:text-zinc-100 transition-colors"
              >
                <span>{item}</span>
                <span aria-hidden="true" className="text-blue-400/70">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default MarqueeRibbon
