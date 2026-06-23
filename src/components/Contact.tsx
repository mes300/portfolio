import { motion } from 'motion/react'
import { site } from '../data/site'

export function Contact() {
  return (
    <section id="contact" className="shell scroll-mt-24 py-20 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <p className="label">Let's work together</p>
        <h2 className="mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,8vw,5rem)] font-medium leading-[0.98] tracking-[-0.02em] text-balance">
          Want one of these for <em className="italic font-normal">your</em> business?
        </h2>
        <p className="mt-7 max-w-[48ch] text-lg leading-relaxed text-muted text-pretty">
          Tell me about your business and what you need. I'll come back with a clear plan, a price,
          and a timeline — usually within a day.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2.5 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-transform duration-300 hover:scale-[1.03]"
          >
            {site.email}
            <span aria-hidden>↗</span>
          </a>
          <a
            href={site.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-paper transition-colors duration-300 hover:bg-surface"
          >
            Visit {site.brand}
          </a>
        </div>
      </motion.div>
    </section>
  )
}
