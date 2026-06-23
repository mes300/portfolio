import { motion } from 'motion/react'
import { tools } from '../data/site'

export function Tools() {
  return (
    <section id="tools" className="shell scroll-mt-24 py-16 sm:py-24">
      <div className="flex items-end justify-between border-b border-line pb-5">
        <h2 className="font-display text-xl font-medium tracking-tight text-paper">
          Beyond websites
        </h2>
        <span className="label">Automation &amp; tools</span>
      </div>

      <p className="mt-6 max-w-[56ch] text-muted text-pretty">
        Sites are half of it. I also build the internal tools and automations that run quietly
        behind a business — scrapers, dashboards, and AI workflows.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {tools.map((tool, i) => (
          <motion.li
            key={tool.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.04 }}
            className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-8"
          >
            <span className="flex items-baseline gap-3 sm:w-64 sm:shrink-0">
              <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-display text-lg font-medium text-paper">{tool.name}</span>
            </span>
            <span className="text-[0.95rem] leading-snug text-muted">{tool.blurb}</span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
